import test from 'node:test';
import assert from 'node:assert/strict';
import { submitTransferDraft } from '../orft1-transfer-intake.mjs';

const id = c => c.repeat(24);
function fixture() {
  const input = { requestKey:'12345678-1234-1234-1234-123456789abc', sourceId:id('a'), destinationId:id('b'), items:[{productId:id('c'),quantity:2},{productId:id('d'),quantity:4}] };
  const lines = [];
  let draft, fail = true;
  const adapter = {
    async requireRequester(session) { if (session !== 'staff') throw new Error('Forbidden'); return {id:id('e')}; },
    withRequestLock: (_code, job) => job(),
    async requireStockLocations() {},
    async getUniqueCatalogItem(productId) { return { id:productId, sku:productId[0] }; },
    async getOrCreateOwnedDraft(header) { return draft ??= {...header,id:id('f'),status:'Draft'}; },
    async addOrReconcileOwnedDraftLine({requestId,ownerId,line}) {
      assert.equal(ownerId,id('e')); assert.equal(requestId,id('f')); assert.equal(draft.status,'Draft');
      if (!lines.some(row=>row.code===line.code)) lines.push({...line,requestId});
      if(fail){ fail=false; throw new Error('connection lost'); }
    },
    async readOwnedRequestLines() { return lines; },
    async submitOwnedDraft() { draft.status='Submitted'; },
    async readOwnedRequest() { return draft; }
  };
  return { input, adapter, lines, get draft() { return draft; }, run: session => submitTransferDraft({session,input,adapter}) };
}

test('request draft stays out of approval on partial failure; retry attaches exactly the intended lines', async () => {
  const f=fixture();
  await assert.rejects(f.run('staff'),/connection lost/);
  assert.equal(f.draft.status,'Draft');
  assert.equal(f.lines.length,1);
  assert.equal((await f.run('staff')).status,'Submitted');
  assert.equal((await f.run('staff')).id,id('f'));
  assert.equal(f.lines.length,2);
});

test('unauthorized, empty and duplicate requests never create a draft', async () => {
  const f=fixture();
  await assert.rejects(f.run('guest'),/Forbidden/);
  f.input.items.push(f.input.items[0]);
  await assert.rejects(f.run('staff'),/duplicate/);
  f.input.items=[];
  await assert.rejects(f.run('staff'),/Invalid request/);
  assert.equal(f.draft,undefined);
});

test('a supplemental or cross-request line prevents submission and never advances status', async () => {
  const f=fixture();
  await assert.rejects(f.run('staff'),/connection lost/);
  f.lines[0].requestId=id('0');
  await assert.rejects(f.run('staff'),/lines do not match/);
  assert.equal(f.draft.status,'Draft');
});
