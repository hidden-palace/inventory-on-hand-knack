import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const source = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "knack-inventory-workflows.js"), "utf8");
const styles = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "knack-inventory-workflows.css"), "utf8");
const instrumented = source.replace(/\}\)\(\);\s*$/, "globalThis.labelTest = { LABEL_SIZE, LABEL_PRINTER, printLabels, labelSheetMarkup, zebraLabelFile, findPilotMatches, findPilotProduct, uniquePilotStockItem, pilotStockBalance, balancesFor, transaction, transferPostingCode, pilotRequestAllowed, resolvePilotRoute, withInventoryDeadline, isCountLineFor, collectLedgerPages, PAGE, buildPilotPrintAttempt, validPilotPrintAttempt, printThenAudit, pilotPrintAuditView }; })();");

test("ORFT1 ledger reads all pages and refuses partial or duplicated data", async () => {
  const { collectLedgerPages } = loadLabelCode();
  const page = id => ({ records: [{ id }], total_pages: 2, total_records: 2 });
  assert.deepEqual(Array.from(await collectLedgerPages(page('a'), async n => { assert.equal(n, 2); return page('b'); }), r => r.id), ['a', 'b']);
  await assert.rejects(collectLedgerPages(page('a'), async () => page('a')), /changed/);
  await assert.rejects(collectLedgerPages(page('a'), async () => ({ ...page('b'), records: [] })), /completely/);
  assert.equal((await collectLedgerPages({ records: [], total_pages: 0, total_records: 0 }, async () => assert.fail())).length, 0);
});

test("request fulfillment uses the same ledger key on retries", () => {
  const { transferPostingCode } = loadLabelCode();
  const request = "a".repeat(24), item = "b".repeat(24);
  assert.equal(transferPostingCode(request, item), transferPostingCode(request.toUpperCase(), item));
  assert.notEqual(transferPostingCode(request, item), transferPostingCode(request, "c".repeat(24)));
  assert.throws(() => transferPostingCode(request, "unsaved"));
});

function loadLabelCode(userAgent = "Windows", production = false) {
  const nodes = new Map();
  const listeners = new Map();
  const classes = new Set();
  const context = {
    URLSearchParams,
    crypto: { randomUUID },
    location: production ? { pathname: "/jong/orchid-republic-flower-ticket/inventory-scanner-pilot" } : undefined,
    navigator: { userAgent, maxTouchPoints: 0 },
    document: {
      createElement: () => ({ textContent: "", innerHTML: "", remove() { nodes.delete(this.id); } }),
      getElementById: id => nodes.get(id) || null,
      body: {
        classList: { add: value => classes.add(value), remove: value => classes.delete(value) },
        appendChild(node) { nodes.set(node.id, node); }
      },
      head: { appendChild() {} },
      readyState: "loading",
      addEventListener() {}
    },
    addEventListener(name, callback) { listeners.set(name, callback); },
    print() { context.printCalls += 1; },
    printCalls: 0,
    setTimeout() {}
  };
  context.window = context;
  context.globalThis = context;
  vm.runInNewContext(instrumented, context);
  return { ...context.labelTest, context, nodes, listeners, classes };
}

test("ORFT1 route keeps transaction screens under Scanner Menu and rejects unknown screens", () => {
  const { resolvePilotRoute } = loadLabelCode();
  const route = search => JSON.parse(JSON.stringify(resolvePilotRoute(search)));
  assert.deepEqual(route(""), { section: "scanner", child: null });
  assert.deepEqual(route("?inventory=scanner&transaction=usage"), { section: "scanner", child: "usage" });
  assert.deepEqual(route("?inventory=scanner&transaction=transfer"), { section: "transfers", child: null });
  assert.deepEqual(route("?inventory=labels&transaction=usage"), { section: "labels", child: null });
  assert.deepEqual(route("?inventory=__proto__&transaction=unknown"), { section: "scanner", child: null });
});

