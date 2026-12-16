window.GF = window.GF || {};

(function (GF) {
  GF.CARDS = [
    { id: "shardlings", name: "Shardlings", cost: 2, blurb: "Three fast bits" },
    { id: "wisp", name: "Wisp", cost: 3, blurb: "Floats and fires" },
    { id: "herald", name: "Herald", cost: 4, blurb: "Leaps, draws fire" },
    { id: "basalt", name: "Basalt", cost: 5, blurb: "Slow stone wall" },
  ];

  GF.FIELD_CAP = 36;

  GF.ENEMY_COST = {
    brute: 5,
    hunter: 4,
    rats: 3,
    mortar: 5,
    banner: 4,
  };

  GF.costOf = function (id) {
    for (let i = 0; i < GF.CARDS.length; i++) {
      if (GF.CARDS[i].id === id) return GF.CARDS[i].cost;
    }
    if (Object.prototype.hasOwnProperty.call(GF.ENEMY_COST, id)) return GF.ENEMY_COST[id];
    return null;
  };

  function packSize(id) {
    if (id === "rats") return 4;
    if (typeof GF.packOf === "function") return GF.packOf(id);
    if (id === "shardlings") return 3;
    return 1;
  }

  GF.deployTeam = function (state, team, cardId, shelf, x) {
    if (state.status !== "playing") return false;
    const def = GF.DEFS[cardId];
    if (!def) return false;
    let cost = null;
    if (team === "player") {
      let card = null;
      for (let i = 0; i < GF.CARDS.length; i++) {
        if (GF.CARDS[i].id === cardId) card = GF.CARDS[i];
      }
      if (!card && typeof GF.cardById === "function") card = GF.cardById(cardId);
      if (!card) return false;
      cost = card.cost;
    } else {
      cost = GF.costOf(cardId);
      if (cost == null) return false;
    }
    const add = packSize(cardId);
    let alive = 0;
    for (let i = 0; i < state.units.length; i++) {
      if (state.units[i].team === team && state.units[i].hp > 0) alive++;
    }
    if (alive + add > GF.FIELD_CAP) return false;
    const key = team === "player" ? "player" : "enemy";
    if (state.ember[key] + 1e-4 < cost) return false;
    const prefer = team === "player" ? -1 : 1;
    const sx = GF.snapToFloor(state.platforms, shelf, x, def.w, prefer);
    if (sx == null) return false;
    state.ember[key] = Math.max(0, state.ember[key] - cost);
    GF.spawnTroop(state, cardId, team, shelf, sx, add);
    const surface = GF.SHELF_Y[shelf];
    GF.burst(
      state,
      sx + def.w / 2,
      surface - 20,
      team === "player" ? GF.COLORS.glass : GF.COLORS.copper,
      7
    );
    return true;
  };
})(window.GF);
