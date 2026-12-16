window.GF = window.GF || {};

(function (GF) {
  GF.DEFS = {
    shardlings: {
      w: 16,
      h: 16,
      hp: 30,
      dmg: 8,
      speed: 155,
      range: 18,
      cd: 0.48,
      floatY: 0,
    },
    wisp: {
      w: 20,
      h: 20,
      hp: 58,
      dmg: 12,
      speed: 72,
      range: 210,
      cd: 0.9,
      floatY: 18,
      ranged: true,
      shotSpeed: 340,
    },
    herald: {
      w: 22,
      h: 42,
      hp: 160,
      dmg: 16,
      speed: 118,
      range: 28,
      cd: 0.72,
      floatY: 0,
    },
    basalt: {
      w: 44,
      h: 36,
      hp: 360,
      dmg: 26,
      speed: 64,
      range: 36,
      cd: 1.05,
      floatY: 0,
    },
    brute: {
      w: 46,
      h: 40,
      hp: 420,
      dmg: 20,
      speed: 50,
      range: 34,
      cd: 1.12,
      floatY: 0,
      shield: 0.45,
    },
    hunter: {
      w: 26,
      h: 32,
      hp: 80,
      dmg: 13,
      speed: 168,
      range: 24,
      cd: 0.52,
      floatY: 0,
      hunts: true,
    },
    rats: {
      w: 15,
      h: 11,
      hp: 18,
      dmg: 6,
      speed: 205,
      range: 12,
      cd: 0.36,
      floatY: 0,
      hunts: true,
    },
    mortar: {
      w: 36,
      h: 26,
      hp: 160,
      dmg: 16,
      speed: 42,
      range: 500,
      cd: 2.15,
      floatY: 0,
      lobs: true,
      lobRadius: 44,
    },
    banner: {
      w: 20,
      h: 52,
      hp: 120,
      dmg: 7,
      speed: 64,
      range: 20,
      cd: 1.05,
      floatY: 0,
      aura: 155,
      auraDmg: 1.34,
      auraSpeed: 1.18,
    },
    cinderMotes: {
      w: 14,
      h: 12,
      hp: 14,
      dmg: 5,
      speed: 190,
      range: 12,
      cd: 0.36,
      floatY: 0,
    },
    glassLances: {
      w: 18,
      h: 28,
      hp: 40,
      dmg: 14,
      speed: 100,
      range: 52,
      cd: 0.7,
      floatY: 0,
    },
    kilnWhelp: {
      w: 22,
      h: 20,
      hp: 50,
      dmg: 8,
      speed: 60,
      range: 160,
      cd: 1.1,
      floatY: 0,
      ranged: true,
      shotSpeed: 280,
      burn: true,
      burnDps: 5,
      burnTime: 2.2,
    },
    shelfMite: {
      w: 14,
      h: 12,
      hp: 22,
      dmg: 6,
      speed: 170,
      range: 14,
      cd: 0.4,
      floatY: 0,
      leaps: true,
    },
    mirrorAcolyte: {
      w: 22,
      h: 32,
      hp: 90,
      dmg: 10,
      speed: 70,
      range: 24,
      cd: 0.9,
      floatY: 0,
      thorns: 0.4,
    },
    choirBell: {
      w: 20,
      h: 36,
      hp: 80,
      dmg: 6,
      speed: 50,
      range: 20,
      cd: 1.1,
      floatY: 0,
      slowAura: 150,
      slowMul: 0.62,
    },
    emberNurse: {
      w: 20,
      h: 28,
      hp: 70,
      dmg: 4,
      speed: 68,
      range: 18,
      cd: 1.0,
      floatY: 0,
      healAura: 140,
      healRate: 8,
      hurtLock: 0.6,
    },
    faultMiner: {
      w: 24,
      h: 22,
      hp: 55,
      dmg: 9,
      speed: 80,
      range: 22,
      cd: 0.85,
      floatY: 0,
      deathEmber: 3,
    },
    copperRam: {
      w: 28,
      h: 30,
      hp: 140,
      dmg: 18,
      speed: 130,
      range: 28,
      cd: 0.8,
      floatY: 0,
      charge: true,
      chargeMul: 2,
      chargeSpeed: 45,
    },
    prismSnare: {
      w: 20,
      h: 22,
      hp: 48,
      dmg: 6,
      speed: 72,
      range: 200,
      cd: 1.15,
      floatY: 0,
      ranged: true,
      shotSpeed: 300,
      shotSlow: 0.55,
      shotSlowTime: 1.4,
    },
    ashColossus: {
      w: 48,
      h: 44,
      hp: 520,
      dmg: 34,
      speed: 38,
      range: 40,
      cd: 1.2,
      floatY: 0,
    },
    galeWisp: {
      w: 18,
      h: 18,
      hp: 40,
      dmg: 7,
      speed: 150,
      range: 200,
      cd: 0.7,
      floatY: 20,
      ranged: true,
      shotSpeed: 380,
    },
    graveChorus: {
      w: 24,
      h: 30,
      hp: 100,
      dmg: 11,
      speed: 64,
      range: 26,
      cd: 0.95,
      floatY: 0,
      deathSpawn: "cinderMotes",
      deathSpawnN: 3,
    },
    crownThief: {
      w: 16,
      h: 24,
      hp: 36,
      dmg: 8,
      speed: 175,
      range: 16,
      cd: 0.45,
      floatY: 0,
      sieges: true,
    },
    twinShards: {
      w: 16,
      h: 16,
      hp: 34,
      dmg: 9,
      speed: 140,
      range: 16,
      cd: 0.5,
      floatY: 0,
      packFury: true,
      packFuryRange: 48,
      packFuryMul: 0.7,
    },
  };

  function stat(level, key, fallback) {
    if (level && typeof level[key] === "number") return level[key];
    return fallback;
  }

  GF.createTowers = function (level) {
    const up = GF.SHELF_Y[0];
    const lo = GF.SHELF_Y[1];
    const n = level && level.index ? level.index - 1 : 0;
    const princessHp = stat(level, "princess", 380);
    const princessDmg = stat(level, "princessDmg", 14);
    const princessCd = stat(level, "princessCd", 1.15);
    const crownHp = stat(level, "crown", 820);
    const crownDmg = stat(level, "crownDmg", 16);
    const crownCd = stat(level, "crownCd", 0.95);
    const monolithHp = stat(level, "monolith", 640);
    return [
      {
        kind: "monolith",
        team: "player",
        shelf: "both",
        x: 22,
        y: lo - 268,
        w: 58,
        h: 268,
        hp: monolithHp,
        maxHp: monolithHp,
        dmg: 0,
        range: 0,
        cd: 1,
        attackCd: 0,
        flash: 0,
        shotSpeed: 0,
      },
      {
        kind: "princess",
        team: "enemy",
        shelf: 0,
        x: 1980,
        y: up - 108,
        w: 56,
        h: 108,
        hp: princessHp,
        maxHp: princessHp,
        dmg: princessDmg,
        range: 200 + n * 3,
        cd: princessCd,
        attackCd: 0.7,
        flash: 0,
        shotSpeed: 280 + n * 8,
      },
      {
        kind: "princess",
        team: "enemy",
        shelf: 1,
        x: 1980,
        y: lo - 108,
        w: 56,
        h: 108,
        hp: princessHp,
        maxHp: princessHp,
        dmg: princessDmg,
        range: 200 + n * 3,
        cd: princessCd,
        attackCd: 1.05,
        flash: 0,
        shotSpeed: 280 + n * 8,
      },
      {
        kind: "crown",
        team: "enemy",
        shelf: "both",
        x: 2260,
        y: lo - 300,
        w: 92,
        h: 300,
        hp: crownHp,
        maxHp: crownHp,
        dmg: crownDmg,
        range: 220 + n * 4,
        cd: crownCd,
        attackCd: 0.45,
        flash: 0,
        shotSpeed: 300 + n * 10,
      },
    ];
  };

  GF.spawnTroop = function (state, id, team, shelf, x, count) {
    const def = GF.DEFS[id];
    if (!def) return;
    let n = 1;
    if (count == null) {
      if (id === "rats") n = 4;
      else if (typeof GF.packOf === "function") n = GF.packOf(id);
      else if (id === "shardlings") n = 3;
    } else n = count;
    const back = team === "player" ? -1 : 1;
    let hp = def.hp;
    let dmg = def.dmg;
    if (team === "enemy" && state.hpMul) {
      hp = Math.max(1, Math.round(def.hp * state.hpMul));
      dmg = Math.max(1, Math.round(def.dmg * state.dmgMul));
    }
    for (let i = 0; i < n; i++) {
      const tryX = x + back * i * (def.w + 6);
      const sx = GF.snapToFloor(state.platforms, shelf, tryX, def.w, 0);
      if (sx == null) continue;
      const platform = GF.platformUnder(state.platforms, shelf, sx, def.w);
      if (!platform) continue;
      state.units.push({
        id: state.nextId++,
        kind: id,
        team: team,
        shelf: shelf,
        x: sx,
        y: platform.y - def.h - (def.floatY || 0),
        w: def.w,
        h: def.h,
        hp: hp,
        maxHp: hp,
        dmg: dmg,
        baseDmg: dmg,
        speed: def.speed,
        baseSpeed: def.speed,
        range: def.range,
        cd: def.cd,
        attackCd: 0.15 + i * 0.08,
        dir: team === "player" ? 1 : -1,
        floatY: def.floatY || 0,
        ranged: !!def.ranged,
        shotSpeed: def.shotSpeed || 0,
        lobs: !!def.lobs,
        lobRadius: def.lobRadius || 0,
        shield: def.shield || 0,
        hunts: !!def.hunts,
        aura: def.aura || 0,
        auraDmg: def.auraDmg || 1.34,
        auraSpeed: def.auraSpeed || 1.18,
        burn: !!def.burn,
        burnDps: def.burnDps || 0,
        burnTime: def.burnTime || 0,
        burning: 0,
        burnT: 0,
        leaps: !!def.leaps,
        thorns: def.thorns || 0,
        slowAura: def.slowAura || 0,
        auraSlow: def.slowMul || 0.62,
        healAura: def.healAura || 0,
        healRate: def.healRate || 0,
        hurtLock: 0,
        hurtLockTime: def.hurtLock || 0.6,
        deathEmber: def.deathEmber || 0,
        deathSpawn: def.deathSpawn || "",
        deathSpawnN: def.deathSpawnN || 0,
        charge: !!def.charge,
        charged: !!def.charge,
        chargeMul: def.chargeMul || 2,
        chargeSpeed: def.chargeSpeed != null ? def.chargeSpeed : 45,
        shotSlow: def.shotSlow || 0,
        shotSlowTime: def.shotSlowTime || 0,
        slowMul: 1,
        slowT: 0,
        sieges: !!def.sieges,
        packFury: !!def.packFury,
        packFuryRange: def.packFuryRange || 48,
        packFuryMul: def.packFuryMul || 0.7,
        buffed: 0,
        leaping: false,
        leapCd:
          id === "hunter"
            ? 0.7 + Math.random() * 0.8
            : def.leaps
              ? 1.1 + Math.random() * 0.6
              : 2.4 + Math.random() * 1.2,
        leapFrom: shelf,
        vy: 0,
        flash: 0,
        swing: 0,
      });
    }
  };

  function countTeam(state, team) {
    let n = 0;
    for (let i = 0; i < state.units.length; i++) {
      if (state.units[i].team === team && state.units[i].hp > 0) n++;
    }
    return n;
  }

  GF.spawnBoss = function (state) {
    const def = state.bossDef;
    if (!def) return false;
    const counts = [0, 0];
    for (let i = 0; i < state.units.length; i++) {
      const unit = state.units[i];
      if (unit.team === "enemy" && unit.hp > 0 && (unit.shelf === 0 || unit.shelf === 1)) {
        counts[unit.shelf]++;
      }
    }
    let shelf = state.king ? state.king.shelf : 1;
    if (counts[0] < counts[1]) shelf = 0;
    else if (counts[1] < counts[0]) shelf = 1;
    const w = def.w || 72;
    const h = def.h || 76;
    let x = 1760;
    const king = state.king;
    if (king && king.shelf === shelf && Math.abs(king.x - x) < 150) {
      x = Math.min(1980, king.x + king.w + 90);
    }
    const tries = [x, 1880, 1680, 2000];
    let sx = null;
    let platform = null;
    for (let i = 0; i < tries.length; i++) {
      const candidate = GF.snapToFloor(state.platforms, shelf, tries[i], w, 1);
      if (candidate == null) continue;
      platform = GF.platformUnder(state.platforms, shelf, candidate, w);
      if (!platform) continue;
      sx = candidate;
      break;
    }
    if (sx == null || !platform) return false;
    const specials = def.specials || ["slam"];
    let aura = 0;
    for (let i = 0; i < specials.length; i++) {
      if (specials[i] === "banner") aura = def.aura || 170;
    }
    const unit = {
      id: state.nextId++,
      kind: "boss",
      boss: true,
      name: def.name,
      mark: def.mark || "warden",
      team: "enemy",
      shelf: shelf,
      x: sx,
      y: platform.y - h,
      w: w,
      h: h,
      hp: def.hp,
      maxHp: def.hp,
      dmg: def.dmg,
      baseDmg: def.dmg,
      speed: def.speed,
      baseSpeed: def.speed,
      range: def.range || 40,
      cd: def.cd || 1.2,
      attackCd: 0.6,
      dir: -1,
      floatY: 0,
      ranged: false,
      shotSpeed: 0,
      lobs: false,
      lobRadius: def.lobRadius || 48,
      shield: def.shield || 0,
      hunts: true,
      aura: aura,
      auraDmg: def.auraDmg || 1.4,
      auraSpeed: def.auraSpeed || 1.18,
      buffed: 0,
      leaping: false,
      leapCd: 2,
      leapFrom: shelf,
      vy: 0,
      flash: 0,
      swing: 0,
      specials: specials,
      cds: { slam: 1.5, leap: 0.9, summon: 2.4, volley: 1.6 },
      gap: {
        slam: def.slamEvery || 3.8,
        leap: def.leapEvery || 2.6,
        summon: def.summonEvery || 6.4,
        volley: def.volleyEvery || 3.2,
      },
      windup: 0,
      slamWind: def.slamWind || 0.72,
      slamReach: def.slamReach || 104,
      slamMul: def.slamMul || 1.65,
      summon: def.summon || "shardlings",
      summonN: def.summonN || 2,
      volleyN: def.volleyN || 3,
      volleyDmg: def.volleyDmg || Math.max(8, Math.round(def.dmg * 0.65)),
      leapV: def.leapV || -820,
    };
    state.units.push(unit);
    state.shake = Math.max(state.shake || 0, 11);
    GF.floater(state, unit.x + unit.w / 2, unit.y - 8, unit.name, GF.COLORS.amber);
    GF.burst(state, unit.x + unit.w / 2, unit.y + unit.h / 2, GF.COLORS.copper, 16);
    return true;
  };

  GF.reach = function (a, b) {
    if (b.shelf !== "both" && a.shelf !== "both" && b.shelf !== a.shelf) return false;
    const ax = a.x + a.w / 2;
    const left = b.x;
    const right = b.x + b.w;
    const dx = ax < left ? left - ax : ax > right ? ax - right : 0;
    return dx <= (a.range || 0) + 1;
  };

  function applyBurn(ent, dps, time) {
    if (!ent || dps <= 0 || time <= 0 || ent.hp <= 0 || ent.isKing) return;
    if (!(ent.burnT > 0) || dps > (ent.burning || 0)) ent.burning = dps;
    if (!(ent.burnT > 0) || time > ent.burnT) ent.burnT = time;
  }

  function applySlow(ent, mul, time) {
    if (!ent || !(mul > 0) || time <= 0 || ent.hp <= 0 || ent.isKing) return;
    if (!(ent.slowT > 0) || mul < ent.slowMul) ent.slowMul = mul;
    if (!(ent.slowT > 0) || time > ent.slowT) ent.slowT = time;
  }

  function grantDeathEmber(state, unit) {
    const amount = unit.deathEmber || 0;
    if (amount <= 0 || !state.ember) return;
    let cap = 10;
    if (typeof GF.emberCap === "function") {
      const got = GF.emberCap(state);
      if (typeof got === "number") cap = got;
    }
    const next = (state.ember.player || 0) + amount;
    state.ember.player = next > cap ? cap : next;
    GF.floater(state, unit.x + unit.w / 2, unit.y - 6, "+" + amount, GF.COLORS.amber);
  }

  function spawnOnDeath(state, unit) {
    const kind = unit.deathSpawn;
    const n = unit.deathSpawnN || 0;
    if (!kind || n <= 0) return;
    GF.spawnTroop(state, kind, unit.team, unit.shelf, unit.x, n);
    GF.floater(state, unit.x + unit.w / 2, unit.y - 10, "Arise", GF.COLORS.amber);
  }

  function resolveDeath(state, ent) {
    if (!ent || ent.died || ent.hp > 0) return;
    ent.died = true;
    if (ent.boss) {
      GF.floater(state, ent.x + ent.w / 2, ent.y - 6, "Fallen", GF.COLORS.porcelain);
    }
    if (ent.deathEmber) grantDeathEmber(state, ent);
    if (ent.deathSpawn) spawnOnDeath(state, ent);
  }

  function nearestThornFoe(state, victim) {
    let best = null;
    let bestD = Infinity;
    const ax = victim.x + victim.w / 2;
    for (let i = 0; i < state.units.length; i++) {
      const other = state.units[i];
      if (other === victim || other.team === victim.team || other.hp <= 0 || other.leaping) continue;
      if (victim.shelf !== "both" && other.shelf !== victim.shelf) continue;
      const d = Math.abs(other.x + other.w / 2 - ax);
      if (d > 40 || d >= bestD) continue;
      bestD = d;
      best = other;
    }
    return best;
  }

  GF.hurt = function (state, ent, amount, fromX, melee) {
    if (!ent || ent.hp <= 0) return;
    let dealt = amount;
    if (ent.shield && fromX != null) {
      const mid = ent.x + ent.w / 2;
      const fromFront = ent.dir >= 0 ? fromX >= mid : fromX <= mid;
      if (fromFront) dealt = Math.max(1, Math.round(amount * ent.shield));
    }
    ent.hp -= dealt;
    if (ent.hp < 0) ent.hp = 0;
    ent.flash = 0.12;
    if (ent.healAura) ent.hurtLock = ent.hurtLockTime || 0.6;
    const color = ent.team === "player" ? GF.COLORS.glass : GF.COLORS.copper;
    const bits = ent.hp <= 0 ? (ent.boss ? 20 : 12) : 5;
    GF.burst(state, ent.x + ent.w / 2, ent.y + ent.h * 0.4, color, bits);
    if (ent.hp <= 0) resolveDeath(state, ent);
    if (melee && fromX != null && ent.thorns && !state.thornsLock) {
      const foe = nearestThornFoe(state, ent);
      const back = Math.round(amount * ent.thorns);
      if (foe && back > 0) {
        state.thornsLock = true;
        GF.hurt(state, foe, back, ent.x + ent.w / 2, false);
        state.thornsLock = false;
      }
    }
  };

  function centerOf(ent) {
    return ent.x + ent.w / 2;
  }

  function nearest(from, list) {
    let best = null;
    let bestD = Infinity;
    const ax = centerOf(from);
    for (let i = 0; i < list.length; i++) {
      const d = Math.abs(centerOf(list[i]) - ax);
      if (d < bestD) {
        bestD = d;
        best = list[i];
      }
    }
    return best;
  }

  function livingFoes(state, unit) {
    const list = [];
    for (let i = 0; i < state.units.length; i++) {
      const other = state.units[i];
      if (other.team === unit.team || other.hp <= 0 || other.leaping) continue;
      if (unit.shelf !== "both" && other.shelf !== unit.shelf) continue;
      list.push(other);
    }
    return list;
  }

  function enemyTowers(state, unit) {
    const list = [];
    for (let i = 0; i < state.towers.length; i++) {
      const tower = state.towers[i];
      if (tower.team === unit.team || tower.hp <= 0) continue;
      if (tower.shelf !== "both" && unit.shelf !== "both" && tower.shelf !== unit.shelf) continue;
      list.push(tower);
    }
    return list;
  }

  function kingGoal(state, unit) {
    const king = state.king;
    if (!king || king.hearts <= 0) return null;
    if (unit.shelf !== king.shelf) return null;
    return {
      x: king.x,
      y: king.y,
      w: king.w,
      h: king.h,
      shelf: king.shelf,
      team: "player",
      isKing: true,
      kind: "king",
      hp: king.hearts,
    };
  }

  function chooseGoal(state, unit) {
    const towers = enemyTowers(state, unit);
    if (unit.sieges && unit.team === "player") {
      if (towers.length) return nearest(unit, towers);
    }
    const foes = livingFoes(state, unit);
    if (foes.length) return nearest(unit, foes);
    if (unit.team !== "player") {
      const king = kingGoal(state, unit);
      if (king) return king;
    }
    if (towers.length) return nearest(unit, towers);
    return null;
  }

  function glue(state, unit) {
    const platform = GF.platformUnder(state.platforms, unit.shelf, unit.x, unit.w);
    if (!platform) return null;
    unit.y = platform.y - unit.h - (unit.floatY || 0);
    return platform;
  }

  function walkToward(state, unit, goal, dt) {
    const ground = GF.platformUnder(state.platforms, unit.shelf, unit.x, unit.w);
    if (ground && ground.moving) unit.x += ground.dx;
    if (goal) {
      const delta = centerOf(goal) - centerOf(unit);
      if (Math.abs(delta) > 3) unit.dir = delta > 0 ? 1 : -1;
    }
    const nx = unit.x + unit.dir * unit.speed * dt;
    if (nx < 4 || nx > GF.WORLD.w - unit.w - 4) return;
    if (GF.platformUnder(state.platforms, unit.shelf, nx, unit.w)) unit.x = nx;
    glue(state, unit);
  }

  GF.goalShelf = function (state, unit) {
    let best = null;
    let bestD = Infinity;
    const ax = centerOf(unit);
    for (let i = 0; i < state.units.length; i++) {
      const other = state.units[i];
      if (other.team !== "player" || other.hp <= 0) continue;
      if (other.shelf !== 0 && other.shelf !== 1) continue;
      const d = Math.abs(centerOf(other) - ax);
      if (d < bestD) {
        bestD = d;
        best = other;
      }
    }
    if (best) return best.shelf;
    const king = state.king;
    if (king && king.hearts > 0 && (king.shelf === 0 || king.shelf === 1)) return king.shelf;
    return null;
  };

  function desiredLeapShelf(state, unit) {
    const shelf = GF.goalShelf(state, unit);
    if (shelf == null || shelf === unit.shelf) return null;
    return shelf;
  }

  function leapPhysics(state, unit, dt) {
    unit.vy += GF.GRAVITY * dt;
    if (unit.vy > 980) unit.vy = 980;
    unit.y += unit.vy * dt;
    const nx = unit.x + unit.dir * unit.speed * 0.35 * dt;
    if (nx > 8 && nx < GF.WORLD.w - unit.w - 8) unit.x = nx;
    if (unit.vy > 0) {
      const platform = GF.platformUnder(state.platforms, unit.shelf, unit.x, unit.w);
      const feet = unit.y + unit.h;
      const slack = unit.boss ? 64 : 40;
      if (platform && feet >= platform.y && feet <= platform.y + slack) {
        unit.leaping = false;
        unit.vy = 0;
        glue(state, unit);
      }
    }
    if (unit.y > GF.WORLD.h + 20) {
      unit.leaping = false;
      unit.vy = 0;
      unit.shelf = unit.leapFrom;
      const back = GF.snapToFloor(state.platforms, unit.shelf, unit.x, unit.w, 0);
      if (back != null) unit.x = back;
      glue(state, unit);
    }
    return true;
  }

  GF.shoot = function (state, attacker, target) {
    const dir = centerOf(target) >= centerOf(attacker) ? 1 : -1;
    const shelf =
      typeof target.shelf === "number"
        ? target.shelf
        : attacker.shelf === 0
          ? 0
          : 1;
    const surface = GF.SHELF_Y[shelf];
    state.projectiles.push({
      x: dir > 0 ? attacker.x + attacker.w : attacker.x - 12,
      y: surface - 28,
      w: 12,
      h: 20,
      vx: dir * (attacker.shotSpeed || 300),
      dmg: attacker.dmg,
      team: attacker.team,
      shelf: shelf,
      life: 2.4,
      burn: attacker.burn ? attacker.burnDps || 0 : 0,
      burnTime: attacker.burn ? attacker.burnTime || 0 : 0,
      slow: attacker.shotSlow || 0,
      slowTime: attacker.shotSlowTime || 0,
    });
  };

  function launchLob(state, attacker, targetX, targetShelf, dmg) {
    const surface = GF.SHELF_Y[targetShelf];
    const startX = attacker.x + attacker.w / 2;
    const startY = attacker.y + 8;
    const landY = surface - 12;
    const dist = Math.abs(targetX - startX);
    const duration = Math.max(0.75, Math.min(1.25, dist / 900));
    const g = 980;
    const vy = (landY - startY - 0.5 * g * duration * duration) / duration;
    const vx = (targetX - startX) / duration;
    state.projectiles.push({
      lob: true,
      x: startX - 6,
      y: startY,
      w: 12,
      h: 12,
      vx: vx,
      vy: vy,
      g: g,
      dmg: dmg,
      team: attacker.team,
      shelf: targetShelf,
      life: duration + 0.2,
      radius: attacker.lobRadius || 46,
      landY: landY,
    });
  }

  function explodeLob(state, shot) {
    const cx = shot.x + shot.w / 2;
    const surface = GF.SHELF_Y[shot.shelf];
    const radius = shot.radius || 46;
    GF.burst(state, cx, surface - 8, GF.COLORS.emberDeep, 10);
    for (let i = 0; i < state.units.length; i++) {
      const unit = state.units[i];
      if (!unit || unit.hp <= 0 || unit.leaping) continue;
      if (unit.team === shot.team) continue;
      if (unit.shelf !== shot.shelf) continue;
      if (Math.abs(unit.x + unit.w / 2 - cx) > radius) continue;
      GF.hurt(state, unit, shot.dmg, cx);
    }
    for (let i = 0; i < state.towers.length; i++) {
      const tower = state.towers[i];
      if (tower.hp <= 0 || tower.team === shot.team) continue;
      if (tower.shelf !== "both" && tower.shelf !== shot.shelf) continue;
      if (Math.abs(tower.x + tower.w / 2 - cx) > radius + tower.w * 0.3) continue;
      GF.hurt(state, tower, shot.dmg, cx);
    }
    const king = state.king;
    if (
      shot.team === "enemy" &&
      king &&
      king.hearts > 0 &&
      king.invuln <= 0 &&
      king.shelf === shot.shelf &&
      Math.abs(king.x + king.w / 2 - cx) <= radius
    ) {
      GF.hurtKing(state);
    }
  }

  function pickLobTarget(state, unit) {
    const king = state.king;
    if (king && king.hearts > 0) {
      return {
        x: king.x,
        y: king.y,
        w: king.w,
        h: king.h,
        shelf: king.shelf,
        isKing: true,
        team: "player",
      };
    }
    let best = null;
    let bestD = Infinity;
    const ax = centerOf(unit);
    for (let i = 0; i < state.units.length; i++) {
      const other = state.units[i];
      if (other.team === unit.team || other.hp <= 0 || other.leaping) continue;
      const d = Math.abs(centerOf(other) - ax);
      if (d < bestD) {
        bestD = d;
        best = other;
      }
    }
    if (best) return best;
    for (let i = 0; i < state.towers.length; i++) {
      const tower = state.towers[i];
      if (tower.team === unit.team || tower.hp <= 0) continue;
      return tower;
    }
    return null;
  }

  function fireVolley(state, unit) {
    const target = pickLobTarget(state, unit);
    if (!target) return;
    const n = unit.volleyN || 3;
    const dmg = unit.volleyDmg || unit.dmg;
    const shelf = typeof target.shelf === "number" ? target.shelf : unit.shelf;
    const cx = target.x + target.w / 2;
    for (let i = 0; i < n; i++) {
      const offset = (i - (n - 1) / 2) * 70;
      launchLob(state, unit, cx + offset, shelf, dmg);
    }
  }

  function finishSlam(state, unit) {
    const reach = unit.slamReach || 104;
    const cx = centerOf(unit);
    const dmg = Math.round((unit.baseDmg || unit.dmg) * (unit.slamMul || 1.65));
    state.shake = Math.max(state.shake || 0, 8);
    GF.burst(state, cx, unit.y + unit.h, GF.COLORS.amber, 14);
    for (let i = 0; i < state.units.length; i++) {
      const other = state.units[i];
      if (other.team === unit.team || other.hp <= 0 || other.leaping) continue;
      if (other.shelf !== unit.shelf) continue;
      if (Math.abs(centerOf(other) - cx) > reach) continue;
      GF.hurt(state, other, dmg, cx);
    }
    const king = state.king;
    if (
      king &&
      king.hearts > 0 &&
      king.shelf === unit.shelf &&
      Math.abs(king.x + king.w / 2 - cx) <= reach
    ) {
      GF.hurtKing(state);
    }
    for (let i = 0; i < state.towers.length; i++) {
      const tower = state.towers[i];
      if (tower.team === unit.team || tower.hp <= 0) continue;
      if (tower.shelf !== "both" && tower.shelf !== unit.shelf) continue;
      if (Math.abs(centerOf(tower) - cx) > reach + tower.w * 0.35) continue;
      GF.hurt(state, tower, dmg, cx);
    }
  }

  function summonAdds(state, unit) {
    if (countTeam(state, unit.team) >= 15) return false;
    const kind = unit.summon || "shardlings";
    const n = unit.summonN || 2;
    GF.spawnTroop(state, kind, unit.team, unit.shelf, unit.x + unit.w + 8, n);
    GF.floater(state, unit.x + unit.w / 2, unit.y - 12, "Arise", GF.COLORS.amber);
    GF.burst(state, unit.x + unit.w / 2, unit.y + 10, GF.COLORS.copper, 8);
    return true;
  }

  function updateBoss(state, unit, dt) {
    if (unit.windup > 0) {
      unit.windup -= dt;
      const ground = GF.platformUnder(state.platforms, unit.shelf, unit.x, unit.w);
      if (ground && ground.moving) {
        unit.x += ground.dx;
        if (!GF.platformUnder(state.platforms, unit.shelf, unit.x, unit.w)) unit.x -= ground.dx;
      }
      glue(state, unit);
      if (unit.windup <= 0) {
        unit.windup = 0;
        finishSlam(state, unit);
      }
      return true;
    }
    if (unit.leaping) return leapPhysics(state, unit, dt);

    const order = unit.specials || [];
    for (let i = 0; i < order.length; i++) {
      const name = order[i];
      if (name === "banner") continue;
      if (unit.cds[name] == null) unit.cds[name] = 1;
      unit.cds[name] -= dt;
    }
    if (typeof GF.bossSpecial === "function" && GF.bossSpecial(state, unit, dt)) return true;
    for (let i = 0; i < order.length; i++) {
      const name = order[i];
      if (name === "banner") continue;
      if (unit.cds[name] > 0) continue;
      if (name === "slam") {
        unit.windup = unit.slamWind || 0.72;
        unit.cds.slam = unit.gap.slam;
        return true;
      }
      if (name === "leap") {
        const dest = desiredLeapShelf(state, unit);
        if (dest == null || !GF.platformUnder(state.platforms, unit.shelf, unit.x, unit.w)) {
          unit.cds.leap = 0.45;
          continue;
        }
        unit.leaping = true;
        unit.vy = unit.leapV || -820;
        unit.leapFrom = unit.shelf;
        unit.shelf = dest;
        unit.cds.leap = unit.gap.leap;
        return true;
      }
      if (name === "summon") {
        if (summonAdds(state, unit)) unit.cds.summon = unit.gap.summon;
        else unit.cds.summon = 1.4;
        break;
      }
      if (name === "volley") {
        fireVolley(state, unit);
        unit.cds.volley = unit.gap.volley;
        unit.swing = 0.2;
        break;
      }
    }
    return false;
  }

  function updateMortar(state, unit, dt) {
    const target = pickLobTarget(state, unit);
    const dist = target ? Math.abs(centerOf(target) - centerOf(unit)) : Infinity;
    const range = unit.range || 500;
    if (target && dist <= range) {
      const ground = GF.platformUnder(state.platforms, unit.shelf, unit.x, unit.w);
      if (ground && ground.moving) {
        unit.x += ground.dx;
        if (!GF.platformUnder(state.platforms, unit.shelf, unit.x, unit.w)) unit.x -= ground.dx;
      }
      glue(state, unit);
      if (unit.attackCd <= 0) {
        const shelf = typeof target.shelf === "number" ? target.shelf : unit.shelf;
        launchLob(state, unit, centerOf(target), shelf, unit.dmg);
        unit.attackCd = attackCooldown(state, unit);
        unit.swing = 0.18;
        unit.dir = centerOf(target) >= centerOf(unit) ? 1 : -1;
      }
      return;
    }
    walkToward(state, unit, target, dt);
  }

  function twinBeside(state, unit) {
    if (!unit.packFury) return false;
    const ax = centerOf(unit);
    const reach = unit.packFuryRange || 48;
    for (let i = 0; i < state.units.length; i++) {
      const other = state.units[i];
      if (other === unit || other.kind !== unit.kind || other.team !== unit.team) continue;
      if (other.hp <= 0 || other.shelf !== unit.shelf) continue;
      if (Math.abs(centerOf(other) - ax) <= reach) return true;
    }
    return false;
  }

  function attackCooldown(state, unit) {
    let cd = unit.cd;
    if (twinBeside(state, unit)) cd *= unit.packFuryMul || 0.7;
    return cd;
  }

  function strike(state, attacker, target) {
    attacker.swing = 0.16;
    let dmg = attacker.dmg;
    const charging = !!(attacker.charge && attacker.charged);
    if (charging) dmg *= attacker.chargeMul || 2;
    if (target.isKing) GF.hurtKing(state);
    else if (attacker.ranged) GF.shoot(state, attacker, target);
    else {
      GF.hurt(state, target, dmg, centerOf(attacker), true);
      if (attacker.burn) applyBurn(target, attacker.burnDps, attacker.burnTime);
    }
    if (charging) {
      attacker.charged = false;
      attacker.baseSpeed = attacker.chargeSpeed != null ? attacker.chargeSpeed : 45;
      attacker.speed = attacker.baseSpeed;
    }
  }

  function updateShelfLeap(state, unit, dt) {
    if (unit.kind === "hunter") return false;
    if (unit.kind !== "herald" && !unit.leaps) return false;
    if (unit.leaping) return leapPhysics(state, unit, dt);
    unit.leapCd -= dt;
    if (unit.leapCd > 0) return false;
    if (!GF.platformUnder(state.platforms, unit.shelf, unit.x, unit.w)) return false;
    unit.leaping = true;
    unit.vy = -700;
    unit.leapFrom = unit.shelf;
    unit.shelf = unit.shelf === 0 ? 1 : 0;
    unit.leapCd = 4.2;
    return true;
  }

  function updateHunterLeap(state, unit, dt) {
    if (unit.kind !== "hunter") return false;
    if (unit.leaping) return leapPhysics(state, unit, dt);
    unit.leapCd -= dt;
    if (unit.leapCd > 0) return false;
    if (!GF.platformUnder(state.platforms, unit.shelf, unit.x, unit.w)) return false;
    const dest = desiredLeapShelf(state, unit);
    if (dest == null) {
      unit.leapCd = 0.55;
      return false;
    }
    unit.leaping = true;
    unit.vy = -780;
    unit.leapFrom = unit.shelf;
    unit.shelf = dest;
    unit.leapCd = 2.6;
    return true;
  }

  function applyAuras(state, dt) {
    for (let i = 0; i < state.units.length; i++) {
      const unit = state.units[i];
      if (unit.baseDmg == null) continue;
      unit.dmg = unit.baseDmg;
      unit.speed = unit.baseSpeed;
    }
    for (let i = 0; i < state.units.length; i++) {
      const banner = state.units[i];
      if (!banner.aura || banner.hp <= 0) continue;
      const bx = centerOf(banner);
      for (let j = 0; j < state.units.length; j++) {
        const unit = state.units[j];
        if (unit === banner || unit.team !== banner.team || unit.hp <= 0) continue;
        if (unit.shelf !== banner.shelf) continue;
        if (unit.baseDmg == null) continue;
        if (Math.abs(centerOf(unit) - bx) > banner.aura) continue;
        unit.dmg = unit.baseDmg * (banner.auraDmg || 1.34);
        unit.speed = unit.baseSpeed * (banner.auraSpeed || 1.18);
        unit.buffed = 0.25;
      }
    }
    for (let i = 0; i < state.units.length; i++) {
      const bell = state.units[i];
      if (!bell.slowAura || bell.hp <= 0) continue;
      const bx = centerOf(bell);
      const mul = bell.auraSlow || 0.62;
      for (let j = 0; j < state.units.length; j++) {
        const unit = state.units[j];
        if (unit.team === bell.team || unit.hp <= 0) continue;
        if (unit.shelf !== bell.shelf) continue;
        if (unit.baseSpeed == null) continue;
        if (Math.abs(centerOf(unit) - bx) > bell.slowAura) continue;
        unit.speed *= mul;
      }
    }
    for (let i = 0; i < state.units.length; i++) {
      const unit = state.units[i];
      if (unit.slowT > 0 && unit.baseSpeed != null) unit.speed *= unit.slowMul || 1;
    }
    if (!dt) return;
    for (let i = 0; i < state.units.length; i++) {
      const nurse = state.units[i];
      if (!nurse.healAura || nurse.hp <= 0) continue;
      if (nurse.flash > 0 || nurse.hurtLock > 0) continue;
      let ally = null;
      let bestD = Infinity;
      const nx = centerOf(nurse);
      for (let j = 0; j < state.units.length; j++) {
        const unit = state.units[j];
        if (unit === nurse || unit.team !== nurse.team || unit.hp <= 0) continue;
        if (unit.shelf !== nurse.shelf) continue;
        const d = Math.abs(centerOf(unit) - nx);
        if (d > nurse.healAura || d >= bestD) continue;
        bestD = d;
        ally = unit;
      }
      if (!ally || ally.hp >= ally.maxHp) continue;
      ally.hp += (nurse.healRate || 8) * dt;
      if (ally.hp > ally.maxHp) ally.hp = ally.maxHp;
    }
  }

  GF.updateUnits = function (state, dt) {
    for (let i = 0; i < state.units.length; i++) {
      const unit = state.units[i];
      if (unit.buffed) unit.buffed = Math.max(0, unit.buffed - dt);
    }
    applyAuras(state, dt);

    for (let i = 0; i < state.units.length; i++) {
      const unit = state.units[i];
      if (unit.hp <= 0) continue;
      unit.flash = Math.max(0, unit.flash - dt);
      unit.swing = Math.max(0, unit.swing - dt);
      unit.attackCd = Math.max(0, unit.attackCd - dt);
      if (unit.hurtLock) unit.hurtLock = Math.max(0, unit.hurtLock - dt);
      if (unit.slowT) unit.slowT = Math.max(0, unit.slowT - dt);
      if (unit.burnT > 0) {
        unit.burnT = Math.max(0, unit.burnT - dt);
        unit.hp -= (unit.burning || 0) * dt;
        if (unit.burnT <= 0) unit.burning = 0;
        if (unit.hp <= 0) {
          unit.hp = 0;
          const color = unit.team === "player" ? GF.COLORS.glass : GF.COLORS.copper;
          GF.burst(state, unit.x + unit.w / 2, unit.y + unit.h * 0.4, color, 12);
          resolveDeath(state, unit);
          continue;
        }
      }
      if (unit.boss && updateBoss(state, unit, dt)) continue;
      if (updateShelfLeap(state, unit, dt)) continue;
      if (updateHunterLeap(state, unit, dt)) continue;
      if (unit.lobs) {
        updateMortar(state, unit, dt);
        continue;
      }
      const goal = chooseGoal(state, unit);
      if (goal && GF.reach(unit, goal)) {
        const ground = GF.platformUnder(state.platforms, unit.shelf, unit.x, unit.w);
        if (ground && ground.moving) {
          unit.x += ground.dx;
          if (!GF.platformUnder(state.platforms, unit.shelf, unit.x, unit.w)) unit.x -= ground.dx;
        }
        glue(state, unit);
        if (unit.attackCd <= 0) {
          strike(state, unit, goal);
          unit.attackCd = attackCooldown(state, unit);
        }
      } else {
        walkToward(state, unit, goal, dt);
      }
    }

    for (let i = 0; i < state.towers.length; i++) {
      const tower = state.towers[i];
      tower.flash = Math.max(0, tower.flash - dt);
      if (tower.burnT > 0 && tower.hp > 0) {
        tower.burnT = Math.max(0, tower.burnT - dt);
        tower.hp -= (tower.burning || 0) * dt;
        if (tower.burnT <= 0) tower.burning = 0;
        if (tower.hp < 0) tower.hp = 0;
      }
      if (tower.hp <= 0 || tower.dmg <= 0) continue;
      tower.attackCd -= dt;
      const probe = {
        x: tower.x,
        y: tower.y,
        w: tower.w,
        h: tower.h,
        shelf: tower.shelf,
        team: tower.team,
        range: tower.range,
      };
      const options = [];
      for (let u = 0; u < state.units.length; u++) {
        const unit = state.units[u];
        if (unit.team === tower.team || unit.hp <= 0 || unit.leaping) continue;
        if (tower.shelf !== "both" && unit.shelf !== tower.shelf) continue;
        options.push(unit);
      }
      const king = state.king;
      if (king.hearts > 0 && (tower.shelf === "both" || king.shelf === tower.shelf)) {
        options.push({
          x: king.x,
          y: king.y,
          w: king.w,
          h: king.h,
          shelf: king.shelf,
          team: "player",
          isKing: true,
          kind: "king",
        });
      }
      const heralds = [];
      const inRange = [];
      for (let o = 0; o < options.length; o++) {
        if (!GF.reach(probe, options[o])) continue;
        inRange.push(options[o]);
        if (options[o].kind === "herald") heralds.push(options[o]);
      }
      const target = heralds.length ? nearest(probe, heralds) : nearest(probe, inRange);
      if (target && tower.attackCd <= 0) {
        GF.shoot(state, tower, target);
        tower.attackCd = tower.cd;
      }
    }

    state.units = state.units.filter(function (unit) {
      return unit.hp > 0;
    });
  };

  GF.updateProjectiles = function (state, dt) {
    const keep = [];
    for (let i = 0; i < state.projectiles.length; i++) {
      const shot = state.projectiles[i];
      if (shot.lob) {
        shot.life -= dt;
        shot.vy += (shot.g || 980) * dt;
        shot.x += shot.vx * dt;
        shot.y += shot.vy * dt;
        const landY = shot.landY != null ? shot.landY : GF.SHELF_Y[shot.shelf] - 12;
        if ((shot.vy > 0 && shot.y >= landY) || shot.life <= 0) {
          shot.y = landY;
          explodeLob(state, shot);
          continue;
        }
        keep.push(shot);
        continue;
      }

      shot.life -= dt;
      shot.x += shot.vx * dt;
      if (shot.life <= 0 || shot.x < -40 || shot.x > GF.WORLD.w + 40) continue;

      let hit = null;
      let best = Infinity;
      const consider = function (ent) {
        if (!ent || ent.hp <= 0) return;
        if (ent.team === shot.team) return;
        if (ent.leaping) return;
        if (ent.shelf !== "both" && ent.shelf !== shot.shelf) return;
        if (!GF.aabb(shot, ent)) return;
        const d = Math.abs(ent.x + ent.w / 2 - shot.x);
        if (d < best) {
          best = d;
          hit = ent;
        }
      };

      for (let u = 0; u < state.units.length; u++) consider(state.units[u]);
      for (let t = 0; t < state.towers.length; t++) consider(state.towers[t]);

      const king = state.king;
      if (
        shot.team === "enemy" &&
        king.hearts > 0 &&
        king.invuln <= 0 &&
        king.shelf === shot.shelf &&
        GF.aabb(shot, king)
      ) {
        const d = Math.abs(king.x + king.w / 2 - shot.x);
        if (d < best) {
          best = d;
          hit = king;
        }
      }

      if (hit) {
        if (hit === king) GF.hurtKing(state);
        else {
          GF.hurt(state, hit, shot.dmg, shot.x + shot.w / 2);
          if (hit.hp > 0 && shot.burn) applyBurn(hit, shot.burn, shot.burnTime);
          if (hit.hp > 0 && shot.slow) applySlow(hit, shot.slow, shot.slowTime);
        }
        continue;
      }
      keep.push(shot);
    }
    state.projectiles = keep;
  };
})(window.GF);