test("ORFT1 ledger accounts for one transfer across stable location IDs and leaves other SKUs alone", () => {
  const { balancesFor, transaction } = loadLabelCode("Android", true);
  const [pd, sm, so, supplier] = ["a", "b", "c", "d"].map(x => x.repeat(24));
  const locations = [pd, sm, so, supplier].map((id, i) => ({ id, name: ["Warehouse", "Warehouse", "Sherman Oaks", "Supplier"][i] }));
  const row = (type, quantity, source, dest, sku = "VASE") => transaction({ field_1600: sku, field_1601: quantity, field_1602: type,
    field_1603: "Warehouse", field_1604: "Warehouse",
    field_1603_raw: source ? [{ id: source, identifier: "Old warehouse name" }] : [],
    field_1604_raw: dest ? [{ id: dest, identifier: "Old warehouse name" }] : [] });
  const rows = [row("Receiving Transaction", 10, supplier, pd), row("Inventory Transfer", 4, pd, sm),
    row("Order Usage", 2, sm, null), row("Damage", 1, pd, null), row("Receiving Transaction", 5, null, supplier),
    row("Order Usage", 50, pd, null, "Other SKU")];
  const result = balancesFor({ sku: "VASE" }, rows, locations);
  assert.deepEqual(Array.from(result.locations, l => l.onHand), [5, 2, 0, 5]);
  assert.equal(result.unresolvedLocations, 0);
  rows.push(row("Inventory Transfer", 2, pd, null));
  const unresolved = balancesFor({ sku: "VASE" }, rows, locations);
  assert.deepEqual(Array.from(unresolved.locations, l => l.onHand), [5, 2, 0, 5]);
  assert.equal(unresolved.unresolvedLocations, 1);
});

test("stock eligibility is independent of a shared supplier code and balance requires an exact location", () => {
  const { findPilotMatches, uniquePilotStockItem, pilotStockBalance } = loadLabelCode("Android", true);
  const first = { sku: "OR-A", supplierItemCode: "616" };
  const second = { sku: "OR-B", supplierItemCode: "616" };
  const products = [first, second, { sku: "or-b", supplierItemCode: "615" }];
  assert.deepEqual(Array.from(findPilotMatches(products, "616"), p => uniquePilotStockItem(p, products)), [true, false]);
  const [pd, sm] = ["a".repeat(24), "b".repeat(24)];
  const locations = [{ id: pd, name: "Warehouse" }, { id: sm, name: "Warehouse" }];
  const ledger = [{ sku: "OR-A", quantity: 4, type: "Receiving Transaction", destinationId: sm }];
  assert.equal(pilotStockBalance(first, ledger, locations, ""), null);
  assert.equal(pilotStockBalance(first, ledger, locations, pd), 0);
  assert.equal(pilotStockBalance(first, ledger, locations, sm), 4);
  assert.equal(pilotStockBalance(first, [...ledger, { ...ledger[0], destinationId: "" }], locations, sm), null);
});

test("a stuck Knack read reports a retryable error and aborts", async () => {
  const { withInventoryDeadline, context } = loadLabelCode();
  Object.assign(context, { AbortController, setTimeout, clearTimeout });
  let requestSignal;
  await assert.rejects(withInventoryDeadline(signal => {
    requestSignal = signal;
    return new Promise(() => {});
  }, 10), /Tap Refresh/);
  assert.equal(requestSignal.aborted, true);
  assert.equal(await withInventoryDeadline(async () => "loaded"), "loaded");
});

test("ORFT1 custom transfer intake only writes the permitted request header fields", () => {
  const { PAGE, pilotRequestAllowed } = loadLabelCode("Windows", true);
  assert.equal(pilotRequestAllowed(PAGE.transfers.requests), true);
  assert.equal(pilotRequestAllowed(PAGE.transfers.addRequest, { method: "POST", body: { field_1618: "TR-TEST", field_1643: "Notes" } }), true);
  assert.equal(pilotRequestAllowed(PAGE.transfers.addRequest, { method: "POST", body: { field_1644: "Approved" } }), false);
  assert.equal(pilotRequestAllowed(PAGE.transfers.addRequest, { method: "PUT", id: "1", body: { field_1643: "Notes" } }), false);
  assert.equal(pilotRequestAllowed(PAGE.labels.ledger, { method: "POST", body: {} }), false);
});

