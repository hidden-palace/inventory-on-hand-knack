import test from 'node:test';
import assert from 'node:assert/strict';
import { nativeChecks, pendingNativeChecks } from '../orft1-native-release-gates.mjs';

test('an own-draft list does not establish that a child write respects owner and status', () => {
  const results = Object.fromEntries(nativeChecks.intake.map(k => [k, true]));
  delete results.foreignParentWriteRejected;
  results.nonDraftLineWriteRejected = false;
  assert.deepEqual(pendingNativeChecks('intake', results), ['foreignParentWriteRejected', 'nonDraftLineWriteRejected']);
});

test('unique ledger codes cannot substitute for coordinating different requests against the same stock', () => {
  const results = Object.fromEntries(nativeChecks.fulfillment.map(k => [k, true]));
  delete results.sameStockKeySerialized;
  assert.deepEqual(pendingNativeChecks('fulfillment', results), ['sameStockKeySerialized']);
});

test('an insert-only view is insufficient until authentication and read/edit/delete rejection are verified', () => {
  const results = Object.create({ anonymousCreateRejected: true });
  for (const key of nativeChecks.printAudit.filter(k => !['anonymousCreateRejected', 'noReadEditDelete'].includes(k))) results[key] = true;
  results.noReadEditDelete = 'assumed';
  assert.deepEqual(pendingNativeChecks('printAudit', results), ['anonymousCreateRejected', 'noReadEditDelete']);
  assert.throws(() => pendingNativeChecks('constructor'), /Unknown/);
});
