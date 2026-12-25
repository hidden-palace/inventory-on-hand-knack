import assert from 'node:assert/strict';
import test from 'node:test';
import { fulfillApprovedTransfer, planApprovedTransfer } from '../orft1-transfer-plan.mjs';

const id = character => character.repeat(24);
function fixture() {
  return {
    request: { id: id('a'), code: 'TR-1', status: 'Approved', sourceId: id('b'), destinationId: id('c') },
    lines: [{ id: id('d'), requestId: id('a'), sku: 'VASE', quantity: 2 }],
    catalog: [{ id: id('e'), sku: 'VASE' }],
    locations: [{ id: id('b'), active: true }, { id: id('c'), active: true }],
    ledger: [], sourceBalances: new Map([['vase', 3]])
  };
}

test('groups lines for the same SKU and checks their combined source stock', () => {
  const input = fixture();
  input.lines.push({ id: id('f'), requestId: id('a'), sku: 'vase', quantity: 1 });
  const plan = planApprovedTransfer(input);
  assert.equal(plan.posts.length, 1);
  assert.equal(plan.posts[0].quantity, 3);
  assert.equal(plan.updates.length, 2);
  input.sourceBalances.set('vase', 2);
  assert.throws(() => planApprovedTransfer(input), /Insufficient/);
});

test('retry reconciles an exact prior movement without requiring the already moved stock', () => {
  const input = fixture();
  input.ledger = planApprovedTransfer(input).posts;
  input.sourceBalances.clear();
  const retry = planApprovedTransfer(input);
  assert.equal(retry.posts.length, 0);
  assert.equal(retry.existing.length, 1);
  input.ledger[0].quantity++;
  assert.throws(() => planApprovedTransfer(input), /conflicting/);
});

test('fails closed for unapproved, mislinked and ambiguous records', () => {
  const input = fixture();
  assert.throws(() => planApprovedTransfer({ ...input, request: { ...input.request, status: 'Submitted' } }), /Only approved/);
  assert.throws(() => planApprovedTransfer({ ...input, lines: [{ ...input.lines[0], requestId: id('9') }] }), /invalid/);
  assert.throws(() => planApprovedTransfer({ ...input, catalog: [...input.catalog, { id: id('f'), sku: 'vase' }] }), /uniquely/);
  assert.throws(() => planApprovedTransfer({ ...input, locations: [{ ...input.locations[0], staging: true }, input.locations[1]] }), /active stock locations/);
});

test('worker makes no writes without authorization, and reconciles a timed-out post', async () => {
  const input = fixture();
  const calls = [];
  const adapter = {
    async requireFulfillmentPermission(session) { if (session !== 'warehouse') throw new Error('Denied'); },
    withStockWriteLock: work => work(),
    async loadCurrentTransfer() { calls.push('read'); return input; },
    async insertUniqueMovement(movement) { calls.push('insert'); input.ledger.push(movement); throw new Error('Timed out'); },
    async verifyMovements(movements) { assert.equal(movements.length, 1); calls.push('verify'); },
    async setFulfilledLineQuantity() { calls.push('line'); },
    async markRequestFulfilled(_id, options) { assert.equal(options.expectedStatus, 'Approved'); calls.push('fulfilled'); input.request.status = 'Fulfilled'; }
  };
  const run = session => fulfillApprovedTransfer({ requestId: input.request.id, session, adapter });
  await assert.rejects(run('requester'), /Denied/);
  assert.deepEqual(calls, []);
  await assert.rejects(run('warehouse'), /Timed out/);
  assert.equal(input.request.status, 'Approved');
  input.sourceBalances.clear();
  assert.equal((await run('warehouse')).reconciled, 1);
  assert.deepEqual(calls, ['read', 'insert', 'read', 'verify', 'line', 'fulfilled']);
  assert.equal((await run('warehouse')).alreadyFulfilled, true);
});