test("ORFT1 count draft cannot write status, submission, or stock fields", () => {
  const { PAGE, pilotRequestAllowed } = loadLabelCode("Windows", true);
  const body = { field_1623: "COUNT-4d3e2b1a-7766-4554-a333-111122223333", field_1661: "a".repeat(24), field_1662: "All Items", field_1675: true };
  const allowed = (fields, view = PAGE.counts.addCount, method = "POST") => pilotRequestAllowed(view, { method, body: fields });
  assert.equal(pilotRequestAllowed(PAGE.counts.counts), true);
  assert.equal(pilotRequestAllowed(PAGE.counts.lines), true);
  assert.equal(allowed(body, PAGE.counts.lines), false);
  assert.equal(allowed(body), true);
  assert.equal(allowed({ ...body, field_1663: "Approved" }), false);
  assert.equal(allowed({ ...body, field_1601: 1 }), false);
  assert.equal(allowed(body, PAGE.counts.counts, "PUT"), false);
});

test("ORFT1 count review matches the actual parent record, not its label", () => {
  const { isCountLineFor } = loadLabelCode("Windows", true);
  const count = { id: "first", field_1623: "COUNT-Test" };
  assert.equal(isCountLineFor({ field_1664_raw: [{ id: "first", identifier: "COUNT-Test" }] }, count), true);
  assert.equal(isCountLineFor({ field_1664_raw: [{ id: "second", identifier: "COUNT-Test" }] }, count), false);
  assert.equal(isCountLineFor({ field_1664: "COUNT-Test" }, count), false);
});

test("ORFT1 receiving sends only positive receipts to the dedicated form", () => {
  const { PAGE, pilotRequestAllowed } = loadLabelCode("Windows", true);
  const body = { field_1594: "RCV-4d3e2b1a-7766-4554-a333-111122223333", field_1599: "ABC", field_1600: "ABC", field_1601: 2, field_1604: "a".repeat(24) };
  const allowed = (fields, view = PAGE.receiving) => pilotRequestAllowed(view, { method: "POST", body: fields });
  assert.equal(allowed(body), true);
  assert.equal(allowed({ ...body, field_1601: -1 }), false);
  assert.equal(allowed({ ...body, field_1602: "Inventory Transfer" }), false);
  assert.equal(allowed({ ...body, field_1603: "a".repeat(24) }), false);
  assert.equal(allowed(body, PAGE.labels.ledger), false);
  const adjustment = { ...body, field_1594: body.field_1594.replace("RCV-", "ADJ-"), field_1601: -1, field_1605: "Count correction" };
  assert.equal(allowed(adjustment, PAGE.adjusting), true);
  assert.equal(allowed(adjustment), false);
  assert.equal(allowed({ ...adjustment, field_1605: " " }, PAGE.adjusting), false);
  assert.equal(allowed({ ...adjustment, field_1601: 0 }, PAGE.adjusting), false);
  const { field_1604, ...base } = body;
  const damage = { ...base, field_1594: body.field_1594.replace("RCV-", "DMG-"), field_1603: field_1604, field_1605: "Damaged" };
  assert.equal(allowed(damage, PAGE.damage), true);
  assert.equal(allowed({ ...damage, field_1604 }, PAGE.damage), false);
  const usage = { ...damage, field_1594: body.field_1594.replace("RCV-", "USE-"), field_1605: "OR-123", field_1606: "Substituted for ABC" };
  assert.equal(allowed(usage, PAGE.usage), true);
  assert.equal(allowed({ ...usage, field_1605: "" }, PAGE.usage), false);
});

test("ORFT1 scanner rejects a shared supplier code and accepts a unique variant code", () => {
  const { findPilotProduct } = loadLabelCode();
  const small = { name: "Small pot", sku: "POT-S", supplierItemCode: "11004" };
  const large = { name: "Large pot", sku: "POT-L", supplierItemCode: "11004" };
  assert.throws(() => findPilotProduct([small, large], "11004"), /Multiple items match.*POT-S, POT-L/);
  assert.equal(findPilotProduct([small, large], "pot-l"), large);
});

