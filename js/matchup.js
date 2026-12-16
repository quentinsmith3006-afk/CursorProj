window.GF = window.GF || {};

(function (GF) {
  const MID = 1178;
  const CAPS = [10, 13, 16, 20];
  const COOLDOWNS = [5, 4, 3.1, 2.3];
  const TRACKS = [
    { id: "yield", name: "Yield", key: "yieldRank", costs: [3, 6, 10] },
    { id: "hold", name: "Hold", key: "capRank", costs: [4, 7, 11] },
    { id: "regen", name: "Regen", key: "regenRank", costs: [3, 6, 10] },
  ];

  const MATCHUP_CSS = [
    ".matchup {",
    "  pointer-events: auto;",
    "  align-self: start;",
    "  justify-self: start;",
    "  box-sizing: border-box;",
    "  display: flex;",
    "  flex-direction: column;",
    "  gap: 6px;",
    "  width: min(220px, 100%);",
    "  color: #f3ede4;",
    "  font-family: Palatino, \"Palatino Linotype\", Georgia, serif;",
    "  user-select: none;",
    "}",
    ".matchup .matchup-balance {",
    "  margin: 0;",
    "  font-size: 12px;",
    "  letter-spacing: 0.14em;",
    "  text-transform: uppercase;",
    "  color: #ffb15a;",
    "}",
    ".matchup .matchup-buy {",
    "  pointer-events: auto;",
    "  cursor: pointer;",
    "  width: 100%;",
    "  text-align: left;",
    "  color: #f3ede4;",
    "  background: rgba(27, 40, 48, 0.92);",
    "  border: 1px solid rgba(243, 237, 228, 0.18);",
    "  padding: 6px 8px 5px;",
    "  display: grid;",
    "  grid-template-columns: minmax(0, 1fr) auto;",
    "  column-gap: 8px;",
    "  row-gap: 1px;",
    "  font: inherit;",
    "  line-height: 1.2;",
    "}",
    ".matchup .matchup-name {",
    "  letter-spacing: 0.08em;",
    "  text-transform: uppercase;",
    "  font-size: 13px;",
    "}",
    ".matchup .matchup-rank,",
    ".matchup .matchup-cost {",
    "  color: #ffb15a;",
    "  font-size: 12px;",
    "  letter-spacing: 0.06em;",
    "  text-align: right;",
    "}",
    ".matchup .matchup-label {",
    "  color: rgba(243, 237, 228, 0.66);",
    "  font-size: 12px;",
    "}",
    ".matchup .matchup-buy.broke {",
    "  opacity: 0.5;",
    "}",
    ".matchup .matchup-buy.maxed {",
    "  border-color: rgba(255, 177, 90, 0.5);",
    "}",
    ".matchup .matchup-buy:hover {",
    "  border-color: rgba(255, 177, 90, 0.55);",
    "}",
    ".matchup .matchup-buy:focus-visible {",
    "  outline: 2px solid #f3ede4;",
    "  outline-offset: 2px;",
    "}",
  ].join("\n");

  function finite(value) {
    return typeof value === "number" && isFinite(value);
  }

  function clampRank(value) {
    let rank = value | 0;
    if (rank < 0) rank = 0;
    if (rank > 3) rank = 3;
    return rank;
  }

  function findTrack(which) {
    for (let i = 0; i < TRACKS.length; i++) {
      if (TRACKS[i].id === which) return TRACKS[i];
    }
    return null;
  }

  function trackLabel(track, rank) {
    if (track.id === "yield") return "Ember +" + rank;
    if (track.id === "hold") return "Cap " + CAPS[rank];
    return COOLDOWNS[rank] + "s";
  }

  function cubeNearness(block) {
    if (!block || !finite(block.x) || !finite(block.w)) return 0;
    let t = 1 - Math.abs(block.x + block.w / 2 - MID) / MID;
    if (!(t >= 0)) t = 0;
    if (t > 1) t = 1;
    return t;
  }

  function formatCount(n) {
    if (!finite(n)) return "0";
    if (Math.abs(n - Math.round(n)) < 1e-6) return String(Math.round(n));
    return String(Math.round(n * 10) / 10);
  }

  GF.ensureEconomy = function (state) {
    if (!state) return null;
    const eco = state.economy;
    if (!eco || typeof eco !== "object") {
      state.economy = { cinders: 0, yieldRank: 0, capRank: 0, regenRank: 0 };
      return state.economy;
    }
    if (!finite(eco.cinders)) eco.cinders = 0;
    if (!finite(eco.yieldRank)) eco.yieldRank = 0;
    if (!finite(eco.capRank)) eco.capRank = 0;
    if (!finite(eco.regenRank)) eco.regenRank = 0;
    return eco;
  };

  GF.emberCap = function (state) {
    const eco = GF.ensureEconomy(state);
    return CAPS[clampRank(eco && eco.capRank)];
  };

  GF.cubeCooldown = function (state) {
    const eco = GF.ensureEconomy(state);
    return COOLDOWNS[clampRank(eco && eco.regenRank)];
  };

  GF.cubePayout = function (state, block) {
    const eco = GF.ensureEconomy(state);
    const t = cubeNearness(block);
    const bonus = clampRank(eco && eco.yieldRank);
    return {
      ember: Math.round(1 + 3 * t) + bonus,
      cinders: Math.round(1 + 2 * t),
      t: t,
    };
  };

  GF.grantCube = function (state, block) {
    const payout = GF.cubePayout(state, block);
    if (!state || !block) return payout;
    if (!state.ember) state.ember = { player: 0, enemy: 0 };
    const current = finite(state.ember.player) ? state.ember.player : 0;
    state.ember.player = Math.min(GF.emberCap(state), current + payout.ember);
    state.economy.cinders += payout.cinders;
    block.cd = GF.cubeCooldown(state);
    block.bump = 1;
    return payout;
  };

  GF.buyMatchUpgrade = function (state, which) {
    if (!state) return { ok: false, reason: "nomatch" };
    const track = findTrack(which);
    if (!track) return { ok: false, reason: "unknown" };
    const eco = GF.ensureEconomy(state);
    const rank = clampRank(eco[track.key]);
    if (rank >= 3) return { ok: false, reason: "max" };
    const cost = track.costs[rank];
    if (eco.cinders < cost) return { ok: false, reason: "cinders" };
    eco.cinders -= cost;
    eco[track.key] = rank + 1;
    return { ok: true, reason: "" };
  };

  GF.matchUpgradeView = function (state) {
    const eco = GF.ensureEconomy(state);
    const view = [];
    for (let i = 0; i < TRACKS.length; i++) {
      const track = TRACKS[i];
      const rank = clampRank(eco && eco[track.key]);
      const maxed = rank >= 3;
      view.push({
        id: track.id,
        name: track.name,
        rank: rank,
        max: 3,
        cost: maxed ? null : track.costs[rank],
        label: trackLabel(track, rank),
      });
    }
    return view;
  };

  GF.mountMatchUpgrades = function (parent, getState) {
    if (!parent || typeof parent.appendChild !== "function") return null;
    if (typeof parent.querySelectorAll === "function") {
      const stale = parent.querySelectorAll("[data-matchup]");
      for (let i = 0; i < stale.length; i++) stale[i].remove();
    }

    const root = document.createElement("div");
    root.className = "matchup";
    root.setAttribute("data-matchup", "");
    root.style.pointerEvents = "auto";

    const style = document.createElement("style");
    style.textContent = MATCHUP_CSS;
    root.appendChild(style);

    const balance = document.createElement("p");
    balance.className = "matchup-balance";
    root.appendChild(balance);

    const slots = [];
    const seed = GF.matchUpgradeView(null);
    for (let i = 0; i < seed.length; i++) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "matchup-buy";
      button.setAttribute("data-which", seed[i].id);
      const name = document.createElement("span");
      name.className = "matchup-name";
      name.textContent = seed[i].name;
      const rank = document.createElement("span");
      rank.className = "matchup-rank";
      const label = document.createElement("span");
      label.className = "matchup-label";
      const cost = document.createElement("span");
      cost.className = "matchup-cost";
      button.appendChild(name);
      button.appendChild(rank);
      button.appendChild(label);
      button.appendChild(cost);
      root.appendChild(button);
      slots.push({ button: button, rank: rank, label: label, cost: cost });
    }

    let shown = "";
    function paint() {
      const state = typeof getState === "function" ? getState() : null;
      const view = GF.matchUpgradeView(state);
      const eco = state && state.economy ? state.economy : null;
      const cinders = eco && finite(eco.cinders) ? eco.cinders : 0;
      let sig = formatCount(cinders) + (state ? ":live" : ":idle");
      for (let i = 0; i < view.length; i++) {
        sig += "|" + view[i].rank + ":" + view[i].cost + ":" + view[i].label;
      }
      if (sig === shown) return;
      shown = sig;
      balance.textContent = "Cinders " + formatCount(cinders);
      for (let i = 0; i < slots.length; i++) {
        const row = view[i];
        const slot = slots[i];
        if (!row || !slot) continue;
        const maxed = row.cost == null;
        slot.rank.textContent = row.rank + "/" + row.max;
        slot.label.textContent = row.label;
        slot.cost.textContent = maxed ? "Max" : String(row.cost);
        slot.button.classList.toggle("maxed", maxed);
        slot.button.classList.toggle("broke", !state || (!maxed && cinders < row.cost));
      }
    }

    root.addEventListener("click", function (event) {
      let node = event.target;
      if (node && node.nodeType !== 1) node = node.parentNode;
      const button = node && node.closest ? node.closest(".matchup-buy") : null;
      if (!button || !root.contains(button)) return;
      const state = typeof getState === "function" ? getState() : null;
      GF.buyMatchUpgrade(state, button.getAttribute("data-which"));
      paint();
    });

    parent.appendChild(root);
    paint();

    if (typeof requestAnimationFrame === "function") {
      const watch = function () {
        const held = parent.contains && parent.contains(root);
        if (!root.isConnected && !held) return;
        paint();
        requestAnimationFrame(watch);
      };
      requestAnimationFrame(watch);
    }

    return root;
  };
})(window.GF);
