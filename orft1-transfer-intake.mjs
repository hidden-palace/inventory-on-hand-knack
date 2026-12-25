// Server-side workflow. The adapter must enforce owner/status filters and
// serialize edits to a request across requester and approval operations.
const id = value => typeof value === 'string' && /^[a-f0-9]{24}$/i.test(value);
const nonce = value => typeof value === 'string' && /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(value);

export async function submitTransferDraft({ session, input, adapter }) {
  const actor = await adapter.requireRequester(session);
  if (!id(actor?.id)) throw new Error('A verified requester session is required.');
  const { requestKey, sourceId, destinationId, notes = '', neededBy = null, items } = input;
  if (!nonce(requestKey) || !id(sourceId) || !id(destinationId) || sourceId.toLowerCase() === destinationId.toLowerCase() ||
      typeof notes !== 'string' || notes.length > 2000 || (neededBy !== null && (typeof neededBy !== 'string' || !/^\d{4}-\d{2}-\d{2}T.{1,28}Z$/.test(neededBy) || !Number.isFinite(Date.parse(neededBy)))) ||
      !Array.isArray(items) || items.length < 1 || items.length > 100) throw new Error('Invalid request details.');
  const seen = new Set();
  for (const item of items) {
    if (!id(item?.productId) || seen.has(item.productId) || !Number.isSafeInteger(item.quantity) || item.quantity <= 0) throw new Error('Invalid or duplicate request item.');
    seen.add(item.productId);
  }
  const code = `TR-${requestKey.toLowerCase()}`;
  return adapter.withRequestLock(code, async () => {
    await adapter.requireStockLocations(sourceId, destinationId);
    const resolved = await Promise.all(items.map(async ({ productId, quantity }) => {
      const product = await adapter.getUniqueCatalogItem(productId);
      if (product?.id !== productId || !product.sku) throw new Error('Item must have a unique OR item code.');
      return { code: `${code}-${product.id}`, sku: product.sku, supplierSku: product.supplierSku || '', name: product.name || '', quantity };
    }));
    if (new Set(resolved.map(l => l.sku.trim().toLowerCase())).size !== resolved.length) throw new Error('Duplicate OR item code.');
    const header = { code, ownerId: actor.id, sourceId, destinationId, notes, neededBy };
    const draft = await adapter.getOrCreateOwnedDraft(header);
    if (!id(draft?.id) || Object.keys(header).some(k => draft[k] !== header[k])) throw new Error('The saved request does not match this submission.');
    if (!['Draft', 'Submitted'].includes(draft.status)) throw new Error('This request is no longer editable.');
    if (draft.status === 'Draft') {
      for (const line of resolved) await adapter.addOrReconcileOwnedDraftLine({ requestId: draft.id, ownerId: actor.id, line });
    }
    const lines = await adapter.readOwnedRequestLines(draft.id, actor.id);
    if (!Array.isArray(lines) || lines.length !== resolved.length || resolved.some(expected =>
      lines.filter(line => line.requestId === draft.id && line.code === expected.code && line.sku === expected.sku && line.quantity === expected.quantity).length !== 1)) {
      throw new Error('The saved request lines do not match.');
    }
    if (draft.status === 'Draft') await adapter.submitOwnedDraft(draft.id, actor.id);
    const saved = await adapter.readOwnedRequest(draft.id, actor.id);
    if (saved?.id !== draft.id || saved.ownerId !== actor.id || saved.status !== 'Submitted') throw new Error('The request was not confirmed as submitted.');
    return { id: saved.id, code, status: saved.status };
  });
}