test("warehouse balances start at zero, ignore catalog quantity, and accept per-location opening stock", () => {
  const { balancesFor } = loadLabelCode();
  const product = { sku: "POT-L", supplierSku: "11004", catalogQuantity: 25 };
  const locations = [{ id: "pd", name: "Palmdale" }, { id: "sm", name: "Santa Monica" }];
  const moves = [
    { sku: "POT-S", itemCode: "11004", type: "Receiving Transaction", destination: "Palmdale", quantity: 5, date: "2026-12-05" },
    { sku: "POT-L", type: "Receiving Transaction", destination: "Palmdale", quantity: 8, date: "2026-12-06" },
    { sku: "POT-L", type: "Inventory Transfer", source: "Palmdale", destination: "Santa Monica", quantity: 3, date: "2026-12-07" }
  ];
  assert.deepEqual(Array.from(balancesFor(product, [], locations).locations, row => row.onHand), [0, 0]);
  const result = balancesFor(product, moves, locations, new Map([["pd", 10]]));
  assert.deepEqual(Array.from(result.locations, row => row.onHand), [15, 3]);
  assert.deepEqual(Array.from(result.rows, row => row.balance), [18, 18]);
});

test("ORFT1 label selection lists supplier-code variants and prioritizes exact internal scans", () => {
  const { findPilotMatches } = loadLabelCode();
  const small = { name: "Small pot", sku: "POT-S", supplierItemCode: "11004" };
  const large = { name: "Large pot", sku: "POT-L", supplierItemCode: "11004" };
  const sameBarcode = { name: "Other item", sku: "OTHER", supplierItemCode: "POT-L" };
  const products = [small, large, sameBarcode];
  assert.deepEqual(Array.from(findPilotMatches(products, " 11004 ")), [small, large]);
  assert.deepEqual(Array.from(findPilotMatches(products, "pot-l")), [large]);
  assert.deepEqual(Array.from(findPilotMatches(products, "")), []);
});

