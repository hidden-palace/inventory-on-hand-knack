import test from 'node:test';
import assert from 'node:assert/strict';
import { createOrft1TransferService } from '../orft1-knack-transfer-adapter.mjs';

const key = c => c.repeat(24);
function fixture(status = 'Approved') {
  const [a,b,c,d,e,f] = 'abcdef'.split('').map(key);
  const request = {id:a,field_1618:'TR-1',field_1644:status,field_1645:b,field_1646:c};
  const line = {id:d,field_1654:a,field_1655:'VASE',field_1658:2};
  const ledger = [{id:f,field_1594:'RCV',field_1600:'VASE',field_1601:3,field_1602:'Receiving Transaction',field_1604:b}];
  const writes = [];
  const fetchImpl = async (url, opt) => {
    const u = new URL(url);
    const response = (body, status=200) => new Response(JSON.stringify(body), {status});
    if (u.pathname.includes('/pages/')) {
      assert.equal(opt.headers['X-Knack-REST-API-Key'], 'knack');
      return opt.headers.Authorization === 'manager' ? response({records:[]}) : response({},403);
    }
    assert.equal(opt.headers['X-Knack-REST-API-Key'], 'fixture-secret');
    assert.equal(opt.headers.Authorization, undefined);
    const table = Number(u.pathname.match(/object_(\d+)/)[1]);
    const records = {103:[{id:e,field_1505:'VASE'}],105:[{id:b,field_1593:'Active'},{id:c,field_1593:'Active'}],106:ledger,108:[request],111:[line]}[table];
    const recordId = u.pathname.split('/').at(-1);
    if (opt.method === 'GET' && recordId !== 'records') return response(records.find(r=>r.id===recordId));
    if (opt.method === 'GET') {
      const rules = JSON.parse(u.searchParams.get('filters') ?? '{"rules":[]}').rules;
      return response({records:records.filter(r=>rules.every(f=>String(r[f.field])===String(f.value))),total_pages:1});
    }
    const body = JSON.parse(opt.body);
    writes.push([opt.method,table,body]);
    if (opt.method==='POST') { ledger.push({ id:key('9'), ...body }); return response(ledger.at(-1)); }
    return response(Object.assign(records.find(r=>r.id===recordId),body));
  };
  const run = createOrft1TransferService({apiKey:'fixture-secret',coordinator:{withExclusiveInventoryWrite:work=>work()},fetchImpl});
  return {run: token=>run(a,token),request,ledger,writes};
}

test('Knack adapter uses the Manager view before privileged access and rejects declined transfers', async () => {
  const f = fixture('Rejected');
  await assert.rejects(f.run('requester'), /403/);
  await assert.rejects(f.run('manager'), /Only approved/);
  assert.equal(f.writes.length, 0);
});

test('Knack adapter saves one two-location movement and reconciles request completion', async () => {
  const f = fixture();
  assert.equal((await f.run('manager')).posted,1);
  assert.deepEqual(f.writes.map(w=>w.slice(0,2)),[['POST',106],['PUT',111],['PUT',108]]);
  assert.equal(f.ledger[1].field_1603,key('b'));
  assert.equal(f.ledger[1].field_1604,key('c'));
  assert.equal(f.request.field_1644,'Fulfilled');
  assert.equal((await f.run('manager')).alreadyFulfilled,true);
  assert.equal(f.writes.length,3);
});
