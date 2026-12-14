window.GF = window.GF || {};

(function (GF) {
  GF.updateAI = function (state, dt) {
    state.aiCd -= dt;
    if (state.aiCd > 0) return;

    const pool = state.pool || [];
    const affordable = [];
    for (let i = 0; i < pool.length; i++) {
      const entry = pool[i];
      const cost = GF.costOf(entry.id);
      if (cost == null) continue;
      if (state.ember.enemy + 1e-4 >= cost) affordable.push(entry);
    }
    if (!affordable.length) {
      state.aiCd = 0.35;
      return;
    }

    const counts = [0, 0];
    for (let i = 0; i < state.units.length; i++) {
      const unit = state.units[i];
      if (unit.team === "enemy" && unit.hp > 0 && (unit.shelf === 0 || unit.shelf === 1)) {
        counts[unit.shelf]++;
      }
    }
    let shelf;
    if (counts[0] < counts[1]) shelf = 0;
    else if (counts[1] < counts[0]) shelf = 1;
    else shelf = state.king.shelf;

    const bag = [];
    for (let i = 0; i < affordable.length; i++) {
      const entry = affordable[i];
      const weight = entry.w || 1;
      for (let n = 0; n < weight; n++) bag.push(entry);
    }
    const pick = bag[Math.floor(Math.random() * bag.length)];
    const placed = GF.deployTeam(state, "enemy", pick.id, shelf, 1840);
    state.aiCd = placed ? state.deployCd || 3.1 : 0.45;
  };
})(window.GF);