test("main Print button prepares two 3 by 2 labels and invokes current-page printing", () => {
  const { LABEL_SIZE, LABEL_PRINTER, printLabels, context, nodes, classes } = loadLabelCode("Android 15");
  assert.equal(LABEL_SIZE, "3 × 2 inch");
  assert.equal(LABEL_PRINTER, "Zebra ZD421");

  printLabels([{ quantity: 2, product: {
    name: "Test Vase", barcode: "41636", sku: "UTC-CTR-003", supplierItemCode: "11004", price: 29.95
  } }]);

  const markup = nodes.get("iw-print-sheet").innerHTML;
  assert.equal(context.printCalls, 1);
  assert.equal(classes.has("iw-printing"), true);
  assert.match(styles, /@page \{ size: 3in 2in; margin: 0; \}/);
  assert.equal((markup.match(/<section class="iw-print-label">/g) || []).length, 2);
  assert.match(markup, /Code 128 barcode 41636/);
  assert.equal((markup.match(/Supplier item code: 11004/g) || []).length, 2);
  assert.match(markup, /\$29\.95/);
  assert.match(styles, /body\.iw-printing > :not\(#iw-print-sheet\) \{ display: none !important; \}/);
});

test("print job is cleared after the dialog closes", () => {
  const { printLabels, nodes, listeners, classes } = loadLabelCode();
  printLabels([{ quantity: 1, product: { name: "Test", barcode: "41636", sku: "ABC", price: 1 } }]);
  listeners.get("afterprint")();
  assert.equal(nodes.has("iw-print-sheet"), false);
  assert.equal(classes.has("iw-printing"), false);
});

test("print failures clean the page and surface an error", () => {
  const { printLabels, context, nodes, classes } = loadLabelCode("Android 15");
  context.print = () => { throw new Error("Printing unavailable"); };
  assert.throws(() => printLabels([{ quantity: 1, product: { name: "Test", barcode: "41636", sku: "ABC", price: 1 } }]), /Printing unavailable/);
  assert.equal(nodes.has("iw-print-sheet"), false);
  assert.equal(classes.has("iw-printing"), false);
});

const auditEntry = { quantity: 2, reprint: true, product: {
  id: "a".repeat(24), name: "Test Vase", barcode: "41636", sku: "OR-VASE", supplierSku: "SKU-1", supplierItemCode: "001104", price: 29.95
} };

test("print audit maps the selected catalog record and never accepts actor or time", () => {
  const { buildPilotPrintAttempt, validPilotPrintAttempt, pilotPrintAuditView } = loadLabelCode("Android", true);
  const body = buildPilotPrintAttempt(auditEntry);
  assert.equal(pilotPrintAuditView, null);
  assert.equal(body.field_1682, auditEntry.product.id);
  assert.equal(body.field_1685, "001104");
  assert.equal(body.field_1687, 2);
  assert.equal(body.field_1692, true);
  assert.notEqual(buildPilotPrintAttempt(auditEntry).field_1628, body.field_1628);
  assert.equal(validPilotPrintAttempt(body), true);
  for (const change of [{ field_1690: "Spoofed name" }, { field_1691: "2026-01-01" }, { field_1687: 1000 }, { field_1682: "supplier-code" }]) {
    assert.equal(validPilotPrintAttempt({ ...body, ...change }), false);
  }
});

test("printing runs on the tap and a failed audit never retries or reruns printing", async () => {
  const { printThenAudit, context } = loadLabelCode("Android", true);
  let postCalls = 0;
  const failure = new Promise(resolve => {
    printThenAudit([auditEntry], { view: "fixture" }, resolve, async () => {
      assert.equal(context.printCalls, 1);
      postCalls += 1;
      throw new Error("Permission denied");
    });
    assert.equal(context.printCalls, 1);
    assert.equal(postCalls, 0);
  });
  assert.equal((await failure).message, "Permission denied");
  assert.equal(postCalls, 1);
  assert.equal(context.printCalls, 1);
  printThenAudit([auditEntry], null, assert.fail, assert.fail);
  assert.equal(context.printCalls, 2);
  context.print = () => { throw new Error("Printing unavailable"); };
  assert.throws(() => printThenAudit([auditEntry], { view: "fixture" }, assert.fail, assert.fail), /Printing unavailable/);
});

test("ZPL fallback preserves 3 by 2 media, price, Code 128 and requested copies at either DPI", () => {
  const { zebraLabelFile } = loadLabelCode();
  const entries = [{ quantity: 2, product: { name: "Test Vase", barcode: "41636", sku: "UTC-CTR-003", supplierItemCode: "11004", price: 29.95 } }];
  const high = zebraLabelFile(entries, 300);
  const standard = zebraLabelFile(entries, 203);
  assert.match(high, /\^PW900\n\^LL600/);
  assert.match(standard, /\^PW609\n\^LL406/);
  assert.match(high, /\^BCN,265,Y,N,N\^FD41636\^FS/);
  const supplierLine = [..."Supplier item code: 11004"].map(character =>
    "_" + character.charCodeAt(0).toString(16).toUpperCase()
  ).join("");
  assert.ok(high.includes(supplierLine));
  assert.ok(standard.includes(supplierLine));
  assert.ok(!zebraLabelFile([{ quantity: 1, product: { ...entries[0].product, supplierItemCode: "" } }]).includes(supplierLine));
  assert.match(high, /\^FH_\^FD\_24\_32\_39\_2E\_39\_35\^FS/);
  assert.match(high, /\^PQ2,0,0,N/);
  assert.equal((high.match(/\^XA/g) || []).length, 1);
});

test("ZPL fallback rejects command injection, missing codes, bad DPI and invalid quantities", () => {
  const { zebraLabelFile } = loadLabelCode();
  const entry = { quantity: 1, product: { name: "Vase^XZ~JA", barcode: "41636", sku: "VASE", price: 12 } };
  const safe = zebraLabelFile([entry]);
  assert.equal((safe.match(/\^XZ/g) || []).length, 1);
  assert.doesNotMatch(safe, /\^FDVase\^XZ/);
  assert.throws(() => zebraLabelFile([{ ...entry, product: { ...entry.product, barcode: "A^XZ" } }]));
  assert.throws(() => zebraLabelFile([{ ...entry, product: { name: "Empty" } }]));
  assert.throws(() => zebraLabelFile([{ ...entry, quantity: 0 }]));
  assert.throws(() => zebraLabelFile([{ ...entry, product: { ...entry.product, barcode: "123456789012345678901" } }], 203));
  assert.throws(() => zebraLabelFile([entry], 600));
});
