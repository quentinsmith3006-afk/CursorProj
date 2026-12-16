window.GF = window.GF || {};

(function (GF) {
  function copyDef(def) {
    const out = {};
    if (!def) return out;
    for (const key in def) {
      if (!Object.prototype.hasOwnProperty.call(def, key)) continue;
      const value = def[key];
      if (Array.isArray(value)) {
        const next = [];
        for (let i = 0; i < value.length; i++) next.push(value[i]);
        out[key] = next;
      } else {
        out[key] = value;
      }
    }
    return out;
  }

  function variant(base, name, hp) {
    const def = copyDef(base);
    def.name = name;
    def.hp = hp;
    return def;
  }

  const EARLY = [
    {
      name: "Cinder Warden",
      mark: "warden",
      specials: ["slam"],
      hp: 740,
      dmg: 20,
      speed: 52,
      w: 68,
      h: 74,
      cd: 1.25,
      range: 42,
      slamEvery: 3.8,
      slamWind: 0.78,
      slamReach: 108,
      slamMul: 1.65,
    },
    {
      name: "Fault Leaper",
      mark: "leaper",
      specials: ["leap"],
      hp: 900,
      dmg: 22,
      speed: 108,
      w: 62,
      h: 68,
      cd: 1.05,
      range: 36,
      leapEvery: 2.4,
      leapV: -860,
    },
    {
      name: "Ash Caller",
      mark: "caller",
      specials: ["summon"],
      hp: 1060,
      dmg: 20,
      speed: 68,
      w: 72,
      h: 80,
      cd: 1.15,
      range: 40,
      summon: "shardlings",
      summonN: 2,
      summonEvery: 6.2,
    },
    {
      name: "Kiln Volley",
      mark: "volley",
      specials: ["volley"],
      hp: 1220,
      dmg: 16,
      speed: 58,
      w: 74,
      h: 70,
      cd: 1.2,
      range: 40,
      volleyN: 3,
      volleyDmg: 14,
      volleyEvery: 3.3,
      lobRadius: 46,
    },
  ];

  const BELL = {
    name: "Fault Bell",
    mark: "bell",
    specials: ["slam"],
    hp: 700,
    dmg: 18,
    speed: 42,
    w: 58,
    h: 66,
    cd: 1.3,
    range: 40,
    slamEvery: 4.1,
    slamWind: 0.74,
    slamReach: 100,
    slamMul: 1.55,
  };

  const WIDOW = {
    name: "Shelf Widow",
    mark: "widow",
    specials: ["leap"],
    hp: 800,
    dmg: 16,
    speed: 74,
    w: 52,
    h: 60,
    cd: 1.02,
    range: 34,
    leapEvery: 2.5,
    leapV: -800,
  };

  const PRISM = {
    name: "Choir Prism",
    mark: "prism",
    specials: ["volley"],
    hp: 820,
    dmg: 14,
    speed: 48,
    w: 56,
    h: 62,
    cd: 1.18,
    range: 42,
    volleyN: 3,
    volleyDmg: 10,
    volleyEvery: 3.4,
    lobRadius: 44,
    volleyBoth: true,
  };

  const MIME = {
    name: "Pit Mime",
    mark: "mime",
    specials: ["summon"],
    hp: 760,
    dmg: 16,
    speed: 68,
    w: 54,
    h: 64,
    cd: 1.05,
    range: 36,
    summon: "rats",
    summonN: 3,
    summonEvery: 6.5,
  };

  const SAINT = {
    name: "Copper Saint",
    mark: "saint",
    specials: ["banner", "heal"],
    hp: 900,
    dmg: 16,
    speed: 50,
    w: 56,
    h: 74,
    cd: 1.12,
    range: 38,
    aura: 160,
    auraDmg: 1.36,
    auraSpeed: 1.16,
    healEvery: 4,
    healAmt: 18,
    healRange: 160,
  };

  const GARDENER = {
    name: "Ash Gardener",
    mark: "gardener",
    specials: ["plant"],
    hp: 860,
    dmg: 14,
    speed: 40,
    w: 58,
    h: 66,
    cd: 1.22,
    range: 40,
    plantEvery: 8,
  };

  const TWINS = {
    name: "Kindling Twins",
    mark: "kindling",
    specials: ["leap"],
    hp: 600,
    dmg: 14,
    speed: 120,
    w: 46,
    h: 52,
    cd: 0.88,
    range: 32,
    leapEvery: 2.15,
    leapV: -900,
  };

  const TITAN = {
    name: "Glass Titan",
    mark: "titan",
    specials: ["slam", "molt"],
    hp: 2000,
    dmg: 22,
    speed: 20,
    w: 110,
    h: 96,
    cd: 1.4,
    range: 46,
    slamEvery: 5.2,
    slamWind: 1.05,
    slamReach: 130,
    slamMul: 1.5,
    moltEvery: 7,
  };

  function earlyDef(number, fallback) {
    const levels = GF.LEVELS;
    const level = levels && levels[number - 1];
    if (level && level.boss) return copyDef(level.boss);
    return copyDef(fallback);
  }

  GF.bossQueue = function (levelIndex) {
    const n = levelIndex | 0;
    if (n === 1) return [earlyDef(1, EARLY[0])];
    if (n === 2) return [earlyDef(2, EARLY[1])];
    if (n === 3) return [earlyDef(3, EARLY[2])];
    if (n === 4) return [earlyDef(4, EARLY[3])];
    if (n === 5) return [copyDef(BELL), copyDef(WIDOW)];
    if (n === 6) return [copyDef(PRISM), copyDef(MIME)];
    if (n === 7) return [copyDef(SAINT), copyDef(GARDENER)];
    if (n === 8) {
      return [copyDef(TWINS), variant(BELL, "Deep Bell", 760), variant(WIDOW, "Crown Widow", 820)];
    }
    if (n === 9) {
      return [
        variant(PRISM, "Deep Prism", 860),
        variant(MIME, "Crown Mime", 800),
        variant(SAINT, "Crown Saint", 940),
      ];
    }
    if (n === 10) {
      return [copyDef(TITAN), variant(GARDENER, "Deep Gardener", 700), variant(TWINS, "Ash Twins", 560)];
    }
    return [];
  };

  function crownOf(state) {
    const towers = state.towers;
    if (!towers) return null;
    for (let i = 0; i < towers.length; i++) {
      if (towers[i] && towers[i].kind === "crown") return towers[i];
    }
    return null;
  }

  function livingBoss(state, id) {
    if (id == null || !state.units) return null;
    for (let i = 0; i < state.units.length; i++) {
      const unit = state.units[i];
      if (unit && unit.id === id && unit.hp > 0) return unit;
    }
    return null;
  }

  function slotLine(count, slot) {
    if (count <= 1) return 0.5;
    if (slot <= 0) return 0.7;
    if (slot === 1) return 0.4;
    return 0.2;
  }

  function ensureBossState(state) {
    if (!state.bossQueue) state.bossQueue = GF.bossQueue(state.levelIndex || 1);
    if (typeof state.bossesSpawned !== "number") state.bossesSpawned = 0;
    if (state.livingBossId === undefined) state.livingBossId = null;
  }

  function summonBoss(state, def) {
    if (!def || !state.platforms || !GF.snapToFloor || !GF.platformUnder) return null;
    const counts = [0, 0];
    const units = state.units || [];
    for (let i = 0; i < units.length; i++) {
      const unit = units[i];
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
    if (sx == null || !platform) return null;
    const specials = [];
    const from = def.specials || ["slam"];
    for (let i = 0; i < from.length; i++) specials.push(from[i]);
    let aura = 0;
    for (let i = 0; i < specials.length; i++) {
      if (specials[i] === "banner") aura = def.aura || 170;
    }
    if (typeof state.nextId !== "number") state.nextId = 1;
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
      hunts: false,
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
      cds: {
        slam: 1.5,
        leap: 0.9,
        summon: 2.4,
        volley: 1.6,
        molt: def.moltEvery || 7,
        heal: def.healEvery || 4,
        plant: def.plantEvery || 8,
      },
      gap: {
        slam: def.slamEvery || 3.8,
        leap: def.leapEvery || 2.6,
        summon: def.summonEvery || 6.4,
        volley: def.volleyEvery || 3.2,
        molt: def.moltEvery || 7,
        heal: def.healEvery || 4,
        plant: def.plantEvery || 8,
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
      volleyBoth: !!(def.volleyBoth || def.mark === "prism"),
      healAmt: def.healAmt || 18,
      healRange: def.healRange || 160,
    };
    if (!state.units) state.units = [];
    state.units.push(unit);
    state.shake = Math.max(state.shake || 0, 11);
    if (typeof GF.floater === "function") {
      GF.floater(state, unit.x + unit.w / 2, unit.y - 8, unit.name, GF.COLORS.amber);
    }
    if (typeof GF.burst === "function") {
      GF.burst(state, unit.x + unit.w / 2, unit.y + unit.h / 2, GF.COLORS.copper, 16);
    }
    return unit;
  }

  GF.maybeSpawnBosses = function (state) {
    if (!state) return false;
    if (state.status && state.status !== "playing") return false;
    ensureBossState(state);
    const queue = state.bossQueue;
    if (!queue || state.bossesSpawned >= queue.length) return false;
    if (livingBoss(state, state.livingBossId)) return false;
    state.livingBossId = null;
    const crown = crownOf(state);
    if (!crown || !(crown.maxHp > 0) || !(crown.hp > 0)) return false;
    const line = slotLine(queue.length, state.bossesSpawned);
    if (crown.hp > crown.maxHp * line) return false;
    const unit = summonBoss(state, queue[state.bossesSpawned]);
    if (!unit) return false;
    state.bossesSpawned += 1;
    state.livingBossId = unit.id;
    return true;
  };

  function listed(unit, name) {
    const order = unit.specials;
    if (!order) return false;
    for (let i = 0; i < order.length; i++) {
      if (order[i] === name) return true;
    }
    return false;
  }

  function cooled(unit, name) {
    return !!(unit.cds && unit.cds[name] != null && unit.cds[name] <= 0);
  }

  function arm(unit, name, fallback) {
    const gap = unit.gap && unit.gap[name] != null ? unit.gap[name] : fallback;
    if (!unit.cds) unit.cds = {};
    unit.cds[name] = gap;
  }

  function shed(state, unit) {
    if (typeof GF.spawnTroop === "function") {
      GF.spawnTroop(state, "shardlings", unit.team, unit.shelf, unit.x + unit.w + 8, 2);
    }
    if (typeof GF.floater === "function") {
      GF.floater(state, unit.x + unit.w / 2, unit.y - 12, "Molt", GF.COLORS.amber);
    }
    if (typeof GF.burst === "function") {
      GF.burst(state, unit.x + unit.w / 2, unit.y + 10, GF.COLORS.copper, 8);
    }
  }

  function hymn(state, unit) {
    const range = unit.healRange || 160;
    const amt = unit.healAmt || 18;
    const ax = unit.x + unit.w / 2;
    const units = state.units || [];
    for (let i = 0; i < units.length; i++) {
      const ally = units[i];
      if (!ally || ally === unit || ally.hp <= 0 || ally.team !== unit.team) continue;
      if (ally.shelf !== unit.shelf) continue;
      if (Math.abs(ally.x + ally.w / 2 - ax) > range) continue;
      const cap = ally.maxHp != null ? ally.maxHp : ally.hp + amt;
      ally.hp = Math.min(cap, ally.hp + amt);
    }
    if (typeof GF.floater === "function") {
      GF.floater(state, unit.x + unit.w / 2, unit.y - 12, "Hymn", GF.COLORS.porcelain);
    }
  }

  function ensureSaplingLook() {
    if (!GF.LOOKS) GF.LOOKS = {};
    if (typeof GF.LOOKS.sapling === "function") return;
    GF.LOOKS.sapling = function (ctx, entity) {
      const wine = (GF.COLORS && GF.COLORS.wine) || "#7A3E55";
      const glass = (GF.COLORS && GF.COLORS.glass) || "#2EC4B6";
      ctx.fillStyle = wine;
      ctx.fillRect(entity.x, entity.y + entity.h * 0.42, entity.w, entity.h * 0.58);
      ctx.fillStyle = glass;
      ctx.beginPath();
      ctx.arc(
        entity.x + entity.w * 0.5,
        entity.y + entity.h * 0.32,
        Math.max(4, entity.w * 0.22),
        0,
        Math.PI * 2
      );
      ctx.fill();
    };
  }

  function sow(state, unit) {
    const w = 28;
    const h = 22;
    const tries = [unit.x + unit.w + 12, unit.x - w - 12, unit.x];
    let sx = null;
    let platform = null;
    for (let i = 0; i < tries.length; i++) {
      const prefer = i === 1 ? -1 : 1;
      const candidate = GF.snapToFloor(state.platforms, unit.shelf, tries[i], w, prefer);
      if (candidate == null) continue;
      platform = GF.platformUnder(state.platforms, unit.shelf, candidate, w);
      if (!platform) continue;
      sx = candidate;
      break;
    }
    if (sx == null || !platform) return false;
    if (typeof state.nextId !== "number") state.nextId = 1;
    if (!state.units) state.units = [];
    const sapling = {
      id: state.nextId++,
      kind: "sapling",
      team: "enemy",
      shelf: unit.shelf,
      x: sx,
      y: platform.y - h,
      w: w,
      h: h,
      hp: 80,
      maxHp: 80,
      dmg: 12,
      baseDmg: 12,
      speed: 0,
      baseSpeed: 0,
      range: 460,
      cd: 2.4,
      attackCd: 0.6,
      dir: -1,
      floatY: 0,
      ranged: false,
      shotSpeed: 0,
      lobs: true,
      lobRadius: 44,
      shield: 0,
      hunts: false,
      aura: 0,
      auraDmg: 1,
      auraSpeed: 1,
      buffed: 0,
      leaping: false,
      leapCd: 9,
      leapFrom: unit.shelf,
      vy: 0,
      flash: 0,
      swing: 0,
    };
    state.units.push(sapling);
    ensureSaplingLook();
    if (typeof GF.floater === "function") {
      GF.floater(state, sapling.x + sapling.w / 2, sapling.y - 10, "Plant", GF.COLORS.amber);
    }
    if (typeof GF.burst === "function") {
      GF.burst(state, sapling.x + sapling.w / 2, sapling.y + 8, GF.COLORS.copper, 6);
    }
    return true;
  }

  function lob(state, attacker, targetX, targetShelf, dmg) {
    if (!GF.SHELF_Y) return;
    const surface = GF.SHELF_Y[targetShelf];
    if (surface == null) return;
    if (!state.projectiles) state.projectiles = [];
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

  function rain(state, unit) {
    const n = unit.volleyN || 3;
    const dmg = unit.volleyDmg || unit.dmg;
    const king = state.king;
    let aim = 480;
    let kingShelf = 1;
    if (king && king.hearts > 0 && (king.shelf === 0 || king.shelf === 1)) {
      aim = king.x + king.w / 2;
      kingShelf = king.shelf;
    }
    const other = kingShelf === 0 ? 1 : 0;
    for (let i = 0; i < n; i++) {
      const shelf = i % 2 === 0 ? kingShelf : other;
      const offset = (i - (n - 1) / 2) * 70;
      lob(state, unit, aim + offset, shelf, dmg);
    }
    unit.swing = 0.2;
  }

  GF.bossSpecial = function (state, unit, dt) {
    if (!state || !unit || !unit.boss || unit.hp <= 0) return false;
    if (!(dt >= 0)) return false;
    let took = false;
    if (listed(unit, "molt") && cooled(unit, "molt")) {
      shed(state, unit);
      arm(unit, "molt", 7);
      took = true;
    }
    if (listed(unit, "heal") && cooled(unit, "heal")) {
      hymn(state, unit);
      arm(unit, "heal", 4);
    }
    if (listed(unit, "plant") && cooled(unit, "plant")) {
      if (sow(state, unit)) arm(unit, "plant", 8);
      else unit.cds.plant = 0.45;
    }
    if (unit.volleyBoth && listed(unit, "volley") && cooled(unit, "volley")) {
      rain(state, unit);
      arm(unit, "volley", 3.2);
      took = true;
    }
    return took;
  };

  ensureSaplingLook();
})(window.GF);
