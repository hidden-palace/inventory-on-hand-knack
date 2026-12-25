(function () {
  "use strict";

  const pilotPath = "/jong/orchid-republic-flower-ticket/inventory-scanner-pilot";
  const pilotCountWorkspace = "/jong/orchid-republic-flower-ticket/inventory-transfer-approvals#view_7027";
  const pilotTransferWorkspace = "/jong/orchid-republic-flower-ticket/inventory-transfer-approvals#view_7018";
  const productionPilot = globalThis.location?.pathname?.replace(/\/$/, "") === pilotPath;
  const APP_ID = productionPilot ? "5730b2d42990999c25956b2a" : "6295c09d313de3001ea4047e";
  const PAGE = {
    lookup: {
      scene: "scene_481", host: "view_1022",
      items: { scene: "scene_481", view: "view_1023" },
      transactions: { scene: "scene_481", view: "view_1024" },
      locations: { scene: "scene_481", view: "view_1025" },
      hidden: ["view_1023", "view_1024", "view_1025"]
    },
    transfers: {
      scene: "scene_482", host: "view_1026",
      requests: { scene: "scene_482", view: "view_1027" },
      lines: { scene: "scene_482", view: "view_1028" },
      addRequest: { scene: "scene_482", view: "view_1029" },
      addLine: { scene: "scene_482", view: "view_1030" },
      editRequest: { scene: "scene_486", view: "view_1045" },
      hidden: ["view_1027", "view_1028", "view_1029", "view_1030"]
    },
    counts: {
      scene: "scene_483", host: "view_1031",
      counts: { scene: "scene_483", view: "view_1032" },
      lines: { scene: "scene_483", view: "view_1033" },
      addCount: { scene: "scene_483", view: "view_1034" },
      addLine: { scene: "scene_483", view: "view_1035" },
      editCount: { scene: "scene_487", view: "view_1047" },
      hidden: ["view_1032", "view_1033", "view_1034", "view_1035"]
    },
    labels: {
      scene: "scene_484", host: "view_1036",
      logs: { scene: "scene_484", view: "view_1037" },
      addLog: { scene: "scene_484", view: "view_1038" },
      items: { scene: "scene_484", view: "view_1039" },
      prices: { scene: "scene_463", view: "view_1003" },
      transactions: { scene: "scene_484", view: "view_1040" },
      hidden: ["view_1037", "view_1038", "view_1039", "view_1040"]
    },
    scanner: {
      scene: "scene_488", host: "view_1049",
      addTransaction: { scene: "scene_470", view: "view_1012" },
      hidden: []
    }
  };
  const FIELD = {
    item: {
      name: "field_721", supplierSku: "field_724", sku: "field_725",
      category: "field_727", unit: "field_728", cost: "field_730",
      price: "field_731",
      image: "field_739", status: "field_738", reorder: "field_749",
      imageUrl: "field_769", reorderQuantity: "field_770", barcode: "field_771"
    },
    transaction: {
      code: "field_750", number: "field_752", itemCode: "field_753",
      source: "field_754", destination: "field_755", type: "field_756",
      quantity: "field_757", cost: "field_758", date: "field_759",
      reference: "field_760", sku: "field_761", notes: "field_762",
      image: "field_763", user: "field_764", barcode: "field_772",
      substitutedFor: "field_832"
    },
    location: {
      name: "field_740", code: "field_742", type: "field_743", status: "field_744"
    },
    request: {
      code: "field_773", source: "field_783", destination: "field_784",
      status: "field_785", needed: "field_786", requestedBy: "field_787",
      requestedDate: "field_788", approvedBy: "field_789",
      approvalDate: "field_790", rejection: "field_791",
      fulfilledDate: "field_792", notes: "field_793"
    },
    requestLine: {
      code: "field_775", request: "field_794", sku: "field_795",
      supplierSku: "field_796", name: "field_797", requested: "field_798",
      available: "field_799", fulfilled: "field_800"
    },
    count: {
      code: "field_777", location: "field_801", scope: "field_802",
      details: "field_803", status: "field_804", blind: "field_805",
      startedBy: "field_806", startedDate: "field_807",
      submittedBy: "field_808", submittedDate: "field_809",
      approvedBy: "field_810", approvedDate: "field_811", notes: "field_812"
    },
    countLine: {
      code: "field_779", count: "field_813", sku: "field_814",
      supplierSku: "field_815", name: "field_816", counted: "field_817",
      system: "field_818", variance: "field_819", scannedAt: "field_820"
    },
    label: {
      code: "field_781", sourceType: "field_821", source: "field_822",
      sku: "field_823", supplierSku: "field_824", name: "field_825",
      quantity: "field_826", size: "field_827", printer: "field_828",
      printedBy: "field_829", printedAt: "field_830", reprint: "field_831"
    }
  };

  if (productionPilot) {
    for (const key of Object.keys(PAGE)) delete PAGE[key];
    PAGE.labels = {
      scene: "scene_4055",
      host: "view_7012",
      items: { scene: "scene_4055", view: "view_7013" },
      hidden: ["view_7013", "view_7014", "view_7015", "view_7016", "view_7037"]
    };
    PAGE.labels.locations = { scene: "scene_4055", view: "view_7014" };
    PAGE.labels.ledger = { scene: "scene_4055", view: "view_7015" };
    PAGE.labels.categories = { scene: "scene_4055", view: "view_7016" };
    PAGE.lookup = { items: PAGE.labels.items, transactions: PAGE.labels.ledger, locations: PAGE.labels.locations, hidden: [] };
    PAGE.transfers = {
      requests: { scene: "scene_4057", view: "view_7018" },
      addRequest: { scene: "scene_4060", view: "view_7021" },
      hidden: []
    };
    PAGE.receiving = { scene: "scene_4055", view: "view_7037", hidden: [] };
    PAGE.adjusting = { scene: "scene_4057", view: "view_7023", hidden: [] };
    PAGE.damage = { scene: "scene_4057", view: "view_7024", hidden: [] };
    PAGE.usage = { scene: "scene_4057", view: "view_7025", hidden: [] };
    PAGE.counts = {
      counts: { scene: "scene_4057", view: "view_7027" },
      lines: { scene: "scene_4057", view: "view_7029" },
      addCount: { scene: "scene_4057", view: "view_7026" }, hidden: []
    };
    FIELD.count = { code: "field_1623", location: "field_1661", scope: "field_1662", status: "field_1663", details: "field_1672", blind: "field_1675" };
    FIELD.countLine = { code: "field_1638", count: "field_1664", sku: "field_1665", supplierSku: "field_1666", name: "field_1667", counted: "field_1668" };
    FIELD.request = {
      code: "field_1618", notes: "field_1643", status: "field_1644", source: "field_1645",
      destination: "field_1646", needed: "field_1647"
    };
    FIELD.location = { name: "field_1586", code: "field_1591", type: "field_1592", status: "field_1593" };
    FIELD.transaction = {
      code: "field_1594", itemCode: "field_1599", sku: "field_1600", quantity: "field_1601",
      type: "field_1602", source: "field_1603", destination: "field_1604", reference: "field_1605",
      notes: "field_1606", date: "field_1607", number: "field_1608", cost: "field_1609"
    };
    FIELD.item = {
      name: "field_1506", sku: "field_1505", supplierSku: "field_1507",
      price: "field_1521", barcode: "field_1543", alternateBarcode: "field_1533",
      supplierItemCode: "field_1534", quantity: "field_1516"
    };
  }

  const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
  const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  const LABEL_SIZE = "3 × 2 inch";
  const LABEL_PRINTER = "Zebra ZD421";
  // Leave unset until Knack enforces create-only access and stamps the actor and time.
  const pilotPrintAuditView = null;
  const pilotPrintAudit = {
    code: "field_1628", sourceType: "field_1681", source: "field_1682",
    sku: "field_1683", supplierSku: "field_1684", supplierItemCode: "field_1685",
    name: "field_1686", quantity: "field_1687", size: "field_1688", printer: "field_1689",
    reprint: "field_1692"
  };

  function raw(record, key) {
    const value = record?.[key + "_raw"] ?? record?.[key];
    if (Array.isArray(value)) {
      if (value.length === 1) return value[0]?.identifier ?? value[0]?.id ?? value[0];
      return value.map(item => item?.identifier ?? item?.id ?? item).join(", ");
    }
    if (value && typeof value === "object") {
      return value.identifier ?? value.url ?? value.value ?? value.iso_timestamp ??
        value.proper_iso_timestamp ?? value.date_formatted ?? value.date ?? value.id;
    }
    return value;
  }
  function connectionId(record, key) {
    const value = record?.[key + "_raw"] ?? record?.[key];
    const first = Array.isArray(value) ? value[0] : value;
    return first?.id ?? first;
  }

  function isCountLineFor(line, countRecord) {
    return Boolean(countRecord?.id) && connectionId(line, FIELD.countLine.count) === countRecord.id;
  }

  function transferPostingCode(requestId, productId) {
    if (!/^[a-f0-9]{24}$/i.test(requestId || "") || !/^[a-f0-9]{24}$/i.test(productId || "")) {
      throw new Error("Both the request and item need a saved Knack record ID before fulfillment.");
    }
    return `TRF-${requestId.toLowerCase()}-${productId.toLowerCase()}`;
  }
  function numeric(value) {
    const parsed = Number(String(value ?? "").replace(/[^0-9.-]/g, ""));
    return Number.isFinite(parsed) ? parsed : 0;
  }
  function imageUrl(record) {
    for (const key of [FIELD.item.imageUrl, FIELD.item.image, FIELD.transaction.image]) {
      const value = record?.[key + "_raw"] ?? record?.[key];
      const first = Array.isArray(value) ? value[0] : value;
      const url = first?.url || first?.thumb_url || (typeof first === "string" && /^https?:/i.test(first) ? first : "");
      if (url) return url;
    }
    return "";
  }
  function html(value) {
    return String(value ?? "").replace(/[&<>'"]/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
    })[char]);
  }
  function code(prefix) {
    const stamp = new Date().toISOString().replace(/\D/g, "").slice(2, 14);
    return `${prefix}-${stamp}-${Math.floor(Math.random() * 900 + 100)}`;
  }
  function dateText(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? (value || "-") :
      new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(date);
  }
  function knackDate(value = new Date()) {
    const date = value instanceof Date ? value : new Date(value);
    const hours = date.getHours();
    const hour = hours % 12 || 12;
    const minute = String(date.getMinutes()).padStart(2, "0");
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()} ${hour}:${minute} ${hours >= 12 ? "pm" : "am"}`;
  }
  async function token() {
    const knack = globalThis.Knack;
    if (globalThis.__inventoryUserToken) return globalThis.__inventoryUserToken;
    if (globalThis.__inventoryUserPromise) {
      const user = await Promise.race([
        globalThis.__inventoryUserPromise,
        new Promise(resolve => setTimeout(() => resolve(null), 5000))
      ]);
      const userToken = user?.token || user?.user_token || user?.session?.token;
      if (userToken) return userToken;
    }
    if (knack?.getUserToken) {
      const classicToken = await Promise.race([
        knack.getUserToken(),
        new Promise(resolve => setTimeout(() => resolve(""), 2000))
      ]);
      if (classicToken) return classicToken;
    }
    if (knack?.getUser) {
      const user = await Promise.race([
        knack.getUser(),
        new Promise(resolve => setTimeout(() => resolve(null), 5000))
      ]);
      return user?.token || user?.user_token || user?.session?.token || "";
    }
    return "";
  }
  async function currentUser() {
    try {
      const user = globalThis.__inventoryUser || await Promise.race([
        globalThis.Knack?.getUser?.(),
        new Promise(resolve => setTimeout(() => resolve(null), 3000))
      ]);
      return user?.name || user?.email || user?.values?.name || user?.values?.email || "Current user";
    } catch {
      return "Current user";
    }
  }
  async function currentUserRecord() {
    try {
      let merged = globalThis.__inventoryUser || null;
      for (let attempt = 0; attempt < 6; attempt += 1) {
        const fresh = await Promise.race([
          globalThis.Knack?.getUser?.(),
          new Promise(resolve => setTimeout(() => resolve(null), 2500))
        ]);
        if (fresh) {
          const previous = merged;
          merged = { ...(previous || {}), ...fresh };
          for (const key of ["roles", "role_names", "profile_keys", "profile_keys_raw", "values"]) {
            const freshValue = fresh?.[key];
            const missing = freshValue == null || (Array.isArray(freshValue) && freshValue.length === 0);
            if (missing && previous?.[key] != null) merged[key] = previous[key];
          }
          globalThis.__inventoryUser = merged;
          if (roleNames(merged).length) return merged;
        }
        if (attempt < 5) await new Promise(resolve => setTimeout(resolve, 450));
      }
      return merged;
    } catch {
      return globalThis.__inventoryUser || null;
    }
  }
  function roleNames(user) {
    const profileLabels = {
      profile_16: "General Manager - Admin", profile_13: "Sales", profile_7: "Inventorist",
      profile_5: "Designer", profile_20: "Dev", profile_6: "Deliverer", profile_4: "Branch Manager"
    };
    const sources = [
      user?.roles, user?.role_names, user?.profile_keys_raw, user?.profile_keys,
      user?.values?.roles, user?.values?.user_roles, user?.values?.profile_keys_raw, user?.values?.profile_keys
    ];
    const values = sources.flatMap(value => value == null ? [] : (Array.isArray(value) ? value : [value]));
    return values
      .map(role => role?.name || role?.identifier || role?.label || profileLabels[role?.id || role] || role)
      .filter(Boolean)
      .map(String);
  }
  function accessFor(user) {
    const roles = roleNames(user);
    const matchesRole = pattern => roles.some(role => pattern.test(role));
    const isDev = matchesRole(/\bdev\b/i);
    const isManager = matchesRole(/general manager|branch manager|\bmanager\b|admin/i);
    const isInventorist = matchesRole(/inventorist|inventory/i);
    return {
      roles,
      canApproveTransfers: isManager || isDev,
      canFulfillTransfers: isManager || isInventorist || isDev
    };
  }
  async function withInventoryDeadline(task, milliseconds = 12000) {
    const controller = new AbortController();
    let timer;
    try {
      return await Promise.race([
        task(controller.signal),
        new Promise((_, reject) => {
          timer = setTimeout(() => {
            reject(new Error("Knack took too long to respond. Tap Refresh to try again."));
            controller.abort();
          }, milliseconds);
        })
      ]);
    } finally { clearTimeout(timer); }
  }
  async function request(view, options = {}) {
    if (!view?.scene || !view?.view) throw new Error("This Knack view has not been configured.");
    if (productionPilot && !pilotRequestAllowed(view, options)) throw new Error("This inventory action is not connected in ORFT1.");
    const userToken = await token();
    if (productionPilot && !userToken) throw new Error("Sign in to access the ORFT1 inventory catalog.");
    return withInventoryDeadline(async signal => {
    const id = options.id ? `/${options.id}` : "";
    const readScope = !options.method && productionPilot && view === PAGE.labels.ledger;
    const query = new URLSearchParams({ page: "1", rows_per_page: "1000" });
    if (options.filters?.length) query.set("filters", JSON.stringify({ match: "and", rules: options.filters }));
    const readPage = async () => {
    const response = await fetch(
      `https://api.knack.com/v1/pages/${view.scene}/views/${view.view}/records${id}${options.method ? "" : `?${query}`}`,
      {
        signal,
        method: options.method || "GET",
        headers: {
          "X-Knack-Application-Id": APP_ID,
          "X-Knack-REST-API-Key": "knack",
          ...(userToken ? { Authorization: userToken } : {}),
          ...(options.method ? { "Content-Type": "application/json" } : {})
        },
        body: options.body ? JSON.stringify(options.body) : undefined
      }
    );
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (productionPilot && [401, 403].includes(response.status)) {
        throw new Error("Your session cannot access this inventory screen. Sign in with an authorized account, then tap Refresh.");
      }
      const message = payload?.errors?.[0]?.message || payload?.message || `Knack request failed (${response.status}).`;
      throw new Error(message);
    }
    return payload;
    };
    const first = await readPage();
    if (options.method) return first;
    if (!readScope) return first.records || [];
    return collectLedgerPages(first, page => {
      query.set("page", String(page));
      return readPage();
    });
    });
  }

  async function collectLedgerPages(first, readPage) {
    const { total_pages, total_records } = first;
    if (!Number.isInteger(total_pages) || total_pages < 0 || total_pages > 100 || !Number.isInteger(total_records) || total_records < 0) {
      throw new Error("The ledger returned an incomplete page count. Refresh before using stock balances.");
    }
    const ledger = new Map();
    const add = payload => {
      if (!Array.isArray(payload.records) || payload.total_pages !== total_pages || payload.total_records !== total_records) throw new Error("The ledger changed while loading. Refresh to try again.");
      for (const row of payload.records) {
        if (!row?.id || ledger.has(row.id)) throw new Error("The ledger changed while loading. Refresh to try again.");
        ledger.set(row.id, row);
      }
    };
    add(first);
    for (let page = 2; page <= total_pages; page++) add(await readPage(page));
    if (ledger.size !== total_records) throw new Error("The ledger could not be loaded completely. Refresh to try again.");
    return [...ledger.values()];
  }

  function pilotRequestAllowed(view, options = {}) {
    if (pilotPrintAuditView && view === pilotPrintAuditView) {
      return options.method === "POST" && !options.id && validPilotPrintAttempt(options.body);
    }
    if (!options.method) return [PAGE.labels.items, PAGE.labels.locations, PAGE.labels.ledger, PAGE.labels.categories, PAGE.transfers.requests, PAGE.counts.counts, PAGE.counts.lines].includes(view);
    if (options.method === "POST" && view === PAGE.counts.addCount && !options.id) {
      const k = FIELD.count, body = options.body;
      const allowed = new Set([k.code, k.location, k.scope, k.details, k.blind]);
      return body != null && Object.keys(body).every(key => allowed.has(key)) &&
        /^COUNT-[a-f0-9-]{36}$/i.test(body[k.code] || "") && /^[a-f0-9]{24}$/i.test(body[k.location] || "") &&
        ["All Items", "Category", "Selected Items"].includes(body[k.scope]) && typeof body[k.blind] === "boolean";
    }
    if (options.method === "POST" && [PAGE.receiving, PAGE.adjusting, PAGE.damage, PAGE.usage].includes(view) && !options.id) {
      const adjusting = view === PAGE.adjusting;
      const deducting = view === PAGE.damage || view === PAGE.usage;
      const prefix = adjusting ? "ADJ" : view === PAGE.damage ? "DMG" : view === PAGE.usage ? "USE" : "RCV";
      const keys = FIELD.transaction;
      const locationKey = deducting ? keys.source : keys.destination;
      const allowed = new Set([keys.code, keys.itemCode, keys.sku, keys.quantity, locationKey, keys.reference, ...(view === PAGE.usage ? [keys.notes] : [])]);
      const body = options.body;
      return body != null && Object.keys(body).every(key => allowed.has(key)) &&
        new RegExp(`^${prefix}-[a-f0-9-]{36}$`, "i").test(body[keys.code] || "") && /^[a-f0-9]{24}$/i.test(body[locationKey] || "") &&
        typeof body[keys.sku] === "string" && !!body[keys.sku].trim() &&
        typeof body[keys.itemCode] === "string" && !!body[keys.itemCode].trim() &&
        Number.isSafeInteger(body[keys.quantity]) && (adjusting ? body[keys.quantity] !== 0 : body[keys.quantity] > 0) &&
        (!(adjusting || deducting) || (typeof body[keys.reference] === "string" && !!body[keys.reference].trim()));
    }
    if (options.method !== "POST" || view !== PAGE.transfers.addRequest || options.id) return false;
    const allowed = new Set([FIELD.request.code, FIELD.request.notes, FIELD.request.source, FIELD.request.destination, FIELD.request.needed]);
    return options.body != null && Object.keys(options.body).every(key => allowed.has(key));
  }
  const records = (view, filters) => request(view, { filters });
  const create = (view, body) => request(view, { method: "POST", body });
  const update = (view, id, body) => request(view, { method: "PUT", id, body });

  function item(record) {
    const sellingPrice = raw(record, FIELD.item.price);
    const quantity = FIELD.item.quantity ? raw(record, FIELD.item.quantity) : undefined;
    return {
      id: record.id,
      name: raw(record, FIELD.item.name) || "Unnamed item",
      sku: String(raw(record, FIELD.item.sku) || "").trim(),
      supplierSku: String(raw(record, FIELD.item.supplierSku) || "").trim(),
      barcode: String(raw(record, FIELD.item.barcode) || raw(record, FIELD.item.alternateBarcode) || (productionPilot ? raw(record, FIELD.item.sku) : raw(record, FIELD.item.supplierSku)) || "").trim(),
      alternateBarcode: String(raw(record, FIELD.item.alternateBarcode) || "").trim(),
      supplierItemCode: String(raw(record, FIELD.item.supplierItemCode) || "").trim(),
      catalogQuantity: quantity == null || quantity === "" ? null : numeric(quantity),
      category: raw(record, FIELD.item.category),
      unit: raw(record, FIELD.item.unit),
      cost: numeric(raw(record, FIELD.item.cost)),
      price: sellingPrice === undefined || sellingPrice === null || sellingPrice === "" ? null : numeric(sellingPrice),
      status: raw(record, FIELD.item.status),
      reorder: numeric(raw(record, FIELD.item.reorder)),
      reorderQuantity: numeric(raw(record, FIELD.item.reorderQuantity)),
      image: imageUrl(record)
    };
  }
  function transaction(record) {
    return {
      id: record.id,
      code: raw(record, FIELD.transaction.code),
      number: raw(record, FIELD.transaction.number),
      itemCode: String(raw(record, FIELD.transaction.itemCode) || "").trim(),
      sku: String(raw(record, FIELD.transaction.sku) || "").trim(),
      barcode: String(raw(record, FIELD.transaction.barcode) || "").trim(),
      source: raw(record, FIELD.transaction.source),
      destination: raw(record, FIELD.transaction.destination),
      sourceId: ledgerLocationId(record, FIELD.transaction.source),
      destinationId: ledgerLocationId(record, FIELD.transaction.destination),
      type: raw(record, FIELD.transaction.type),
      quantity: numeric(raw(record, FIELD.transaction.quantity)),
      cost: numeric(raw(record, FIELD.transaction.cost)),
      date: raw(record, FIELD.transaction.date),
      reference: raw(record, FIELD.transaction.reference),
      user: raw(record, FIELD.transaction.user),
      notes: raw(record, FIELD.transaction.notes)
    };
  }
  function ledgerLocationId(record, field) {
    const value = record?.[field + "_raw"];
    const one = Array.isArray(value) ? (value.length === 1 ? value[0] : null) : value;
    const id = typeof one === "string" ? one : one?.id;
    return typeof id === "string" && /^[a-f0-9]{24}$/i.test(id) ? id.toLowerCase() : "";
  }
  function mapLocation(record) {
    return {
      id: record.id, name: raw(record, FIELD.location.name), code: raw(record, FIELD.location.code),
      type: raw(record, FIELD.location.type), status: raw(record, FIELD.location.status)
    };
  }
  function matches(tx, product) {
    // When the ledger supplies an OR SKU, do not fall back to a supplier
    // identifier shared by several items.
    if (tx.sku && product.sku) return tx.sku.toLowerCase() === product.sku.toLowerCase();
    const keys = [product.sku, product.supplierSku, product.barcode].filter(Boolean).map(value => value.toLowerCase());
    return [tx.sku, tx.itemCode, tx.barcode].filter(Boolean).some(value => keys.includes(value.toLowerCase()));
  }
  function balancesFor(product, transactions, locations, openingByLocation = new Map()) {
    // Opening quantities are separate from the movement ledger and must be
    // supplied by location record ID. An absent opening starts at zero without
    // creating a stock record or borrowing the catalog-wide quantity.
    const locationKey = row => productionPilot ? String(row.id).toLowerCase() : row.name;
    const totals = new Map(locations.map(row => [locationKey(row), openingByLocation.get(row.id) ?? 0]));
    const rows = transactions.filter(row => matches(row, product)).sort((a, b) => new Date(a.date) - new Date(b.date));
    let unresolvedLocations = 0;
    let running = [...totals.values()].reduce((sum, quantity) => sum + quantity, 0);
    rows.forEach(tx => {
      const type = String(tx.type || "").toLowerCase();
      const amount = Math.abs(tx.quantity);
      // In ORFT1, a display caption is not a stock identity. Never fall back
      // to a same-named location if the ledger lacks a connection ID.
      const source = productionPilot ? tx.sourceId : tx.source;
      const destination = productionPilot ? tx.destinationId : tx.destination;
      let delta = 0;
      tx.in = 0;
      tx.out = 0;
      if (type.includes("transfer")) {
        if (productionPilot && (!source || !destination || source === destination)) { unresolvedLocations++; return; }
        if (source) totals.set(source, (totals.get(source) || 0) - amount);
        if (destination) totals.set(destination, (totals.get(destination) || 0) + amount);
        tx.in = amount;
        tx.out = amount;
      } else if (type.includes("receiv") || type.includes("return") || type.includes("beginning")) {
        const target = productionPilot && type.includes("receiv") ? destination : destination || source;
        if (productionPilot && !target) { unresolvedLocations++; return; }
        if (target) totals.set(target, (totals.get(target) || 0) + amount);
        tx.in = amount;
        delta = amount;
      } else if (type.includes("order") || type.includes("damage") || type.includes("waste")) {
        const target = productionPilot ? source : source || destination;
        if (productionPilot && !target) { unresolvedLocations++; return; }
        if (target) totals.set(target, (totals.get(target) || 0) - amount);
        tx.out = amount;
        delta = -amount;
      } else {
        const target = destination || source;
        if (productionPilot && !target) { unresolvedLocations++; return; }
        if (target) totals.set(target, (totals.get(target) || 0) + tx.quantity);
        delta = tx.quantity;
        if (delta >= 0) tx.in = delta; else tx.out = Math.abs(delta);
      }
      running += delta;
      tx.balance = running;
    });
    return { rows, unresolvedLocations, locations: locations.map(row => ({ ...row, onHand: totals.get(locationKey(row)) || 0 })) };
  }
  function findProduct(products, query) {
    const value = String(query || "").trim().toLowerCase();
    if (!value) return null;
    return products.find(product => [product.sku, product.supplierSku, product.barcode, product.alternateBarcode, product.supplierItemCode].some(key => key && String(key).toLowerCase() === value)) ||
      products.find(product => product.name.toLowerCase().includes(value));
  }

  function findPilotMatches(products, query) {
    const value = String(query ?? "").trim().toLowerCase();
    if (!value) return [];
    const internal = products.filter(product =>
      [product.sku, product.barcode, product.alternateBarcode].some(key => key?.toLowerCase() === value)
    );
    if (internal.length) return internal;
    const exact = products.filter(product =>
      [product.supplierSku, product.supplierItemCode]
        .some(key => key?.toLowerCase() === value)
    );
    return exact.length ? exact : products.filter(product => product.name.toLowerCase().includes(value));
  }

  function findPilotProduct(products, query) {
    const matches = findPilotMatches(products, query);
    if (matches.length > 1) {
      throw new Error(`Multiple items match. Scan the OR barcode or enter one of these item codes: ${matches.map(product => product.sku).filter(Boolean).join(", ")}.`);
    }
    return matches[0] || null;
  }
  function uniquePilotStockItem(product, products) {
    const sku = product?.sku?.trim().toLowerCase();
    return !!sku && products.filter(row => row.sku?.trim().toLowerCase() === sku).length === 1;
  }

  function pilotStockBalance(product, transactions, locations, locationId) {
    if (!locationId || !locations.some(row => row.id === locationId)) return null;
    const result = balancesFor(product, transactions, locations);
    return result.unresolvedLocations ? null : result.locations.find(row => row.id === locationId)?.onHand ?? null;
  }
  function status(root, message, error = false) {
    const element = root.querySelector("[data-status]");
    element.hidden = !message;
    element.textContent = message || "";
    element.classList.toggle("iw-error", error);
  }
  function selectOptions(rows, value = "id", label = "name") {
    return rows.filter(row => row[label]).map(row => `<option value="${html(row[value])}">${html(row[label])}</option>`).join("");
  }
  function modal(root, title, body, actions) {
    const dialog = root.querySelector(".iw-dialog");
    dialog.innerHTML = `<form method="dialog" class="iw-dialog-card"><button class="iw-dialog-x" aria-label="Close">×</button><h2>${html(title)}</h2>${body}<div class="iw-dialog-actions">${actions}</div></form>`;
    dialog.showModal();
    return dialog;
  }
  function base(title, eyebrow, actions = "", screen = "") {
    const refresh = `<button type="button" class="iw-refresh-button" data-refresh-page aria-label="Refresh live data" title="Refresh live data"><span aria-hidden="true">↻</span></button>`;
    return `<div class="iw-shell ${screen ? `iw-screen-${screen}` : ""}"><header class="iw-topbar"><div><p class="iw-eyebrow">${eyebrow}</p><h1>${title}</h1><p class="iw-subtitle" data-subtitle></p></div><div class="iw-topbar-actions">${actions}${refresh}</div></header><div class="iw-status" data-status hidden></div><main data-main></main><dialog class="iw-dialog"></dialog></div>`;
  }
  function wireRefresh(root, refresh) {
    const button = root.querySelector("[data-refresh-page]");
    button?.addEventListener("click", async () => {
      button.disabled = true;
      button.classList.add("is-refreshing");
      try { await refresh(); }
      finally {
        button.disabled = false;
        button.classList.remove("is-refreshing");
      }
    });
  }

  const pilotNav = {
    scanner: ["Scanner Menu", mountScanner],
    transfers: ["Transfer Requests", mountTransfers],
    counts: ["Inventory Count", mountCounts],
    labels: ["Print Labels", mountLabels],
    lookup: ["Inventory Lookup", mountPilotLookup],
    onhand: ["Inventory On Hand", host => mountPilotGrid(host, "onhand")],
    ledger: ["OR Inventory Transactions", host => mountPilotGrid(host, "ledger")],
    locations: ["Locations", host => mountPilotGrid(host, "locations")],
    categories: ["Categories", host => mountPilotGrid(host, "categories")]
  };

  const pilotTransactionScreens = ["receive", "transfer", "usage", "damage", "adjust"];
  // Match the ORFT2 scanner workflow, not the Builder/reference navigation.
  const pilotScannerSections = ["scanner", "lookup", "transfers", "counts", "labels"];

  function resolvePilotRoute(search) {
    const params = new URLSearchParams(search);
    const screen = params.get("inventory");
    const section = Object.hasOwn(pilotNav, screen) ? screen : "scanner";
    const requestedChild = params.get("transaction");
    if (section === "scanner" && requestedChild === "transfer") return { section: "transfers", child: null };
    const child = section === "scanner" && pilotTransactionScreens.includes(requestedChild) ? requestedChild : null;
    return { section, child };
  }

  function renderPilotRoute(host) {
    const { section, child } = resolvePilotRoute(location.search);
    if (section === "scanner") return mountScanner(host, child || "menu");
    return pilotNav[section][1](host);
  }

  function openPilotRoute(host, section, child = null) {
    const url = new URL(location.href);
    url.searchParams.set("inventory", section);
    if (child) url.searchParams.set("transaction", child);
    else url.searchParams.delete("transaction");
    if (url.href !== location.href) history.pushState(null, "", url);
    return renderPilotRoute(host);
  }

  function wirePilotNav(root, host, selected) {
    const nav = document.createElement("select");
    nav.setAttribute("aria-label", "Inventory menu");
    const currentReference = pilotScannerSections.includes(selected) ? "" :
      `<option value="" selected disabled>${html(pilotNav[selected][0])}</option>`;
    nav.innerHTML = currentReference + pilotScannerSections.map(key =>
      `<option value="${key}"${key === selected ? " selected" : ""}>${html(pilotNav[key][0])}</option>`
    ).join("");
    root.querySelector(".iw-topbar-actions").prepend(nav);
    nav.addEventListener("change", () => openPilotRoute(host, nav.value));
  }

  async function mountPilotGrid(host, key) {
    const title = pilotNav[key][0];
    host.innerHTML = base(title, "ORFT1 INVENTORY", "", "lookup");
    const root = host.querySelector(".iw-shell");
    wirePilotNav(root, host, key);
    wireRefresh(root, () => mountPilotGrid(host, key));
    status(root, "Loading inventory…");
    try {
      let headers, rows;
      if (key === "onhand") {
        const [items, locations, moves] = await Promise.all([records(PAGE.labels.items), records(PAGE.labels.locations), records(PAGE.labels.ledger)]);
        const places = locations.map(mapLocation).filter(row => row.name);
        if (!places.length) throw new Error("No inventory locations are available to this account.");
        const movements = moves.map(transaction);
        headers = ["Item code", "Item", "Catalog quantity (unassigned)", ...places.map(row => row.name), "Location total"];
        const products = items.map(item);
        const skuCounts = new Map();
        for (const product of products) {
          const sku = product.sku.toLowerCase();
          skuCounts.set(sku, (skuCounts.get(sku) || 0) + 1);
        }
        rows = products.map(product => {
          const identity = [product.sku, product.name, product.catalogQuantity == null ? "—" : number.format(product.catalogQuantity)];
          if (!product.sku || skuCounts.get(product.sku.toLowerCase()) > 1) {
            return [...identity, ...places.map(() => "—"), product.sku ? "Shared item code" : "Missing item code"];
          }
          const balances = balancesFor(product, movements, places);
          if (balances.unresolvedLocations) return [...identity, ...places.map(() => "—"), "Unmapped movement"];
          const quantities = balances.locations.map(row => row.onHand);
          return [...identity, ...quantities.map(value => number.format(value)), number.format(quantities.reduce((a, b) => a + b, 0))];
        });
      } else {
        const result = await records(PAGE.labels[key]);
        if (key === "locations") {
          headers = ["Location", "Code", "Type", "Status"];
          rows = result.map(mapLocation).map(row => [row.name, row.code, row.type, row.status]);
        } else if (key === "categories") {
          headers = ["Category", "Code", "Status"];
          rows = result.map(row => ["field_1611", "field_1616", "field_1617"].map(field => raw(row, field)));
        } else {
          headers = ["Date & time", "Transaction", "Type", "Reference", "Item code", "Source", "Destination", "Quantity", "Notes"];
          rows = result.map(transaction).map(row => [row.date, row.code, row.type, row.reference, row.itemCode || row.sku, row.source, row.destination, number.format(row.quantity), row.notes]);
        }
      }
      root.querySelector("[data-main]").innerHTML = `${key === "onhand" ? '<p class="iw-note">Catalog quantities are not assigned to warehouses. Location balances start at provisional zero until opening stock is loaded. Shared item codes have no per-row balance to avoid double-counting.</p>' : ""}<div style="overflow-x:auto"><table class="iw-table"><thead><tr>${headers.map(value => `<th scope="col">${html(value)}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(value => `<td>${html(value)}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${headers.length}">No records yet.</td></tr>`}</tbody></table></div>`;
      status(root, "");
    } catch (error) { status(root, error.message || "Unable to load inventory.", true); }
  }

  async function mountPilotLookup(host) {
    host.innerHTML = base("Inventory Lookup", "ORFT1 PILOT", "", "lookup");
    const root = host.querySelector(".iw-shell");
    wirePilotNav(root, host, "lookup");
    wireRefresh(root, () => mountPilotLookup(host));
    root.querySelector("[data-main]").innerHTML = `
      <form data-lookup-form class="iw-field-stack">
        <label for="iw-pilot-search">Scan or search vase</label>
        <div class="iw-scan-control"><input id="iw-pilot-search" data-search autocomplete="off" placeholder="Scan item code" disabled><button type="submit" disabled>Search</button></div>
      </form>
      <section data-result hidden>
        <article class="iw-compact-product"><strong data-name></strong><span data-identity></span></article>
        <section class="iw-compact-panel">
          <div class="iw-balance-total"><span>Recorded quantity</span><strong data-total></strong></div>
          <div class="iw-balance-value"><span>Module on hand</span><strong data-module-total></strong></div>
          <div data-location-balances></div>
          <div class="iw-balance-value"><span>Ledger movements</span><strong data-movement-count></strong></div>
        </section>
        <p class="iw-note" data-balance-note></p>
      </section>`;
    const balanceNote = root.querySelector("[data-balance-note]");
    const form = root.querySelector("[data-lookup-form]");
    const input = form.querySelector("[data-search]");
    const result = root.querySelector("[data-result]");
    root.querySelector("[data-subtitle]").textContent = "Vase Inventory List";
    status(root, "Loading live inventory…");
    try {
      const [itemRows, locationRows, ledgerRows] = await Promise.all([
        records(PAGE.labels.items), records(PAGE.labels.locations), records(PAGE.labels.ledger)
      ]);
      const products = itemRows.map(item);
      const locations = locationRows.map(mapLocation).filter(row => row.name);
      if (!locations.length) throw new Error("No inventory locations are available to this account.");
      const movements = ledgerRows.map(transaction);
      const show = product => {
        root.querySelector("[data-name]").textContent = product.name;
        root.querySelector("[data-identity]").textContent = [product.sku, product.supplierItemCode && `Supplier item code: ${product.supplierItemCode}`].filter(Boolean).join(" · ");
        root.querySelector("[data-total]").textContent = product.catalogQuantity == null ? "Unavailable" : number.format(product.catalogQuantity);
        const shared = !product.sku || products.filter(row => row.sku.toLowerCase() === product.sku.toLowerCase()).length > 1;
        const calculated = shared ? null : balancesFor(product, movements, locations);
        const balances = calculated?.unresolvedLocations ? null : calculated;
        root.querySelector("[data-module-total]").textContent = balances ? number.format(balances.locations.reduce((sum, row) => sum + row.onHand, 0)) : "Unavailable";
        root.querySelector("[data-location-balances]").innerHTML = balances ? balances.locations.map(row => `<div class="iw-balance-value"><span>${html(row.name)}</span><strong>${number.format(row.onHand)}</strong></div>`).join("") : "";
        root.querySelector("[data-movement-count]").textContent = balances ? number.format(balances.rows.length) : "—";
        balanceNote.textContent = shared ? "This record does not have a unique internal item code, so location balances and ledger movements cannot be attributed to it." : calculated?.unresolvedLocations ? "Location balances are unavailable because at least one ledger movement is missing a valid location connection." : "Location balances start at provisional zero until opening stock is loaded. Recorded catalog quantity is separate.";
        result.hidden = false;
        status(root, "");
      };
      form.addEventListener("submit", event => {
        event.preventDefault();
        result.hidden = true;
        const matches = findPilotMatches(products, input.value);
        if (!matches.length) return status(root, "No vase matched that search.", true);
        if (matches.length === 1) return show(matches[0]);
        status(root, "");
        const choices = matches.map((product, index) => `<option value="${index}">${html([product.name, product.sku, product.supplierItemCode && `Supplier ${product.supplierItemCode}`, product.catalogQuantity == null ? "Qty unavailable" : `Qty ${number.format(product.catalogQuantity)}`, `Record ${index + 1}`].filter(Boolean).join(" · "))}</option>`).join("");
        const dialog = modal(root, "Choose the item to view", `<label>Matching products<select data-lookup-match><option value="">Select a product</option>${choices}</select></label>`, `<button value="cancel">Cancel</button><button type="button" class="iw-primary" data-view-match disabled>View item</button>`);
        const selection = dialog.querySelector("[data-lookup-match]");
        const confirm = dialog.querySelector("[data-view-match]");
        selection.addEventListener("change", () => { confirm.disabled = selection.value === ""; });
        confirm.addEventListener("click", () => {
          if (selection.value === "" || !matches[Number(selection.value)]) return;
          dialog.close();
          show(matches[Number(selection.value)]);
        });
      });
      input.disabled = false;
      form.querySelector("button").disabled = false;
      status(root, "");
    } catch (error) {
      status(root, error.message || "Unable to load the live vase catalog.", true);
    }
  }

  async function mountLookup(host) {
    host.innerHTML = base("Inventory Lookup", "LOOKUP UI", "", "lookup");
    const root = host.querySelector(".iw-shell");
    wireRefresh(root, () => mountLookup(host));
    root.querySelector("[data-main]").innerHTML = `
      <section class="iw-field-stack"><label>Location<select data-location><option value="">All Locations</option></select></label><label>Scan or search product<div class="iw-scan-control"><input data-search autocomplete="off" placeholder="Scan item code"><button data-find type="button"><span aria-hidden="true">▤</span> Scan</button></div></label></section>
      <section data-result hidden>
        <article class="iw-compact-product"><strong data-name></strong><span data-identity></span></article>
        <p class="iw-section-label">On hand by location</p>
        <section class="iw-compact-panel"><div data-balances class="iw-balance-list"></div><div class="iw-balance-total"><span>Total on hand</span><strong data-total>0</strong></div><div class="iw-balance-value"><span>Value at cost</span><strong data-value>$0.00</strong></div></section>
        <p class="iw-section-label">Last movement</p>
        <section class="iw-movement-card" data-last>No movements</section>
        <button data-transaction-menu class="iw-primary iw-full-button">New Transaction</button>
        <p class="iw-note">Read-only — no ledger row is written from this screen.</p>
      </section>`;
    status(root, "Loading live inventory...");
    try {
      const [itemRows, txRows, locationRows] = await Promise.all([
        records(PAGE.lookup.items), records(PAGE.lookup.transactions), records(PAGE.lookup.locations)
      ]);
      const state = { products: itemRows.map(item), transactions: txRows.map(transaction), locations: locationRows.map(mapLocation), selected: null };
      const locationSelect = root.querySelector("[data-location]");
      locationSelect.insertAdjacentHTML("beforeend", selectOptions(state.locations, "name", "name"));
      const userName = await currentUser();
      root.querySelector("[data-subtitle]").textContent = `${userName} · ${state.locations[0]?.name || "All Locations"}`;
      const render = product => {
        if (!product) return status(root, `No live ${productionPilot ? "Vase Inventory List" : "Price List"} item matched that search.`, true);
        state.selected = product;
        const calculated = balancesFor(product, state.transactions, state.locations);
        const selectedLocation = locationSelect.value;
        const locationBalances = selectedLocation ? calculated.locations.filter(row => row.name === selectedLocation) : calculated.locations;
        const total = locationBalances.reduce((sum, row) => sum + row.onHand, 0);
        const movements = selectedLocation ? calculated.rows.filter(tx => tx.source === selectedLocation || tx.destination === selectedLocation) : calculated.rows;
        root.querySelector("[data-name]").textContent = product.name;
        root.querySelector("[data-identity]").textContent = `SKU ${product.sku || product.supplierSku || "-"} · ${product.unit || "Unit"} · ${money.format(product.cost)} / unit`;
        root.querySelector("[data-total]").textContent = number.format(total);
        root.querySelector("[data-value]").textContent = money.format(total * product.cost);
        const last = movements[movements.length - 1];
        root.querySelector("[data-last]").innerHTML = last
          ? `<strong>${html(last.reference || last.code || last.type)}</strong><span>${html(last.type)} · ${html(last.source || "-")} → ${html(last.destination || "-")}</span><small>${html(dateText(last.date))}${last.user ? ` · ${html(last.user)}` : ""}</small>`
          : `<span>No movements</span>`;
        root.querySelector("[data-balances]").innerHTML = locationBalances.map(row => `<div><span>${html(row.name)}</span><strong>${number.format(row.onHand)}</strong></div>`).join("") || `<p class="iw-empty">No active locations.</p>`;
        root.querySelector("[data-result]").hidden = false;
        status(root, "");
      };
      const find = () => render(findProduct(state.products, root.querySelector("[data-search]").value));
      root.querySelector("[data-find]").addEventListener("click", find);
      root.querySelector("[data-search]").addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); find(); } });
      locationSelect.addEventListener("change", () => state.selected && render(state.selected));
      root.querySelector("[data-transaction-menu]").addEventListener("click", () => {
        const sku = state.selected?.sku || state.selected?.supplierSku || "";
        const dialog = modal(root, "New Transaction", `<div class="iw-transaction-menu">
          <button type="button" data-transaction="receive"><strong>Receive Stock</strong><span>Add inventory received at a location</span></button>
          <button type="button" data-transaction="transfer"><strong>Transfer Out</strong><span>Move inventory between locations</span></button>
          <button type="button" data-transaction="usage"><strong>Record Usage</strong><span>Deduct inventory used on an order</span></button>
          <button type="button" data-transaction="damage"><strong>Report Damage</strong><span>Write off damaged inventory</span></button>
          <button type="button" data-transaction="adjust"><strong>Adjust Inventory</strong><span>Correct the recorded quantity</span></button>
        </div>`, `<button value="cancel">Close</button>`);
        dialog.querySelectorAll("[data-transaction]").forEach(button => {
          button.addEventListener("click", () => {
            location.href = `/jong/ft-dev/scanner-menu?screen=${encodeURIComponent(button.dataset.transaction)}&sku=${encodeURIComponent(sku)}&location=${encodeURIComponent(locationSelect.value)}`;
          });
        });
      });
      const initial = new URLSearchParams(location.search).get("sku");
      if (initial) render(findProduct(state.products, initial));
      else {
        status(root, "");
        root.querySelector("[data-search]").focus();
      }
    } catch (error) {
      status(root, error.message || "Unable to load inventory.", true);
    }
  }

  async function mountTransfers(host) {
    host.innerHTML = base("Transfer Requests", "TRANSFER REQUEST UI", "", "transfers");
    const root = host.querySelector(".iw-shell");
    if (productionPilot) wirePilotNav(root, host, "transfers");
    wireRefresh(root, () => reload(state.selected?.id));
    root.querySelector("[data-main]").innerHTML = `<p class="iw-section-label">Open requests</p><div data-request-list class="iw-request-list"></div><section data-detail><div class="iw-empty">Select a transfer request.</div></section>${productionPilot ? `<p class="iw-note">Managers can add items, review, and approve or decline requests in the transfer workspace. Stock is not moved by approval.</p><p><a href="${pilotTransferWorkspace}">Open transfer workspace</a></p>` : ""}<button data-new class="iw-primary iw-full-button" ${productionPilot ? "disabled" : ""}>+ New Request</button>`;
    const state = {
      requests: [], lines: [], products: [], transactions: [], locations: [], selected: null,
      user: null, access: { roles: [], canApproveTransfers: false, canFulfillTransfers: false }
    };
    const reload = async preferredId => {
      status(root, "Loading live transfer requests...");
      try {
        const [requestsRows, lineRows, productRows, txRows, locationRows, userRecord] = await Promise.all([
          records(PAGE.transfers.requests), productionPilot ? [] : records(PAGE.transfers.lines), productionPilot ? [] : records(PAGE.lookup.items),
          productionPilot ? [] : records(PAGE.lookup.transactions), records(PAGE.lookup.locations), productionPilot ? null : currentUserRecord()
        ]);
        state.requests = requestsRows;
        state.lines = lineRows;
        state.products = productRows.map(item);
        state.transactions = txRows.map(transaction);
        state.locations = locationRows.map(mapLocation);
        state.user = userRecord;
        state.access = accessFor(userRecord);
        state.selected = state.requests.find(row => row.id === preferredId) || state.requests[0] || null;
        const userName = await currentUser();
        const roleLabel = productionPilot ? "Manager workspace" : state.access.canApproveTransfers ? "Approver" : state.access.canFulfillTransfers ? "Warehouse" : "Requester";
        root.querySelector("[data-subtitle]").textContent = `${userName} · ${state.locations[0]?.name || "Inventory"} · ${roleLabel}`;
        renderList();
        renderDetail();
        root.querySelector("[data-new]").disabled = false;
        status(root, "");
      } catch (error) {
        status(root, error.message || "Unable to load transfer requests.", true);
      }
    };
    const requestLines = requestRecord => state.lines.filter(row =>
      connectionId(row, FIELD.requestLine.request) === requestRecord.id ||
      String(raw(row, FIELD.requestLine.request)) === String(raw(requestRecord, FIELD.request.code))
    );
    const renderList = () => {
      root.querySelector("[data-request-list]").innerHTML = state.requests.map(row => {
        const selected = state.selected?.id === row.id ? " is-selected" : "";
        const lines = requestLines(row);
        const needed = raw(row, FIELD.request.needed);
        const metadata = productionPilot ? (needed ? `Needed ${html(dateText(needed))}` : "Open in the transfer workspace") : `${lines.length} ${lines.length === 1 ? "line" : "lines"}${needed ? ` · needed ${html(dateText(needed))}` : ""}`;
        return `<button class="iw-request-item${selected}" data-request-id="${html(row.id)}"><strong>${html(raw(row, FIELD.request.code))} · ${html(raw(row, FIELD.request.source))} → ${html(raw(row, FIELD.request.destination))}</strong><span>${metadata}</span><em class="iw-pill">${html(raw(row, FIELD.request.status) || "Draft")}</em></button>`;
      }).join("") || `<p class="iw-empty">No transfer requests yet.</p>`;
    };
    const renderDetail = () => {
      const panel = root.querySelector("[data-detail]");
      const row = state.selected;
      if (!row) { panel.innerHTML = `<div class="iw-empty">Create the first transfer request.</div>`; return; }
      if (productionPilot) {
        panel.innerHTML = `<p class="iw-workflow-message">Select Edit for ${html(raw(row, FIELD.request.code))} in the transfer workspace to see its items and make a decision.</p>`;
        return;
      }
      const lines = requestLines(row);
      const requestStatus = String(raw(row, FIELD.request.status) || "Submitted");
      const isSubmitted = requestStatus.toLowerCase() === "submitted";
      const isApproved = requestStatus.toLowerCase() === "approved";
      const shortage = lines.some(line => numeric(raw(line, FIELD.requestLine.available)) < numeric(raw(line, FIELD.requestLine.requested)));
      const decisionActions = !productionPilot && isSubmitted && state.access.canApproveTransfers
        ? `<div class="iw-actions iw-decision-actions"><button data-reject>Decline</button><button data-approve class="iw-success-button">Approve</button></div>`
        : "";
      const fulfillAction = !productionPilot && isApproved && state.access.canFulfillTransfers
        ? `<button data-fulfill class="iw-success-button iw-full-button">Process Approved Transfer</button>`
        : "";
      const addLineAction = !productionPilot && isSubmitted
        ? `<button data-line class="iw-secondary-full">Add Item</button>`
        : "";
      const workflowMessage = requestStatus === "Fulfilled"
        ? "This request has been processed and posted to the inventory ledger."
        : requestStatus === "Rejected"
          ? `Declined${raw(row, FIELD.request.rejection) ? ` — ${html(raw(row, FIELD.request.rejection))}` : "."}`
          : isApproved
            ? "Approved and ready for warehouse processing."
            : !state.access.canApproveTransfers
              ? "Awaiting approval by a manager."
              : "Review the items and current source availability before approving.";
      panel.innerHTML = `<p class="iw-section-label">${html(raw(row, FIELD.request.code))} — lines</p>
        <div class="iw-request-lines">${lines.map(line => {
          const requested = numeric(raw(line, FIELD.requestLine.requested));
          const available = numeric(raw(line, FIELD.requestLine.available));
          const codeValue = raw(line, FIELD.requestLine.sku) || raw(line, FIELD.requestLine.supplierSku) || "-";
          return `<div class="iw-request-line"><span><strong>${html(raw(line, FIELD.requestLine.name))}</strong><small>Item code ${html(codeValue)} · avail ${number.format(available)}</small></span><b aria-label="Quantity requested">${number.format(requested)}</b></div>`;
        }).join("") || `<p class="iw-empty">No items have been added.</p>`}</div>
        <div class="iw-request-alert" ${shortage ? "" : "hidden"}>One or more requested quantities exceed the saved source-availability snapshot. Live stock is checked again before approval and processing.</div>
        <p class="iw-workflow-message">${workflowMessage}</p>
        ${decisionActions}${fulfillAction}${addLineAction}`;
      panel.querySelector("[data-line]")?.addEventListener("click", openLine);
      panel.querySelector("[data-approve]")?.addEventListener("click", () => changeStatus("Approved"));
      panel.querySelector("[data-reject]")?.addEventListener("click", () => changeStatus("Rejected"));
      panel.querySelector("[data-fulfill]")?.addEventListener("click", fulfillRequest);
    };
    const liveAvailability = lines => {
      const sourceName = raw(state.selected, FIELD.request.source);
      const requestedByProduct = new Map();
      for (const line of lines) {
        const product = findProduct(state.products, raw(line, FIELD.requestLine.sku) || raw(line, FIELD.requestLine.supplierSku));
        if (!product) throw new Error(`The item on line ${raw(line, FIELD.requestLine.code) || line.id} is no longer available in the Price List.`);
        const key = product.sku || product.supplierSku || product.id;
        const entry = requestedByProduct.get(key) || { product, requested: 0 };
        entry.requested += numeric(raw(line, FIELD.requestLine.requested));
        requestedByProduct.set(key, entry);
      }
      for (const entry of requestedByProduct.values()) {
        const available = balancesFor(entry.product, state.transactions, state.locations).locations
          .find(locationRow => locationRow.name === sourceName)?.onHand || 0;
        if (entry.requested > available) {
          throw new Error(`${entry.product.name} requests ${number.format(entry.requested)}, but only ${number.format(available)} is currently available at ${sourceName}.`);
        }
      }
    };
    const changeStatus = async nextStatus => {
      if (!PAGE.transfers.editRequest) return status(root, "Approval controls are awaiting the secured edit view configuration.", true);
      try {
        const currentStatus = String(raw(state.selected, FIELD.request.status) || "Submitted");
        if (currentStatus !== "Submitted") throw new Error(`Only submitted requests can be ${nextStatus === "Approved" ? "approved" : "declined"}.`);
        if (!state.access.canApproveTransfers) throw new Error("Only a Manager or Administrator can approve or decline transfer requests.");
        const lines = requestLines(state.selected);
        if (nextStatus === "Approved") {
          if (!lines.length) throw new Error("Add at least one item before approving this request.");
          liveAvailability(lines);
        }
        const user = await currentUser();
        const body = { [FIELD.request.status]: nextStatus };
        if (nextStatus === "Approved") {
          body[FIELD.request.approvedBy] = user;
          body[FIELD.request.approvalDate] = knackDate();
        } else {
          const reason = prompt("Reason for declining this request:");
          if (reason === null) return;
          if (!reason.trim()) throw new Error("A decline reason is required.");
          body[FIELD.request.rejection] = reason.trim();
        }
        await update(PAGE.transfers.editRequest, state.selected.id, body);
        await reload(state.selected.id);
      } catch (error) { status(root, error.message, true); }
    };
    async function fulfillRequest() {
      const button = root.querySelector("[data-fulfill]");
      try {
        if (!state.access.canFulfillTransfers) throw new Error("Only authorized warehouse or manager users can process approved transfers.");
        if (String(raw(state.selected, FIELD.request.status)) !== "Approved") throw new Error("This request must be approved before it can be processed.");
        const lines = requestLines(state.selected);
        if (!lines.length) throw new Error("This approved request has no items to process.");
        liveAvailability(lines);
        const requestCode = String(raw(state.selected, FIELD.request.code) || "");
        const sourceId = connectionId(state.selected, FIELD.request.source);
        const destinationId = connectionId(state.selected, FIELD.request.destination);
        if (!sourceId || !destinationId || sourceId === destinationId) throw new Error("This request does not have two valid transfer locations.");
        button.disabled = true;
        status(root, "Processing approved transfer...");
        const userName = await currentUser();
        const groupedLines = new Map();
        for (const line of lines) {
          const lineSku = String(raw(line, FIELD.requestLine.sku) || raw(line, FIELD.requestLine.supplierSku) || "").trim();
          const product = findProduct(state.products, lineSku);
          const key = product.sku || product.supplierSku || product.id;
          const group = groupedLines.get(key) || { product, quantity: 0 };
          group.quantity += numeric(raw(line, FIELD.requestLine.requested));
          groupedLines.set(key, group);
        }
        for (const { product, quantity } of groupedLines.values()) {
          const alreadyPosted = state.transactions.some(tx =>
            String(tx.reference || "") === requestCode &&
            String(tx.type || "").toLowerCase().includes("transfer") &&
            matches(tx, product)
          );
          if (alreadyPosted) continue;
          const transactionCode = productionPilot ? transferPostingCode(state.selected.id, product.id) : code("TRF");
          const body = {
            [FIELD.transaction.code]: transactionCode,
            [FIELD.transaction.number]: Number(String(Date.now()).slice(-9)),
            [FIELD.transaction.itemCode]: product.barcode || product.supplierSku || product.sku,
            [FIELD.transaction.source]: sourceId,
            [FIELD.transaction.destination]: destinationId,
            [FIELD.transaction.type]: "Inventory Transfer",
            [FIELD.transaction.quantity]: quantity,
            [FIELD.transaction.cost]: product.cost,
            [FIELD.transaction.date]: knackDate(),
            [FIELD.transaction.reference]: requestCode,
            [FIELD.transaction.sku]: product.sku,
            [FIELD.transaction.notes]: `Approved transfer request ${requestCode}; processed by ${userName}`
          };
          if (state.user?.id) body[FIELD.transaction.user] = state.user.id;
          await create(PAGE.scanner.addTransaction, body);
          state.transactions.push(transaction({ id: transactionCode, ...body }));
        }
        await update(PAGE.transfers.editRequest, state.selected.id, {
          [FIELD.request.status]: "Fulfilled",
          [FIELD.request.fulfilledDate]: knackDate()
        });
        await reload(state.selected.id);
        status(root, `${requestCode} was processed and posted to the inventory ledger.`);
      } catch (error) {
        status(root, error.message || "Unable to process this transfer request.", true);
      } finally {
        if (button?.isConnected) button.disabled = false;
      }
    }
    const openLine = () => {
      const prefill = new URLSearchParams(location.search).get("sku") || "";
      const options = state.products.map(product => `<option value="${html(product.sku || product.supplierSku)}">${html(product.name)} — ${html(product.sku || product.supplierSku)}</option>`).join("");
      const dialog = modal(root, "Add transfer item", `<label>Item<select data-item><option value="">Select an item</option>${options}</select></label><label>Requested quantity<input data-qty type="number" min="0.01" step="0.01" value="1"></label>`, `<button value="cancel">Cancel</button><button type="button" data-save class="iw-primary">Add item</button>`);
      dialog.querySelector("[data-item]").value = prefill;
      dialog.querySelector("[data-save]").addEventListener("click", async () => {
        const product = findProduct(state.products, dialog.querySelector("[data-item]").value);
        const qty = numeric(dialog.querySelector("[data-qty]").value);
        if (!product || qty <= 0) return;
        const sourceName = raw(state.selected, FIELD.request.source);
        const available = balancesFor(product, state.transactions, state.locations).locations.find(row => row.name === sourceName)?.onHand || 0;
        try {
          await create(PAGE.transfers.addLine, {
            [FIELD.requestLine.code]: code("TRL"),
            [FIELD.requestLine.request]: state.selected.id,
            [FIELD.requestLine.sku]: product.sku,
            [FIELD.requestLine.supplierSku]: product.supplierSku,
            [FIELD.requestLine.name]: product.name,
            [FIELD.requestLine.requested]: qty,
            [FIELD.requestLine.available]: available,
            [FIELD.requestLine.fulfilled]: 0
          });
          dialog.close();
          await reload(state.selected.id);
        } catch (error) { status(root, error.message, true); }
      });
    };
    root.addEventListener("click", event => {
      const button = event.target.closest("[data-request-id]");
      if (!button) return;
      state.selected = state.requests.find(row => row.id === button.dataset.requestId);
      renderList();
      renderDetail();
    });
    root.querySelector("[data-refresh]")?.addEventListener("click", () => reload(state.selected?.id));
    root.querySelector("[data-new]").addEventListener("click", () => {
      const options = selectOptions(state.locations);
      const dialog = modal(root, "New transfer request", `<div class="iw-form-grid"><label>Source location<select data-source><option value="">Select</option>${options}</select></label><label>Destination location<select data-destination><option value="">Select</option>${options}</select></label><label>Needed by<input data-needed type="datetime-local"></label><label class="iw-span-2">Notes<textarea data-notes></textarea></label></div>`, `<button value="cancel">Cancel</button><button type="button" data-save class="iw-primary">Create request</button>`);
      dialog.querySelector("[data-save]").addEventListener("click", async () => {
        const source = dialog.querySelector("[data-source]").value;
        const destination = dialog.querySelector("[data-destination]").value;
        if (!source || !destination || source === destination) return status(root, "Choose two different locations.", true);
        try {
          const body = {
            [FIELD.request.code]: code("TR"),
            [FIELD.request.source]: source,
            [FIELD.request.destination]: destination,
            [FIELD.request.needed]: knackDate(dialog.querySelector("[data-needed]").value || new Date()),
            [FIELD.request.notes]: dialog.querySelector("[data-notes]").value
          };
          if (!productionPilot) {
            body[FIELD.request.status] = "Submitted";
            body[FIELD.request.requestedBy] = await currentUser();
            body[FIELD.request.requestedDate] = knackDate();
          }
          const save = dialog.querySelector("[data-save]");
          save.disabled = true;
          let created;
          try { created = await create(PAGE.transfers.addRequest, body); }
          finally { save.disabled = false; }
          dialog.close();
          await reload(created.record?.id || created.id);
        } catch (error) { status(root, error.message, true); }
      });
    });
    await reload();
  }

  async function mountCounts(host) {
    host.innerHTML = base("Inventory Count", "COUNT UI", "", "counts");
    const root = host.querySelector(".iw-shell");
    if (productionPilot) wirePilotNav(root, host, "counts");
    wireRefresh(root, () => mountCounts(host));
    root.querySelector("[data-main]").innerHTML = `<section data-session><div class="iw-empty">Start a new count to begin scanning.</div></section><button data-new class="iw-primary iw-full-button">Start New Count</button>`;
    const state = { counts: [], lines: [], products: [], transactions: [], locations: [], selected: null };
    let countReady = !productionPilot;
    if (productionPilot) root.querySelector("[data-new]").disabled = true;
    const reload = async preferredId => {
      status(root, "Loading live count sheets...");
      try {
        const [countRows, lineRows, productRows, txRows, locationRows] = await Promise.all([
          records(PAGE.counts.counts), records(PAGE.counts.lines), productionPilot ? [] : records(PAGE.lookup.items),
          productionPilot ? [] : records(PAGE.lookup.transactions), records(PAGE.lookup.locations)
        ]);
        state.counts = countRows;
        state.lines = lineRows;
        state.products = productRows.map(item);
        state.transactions = txRows.map(transaction);
        state.locations = locationRows.map(mapLocation);
        state.selected = state.counts.find(row => row.id === preferredId) ||
          state.counts.find(row => /draft|progress/i.test(String(raw(row, FIELD.count.status)))) ||
          null;
        const selectedLocation = state.selected ? raw(state.selected, FIELD.count.location) : state.locations[0]?.name;
        root.querySelector("[data-subtitle]").textContent = `${raw(state.selected, FIELD.count.code) || "New count"} · ${selectedLocation || "Inventory"} · ${raw(state.selected, FIELD.count.status) || "Ready"}`;
        renderCounts();
        renderSession();
        countReady = true;
        root.querySelector("[data-new]").disabled = false;
        status(root, "");
      } catch (error) { status(root, error.message, true); }
    };
    const linesFor = countRecord => state.lines.filter(row =>
      isCountLineFor(row, countRecord) ||
      (!productionPilot && String(raw(row, FIELD.countLine.count)) === String(raw(countRecord, FIELD.count.code)))
    );
    const renderCounts = () => {
      const target = root.querySelector("[data-counts]");
      if (target) target.innerHTML = state.counts.slice().reverse().map(row => `<tr><td>${html(raw(row, FIELD.count.code))}</td><td>${html(raw(row, FIELD.count.location))}</td><td>${html(raw(row, FIELD.count.scope))}</td><td><span class="iw-pill">${html(raw(row, FIELD.count.status) || "Draft")}</span></td><td>${html(dateText(raw(row, FIELD.count.startedDate)))}</td><td><button data-open-count="${row.id}">Open</button></td></tr>`).join("");
    };
    const renderSession = () => {
      if (productionPilot) {
        const panel = root.querySelector("[data-session]");
        const selected = state.selected;
        const lines = selected ? linesFor(selected) : [];
        const review = selected ? `<p class="iw-section-label">Count sheet (${lines.length} lines)</p><div class="iw-count-lines">${lines.map(line => `<div><span><strong>${html(raw(line, FIELD.countLine.name))}</strong><small>Item code ${html(raw(line, FIELD.countLine.sku) || raw(line, FIELD.countLine.supplierSku) || "—")}</small></span><b>${number.format(numeric(raw(line, FIELD.countLine.counted)))}</b></div>`).join("") || '<p class="iw-empty">No lines recorded for this count.</p>'}</div>` : "";
        const manage = `<p class="iw-note">To record items or submit a draft, open the Manager workspace and select Edit on its row under Inventory Counts.</p><p><a href="${pilotCountWorkspace}">Open count workspace</a></p>`;
        panel.innerHTML = `${selected ? `<article class="iw-compact-product"><strong>${html(raw(selected, FIELD.count.code))}</strong><span>${html(raw(selected, FIELD.count.location))} · ${html(raw(selected, FIELD.count.status))}</span></article>` : ""}${review}<div class="iw-request-list">${state.counts.map(row => `<button type="button" class="iw-request-item" data-open-count="${html(row.id)}"><strong>${html(raw(row, FIELD.count.code))}</strong><span>${html(raw(row, FIELD.count.location))} · ${html(raw(row, FIELD.count.status))}</span></button>`).join("") || '<p class="iw-empty">No counts yet.</p>'}</div>${manage}`;
        return;
      }
      const panel = root.querySelector("[data-session]");
      const countRecord = state.selected;
      const countStatus = String(raw(countRecord, FIELD.count.status) || "");
      const editable = /draft|progress|started/i.test(countStatus);
      root.querySelector("[data-new]").hidden = Boolean(countRecord && editable);
      if (!countRecord) { panel.innerHTML = `<div class="iw-empty">Start a new count to begin scanning.</div>`; return; }
      const blind = String(raw(countRecord, FIELD.count.blind)).toLowerCase() !== "false";
      const lines = linesFor(countRecord);
      const lastLine = lines[lines.length - 1];
      const scanControls = editable ? `<label>Scan product<div class="iw-scan-control"><input data-scan placeholder="Scan item code"><button data-add><span aria-hidden="true">▤</span> Scan</button></div></label>` : "";
      const latestCount = editable ? `<article class="iw-compact-product"><strong>${html(lastLine ? raw(lastLine, FIELD.countLine.name) : "Scan a product to count")}</strong><span>${lastLine ? `Item code ${html(raw(lastLine, FIELD.countLine.sku) || raw(lastLine, FIELD.countLine.supplierSku) || "-")}` : "The item will load here"}</span></article>
        <p class="iw-section-label">Counted qty</p><div class="iw-counted-control"><span>${lastLine ? number.format(numeric(raw(lastLine, FIELD.countLine.counted))) : "0"}</span><b>− &nbsp; +</b></div>` : `<p class="iw-workflow-message">This ${html(countStatus.toLowerCase() || "closed")} count is read-only. Start a new count to record additional quantities.</p>`;
      const editActions = editable ? `<button data-next class="iw-success-button iw-full-button">Add Line & Scan Next</button><button data-submit class="iw-primary iw-full-button">Submit for Approval</button>` : "";
      panel.innerHTML = `<div class="iw-field-stack"><label>Location<div class="iw-select-display">${html(raw(countRecord, FIELD.count.location))}</div></label><label>Scope<div class="iw-select-display">${html(raw(countRecord, FIELD.count.scope) || "All Items")}</div></label>${scanControls}</div>
        ${latestCount}
        <p class="iw-note">${blind ? "Blind count is on — system quantity is hidden from the counter." : "System quantity is visible for this count."}</p>
        <p class="iw-section-label">Count sheet (${lines.length} lines)</p>
        <div class="iw-count-lines">${lines.slice(-8).map(line => `<div><span><strong>${html(raw(line, FIELD.countLine.name))}</strong><small>Item code ${html(raw(line, FIELD.countLine.sku) || raw(line, FIELD.countLine.supplierSku) || "-")}</small></span><b>${number.format(numeric(raw(line, FIELD.countLine.counted)))}</b></div>`).join("") || `<p class="iw-empty">Scan the first item.</p>`}</div>
        ${editActions}`;
      if (!editable) return;
      const openLine = () => {
        const product = findProduct(state.products, panel.querySelector("[data-scan]").value);
        if (!product) return status(root, "No live Price List item matched that scan.", true);
        const dialog = modal(root, product.name, `<p class="iw-muted">${html(product.sku || product.supplierSku)}</p><label>Counted quantity<input data-qty type="number" min="0" step="0.01" value="1"></label>`, `<button value="cancel">Cancel</button><button type="button" data-save class="iw-primary">Save line</button>`);
        dialog.querySelector("[data-save]").addEventListener("click", async () => {
          const qty = numeric(dialog.querySelector("[data-qty]").value);
          const locationName = raw(countRecord, FIELD.count.location);
          const system = balancesFor(product, state.transactions, state.locations).locations.find(row => row.name === locationName)?.onHand || 0;
          try {
            await create(PAGE.counts.addLine, {
              [FIELD.countLine.code]: code("CL"),
              [FIELD.countLine.count]: countRecord.id,
              [FIELD.countLine.sku]: product.sku,
              [FIELD.countLine.supplierSku]: product.supplierSku,
              [FIELD.countLine.name]: product.name,
              [FIELD.countLine.counted]: qty,
              [FIELD.countLine.system]: system,
              [FIELD.countLine.variance]: qty - system,
              [FIELD.countLine.scannedAt]: knackDate()
            });
            dialog.close();
            await reload(countRecord.id);
            root.querySelector("[data-scan]")?.focus();
          } catch (error) { status(root, error.message, true); }
        });
      };
      panel.querySelector("[data-add]").addEventListener("click", openLine);
      panel.querySelector("[data-next]").addEventListener("click", () => panel.querySelector("[data-scan]").focus());
      panel.querySelector("[data-scan]").addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); openLine(); } });
      panel.querySelector("[data-submit]").addEventListener("click", async () => {
        if (!lines.length) return status(root, "Add at least one count line before submitting.", true);
        if (!PAGE.counts.editCount) return status(root, "Submission is awaiting the secured edit view configuration.", true);
        try {
          const user = await currentUser();
          await update(PAGE.counts.editCount, countRecord.id, {
            [FIELD.count.status]: "Submitted",
            [FIELD.count.submittedBy]: user,
            [FIELD.count.submittedDate]: knackDate()
          });
          await reload(countRecord.id);
        } catch (error) { status(root, error.message, true); }
      });
    };
    root.addEventListener("click", event => {
      const button = event.target.closest("[data-open-count]");
      if (!button) return;
      state.selected = state.counts.find(row => row.id === button.dataset.openCount);
      renderSession();
    });
    root.querySelector("[data-refresh]")?.addEventListener("click", () => reload(state.selected?.id));
    root.querySelector("[data-new]").addEventListener("click", () => {
      if (!countReady) return;
      const places = productionPilot ? state.locations.filter(row => String(row.status).toLowerCase() === "active" && String(row.type).toLowerCase() !== "staging") : state.locations;
      const dialog = modal(root, "Start inventory count", `<div class="iw-form-grid"><label>Location<select data-location><option value="">Select</option>${selectOptions(places)}</select></label><label>Scope<select data-scope><option>All Items</option><option>Category</option><option>Selected Items</option></select></label><label class="iw-span-2">Scope details<input data-details placeholder="Optional category or item notes"></label><label class="iw-check"><input data-blind type="checkbox" checked> Blind count</label></div><p data-count-error role="alert"></p>`, `<button value="cancel">Cancel</button><button type="button" data-save class="iw-primary">Start count</button>`);
      const draftCode = productionPilot ? `COUNT-${crypto.randomUUID()}` : code("COUNT");
      const save = dialog.querySelector("[data-save]"), errorBox = dialog.querySelector("[data-count-error]");
      dialog.querySelector("[data-save]").addEventListener("click", async () => {
        const locationId = dialog.querySelector("[data-location]").value;
        if (!places.some(place => place.id === locationId)) { errorBox.textContent = "Choose a location."; return; }
        save.disabled = true;
        errorBox.textContent = "";
        try {
          const body = {
            [FIELD.count.code]: draftCode,
            [FIELD.count.location]: locationId,
            [FIELD.count.scope]: dialog.querySelector("[data-scope]").value,
            [FIELD.count.details]: dialog.querySelector("[data-details]").value,
            [FIELD.count.blind]: dialog.querySelector("[data-blind]").checked
          };
          if (!productionPilot) Object.assign(body, { [FIELD.count.status]: "Draft", [FIELD.count.startedBy]: await currentUser(), [FIELD.count.startedDate]: knackDate() });
          const created = await create(PAGE.counts.addCount, body);
          dialog.close();
          await reload(created.record?.id || created.id);
        } catch (error) { errorBox.textContent = error.message; }
        finally { save.disabled = false; }
      });
    });
    await reload();
  }

  const CODE128_PATTERNS = [
    "212222", "222122", "222221", "121223", "121322", "131222", "122213", "122312",
    "132212", "221213", "221312", "231212", "112232", "122132", "122231", "113222",
    "123122", "123221", "223211", "221132", "221231", "213212", "223112", "312131",
    "311222", "321122", "321221", "312212", "322112", "322211", "212123", "212321",
    "232121", "111323", "131123", "131321", "112313", "132113", "132311", "211313",
    "231113", "231311", "112133", "112331", "132131", "113123", "113321", "133121",
    "313121", "211331", "231131", "213113", "213311", "213131", "311123", "311321",
    "331121", "312113", "312311", "332111", "314111", "221411", "431111", "111224",
    "111422", "121124", "121421", "141122", "141221", "112214", "112412", "122114",
    "122411", "142112", "142211", "241211", "221114", "413111", "241112", "134111",
    "111242", "121142", "121241", "114212", "124112", "124211", "411212", "421112",
    "421211", "212141", "214121", "412121", "111143", "111341", "131141", "114113",
    "114311", "411113", "411311", "113141", "114131", "311141", "411131", "211412",
    "211214", "211232", "2331112"
  ];

  function code128Svg(value) {
    const readable = String(value || "").trim();
    const values = [...readable].map(character => {
      const code = character.charCodeAt(0);
      return code >= 32 && code <= 126 ? code - 32 : 31;
    });
    const startCode = 104;
    const checksum = (startCode + values.reduce((sum, code, index) => sum + code * (index + 1), 0)) % 103;
    const encoded = [startCode, ...values, checksum, 106];
    const moduleWidth = 2;
    const quiet = 20;
    const height = 62;
    let x = quiet;
    const bars = [];
    for (const code of encoded) {
      const pattern = CODE128_PATTERNS[code];
      [...pattern].forEach((modules, index) => {
        const width = Number(modules) * moduleWidth;
        if (index % 2 === 0) bars.push(`<rect x="${x}" y="0" width="${width}" height="${height}" fill="#000"/>`);
        x += width;
      });
    }
    const width = x + quiet;
    return `<svg class="iw-barcode" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" shape-rendering="crispEdges" role="img" aria-label="Code 128 barcode ${html(readable)}" xmlns="http://www.w3.org/2000/svg">${bars.join("")}</svg>`;
  }

  function labelMarkup(product) {
    const code = product.barcode || product.supplierSku || product.sku;
    const price = product.price == null ? "Price unavailable" : money.format(product.price);
    const supplierLine = product.supplierItemCode
      ? `<span class="iw-label-sku iw-label-supplier">Supplier item code: ${html(product.supplierItemCode)}</span>`
      : "";
    return `<div class="iw-label-heading"><strong>${html(product.name)}</strong><em>${html(price)}</em></div><span class="iw-label-sku">${html(product.sku || product.supplierSku)}</span>${supplierLine}${code128Svg(code)}<b>${html(code)}</b>`;
  }

  function isIOSPrintDevice(userAgent = globalThis.navigator?.userAgent || "") {
    return /iPad|iPhone|iPod/i.test(userAgent) || (/Macintosh/i.test(userAgent) && (globalThis.navigator?.maxTouchPoints || 0) > 1);
  }

  function printHelpText() {
    return isIOSPrintDevice()
      ? "Bluetooth setup does not add the Zebra ZD421 to iPhone AirPrint. The Print button opens iOS printing; use a compatible print service or download a Zebra file if the printer is absent."
      : "Choose the installed Zebra ZD421 and 3 × 2 inch media at 100% scale, or save as PDF. On Android, enable Zebra Print and connect by USB, network, or Bluetooth Classic (not setup-only Bluetooth LE).";
  }

  function zplText(value, limit = 64) {
    const ascii = String(value ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\x20-\x7e]/g, "?").slice(0, limit);
    return [...ascii].map(char => `_${char.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`).join("");
  }

  function zebraLabelFile(entries, dpi = 300) {
    if (![203, 300].includes(Number(dpi))) throw new Error("Choose 203 or 300 dpi.");
    const scale = Number(dpi) / 300;
    const dot = value => Math.round(value * scale);
    const formats = [];
    for (const entry of entries) {
      const product = entry.product;
      const barcode = String(product.barcode || product.supplierSku || product.sku || "").trim();
      if (!/^[\x20-\x7e]{1,30}$/.test(barcode) || /[\^~>]/.test(barcode)) {
        throw new Error(`Item ${product.sku || product.name || "unknown"} needs a printable barcode of at most 30 characters (no ^, ~, or >).`);
      }
      if (Number(dpi) === 203 && barcode.length > 20) {
        throw new Error(`Item ${product.sku || product.name || "unknown"} has a barcode too long for a scannable 3 × 2 label at 203 dpi.`);
      }
      const copies = Math.floor(Number(entry.quantity));
      if (!Number.isSafeInteger(copies) || copies < 1 || copies > 999) throw new Error("Each label quantity must be between 1 and 999.");
      const name = zplText(product.name, 21);
      const sku = zplText(product.sku || product.supplierSku, 34);
      const price = zplText(product.price == null ? "Price unavailable" : money.format(product.price), 24);
      let supplierLine = "";
      if (product.supplierItemCode) {
        const line = `Supplier item code: ${product.supplierItemCode}`;
        const width = Math.min(20, 800 / line.length);
        if (width < 10) throw new Error("The supplier item code is too long for the 3 × 2 Zebra label.");
        supplierLine = `^FO${dot(30)},${dot(134)}^A0N,${dot(25)},${dot(width)}^FH_^FD${zplText(line, line.length)}^FS\n`;
      }
      // Exact 3 x 2 inches; positions scale for the printer's installed printhead resolution.
      formats.push(`^XA\n^PW${Number(dpi) * 3}\n^LL${Number(dpi) * 2}\n^LH0,0\n^CI0\n` +
        `^FO${dot(30)},${dot(26)}^A0N,${dot(36)},${dot(28)}^FH_^FD${name}^FS\n` +
        `^FO${dot(660)},${dot(26)}^A0N,${dot(40)},${dot(30)}^FH_^FD${price}^FS\n` +
        `^FO${dot(30)},${dot(100)}^A0N,${dot(28)},${dot(23)}^FH_^FD${sku}^FS\n` +
        supplierLine +
        `^BY2,2,${dot(265)}\n^FO${dot(75)},${dot(175)}^BCN,${dot(265)},Y,N,N^FD${barcode}^FS\n` +
        `^PQ${copies},0,0,N\n^XZ`);
    }
    return formats.join("\n") + "\n";
  }

  function downloadZebraLabels(entries, dpi) {
    const file = new Blob([zebraLabelFile(entries, dpi)], { type: "application/octet-stream" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `inventory-labels-3x2-${dpi}dpi.zpl`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function labelSheetMarkup(entries) {
    return entries.flatMap(entry =>
      Array.from({ length: Math.max(1, Math.floor(entry.quantity)) }, () =>
        `<section class="iw-print-label">${labelMarkup(entry.product)}</section>`
      )
    ).join("");
  }

  function printLabels(entries) {
    document.getElementById("iw-print-sheet")?.remove();
    const sheet = document.createElement("div");
    sheet.id = "iw-print-sheet";
    sheet.className = "iw-print-sheet";
    sheet.innerHTML = labelSheetMarkup(entries);
    document.body.appendChild(sheet);
    document.body.classList.add("iw-printing");
    const cleanup = () => {
      sheet.remove();
      document.body.classList.remove("iw-printing");
    };
    window.addEventListener("afterprint", cleanup, { once: true });
    try {
      // Print the current page directly from the tap: no popup or asynchronous API work.
      window.print();
    } catch (error) {
      cleanup();
      throw error;
    }
  }

  function buildPilotPrintAttempt(entry) {
    const f = pilotPrintAudit;
    const product = entry.product;
    return {
      [f.code]: `PRINT-${crypto.randomUUID()}`, [f.sourceType]: "Vase Inventory List", [f.source]: product.id,
      [f.sku]: product.sku, [f.supplierSku]: product.supplierSku,
      [f.supplierItemCode]: product.supplierItemCode, [f.name]: product.name,
      [f.quantity]: Number(entry.quantity), [f.size]: LABEL_SIZE, [f.printer]: LABEL_PRINTER,
      [f.reprint]: entry.reprint === true
    };
  }

  function validPilotPrintAttempt(body) {
    const f = pilotPrintAudit;
    const fields = Object.values(f);
    return !!body && Object.keys(body).length === fields.length && fields.every(key => Object.hasOwn(body, key)) &&
      typeof body[f.code] === "string" && /^PRINT-[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(body[f.code]) &&
      body[f.sourceType] === "Vase Inventory List" && typeof body[f.source] === "string" && /^[a-f0-9]{24}$/i.test(body[f.source]) &&
      [f.sku, f.supplierSku, f.supplierItemCode, f.name].every(key => typeof body[key] === "string" && body[key].length <= 255) &&
      !!body[f.name].trim() && Number.isSafeInteger(body[f.quantity]) && body[f.quantity] >= 1 && body[f.quantity] <= 999 &&
      body[f.size] === LABEL_SIZE && body[f.printer] === LABEL_PRINTER && typeof body[f.reprint] === "boolean";
  }

  // Native printing needs the original tap. Never await a log or retry a possibly saved attempt.
  function printThenAudit(entries, auditView, onAuditError, post = create) {
    printLabels(entries);
    if (!auditView) return;
    void Promise.resolve().then(async () => {
      const records = entries.map(buildPilotPrintAttempt);
      if (!records.every(validPilotPrintAttempt)) throw new Error("Invalid print audit metadata.");
      for (const body of records) await post(auditView, body);
    }).catch(onAuditError);
  }

  async function mountLabels(host) {
    host.innerHTML = base("Print Labels", "LABEL UI", "", "labels");
    const root = host.querySelector(".iw-shell");
    if (productionPilot) wirePilotNav(root, host, "labels");
    wireRefresh(root, () => mountLabels(host));
    root.querySelector("[data-main]").innerHTML = `<div class="iw-field-stack"><label>Source<select data-source><option value="Price List">From Price List</option><option value="Receiving Transaction">From Receiving Transaction</option></select></label><label>Scan or search product<div class="iw-scan-control"><input data-search placeholder="Scan item code"><button data-add><span aria-hidden="true">▤</span> Scan</button></div></label></div><p class="iw-section-label">Print queue</p><section class="iw-compact-panel"><div data-queue></div><div class="iw-balance-total"><span>Total labels</span><strong data-total-labels>0</strong></div></section><button data-clear hidden>Clear queue</button><div class="iw-label-settings"><div class="iw-fixed-setting"><span>Label size</span><strong>${LABEL_SIZE}</strong></div><div class="iw-fixed-setting"><span>Printer</span><strong>${LABEL_PRINTER}</strong></div></div><p class="iw-section-label">Preview</p><div class="iw-label-preview" data-preview><span>Barcode preview</span></div><button data-print class="iw-success-button iw-full-button">Print Labels</button><button data-download-zpl type="button" class="iw-download-button iw-full-button">Download Zebra file (optional)</button><details class="iw-zebra-file"><summary>Download settings</summary><label>Printer resolution <select data-zpl-dpi><option value="300">300 dpi</option><option value="203">203 dpi</option></select></label><small>The separate .zpl file is for Zebra utilities; downloading it does not print. Use the resolution on the printer configuration label.</small></details><p class="iw-note">${printHelpText()} Print attempts are logged; printing never changes inventory.</p>`;
    status(root, "Loading live label sources...");
    if (productionPilot) {
      const printHelp = root.querySelector("[data-main] > .iw-note:last-child");
      if (printHelp) printHelp.textContent = `${printHelpText()} Printing never changes inventory.`;
    }
    const loadingControls = ["[data-search]", "[data-add]", "[data-print]", "[data-download-zpl]"].map(selector => root.querySelector(selector));
    loadingControls.forEach(control => { control.disabled = true; });
    if (productionPilot) {
      root.querySelector("[data-source]").innerHTML = '<option value="Vase Inventory List">Vase Inventory List</option>';
      root.querySelector("[data-preview]").insertAdjacentHTML("beforebegin", '<p class="iw-note" data-catalog-quantity hidden></p>');
      root.querySelector(".iw-note").textContent = "ORFT1 pilot · Search the live vase catalog by code or name. Choose 3 × 2 inch media in your print dialog.";
    }
    try {
      const [itemRows, priceRows, txRows, locationRows] = productionPilot ? [await records(PAGE.labels.items), [], [], []] : await Promise.all([
        records(PAGE.labels.items), records(PAGE.labels.prices), records(PAGE.labels.transactions), records(PAGE.lookup.locations)
      ]);
      const pricesById = new Map(priceRows.map(row => [row.id, row]));
      const state = {
        products: itemRows.map(row => item({ ...(pricesById.get(row.id) || {}), ...row })),
        transactions: txRows.map(transaction),
        queue: []
      };
      const userName = await currentUser();
      const activeLocations = locationRows.map(mapLocation);
      root.querySelector("[data-subtitle]").textContent = `${userName} · ${activeLocations[0]?.name || "Inventory"}`;
      const updatePrintSummary = () => {
        const total = state.queue.reduce((sum, entry) => sum + Math.max(1, Math.floor(entry.quantity)), 0);
        root.querySelector("[data-total-labels]").textContent = number.format(total);
        root.querySelector("[data-print]").textContent = total ? `Print ${number.format(total)} ${total === 1 ? "Label" : "Labels"}` : "Print Labels";
      };
      const renderQueue = () => {
        const queue = root.querySelector("[data-queue]");
        queue.innerHTML = state.queue.map((entry, index) => `<div class="iw-queue-row"><span><strong>${html(entry.product.name)}</strong><small>Item code ${html(entry.product.sku || entry.product.supplierSku)}</small></span><input aria-label="Quantity for ${html(entry.product.name)}" data-qty-index="${index}" type="number" min="1" value="${entry.quantity}"><button data-remove="${index}" aria-label="Remove ${html(entry.product.name)}">×</button></div>`).join("") || `<p class="iw-empty">Scan an item to build the print queue.</p>`;
        root.querySelector("[data-clear]").hidden = !state.queue.length;
        updatePrintSummary();
        root.querySelector("[data-preview]").innerHTML = state.queue[0] ? labelMarkup(state.queue[0].product) : `<span>Barcode preview</span>`;
        if (productionPilot) {
          const totals = root.querySelector("[data-catalog-quantity]");
          const product = state.queue[0]?.product;
          totals.hidden = !product;
          totals.textContent = product ? `Recorded quantity for ${product.sku}: ${product.catalogQuantity == null ? "unavailable" : number.format(product.catalogQuantity)} · Location unspecified` : "";
        }
      };
      const addProduct = product => {
        if (!product) return status(root, "No live Price List item matched that search.", true);
        const existing = state.queue.find(entry => entry.product.id === product.id);
        if (existing) existing.quantity += 1; else state.queue.push({ product, quantity: 1, reprint: false });
        renderQueue();
        root.querySelector("[data-search]").value = "";
        status(root, "");
      };
      const search = () => {
        const query = root.querySelector("[data-search]").value;
        if (productionPilot) {
          const matches = findPilotMatches(state.products, query);
          if (matches.length < 2) return addProduct(matches[0]);
          status(root, "");
          const choices = matches.map((product, index) =>
            `<option value="${index}">${html([product.name, product.sku, product.supplierItemCode ? `Supplier ${product.supplierItemCode}` : "No supplier code", product.price == null ? "No price" : money.format(product.price), `Record ${index + 1}`].filter(Boolean).join(" · "))}</option>`
          ).join("");
          const dialog = modal(root, "Choose the item to print", `<label>Matching products<select data-label-match><option value="">Select a product</option>${choices}</select></label>`, `<button value="cancel">Cancel</button><button type="button" class="iw-primary" data-label-choose disabled>Add to queue</button>`);
          const selection = dialog.querySelector("[data-label-match]");
          const confirm = dialog.querySelector("[data-label-choose]");
          selection.addEventListener("change", () => { confirm.disabled = selection.value === ""; });
          confirm.addEventListener("click", () => {
            if (selection.value === "") return;
            const match = matches[Number(selection.value)];
            if (!match) return;
            dialog.close();
            addProduct(match);
          });
          return;
        }
        if (root.querySelector("[data-source]").value === "Receiving Transaction") {
          const tx = state.transactions.find(row => String(row.reference).toLowerCase() === query.toLowerCase() || row.itemCode.toLowerCase() === query.toLowerCase());
          return addProduct(tx && findProduct(state.products, tx.sku || tx.itemCode));
        }
        addProduct(findProduct(state.products, query));
      };
      root.querySelector("[data-add]").addEventListener("click", search);
      root.querySelector("[data-search]").addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); search(); } });
      root.querySelector("[data-clear]").addEventListener("click", () => { state.queue = []; renderQueue(); });
      root.querySelector("[data-queue]").addEventListener("input", event => {
        if (event.target.dataset.qtyIndex != null) {
          state.queue[Number(event.target.dataset.qtyIndex)].quantity = Math.max(1, numeric(event.target.value));
          updatePrintSummary();
        }
      });
      root.querySelector("[data-queue]").addEventListener("click", event => {
        const button = event.target.closest("[data-remove]");
        if (!button) return;
        state.queue.splice(Number(button.dataset.remove), 1);
        renderQueue();
      });
      root.querySelector("[data-print]").addEventListener("click", async () => {
        if (!state.queue.length) return status(root, "Add at least one item to the print queue.", true);
        const entries = state.queue.map(entry => ({ ...entry, product: entry.product }));
        if (entries.some(entry => !Number.isSafeInteger(Number(entry.quantity)) || Number(entry.quantity) < 1 || Number(entry.quantity) > 999)) {
          return status(root, "Each label quantity must be between 1 and 999.", true);
        }
        status(root, "");
        try {
          if (productionPilot) {
            printThenAudit(entries, pilotPrintAuditView, () => status(root, "Print dialog was requested, but the attempt log could not be saved.", true));
            if (pilotPrintAuditView) state.queue.forEach(entry => { entry.reprint = true; });
            return;
          }
          printLabels(entries);
        }
        catch (error) { return status(root, `Unable to open printing: ${error.message}`, true); }
        try {
          const user = await currentUser();
          for (const entry of entries) {
            await create(PAGE.labels.addLog, {
              [FIELD.label.code]: code("PRINT"),
              [FIELD.label.sourceType]: root.querySelector("[data-source]").value,
              [FIELD.label.source]: entry.product.sku || entry.product.supplierSku,
              [FIELD.label.sku]: entry.product.sku,
              [FIELD.label.supplierSku]: entry.product.supplierSku,
              [FIELD.label.name]: entry.product.name,
              [FIELD.label.quantity]: entry.quantity,
              [FIELD.label.size]: LABEL_SIZE,
              [FIELD.label.printer]: LABEL_PRINTER,
              [FIELD.label.printedBy]: user,
              [FIELD.label.printedAt]: knackDate(),
              [FIELD.label.reprint]: entry.reprint
            });
          }
          state.queue.forEach(entry => { entry.reprint = true; });
        } catch (error) {
          status(root, `Print dialog was requested, but the print-attempt log failed: ${error.message}`, true);
        }
      });
      root.querySelector("[data-download-zpl]").addEventListener("click", () => {
        if (!state.queue.length) return status(root, "Add at least one item to the print queue.", true);
        try {
          const dpi = Number(root.querySelector("[data-zpl-dpi]").value);
          downloadZebraLabels(state.queue, dpi);
          status(root, "");
        } catch (error) { status(root, error.message, true); }
      });
      renderQueue();
      loadingControls.forEach(control => { control.disabled = false; });
      status(root, "");
    } catch (error) { status(root, error.message || "Unable to load label sources.", true); }
  }

  async function mountScanner(host, pilotScreen = "menu") {
    const params = new URLSearchParams(location.search);
    const screen = productionPilot ? pilotScreen : params.get("screen") || "menu";
    const transactionScreens = {
      receive: {
        eyebrow: "RECEIVE TRANSACTION", title: "Receive Stock", subtitle: "Warehouse Staff",
        type: "Receiving Transaction", prefix: "RCV", locationLabel: "Location (receive into)",
        quantityLabel: "Quantity received", extraLabel: "Reference # (PO)", extraPlaceholder: "Optional — PO / invoice",
        saveLabel: "✓ Save Receive", direction: "in", displayType: "Receive", autoLocation: "Source = none"
      },
      transfer: {
        eyebrow: "TRANSFER TRANSACTION", title: "Transfer Out", subtitle: "Warehouse Staff",
        type: "Inventory Transfer", prefix: "TRF", quantityLabel: "Quantity to transfer",
        saveLabel: "✓ Save Transfer", direction: "transfer", displayType: "Transfer", autoLocation: "Ref = request #"
      },
      usage: {
        eyebrow: "DEDUCT TRANSACTION", title: "Record Usage", subtitle: "Florist · Flower Shop",
        type: "Order Usage", prefix: "USE", locationLabel: "Location (used from)",
        quantityLabel: "Quantity used", extraLabel: "Order number", extraPlaceholder: "e.g. SO-10482",
        saveLabel: "✓ Save Usage", direction: "out", extraRequired: true, displayType: "Deduct", autoLocation: "Dest = none"
      },
      damage: {
        eyebrow: "DAMAGE TRANSACTION", title: "Report Damage", subtitle: "Warehouse / Store Staff",
        type: "Damage", prefix: "DMG", locationLabel: "Location (written off from)",
        quantityLabel: "Quantity damaged", extraLabel: "Damaged reason", extraPlaceholder: "Why was it damaged?",
        saveLabel: "✓ Save Damage", direction: "out", extraRequired: true, extraToNotes: true,
        displayType: "Damage", autoLocation: "Dest = none"
      },
      adjust: {
        eyebrow: "ADJUSTMENT TRANSACTION", title: "Adjust Inventory", subtitle: "Manager only",
        type: "Cycle Count Adjustment", prefix: "ADJ", locationLabel: "Location (correcting)",
        quantityLabel: "Adjustment (+/−)", extraLabel: "Reason", extraPlaceholder: "Reason for correction",
        saveLabel: "✓ Save Adjustment", direction: "adjust", extraRequired: true, extraToNotes: true,
        displayType: "Adjustment", autoLocation: "Dest = none"
      }
    };
    const config = transactionScreens[screen];
    host.innerHTML = config
      ? base(config.title, config.eyebrow, "", "scanner")
      : base("Main Menu", "MENU UI", "", "scanner-menu");
    const root = host.querySelector(".iw-shell");
    if (productionPilot) wirePilotNav(root, host, "scanner");
    wireRefresh(root, () => mountScanner(host, pilotScreen));
    status(root, "Loading scanner...");
    try {
      const userRecord = productionPilot ? null : await currentUserRecord();
      const roles = roleNames(userRecord);
      const isManager = roles.some(role => /general manager|manager/i.test(role));
      const isDev = roles.some(role => /\bdev\b/i.test(role));
      const isInventorist = roles.some(role => /inventorist/i.test(role));
      const isSales = roles.some(role => /sales|florist/i.test(role));
      const [itemRows, txRows, locationRows] = await Promise.all([
        productionPilot && !config ? [] : records(PAGE.lookup.items),
        productionPilot && !config ? [] : records(PAGE.lookup.transactions),
        records(PAGE.lookup.locations)
      ]);
      const state = {
        products: itemRows.map(item),
        transactions: txRows.map(transaction),
        locations: locationRows.map(mapLocation),
        selected: null
      };
      const userName = productionPilot ? await currentUser() : userRecord?.name || userRecord?.email || userRecord?.values?.name || userRecord?.values?.email || "Current user";
      const defaultLocation = state.locations[0]?.name || "Inventory";

      if (!config) {
        root.querySelector("[data-subtitle]").textContent = `${userName} · ${defaultLocation}`;
        root.querySelector("[data-main]").innerHTML = `<div class="iw-main-menu">
          <button data-new-transaction class="iw-menu-card iw-menu-card-primary"><span class="iw-menu-icon">＋</span><span><strong>New Transaction</strong><small>Receive · Transfer · Usage · Damage · Adjust</small></span></button>
          <button data-route="/jong/ft-dev/inventory-lookup" class="iw-menu-card"><span class="iw-menu-icon">⌕</span><span><strong>Inventory Lookup</strong><small>Scan / search on-hand by location</small></span></button>
          <button data-route="/jong/ft-dev/transfer-requests" class="iw-menu-card"><span class="iw-menu-icon">⇄</span><span><strong>Transfer Requests</strong><small>${productionPilot ? "Request · review · approve" : "Create · approve · fulfill"}</small></span></button>
          <button data-route="/jong/ft-dev/inventory-count" class="iw-menu-card"><span class="iw-menu-icon">▤</span><span><strong>Inventory Count</strong><small>${productionPilot ? "Manager draft pilot" : "Start or continue a cycle count"}</small></span></button>
          <button data-route="/jong/ft-dev/print-labels" class="iw-menu-card"><span class="iw-menu-icon">◇</span><span><strong>Print Labels</strong><small>Print / reprint barcode labels</small></span></button>
          ${productionPilot ? "" : '<button data-route="/jong/ft-dev/manager-analytics" class="iw-menu-card" data-reports><span class="iw-menu-icon">▥</span><span><strong>Reports &amp; Dashboard</strong><small>Role-based dashboard &amp; reports</small></span></button>'}
        </div>`;
        const allowed = {
          receive: isManager || isInventorist || isDev || !roles.length,
          transfer: isManager || isInventorist || isDev || !roles.length,
          usage: isManager || isSales || isDev || !roles.length,
          damage: isManager || isInventorist || isSales || isDev || !roles.length,
          adjust: isManager || isDev || !roles.length
        };
        const reports = root.querySelector("[data-reports]");
        if (reports) reports.hidden = !(isManager || isDev || !roles.length);
        root.querySelector("[data-main]").addEventListener("click", event => {
          const route = event.target.closest("[data-route]")?.dataset.route;
          if (!route) return;
          if (!productionPilot) { location.href = route; return; }
          if (route.endsWith("/inventory-lookup")) openPilotRoute(host, "lookup");
          if (route.endsWith("/print-labels")) openPilotRoute(host, "labels");
          if (route.endsWith("/transfer-requests")) openPilotRoute(host, "transfers");
          if (route.endsWith("/inventory-count")) openPilotRoute(host, "counts");
        });
        root.querySelector("[data-new-transaction]").addEventListener("click", () => {
          const options = [
            ["receive", "Receive Stock", "Add inventory received at a location"],
            ["transfer", "Transfer Out", productionPilot ? "Request or review a move between locations" : "Move inventory between locations"],
            ["usage", "Record Usage", "Deduct inventory used on an order"],
            ["damage", "Report Damage", "Write off damaged inventory"],
            ["adjust", "Adjust Inventory", "Correct the recorded quantity"]
          ].filter(([key]) => productionPilot || allowed[key]).map(([key, label, description]) =>
            `<button type="button" data-open-transaction="${key}"><strong>${label}</strong><span>${description}</span></button>`
          ).join("");
          const dialog = modal(root, "New Transaction", `<div class="iw-transaction-menu">${options}</div>`, `<button value="cancel">Close</button>`);
          dialog.querySelectorAll("[data-open-transaction]").forEach(button => {
            button.addEventListener("click", () => {
              if (productionPilot) {
                dialog.close();
                const transaction = button.dataset.openTransaction;
                if (transaction === "transfer") openPilotRoute(host, "transfers");
                else openPilotRoute(host, "scanner", transaction);
              } else {
                location.href = `/jong/ft-dev/scanner-menu?screen=${encodeURIComponent(button.dataset.openTransaction)}`;
              }
            });
          });
        });
        status(root, "");
        return;
      }

      root.querySelector("[data-subtitle]").textContent = config.subtitle;
      const locationOptions = selectOptions(state.locations);
      const extraField = config.extraLabel
        ? `<label>${config.extraLabel}${config.extraRequired ? `<em>Required</em>` : `<em class="iw-optional">Optional</em>`}<input data-extra placeholder="${html(config.extraPlaceholder)}"></label>`
        : "";
      const substitutionField = screen === "usage"
        ? `<label>Substituted for<em class="iw-optional">Optional</em><input data-substitution-search list="iw-substitution-products" autocomplete="off" placeholder="Scan or search the product required by the recipe"><small class="iw-field-help">Leave blank for normal usage. Stock is deducted only from the product used above.</small><datalist id="iw-substitution-products">${state.products.map(product => {
            const identifier = product.barcode || product.supplierSku || product.sku || product.name;
            const description = [product.name, product.sku].filter(Boolean).join(" · ");
            return `<option value="${html(identifier)}">${html(description)}</option>`;
          }).join("")}</datalist></label>`
        : "";
      const locationFields = config.direction === "transfer"
        ? `<label>Source location<em>Required</em><select data-source><option value="">Select location</option>${locationOptions}</select></label><label>Destination location<em>Required</em><select data-destination><option value="">Select store</option>${locationOptions}</select></label>`
        : `<label>${config.locationLabel}<em>Required</em><select data-location><option value="">Select location</option>${locationOptions}</select></label>`;
      root.querySelector("[data-main]").innerHTML = `<div class="iw-transaction-form">
        ${locationFields}
        <label>Product<em>Required</em><div class="iw-product-scan"><button data-product-find class="iw-product-scan-icon" type="button" aria-label="Scan product"><span aria-hidden="true">▮║▮</span></button><input data-product-search autocomplete="off" placeholder="Scan product barcode"></div></label>
        <article class="iw-scanned-product"><strong data-product-name>— product loads on scan —</strong><span>SKU: <b data-product-code>—</b></span><span>On hand: <b data-product-on-hand>—</b></span></article>
        <label>${config.quantityLabel}<em>Required</em><input data-quantity class="iw-large-quantity" type="number" step="${config.direction === "adjust" ? "1" : "1"}" ${config.direction === "adjust" ? "" : "min=\"1\""} value="0"></label>
        ${extraField}
        ${substitutionField}
        ${productionPilot ? '<p class="iw-note">Preview only. Stock posting is not enabled in ORFT1.</p><button type="button" data-scanner-back>Back to Scanner Menu</button>' : ""}
        <button data-save-transaction class="iw-success-button iw-full-button" ${productionPilot ? "disabled" : ""}>${config.saveLabel}</button>
        ${productionPilot ? "" : `<div class="iw-auto-fields"><strong>Set automatically — not on screen</strong><span>Type = ${html(config.displayType || config.type)}</span><span>${html(config.autoLocation)}</span><span>Unit Cost = product cost</span><span>Date = now</span><span>Employee = me</span><span>No. = ${config.prefix}-####</span></div>`}
      </div>`;
      const sourceControl = root.querySelector("[data-source]") || root.querySelector("[data-location]");
      const receiveButton = root.querySelector("[data-save-transaction]");
      const pilotAdjustment = productionPilot && screen === "adjust";
      const pilotDeduction = productionPilot && (screen === "usage" || screen === "damage");
      const pilotPosting = productionPilot && (screen === "receive" || pilotAdjustment || pilotDeduction);
      let canReceive = false;
      let pendingReceipt = null;
      if (pilotPosting) {
        try {
          await records(PAGE.transfers.requests);
          canReceive = true;
          receiveButton.disabled = false;
          root.querySelector(".iw-note").textContent = pilotDeduction ? "Manager pilot: this transaction deducts stock from the location you select." : pilotAdjustment ? "Manager pilot: adjustments change stock at the location you select." : "Receipts add stock at the destination you select.";
        } catch {
          root.querySelector(".iw-note").textContent = "This transaction is available to Managers in this pilot.";
        }
        if (sourceControl) sourceControl.value = "";
      }
      root.querySelector("[data-scanner-back]")?.addEventListener("click", () => openPilotRoute(host, "scanner"));
      const destinationControl = root.querySelector("[data-destination]");
      const prefillLocation = params.get("location");
      if (prefillLocation) {
        const match = state.locations.find(row => row.name === prefillLocation || row.id === prefillLocation);
        if (match && sourceControl) sourceControl.value = match.id;
      } else if (sourceControl && state.locations[0] && !pilotPosting) {
        sourceControl.value = state.locations[0].id;
      }
      const onHand = () => {
        if (!state.selected) return 0;
        const locationId = sourceControl?.value;
        const locationRow = state.locations.find(row => row.id === locationId);
        return balancesFor(state.selected, state.transactions, state.locations).locations
          .find(row => row.name === locationRow?.name)?.onHand || 0;
      };
      const showOnHand = () => {
        const value = productionPilot && state.selected
          ? pilotStockBalance(state.selected, state.transactions, state.locations, sourceControl?.value)
          : onHand();
        root.querySelector("[data-product-on-hand]").textContent = value == null ? "—" : number.format(value);
      };
      const clearPilotProduct = () => {
        state.selected = null;
        root.querySelector("[data-product-name]").textContent = "— product loads on scan —";
        root.querySelector("[data-product-code]").textContent = "—";
        root.querySelector("[data-product-on-hand]").textContent = "—";
      };
      const renderProduct = product => {
        state.selected = null;
        if (!product) return status(root, productionPilot ? "No Vase Inventory List item matched that scan." : "No live Price List item matched that scan.", true);
        state.selected = product;
        root.querySelector("[data-product-name]").textContent = product.name;
        root.querySelector("[data-product-code]").textContent = product.sku || product.supplierSku || product.barcode || "-";
        showOnHand();
        status(root, "");
      };
      const findScannedProduct = () => {
        state.selected = null;
        try {
          const query = root.querySelector("[data-product-search]").value;
          if (!productionPilot) return renderProduct(findProduct(state.products, query));
          clearPilotProduct();
          const matches = findPilotMatches(state.products, query);
          if (!matches.length) return renderProduct(null);
          const eligible = matches.map(product => uniquePilotStockItem(product, state.products));
          if (!eligible.some(Boolean)) return status(root, "This code matches catalog records without a unique OR item code. Stock was not selected. Use a unique OR item code for a different item, or have the catalog owner resolve this code.", true);
          if (matches.length === 1) return renderProduct(matches[0]);
          status(root, "");
          const choices = matches.map((product, i) => `<option value="${i}" ${eligible[i] ? "" : "disabled"}>${html([product.name, product.sku, product.supplierItemCode && `Supplier ${product.supplierItemCode}`, !eligible[i] && "Shared or missing OR item code"].filter(Boolean).join(" · "))}</option>`).join("");
          const dialog = modal(root, "Choose the stock item", `<label>Matching products<select data-stock-match><option value="">Select a product</option>${choices}</select></label>`, `<button value="cancel">Cancel</button><button type="button" class="iw-primary" data-stock-choose disabled>Use item</button>`);
          const select = dialog.querySelector("[data-stock-match]");
          const choose = dialog.querySelector("[data-stock-choose]");
          select.addEventListener("change", () => { choose.disabled = select.value === "" || !eligible[Number(select.value)]; });
          choose.addEventListener("click", () => {
            if (choose.disabled) return;
            dialog.close();
            renderProduct(matches[Number(select.value)]);
          });
        } catch (error) { status(root, error.message, true); }
      };
      root.querySelector("[data-product-find]").addEventListener("click", findScannedProduct);
      root.querySelector("[data-product-search]").addEventListener("input", () => {
        if (productionPilot) { clearPilotProduct(); status(root, ""); } else state.selected = null;
      });
      root.querySelector("[data-product-search]").addEventListener("keydown", event => {
        if (event.key === "Enter") {
          event.preventDefault();
          findScannedProduct();
        }
      });
      sourceControl?.addEventListener("change", () => {
        if (state.selected) showOnHand();
      });
      const prefillSku = params.get("sku");
      if (prefillSku) {
        root.querySelector("[data-product-search]").value = prefillSku;
        if (productionPilot) findScannedProduct(); else renderProduct(findProduct(state.products, prefillSku));
      }
      if (params.get("qty")) root.querySelector("[data-quantity]").value = params.get("qty");
      if (params.get("reference") && root.querySelector("[data-extra]")) root.querySelector("[data-extra]").value = params.get("reference");

      root.querySelector("[data-save-transaction]").addEventListener("click", async () => {
        if (productionPilot) {
          if (!canReceive || !pilotPosting || receiveButton.disabled) return;
          const product = state.selected;
          const quantity = Number(root.querySelector("[data-quantity]").value);
          const destination = sourceControl?.value;
          if (!uniquePilotStockItem(product, state.products)) return status(root, "Scan a product with a unique OR item code.", true);
          const place = state.locations.find(row => row.id === destination && String(row.status).toLowerCase() === "active" && String(row.type).toLowerCase() !== "staging");
          if (!place) return status(root, pilotDeduction ? "Select an active source location." : pilotAdjustment ? "Select an active adjustment location." : "Select an active receiving location.", true);
          if (!Number.isSafeInteger(quantity) || (pilotAdjustment ? quantity === 0 : quantity <= 0)) return status(root, pilotAdjustment ? "Enter a non-zero whole adjustment." : "Enter a positive whole quantity.", true);
          const k = FIELD.transaction;
          const reference = root.querySelector("[data-extra]").value.trim();
          if (pilotAdjustment && !reference) return status(root, "Enter an adjustment reason.", true);
          if (pilotDeduction && !reference) return status(root, screen === "damage" ? "Enter a damage reason." : "Enter the order number.", true);
          const fields = { [k.itemCode]: product.barcode || product.sku, [k.sku]: product.sku, [k.quantity]: quantity, [pilotDeduction ? k.source : k.destination]: destination, [k.reference]: reference };
          const substitution = root.querySelector("[data-substitution-search]")?.value.trim();
          if (substitution && screen === "usage") {
            const candidates = findPilotMatches(state.products, substitution);
            if (candidates.length !== 1 || !candidates[0].sku) return status(root, "Enter a unique OR item code for the substituted item.", true);
            if (candidates[0].id === product.id) return status(root, "Choose a substituted item different from the used item.", true);
            fields[k.notes] = `Substituted for ${candidates[0].sku} — ${candidates[0].name}`;
          }
          const fingerprint = JSON.stringify(fields);
          if (pendingReceipt && pendingReceipt.fingerprint !== fingerprint) return status(root, "The prior transaction may have saved. Check the ledger before changing its details.", true);
          receiveButton.disabled = true;
          status(root, "Saving transaction…");
          try {
            if ((pilotDeduction || (pilotAdjustment && quantity < 0)) && !pendingReceipt) {
              const ledger = (await records(PAGE.labels.ledger)).map(transaction);
              const checkedBalance = balancesFor(product, ledger, [place]);
              if (checkedBalance.unresolvedLocations) throw new Error("Stock cannot be verified: this item's ledger contains a movement without a valid location connection.");
              const available = checkedBalance.locations[0].onHand;
              if (available < Math.abs(quantity)) throw new Error(`Only ${number.format(available)} is on hand at ${place.name}.`);
            }
            pendingReceipt ||= { fingerprint, code: `${config.prefix}-${crypto.randomUUID()}` };
            const endpoint = pilotAdjustment ? PAGE.adjusting : pilotDeduction ? PAGE[screen] : PAGE.receiving;
            await create(endpoint, { ...fields, [k.code]: pendingReceipt.code });
            pendingReceipt = null;
            root.querySelector("[data-quantity]").value = "0";
            state.selected = null;
            root.querySelector("[data-product-search]").value = "";
            for (const key of ["name", "code", "on-hand"]) root.querySelector(`[data-product-${key}]`).textContent = "—";
            status(root, "Transaction saved. Refresh to see updated on-hand stock.");
          } catch (error) {
            status(root, pendingReceipt ? `${error.message} Check the ledger before starting a different transaction.` : error.message, true);
          } finally { receiveButton.disabled = false; }
          return;
        }
        if (!state.selected) return status(root, "Scan a valid product first.", true);
        const quantity = numeric(root.querySelector("[data-quantity]").value);
        if (!quantity || (config.direction !== "adjust" && quantity < 0)) return status(root, "Enter a valid non-zero quantity.", true);
        if (config.direction === "adjust" && roles.length && !(isManager || isDev)) {
          return status(root, "Inventory adjustments require a Manager role.", true);
        }
        const sourceId = config.direction === "in" ? "" : sourceControl?.value;
        const destinationId = config.direction === "in" ? sourceControl?.value : destinationControl?.value || "";
        if (config.direction === "transfer") {
          if (!sourceId || !destinationId || sourceId === destinationId) return status(root, "Choose two different locations.", true);
        } else if (!sourceControl?.value) {
          return status(root, "Choose a location.", true);
        }
        const available = onHand();
        if (["out", "transfer"].includes(config.direction) && Math.abs(quantity) > available) {
          return status(root, `Only ${number.format(available)} is available at the selected source.`, true);
        }
        const extra = root.querySelector("[data-extra]")?.value.trim() || "";
        if (config.extraRequired && !extra) return status(root, `${config.extraLabel} is required.`, true);
        const substitutionQuery = root.querySelector("[data-substitution-search]")?.value.trim() || "";
        const substitutedProduct = substitutionQuery ? findProduct(state.products, substitutionQuery) : null;
        if (substitutionQuery && !substitutedProduct) return status(root, "Select a valid product that was substituted.", true);
        if (substitutedProduct?.id === state.selected.id) return status(root, "The used product and substituted product must be different.", true);
        const transactionCode = code(config.prefix);
        const body = {
          [FIELD.transaction.code]: transactionCode,
          [FIELD.transaction.number]: Number(String(Date.now()).slice(-9)),
          [FIELD.transaction.itemCode]: state.selected.barcode || state.selected.supplierSku || state.selected.sku,
          [FIELD.transaction.type]: config.type,
          [FIELD.transaction.quantity]: quantity,
          [FIELD.transaction.cost]: state.selected.cost,
          [FIELD.transaction.date]: knackDate(),
          [FIELD.transaction.sku]: state.selected.sku
        };
        if (sourceId) body[FIELD.transaction.source] = sourceId;
        if (destinationId) body[FIELD.transaction.destination] = destinationId;
        if (extra && !config.extraToNotes) body[FIELD.transaction.reference] = extra;
        if (extra && config.extraToNotes) body[FIELD.transaction.notes] = extra;
        if (substitutedProduct?.id) body[FIELD.transaction.substitutedFor] = substitutedProduct.id;
        if (userRecord?.id) body[FIELD.transaction.user] = userRecord.id;
        try {
          root.querySelector("[data-save-transaction]").disabled = true;
          await create(PAGE.scanner.addTransaction, body);
          status(root, `${transactionCode} saved successfully.`);
          root.querySelector("[data-product-search]").value = "";
          root.querySelector("[data-quantity]").value = "0";
          if (root.querySelector("[data-extra]")) root.querySelector("[data-extra]").value = "";
          if (root.querySelector("[data-substitution-search]")) root.querySelector("[data-substitution-search]").value = "";
          state.selected = null;
          root.querySelector("[data-product-name]").textContent = "— product loads on scan —";
          root.querySelector("[data-product-code]").textContent = "—";
          root.querySelector("[data-product-on-hand]").textContent = "—";
          root.querySelector("[data-product-search]").focus();
        } catch (error) {
          status(root, error.message || "Unable to save this transaction.", true);
        } finally {
          root.querySelector("[data-save-transaction]").disabled = false;
        }
      });
      status(root, "");
    } catch (error) {
      status(root, error.message || "Unable to load the scanner.", true);
    }
  }

  function mount(name) {
    const config = PAGE[name];
    if (!config.host) return;
    if (productionPilot && globalThis.location.pathname.replace(/\/$/, "") !== pilotPath) return;
    if (!document.getElementById(config.scene)) return;
    const host = document.getElementById(config.host);
    if (!host || host.querySelector(".iw-shell")) return;
    if (productionPilot) { renderPilotRoute(host); return; }
    ({ lookup: mountLookup, transfers: mountTransfers, counts: mountCounts, labels: mountLabels, scanner: mountScanner })[name](host);
  }
  function register() {
    if (productionPilot) globalThis.addEventListener("popstate", () => {
      if (location.pathname.replace(/\/$/, "") !== pilotPath) return;
      const host = document.getElementById(PAGE.labels.host);
      if (host) renderPilotRoute(host);
    });
    Object.entries(PAGE).forEach(([name, config]) => {
      if (!config.host) return;
      globalThis.Knack?.on?.(`page:render:${config.scene}`, () => mount(name));
      globalThis.Knack?.on?.(`view:render:${config.host}`, () => mount(name));
      mount(name);
    });
  }
  const hidden = Object.values(PAGE).flatMap(config => config.hidden.map(key => productionPilot ? `#${config.scene} #${key}` : `#${key}`)).join(",");
  const style = document.createElement("style");
  style.textContent = `${hidden}{display:none!important}`;
  document.head.appendChild(style);
  if (globalThis.Knack?.ready) globalThis.Knack.ready().then(register);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", register, { once: true });
  else register();
})();
