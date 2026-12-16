window.GF = window.GF || {};

(function (GF) {
  const MAX_LOADOUT = 8;
  const FALLBACK_STARTERS = ["shardlings", "wisp", "herald", "basalt"];

  const FALLBACK = [
    { id: "shardlings", name: "Shardlings", cost: 2, pack: 3, price: 0, starter: true, blurb: "Three fast bits" },
    { id: "wisp", name: "Wisp", cost: 3, pack: 1, price: 0, starter: true, blurb: "Floats and fires" },
    { id: "herald", name: "Herald", cost: 4, pack: 1, price: 0, starter: true, blurb: "Leaps, draws fire" },
    { id: "basalt", name: "Basalt", cost: 5, pack: 1, price: 0, starter: true, blurb: "Slow stone wall" },
    { id: "cinderMotes", name: "Cinder Motes", cost: 2, pack: 5, price: 30, starter: false, blurb: "Fast specks, very low HP" },
    { id: "glassLances", name: "Glass Lances", cost: 3, pack: 2, price: 36, starter: false, blurb: "Long melee reach, low HP" },
    { id: "kilnWhelp", name: "Kiln Whelp", cost: 3, pack: 1, price: 40, starter: false, blurb: "Burn shot" },
    { id: "shelfMite", name: "Shelf Mite", cost: 2, pack: 4, price: 34, starter: false, blurb: "Cheap shelf leaper" },
    { id: "mirrorAcolyte", name: "Mirror Acolyte", cost: 4, pack: 1, price: 48, starter: false, blurb: "Reflects melee" },
    { id: "choirBell", name: "Choir Bell", cost: 4, pack: 1, price: 52, starter: false, blurb: "Slow aura" },
    { id: "emberNurse", name: "Ember Nurse", cost: 4, pack: 1, price: 56, starter: false, blurb: "Heals an ally" },
    { id: "faultMiner", name: "Fault Miner", cost: 3, pack: 1, price: 44, starter: false, blurb: "Drops ember on death" },
    { id: "copperRam", name: "Copper Ram", cost: 5, pack: 1, price: 60, starter: false, blurb: "Heavy first hit, then slow" },
    { id: "prismSnare", name: "Prism Snare", cost: 4, pack: 1, price: 58, starter: false, blurb: "Ranged slow, low damage" },
    { id: "ashColossus", name: "Ash Colossus", cost: 7, pack: 1, price: 80, starter: false, blurb: "Huge HP, very slow, heavy hits" },
    { id: "galeWisp", name: "Gale Wisp", cost: 3, pack: 1, price: 46, starter: false, blurb: "Fast floater, low shot damage" },
    { id: "graveChorus", name: "Grave Chorus", cost: 5, pack: 1, price: 64, starter: false, blurb: "Spawns 3 Cinder Motes on death" },
    { id: "crownThief", name: "Crown Thief", cost: 4, pack: 2, price: 70, starter: false, blurb: "Runs at towers" },
    { id: "twinShards", name: "Twin Shards", cost: 3, pack: 3, price: 42, starter: false, blurb: "Faster when a twin is adjacent" },
  ];

  const ARMORY_CSS = [
    ".armory, .armory * { box-sizing: border-box; }",
    ".armory {",
    "  margin-top: 22px;",
    "  padding-top: 16px;",
    "  border-top: 1px solid rgba(255, 177, 90, 0.35);",
    "  color: var(--porcelain, #f3ede4);",
    "  font-family: Palatino, \"Palatino Linotype\", \"Iowan Old Style\", Georgia, serif;",
    "}",
    ".armory h2, .armory h3, .armory p { margin: 0; }",
    ".armory h2 {",
    "  text-align: center;",
    "  font-size: 22px;",
    "  font-weight: 600;",
    "  letter-spacing: 0.16em;",
    "  text-transform: uppercase;",
    "}",
    ".armory-balance {",
    "  margin-top: 8px;",
    "  text-align: center;",
    "  letter-spacing: 0.14em;",
    "  text-transform: uppercase;",
    "  font-size: 13px;",
    "  color: rgba(243, 237, 228, 0.78);",
    "}",
    ".armory-balance-num {",
    "  color: var(--amber, #ffb15a);",
    "  font-size: 22px;",
    "  letter-spacing: 0.06em;",
    "}",
    ".armory-count {",
    "  margin-top: 4px;",
    "  text-align: center;",
    "  color: var(--glass, #2ec4b6);",
    "  letter-spacing: 0.16em;",
    "  text-transform: uppercase;",
    "  font-size: 14px;",
    "}",
    ".armory-count.is-full { color: var(--amber, #ffb15a); }",
    ".armory-count-num { font-weight: 600; }",
    ".armory-hint {",
    "  margin-top: 6px;",
    "  text-align: center;",
    "  font-size: 13px;",
    "  color: rgba(243, 237, 228, 0.72);",
    "}",
    ".armory-notice {",
    "  margin-top: 8px;",
    "  text-align: center;",
    "  color: var(--copper, #c46b45);",
    "  font-size: 13px;",
    "}",
    ".armory-label {",
    "  margin: 18px 0 8px;",
    "  font-size: 12px;",
    "  font-weight: 600;",
    "  letter-spacing: 0.16em;",
    "  text-transform: uppercase;",
    "  color: var(--copper, #c46b45);",
    "}",
    ".armory-grid {",
    "  display: grid;",
    "  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));",
    "  gap: 8px;",
    "  margin: 0;",
    "  padding: 0;",
    "  list-style: none;",
    "}",
    ".armory-card {",
    "  display: flex;",
    "  flex-direction: column;",
    "  gap: 4px;",
    "  min-width: 0;",
    "  padding: 10px 12px 12px;",
    "  color: var(--porcelain, #f3ede4);",
    "  background: rgba(27, 40, 48, 0.92);",
    "  border: 1px solid rgba(243, 237, 228, 0.16);",
    "}",
    ".armory-card.is-equipped {",
    "  border-color: var(--amber, #ffb15a);",
    "  box-shadow: 0 8px 0 rgba(255, 177, 90, 0.12);",
    "}",
    ".armory-head { display: flex; align-items: baseline; gap: 8px; }",
    ".armory-key {",
    "  color: var(--amber, #ffb15a);",
    "  letter-spacing: 0.12em;",
    "  font-size: 13px;",
    "}",
    ".armory-name { flex: 1; min-width: 0; letter-spacing: 0.04em; font-size: 16px; }",
    ".armory-facts {",
    "  display: flex;",
    "  flex-wrap: wrap;",
    "  gap: 4px 12px;",
    "  color: var(--amber, #ffb15a);",
    "  font-size: 12px;",
    "  letter-spacing: 0.08em;",
    "  text-transform: uppercase;",
    "}",
    ".armory-blurb { color: rgba(243, 237, 228, 0.62); font-size: 13px; }",
    ".armory-foot {",
    "  display: flex;",
    "  justify-content: flex-end;",
    "  align-items: center;",
    "  gap: 8px;",
    "  margin-top: auto;",
    "  padding-top: 6px;",
    "}",
    ".armory-price {",
    "  margin-right: auto;",
    "  color: var(--copper, #c46b45);",
    "  letter-spacing: 0.08em;",
    "  text-transform: uppercase;",
    "  font-size: 12px;",
    "}",
    ".armory-flag {",
    "  letter-spacing: 0.14em;",
    "  text-transform: uppercase;",
    "  font-size: 12px;",
    "  color: var(--glass, #2ec4b6);",
    "}",
    ".armory button {",
    "  font: inherit;",
    "  cursor: pointer;",
    "  letter-spacing: 0.08em;",
    "  text-transform: uppercase;",
    "  font-size: 12px;",
    "  padding: 7px 10px;",
    "}",
    ".armory-buy {",
    "  border: 0;",
    "  background: var(--glass, #2ec4b6);",
    "  color: var(--ink, #071012);",
    "}",
    ".armory-buy.is-short { opacity: 0.55; }",
    ".armory-equip {",
    "  border: 1px solid rgba(243, 237, 228, 0.35);",
    "  background: transparent;",
    "  color: var(--porcelain, #f3ede4);",
    "}",
    ".armory-equip[aria-pressed='true'] {",
    "  border-color: var(--amber, #ffb15a);",
    "  background: var(--amber, #ffb15a);",
    "  color: var(--ink, #071012);",
    "}",
    ".armory button:disabled { cursor: not-allowed; opacity: 0.45; }",
    ".armory button:focus-visible {",
    "  outline: 2px solid var(--porcelain, #f3ede4);",
    "  outline-offset: 2px;",
    "}",
  ].join("\n");

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function num(value) {
    if (typeof value !== "number" || !Number.isFinite(value)) return null;
    return value;
  }

  function copyEntry(entry) {
    return {
      id: entry.id,
      name: entry.name,
      cost: entry.cost,
      pack: entry.pack,
      price: entry.price,
      blurb: entry.blurb,
      starter: !!entry.starter,
    };
  }

  function starterIds() {
    const given = GF.STARTER_IDS;
    if (Array.isArray(given) && given.length) {
      const ids = [];
      for (let i = 0; i < given.length; i++) {
        const id = given[i];
        if (typeof id === "string" && id && ids.indexOf(id) === -1) ids.push(id);
      }
      if (ids.length) return ids;
    }
    return FALLBACK_STARTERS.slice();
  }

  function fallbackEntry(id) {
    for (let i = 0; i < FALLBACK.length; i++) {
      if (FALLBACK[i].id === id) return copyEntry(FALLBACK[i]);
    }
    return null;
  }

  function fromRoster(item) {
    if (!item || typeof item !== "object") return null;
    const id = item.id;
    if (typeof id !== "string" || !id) return null;
    const fb = fallbackEntry(id);
    const cost = num(item.cost);
    const pack = num(item.pack);
    let price = num(item.cullet);
    if (price == null) price = num(item.price);
    let name = id;
    if (typeof item.name === "string" && item.name) name = item.name;
    else if (fb) name = fb.name;
    let blurb = "";
    if (typeof item.blurb === "string") blurb = item.blurb;
    else if (fb) blurb = fb.blurb;
    return {
      id: id,
      name: name,
      cost: cost == null ? (fb ? fb.cost : 0) : cost,
      pack: pack == null ? (fb ? fb.pack : null) : pack,
      price: price == null ? (fb ? fb.price : 0) : price,
      blurb: blurb,
      starter: item.starter === true || starterIds().indexOf(id) !== -1,
    };
  }

  function activeRoster() {
    const roster = GF.ROSTER;
    if (!Array.isArray(roster) || !roster.length) return null;
    const list = [];
    for (let i = 0; i < roster.length; i++) {
      const entry = fromRoster(roster[i]);
      if (entry) list.push(entry);
    }
    return list.length ? list : null;
  }

  function fallbackCatalog() {
    const list = [];
    for (let i = 0; i < FALLBACK.length; i++) list.push(copyEntry(FALLBACK[i]));
    return list;
  }

  function catalog() {
    const source = activeRoster() || fallbackCatalog();
    const list = [];
    const seen = Object.create(null);
    for (let i = 0; i < source.length; i++) {
      const entry = source[i];
      if (!entry || !entry.id || seen[entry.id]) continue;
      seen[entry.id] = true;
      list.push(entry);
    }
    return list;
  }

  function entryById(id) {
    if (typeof id !== "string" || !id) return null;
    const list = catalog();
    for (let i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    if (starterIds().indexOf(id) !== -1) return fallbackEntry(id);
    return null;
  }

  function starterIdList() {
    const ids = starterIds();
    const list = catalog();
    for (let i = 0; i < list.length; i++) {
      if (list[i].starter && ids.indexOf(list[i].id) === -1) ids.push(list[i].id);
    }
    return ids;
  }

  function saveKey() {
    return GF.SAVE_KEY || "Glassfault";
  }

  function readRaw() {
    try {
      if (typeof localStorage === "undefined" || !localStorage) return {};
      const raw = localStorage.getItem(saveKey());
      if (!raw) return {};
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object" || Array.isArray(data)) return {};
      return data;
    } catch (err) {
      return {};
    }
  }

  function progressFields(raw) {
    let unlocked = parseInt(raw && raw.unlocked, 10);
    if (!(unlocked >= 1)) unlocked = 1;
    if (unlocked > 10) unlocked = 10;
    const cleared = !!(raw && raw.cleared);
    if (cleared) unlocked = 10;
    return { unlocked: unlocked, cleared: cleared };
  }

  function normalizeCullet(value) {
    const n = typeof value === "number" ? value : parseFloat(value);
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.floor(n);
  }

  function normalizeOwned(value) {
    const owned = starterIdList();
    if (!Array.isArray(value)) return owned;
    for (let i = 0; i < value.length; i++) {
      const id = value[i];
      if (typeof id !== "string" || !id) continue;
      if (owned.indexOf(id) !== -1) continue;
      if (!entryById(id)) continue;
      owned.push(id);
    }
    return owned;
  }

  function defaultLoadout() {
    const ids = starterIdList();
    const loadout = [];
    for (let i = 0; i < ids.length && loadout.length < MAX_LOADOUT; i++) {
      loadout.push(ids[i]);
    }
    return loadout;
  }

  function normalizeLoadout(value, owned) {
    const fallback = defaultLoadout();
    if (!Array.isArray(value) || value.length < 1 || value.length > MAX_LOADOUT) return fallback;
    const seen = Object.create(null);
    const loadout = [];
    for (let i = 0; i < value.length; i++) {
      const id = value[i];
      if (typeof id !== "string" || !id || seen[id] || owned.indexOf(id) === -1) return fallback;
      seen[id] = true;
      loadout.push(id);
    }
    return loadout;
  }

  function readMeta() {
    const raw = readRaw();
    const progress = progressFields(raw);
    const cullet = normalizeCullet(raw.cullet);
    const owned = normalizeOwned(raw.owned);
    const loadout = normalizeLoadout(raw.loadout, owned);
    return {
      unlocked: progress.unlocked,
      cleared: progress.cleared,
      cullet: cullet,
      owned: owned.slice(),
      loadout: loadout.slice(),
    };
  }

  function writeStore(cullet, owned, loadout) {
    const raw = readRaw();
    const next = {};
    const keys = Object.keys(raw);
    for (let i = 0; i < keys.length; i++) next[keys[i]] = raw[keys[i]];
    if (!Object.prototype.hasOwnProperty.call(next, "unlocked")) next.unlocked = 1;
    if (!Object.prototype.hasOwnProperty.call(next, "cleared")) next.cleared = false;
    next.cullet = normalizeCullet(cullet);
    next.owned = owned.slice();
    next.loadout = loadout.slice();
    try {
      if (typeof localStorage === "undefined" || !localStorage) return;
      localStorage.setItem(saveKey(), JSON.stringify(next));
    } catch (err) {
      /* storage unavailable */
    }
  }

  function outcome(ok, reason) {
    return { ok: ok, reason: reason, meta: readMeta() };
  }

  function buyUnit(id) {
    const meta = readMeta();
    const entry = entryById(id);
    if (!entry) return outcome(false, "unknown");
    if (entry.starter) return outcome(false, "starter");
    if (meta.owned.indexOf(entry.id) !== -1) return outcome(false, "owned");
    if (!(entry.price >= 0) || meta.cullet < entry.price) return outcome(false, "poor");
    const owned = meta.owned.slice();
    owned.push(entry.id);
    writeStore(meta.cullet - entry.price, owned, meta.loadout);
    return outcome(true, "");
  }

  function toggleEquip(id) {
    const meta = readMeta();
    const entry = entryById(id);
    if (!entry) return outcome(false, "unknown");
    if (meta.owned.indexOf(entry.id) === -1) return outcome(false, "unowned");
    const loadout = meta.loadout.slice();
    const index = loadout.indexOf(entry.id);
    if (index !== -1) {
      if (loadout.length <= 1) return outcome(false, "last");
      loadout.splice(index, 1);
    } else if (loadout.length >= MAX_LOADOUT) {
      return outcome(false, "full");
    } else {
      loadout.push(entry.id);
    }
    writeStore(meta.cullet, meta.owned, loadout);
    return outcome(true, "");
  }

  function awardCullet(levelIndex) {
    const meta = readMeta();
    const index = parseInt(levelIndex, 10);
    const step = Number.isFinite(index) ? index : 0;
    writeStore(meta.cullet + 8 + step * 6, meta.owned, meta.loadout);
    return readMeta();
  }

  function loadoutCards() {
    const meta = readMeta();
    const cards = [];
    for (let i = 0; i < meta.loadout.length; i++) {
      const entry = entryById(meta.loadout[i]);
      if (!entry) continue;
      cards.push({
        id: entry.id,
        name: entry.name,
        cost: entry.cost,
        blurb: entry.blurb,
      });
    }
    return cards;
  }

  function applyLoadout() {
    GF.CARDS = loadoutCards().slice();
  }

  function reasonText(reason) {
    if (reason === "poor") return "Not enough cullet.";
    if (reason === "full") return "Eight units are already equipped.";
    if (reason === "last") return "Keep at least one unit equipped.";
    if (reason === "owned") return "Already owned.";
    if (reason === "starter") return "Starters are already yours.";
    if (reason === "unowned") return "Not owned yet.";
    if (reason === "unknown") return "Unknown unit.";
    return "";
  }

  function appendFacts(card, entry) {
    const facts = el("p", "armory-facts");
    facts.appendChild(el("span", "armory-ember", entry.cost + " ember"));
    if (typeof entry.pack === "number" && Number.isFinite(entry.pack) && entry.pack >= 1) {
      facts.appendChild(el("span", "armory-pack", "Pack " + entry.pack));
    }
    card.appendChild(facts);
    card.appendChild(el("p", "armory-blurb", entry.blurb || ""));
  }

  function equippedEntries(meta) {
    const entries = [];
    for (let i = 0; i < meta.loadout.length; i++) {
      const entry = entryById(meta.loadout[i]);
      if (entry) entries.push(entry);
    }
    return entries;
  }

  function benchedEntries(meta) {
    const equipped = Object.create(null);
    for (let i = 0; i < meta.loadout.length; i++) equipped[meta.loadout[i]] = true;
    const list = catalog();
    const order = [];
    const seen = Object.create(null);
    for (let i = 0; i < list.length; i++) {
      seen[list[i].id] = true;
      order.push(list[i]);
    }
    for (let i = 0; i < meta.owned.length; i++) {
      if (seen[meta.owned[i]]) continue;
      const entry = entryById(meta.owned[i]);
      if (!entry) continue;
      seen[entry.id] = true;
      order.push(entry);
    }
    const bench = [];
    for (let i = 0; i < order.length; i++) {
      if (equipped[order[i].id]) continue;
      if (meta.owned.indexOf(order[i].id) === -1) continue;
      bench.push(order[i]);
    }
    return bench;
  }

  function shopEntries() {
    const list = catalog();
    const shop = [];
    for (let i = 0; i < list.length; i++) {
      if (!list[i].starter) shop.push(list[i]);
    }
    return shop;
  }

  function focusedAction(parent) {
    if (typeof document === "undefined" || !document.activeElement) return "";
    const prev = parent.querySelector("[data-armory]");
    const active = document.activeElement;
    if (!prev || !active || typeof prev.contains !== "function" || !prev.contains(active)) return "";
    const action = active.getAttribute("data-armory-action") || "";
    if (!/^(equip|buy):[A-Za-z0-9]+$/.test(action)) return "";
    return action;
  }

  function place(parent, section) {
    const nodes = parent.querySelectorAll("[data-armory]");
    if (!nodes.length) {
      parent.appendChild(section);
      return;
    }
    const first = nodes[0];
    if (first.parentNode) first.parentNode.replaceChild(section, first);
    else parent.appendChild(section);
    for (let i = 1; i < nodes.length; i++) {
      if (nodes[i].parentNode) nodes[i].parentNode.removeChild(nodes[i]);
    }
  }

  function unitButton(entry, meta, equipped) {
    const button = el("button", "armory-equip", equipped ? "Equipped" : "Equip");
    button.type = "button";
    button.setAttribute("aria-pressed", equipped ? "true" : "false");
    button.setAttribute("data-armory-action", "equip:" + entry.id);
    const full = meta.loadout.length >= MAX_LOADOUT;
    const last = equipped && meta.loadout.length <= 1;
    if ((!equipped && full) || last) {
      button.disabled = true;
      button.title = last ? "Keep at least one unit equipped." : "Eight units are already equipped.";
    }
    return button;
  }

  function paint(parent, notice) {
    if (!parent || typeof parent.appendChild !== "function") return;
    const host = parent.hasAttribute && parent.hasAttribute("data-armory") ? parent.parentNode : parent;
    if (!host || typeof host.appendChild !== "function") return;
    const meta = readMeta();
    const restore = focusedAction(host);
    const section = el("section", "armory");
    section.setAttribute("data-armory", "");
    const style = document.createElement("style");
    style.textContent = ARMORY_CSS;
    section.appendChild(style);
    section.appendChild(el("h2", "", "Armory"));

    const balance = el("p", "armory-balance");
    balance.appendChild(el("span", "armory-balance-label", "Cullet"));
    balance.appendChild(document.createTextNode(" "));
    balance.appendChild(el("span", "armory-balance-num", String(meta.cullet)));
    section.appendChild(balance);

    const count = el("p", "armory-count");
    if (meta.loadout.length >= MAX_LOADOUT) count.classList.add("is-full");
    count.appendChild(el("strong", "armory-count-num", String(meta.loadout.length)));
    count.appendChild(document.createTextNode(" equipped"));
    section.appendChild(count);
    section.appendChild(el("p", "armory-hint", "Equip up to 8 units. Keys 1\u20138 in a match."));
    if (notice) {
      const note = el("p", "armory-notice", notice);
      note.setAttribute("role", "status");
      section.appendChild(note);
    }

    section.appendChild(el("h3", "armory-label", "Units"));
    const units = el("ul", "armory-grid armory-units");
    const equipped = equippedEntries(meta);
    for (let i = 0; i < equipped.length; i++) {
      units.appendChild(unitCard(equipped[i], meta, i + 1, host));
    }
    const bench = benchedEntries(meta);
    for (let j = 0; j < bench.length; j++) {
      units.appendChild(unitCard(bench[j], meta, 0, host));
    }
    section.appendChild(units);

    section.appendChild(el("h3", "armory-label", "Shop"));
    const shop = el("ul", "armory-grid armory-shop");
    const stock = shopEntries();
    for (let k = 0; k < stock.length; k++) shop.appendChild(shopCard(stock[k], meta, host));
    section.appendChild(shop);

    place(host, section);
    if (!restore) return;
    const again = section.querySelector('[data-armory-action="' + restore + '"]');
    if (again && !again.disabled && typeof again.focus === "function") again.focus();
  }

  function unitCard(entry, meta, keyNum, host) {
    const equipped = keyNum > 0;
    const card = el("li", "armory-card");
    card.setAttribute("data-unit-id", entry.id);
    if (equipped) card.classList.add("is-equipped");
    const head = el("div", "armory-head");
    if (equipped) head.appendChild(el("span", "armory-key", String(keyNum)));
    head.appendChild(el("span", "armory-name", entry.name));
    card.appendChild(head);
    appendFacts(card, entry);
    const foot = el("div", "armory-foot");
    const button = unitButton(entry, meta, equipped);
    button.addEventListener("click", function () {
      const result = toggleEquip(entry.id);
      paint(host, result.ok ? "" : reasonText(result.reason));
    });
    foot.appendChild(button);
    card.appendChild(foot);
    return card;
  }

  function shopCard(entry, meta, host) {
    const owned = meta.owned.indexOf(entry.id) !== -1;
    const card = el("li", "armory-card");
    card.setAttribute("data-unit-id", entry.id);
    const head = el("div", "armory-head");
    head.appendChild(el("span", "armory-name", entry.name));
    card.appendChild(head);
    appendFacts(card, entry);
    const foot = el("div", "armory-foot");
    foot.appendChild(el("span", "armory-price", entry.price + " cullet"));
    if (owned) {
      foot.appendChild(el("span", "armory-flag", "Owned"));
    } else {
      const button = el("button", "armory-buy", "Buy");
      button.type = "button";
      button.setAttribute("data-armory-action", "buy:" + entry.id);
      if (meta.cullet < entry.price) button.classList.add("is-short");
      button.addEventListener("click", function () {
        const result = buyUnit(entry.id);
        paint(host, result.ok ? "" : reasonText(result.reason));
      });
      foot.appendChild(button);
    }
    card.appendChild(foot);
    return card;
  }

  function mountArmory(parent) {
    if (!parent || typeof parent.appendChild !== "function" || typeof parent.querySelector !== "function") return;
    if (typeof document === "undefined") return;
    paint(parent, "");
  }

  GF.readMeta = readMeta;
  GF.buyUnit = buyUnit;
  GF.toggleEquip = toggleEquip;
  GF.awardCullet = awardCullet;
  GF.loadoutCards = loadoutCards;
  GF.applyLoadout = applyLoadout;
  GF.mountArmory = mountArmory;
})(window.GF);
