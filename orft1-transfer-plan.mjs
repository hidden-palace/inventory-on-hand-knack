// Pure planning step for a trusted fulfillment worker. No writes or credentials.
const key = value => String(value ?? '').trim().toLowerCase();
const recordId = value => /^[a-f0-9]{24}$/.test(key(value));

export function planApprovedTransfer({ request, lines, catalog, locations, ledger, sourceBalances }) {
  if (request.status !== 'Approved') throw new Error('Only approved requests can be fulfilled.');
  const { id, code, sourceId, destinationId } = request;
  if (![id, sourceId, destinationId].every(recordId) || key(sourceId) === key(destinationId) || !key(code)) {
    throw new Error('Transfer request or locations are invalid.');
  }
  if (![sourceId, destinationId].every(id => locations.some(location => location.id === id && location.active && !location.staging))) {
    throw new Error('Both locations must be active stock locations.');
  }
  if (!lines.length) throw new Error('The approved request has no items.');
  const grouped = new Map();
  const seen = new Set();
  for (const line of lines) {
    const sku = key(line.sku);
    if (line.requestId !== id || !recordId(line.id) || seen.has(line.id) || !sku || !Number.isSafeInteger(line.quantity) || line.quantity < 1) {
      throw new Error('An invalid or duplicate request line was found.');
    }
    seen.add(line.id);
    const matches = catalog.filter(item => key(item.sku) === sku);
    if (matches.length !== 1 || !recordId(matches[0].id)) throw new Error(`Item code ${line.sku} does not uniquely identify a catalog item.`);
    const item = matches[0];
    const group = grouped.get(sku) ?? { item, quantity: 0, lines: [] };
    group.quantity += line.quantity;
    if (!Number.isSafeInteger(group.quantity)) throw new Error('Transfer quantity is too large.');
    group.lines.push({ id: line.id, fulfilledQuantity: line.quantity });
    grouped.set(sku, group);
  }
  const posts = [], existing = [], updates = [];
  for (const [sku, { item, quantity, lines }] of grouped) {
    const transactionCode = `TRF-${key(id)}-${key(item.id)}`;
    const movement = { code: transactionCode, reference: code, type: 'Inventory Transfer', sku: item.sku, sourceId, destinationId, quantity };
    const saved = ledger.filter(row => key(row.code) === key(transactionCode) || (row.reference === code && row.type === movement.type && key(row.sku) === sku));
    if (saved.length) {
      if (saved.length !== 1 || key(saved[0].code) !== key(transactionCode) || saved[0].reference !== code || saved[0].type !== movement.type || key(saved[0].sku) !== sku || saved[0].sourceId !== sourceId || saved[0].destinationId !== destinationId || saved[0].quantity !== quantity) {
        throw new Error(`A conflicting ledger entry exists for ${item.sku}.`);
      }
      existing.push(movement);
    } else {
      const available = sourceBalances.get(sku);
      if (!Number.isFinite(available) || available < quantity) throw new Error(`Insufficient or unknown source stock for ${item.sku}.`);
      posts.push(movement);
    }
    updates.push(...lines);
  }
  return { posts, existing, updates };
}

// The adapter must authorize against the current session, serialize stock writes
// (including other source deductions), and enforce uniqueness at ledger insert.
export async function fulfillApprovedTransfer({ requestId, session, adapter }) {
  if (!recordId(requestId)) throw new Error('Invalid request ID.');
  await adapter.requireFulfillmentPermission(session);
  return adapter.withStockWriteLock(async () => {
    const input = await adapter.loadCurrentTransfer(requestId);
    if (input.request.id !== requestId) throw new Error('The returned request does not match.');
    if (input.request.status === 'Fulfilled') return { status: 'Fulfilled', alreadyFulfilled: true };
    const { posts, existing, updates } = planApprovedTransfer(input);
    for (const movement of posts) await adapter.insertUniqueMovement(movement);
    // Mark fulfilled only after all movements have been saved and verified.
    // A retry rereads the ledger and reconciles exact movements already saved.
    await adapter.verifyMovements([...existing, ...posts]);
    for (const update of updates) await adapter.setFulfilledLineQuantity(requestId, update);
    await adapter.markRequestFulfilled(requestId, { expectedStatus: 'Approved' });
    return { status: 'Fulfilled', posted: posts.length, reconciled: existing.length };
  });
}
