import { fulfillApprovedTransfer } from './orft1-transfer-plan.mjs';

const APP = '5730b2d42990999c25956b2a';
const id = value => typeof value === 'string' && /^[a-f0-9]{24}$/i.test(value);
const raw = (r, n) => r[`field_${n}_raw`] ?? r[`field_${n}`];
const conn = (r, n) => {
  const v = raw(r, n);
  const one = Array.isArray(v) && v.length === 1 ? v[0]?.id : v;
  return id(one) ? one : '';
};
const filter = (n, value) => ({ field: `field_${n}`, operator: 'is', value });
const skuKey = v => String(v ?? '').trim().toLowerCase();
const movement = r => ({ code: raw(r,1594), sku: raw(r,1600), quantity: Number(raw(r,1601)), type: raw(r,1602), sourceId: conn(r,1603), destinationId: conn(r,1604), reference: raw(r,1605) });
const same = (a,b) => a.code === b.code && a.reference === b.reference && a.type === b.type && skuKey(a.sku) === skuKey(b.sku) && a.quantity === b.quantity && a.sourceId === b.sourceId && a.destinationId === b.destinationId;

// Server-only. Coordinator must serialize every writer affecting this ledger,
// including native receipt/usage/adjustment paths, or refuse the operation.
export function createOrft1TransferService({ apiKey, coordinator, fetchImpl = fetch, now = () => new Date() }) {
  if (!apiKey || typeof coordinator?.withExclusiveInventoryWrite !== 'function') throw new Error('Transfer service is not configured.');
  const call = async (path, { method = 'GET', body, userToken } = {}) => {
    const response = await fetchImpl(`https://api.knack.com/v1/${path}`, {
      method, redirect: 'error', signal: AbortSignal.timeout(12000),
      headers: { 'X-Knack-Application-Id': APP, 'X-Knack-REST-API-Key': userToken ? 'knack' : apiKey,
        ...(userToken ? { Authorization: userToken } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {})
    });
    if (!response.ok) throw new Error(`Knack ${method} failed (${response.status}).`);
    return response.json();
  };
  const endpoint = (table, record) => `objects/object_${table}/records${record ? `/${record}` : ''}`;
  async function list(table, rules = []) {
    const out = [], seen = new Set();
    for (let page=1; page<=100; page++) {
      const query = new URLSearchParams({ page, rows_per_page: 1000 });
      if (rules.length) query.set('filters', JSON.stringify({ match: 'and', rules }));
      const data = await call(`${endpoint(table)}?${query}`);
      if (!Array.isArray(data.records) || !Number.isInteger(data.total_pages) || data.total_pages < 0) throw new Error('Incomplete Knack records response.');
      for (const record of data.records) {
        if (!id(record.id) || seen.has(record.id)) throw new Error('Unexpected Knack paging result.');
        seen.add(record.id); out.push(record);
      }
      if (page >= data.total_pages) return out;
    }
    throw new Error('Knack pagination exceeded the safe limit.');
  }
  const get = (table, record) => call(endpoint(table,record));
  const patch = (table, record, body) => call(endpoint(table,record), {method:'PUT',body});
  const date = () => now().toISOString();
  function sourceBalance(rows, sourceId) {
    return rows.reduce((total, row) => {
      if (!Number.isSafeInteger(row.quantity) || row.quantity === 0) throw new Error('Invalid ledger quantity.');
      const n = Math.abs(row.quantity);
      switch (row.type) {
        case 'Inventory Transfer':
          if (!row.sourceId || !row.destinationId || row.sourceId === row.destinationId || row.quantity < 1) throw new Error('Invalid ledger transfer locations or quantity.');
          return total + (row.destinationId === sourceId ? n : 0) - (row.sourceId === sourceId ? n : 0);
        case 'Receiving Transaction': case 'Beginning Inventory': return total + ((row.destinationId || row.sourceId) === sourceId ? n : 0);
        case 'Damage': case 'Order Usage': return total - ((row.sourceId || row.destinationId) === sourceId ? n : 0);
        case 'Cycle Count Adjustment': return total + ((row.destinationId || row.sourceId) === sourceId ? row.quantity : 0);
        default: throw new Error('Unknown inventory transaction type; refusing to infer stock.');
      }
    }, 0);
  }
  return (requestId, session) => fulfillApprovedTransfer({ requestId, session, adapter: {
    async requireFulfillmentPermission(token) {
      if (typeof token !== 'string' || !token.trim()) throw new Error('A Manager session is required.');
      const result = await call('pages/scene_4057/views/view_7018/records?rows_per_page=1', {userToken:token});
      if (!Array.isArray(result.records)) throw new Error('A Manager session is required.');
    },
    withStockWriteLock: job => coordinator.withExclusiveInventoryWrite(job),
    async loadCurrentTransfer(recordId) {
      const r = await get(108, recordId);
      const request = { id:r.id, code:raw(r,1618), status:raw(r,1644), sourceId:conn(r,1645), destinationId:conn(r,1646) };
      if (request.status !== 'Approved') return {request};
      const lines = (await list(111,[filter(1654,recordId)])).map(l => ({id:l.id,requestId:conn(l,1654),sku:raw(l,1655),quantity:Number(raw(l,1658))}));
      const locations = (await list(105)).map(l => ({id:l.id,active:raw(l,1593)==='Active',staging:/staging|supplier/i.test(String(raw(l,1592)))}));
      const catalog = [], ledger = [], sourceBalances = new Map();
      for (const sku of new Set(lines.map(l=>String(l.sku ?? '').trim()).filter(Boolean))) {
        catalog.push(...(await list(103,[filter(1505,sku)])).filter(r=>!catalog.some(x=>x.id===r.id)).map(r=>({id:r.id,sku:raw(r,1505)})));
        const rows=(await list(106,[filter(1600,sku)])).map(movement);
        if (rows.some(row=>skuKey(row.sku)!==skuKey(sku))) throw new Error('Unexpected ledger SKU.');
        if (!sourceBalances.has(skuKey(sku))) ledger.push(...rows);
        sourceBalances.set(skuKey(sku),sourceBalance(rows,request.sourceId));
      }
      return {request,lines,catalog,locations,ledger,sourceBalances};
    },
    async insertUniqueMovement(m) {
      const rows=(await list(106,[filter(1594,m.code)])).map(movement);
      if (rows.length) {
        if (rows.length===1 && same(rows[0],m)) return;
        throw new Error('A conflicting transaction code exists.');
      }
      await call(endpoint(106),{method:'POST',body:{field_1594:m.code,field_1599:m.sku,field_1600:m.sku,field_1601:m.quantity,field_1602:m.type,field_1603:m.sourceId,field_1604:m.destinationId,field_1605:m.reference,field_1606:`Approved inventory transfer ${m.reference}`,field_1607:date()}});
    },
    async verifyMovements(expected) {
      for (const m of expected) {
        const rows=(await list(106,[filter(1594,m.code)])).map(movement);
        if (rows.length!==1 || !same(rows[0],m)) throw new Error('A saved movement could not be reconciled.');
      }
    },
    async setFulfilledLineQuantity(requestId, line) {
      if (!id(line.id) || conn(await get(111,line.id),1654)!==requestId) throw new Error('Transfer line no longer belongs to this request.');
      await patch(111,line.id,{field_1660:line.fulfilledQuantity});
    },
    async markRequestFulfilled(requestId, {expectedStatus}) {
      if (raw(await get(108,requestId),1644)!==expectedStatus) throw new Error('Transfer status changed during posting.');
      await patch(108,requestId,{field_1644:'Fulfilled',field_1653:date()});
      if (raw(await get(108,requestId),1644)!=='Fulfilled') throw new Error('Knack did not persist the fulfilled status.');
    }
  }});
}
