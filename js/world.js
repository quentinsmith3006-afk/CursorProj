window.GF = window.GF || {};

(function (GF) {
  GF.WORLD = { w: 2500, h: 540, viewW: 960, viewH: 540 };
  GF.SHELF_Y = [252, 392];
  GF.GRAVITY = 1650;
  GF.JUMP_V = -760;

  GF.COLORS = {
    abyss: "#0C1214",
    shelf: "#1B2830",
    shelfHi: "#2C4250",
    amber: "#FFB15A",
    glass: "#2EC4B6",
    porcelain: "#F3EDE4",
    emberDeep: "#E36A2E",
    wine: "#7A3E55",
    copper: "#C46B45",
    ink: "#071012",
  };

  function shelfRect(x, y, w, id) {
    return {
      x: x,
      y: y,
      w: w,
      h: 22,
      shelf: id,
      soft: true,
      moving: false,
      dx: 0,
    };
  }

  function moverRect(y, origin, amp, id, phase, speed) {
    return {
      x: origin,
      y: y,
      w: 112,
      h: 18,
      shelf: id,
      soft: true,
      moving: true,
      origin: origin,
      amp: amp,
      phase: phase,
      speed: speed,
      t: 0,
      dx: 0,
    };
  }

  function standardPlatforms() {
    const up = GF.SHELF_Y[0];
    const lo = GF.SHELF_Y[1];
    return [
      shelfRect(48, up, 592, 0),
      shelfRect(800, up, 660, 0),
      shelfRect(1640, up, 840, 0),
      moverRect(up, 664, 24, 0, 0.4, 1.15),
      moverRect(up, 1494, 34, 0, 2.1, 1.15),
      shelfRect(0, lo, 640, 1),
      shelfRect(800, lo, 660, 1),
      shelfRect(1640, lo, 860, 1),
      moverRect(lo, 664, 24, 1, 1.7, 1.15),
      moverRect(lo, 1494, 34, 1, 0.2, 1.15),
    ];
  }

  function bridgeMover(y, leftEnd, rightStart, shelf, phase, speed) {
    const w = 112;
    const leftmost = leftEnd - 18;
    const rightmost = rightStart - w + 18;
    const amp = Math.max(12, (rightmost - leftmost) / 2);
    const origin = (rightmost + leftmost) / 2;
    return moverRect(y, origin, amp, shelf, phase, speed);
  }

  function compileLayout(spec) {
    const built = [];
    function lay(segments, y, shelf) {
      for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        built.push(shelfRect(seg[0], y, seg[1], shelf));
        if (i < segments.length - 1) {
          const leftEnd = seg[0] + seg[1];
          const rightStart = segments[i + 1][0];
          built.push(bridgeMover(y, leftEnd, rightStart, shelf, shelf * 1.4 + i * 1.7, spec.speed));
        }
      }
    }
    lay(spec.up, GF.SHELF_Y[0], 0);
    lay(spec.lo, GF.SHELF_Y[1], 1);
    return built;
  }

  const LAYOUTS = {
    draft: {
      speed: 1.22,
      up: [
        [48, 560],
        [860, 600],
        [1680, 800],
      ],
      lo: [
        [0, 620],
        [880, 580],
        [1660, 820],
      ],
    },
    copper: {
      speed: 1.32,
      up: [
        [40, 700],
        [980, 480],
        [1700, 780],
      ],
      lo: [
        [0, 680],
        [960, 500],
        [1680, 800],
      ],
    },
    ash: {
      speed: 1.45,
      up: [
        [36, 460],
        [760, 500],
        [1540, 940],
      ],
      lo: [
        [0, 500],
        [780, 480],
        [1520, 960],
      ],
    },
    split: {
      speed: 1.55,
      up: [
        [40, 420],
        [760, 520],
        [1580, 900],
      ],
      lo: [
        [0, 440],
        [740, 540],
        [1560, 920],
      ],
    },
    rats: {
      speed: 1.68,
      up: [
        [32, 500],
        [780, 560],
        [1600, 880],
      ],
      lo: [
        [0, 480],
        [760, 580],
        [1580, 900],
      ],
    },
    siege: {
      speed: 1.82,
      up: [
        [40, 600],
        [900, 320],
        [1500, 980],
      ],
      lo: [
        [0, 560],
        [820, 400],
        [1480, 1000],
      ],
    },
    banner: {
      speed: 1.95,
      up: [
        [40, 620],
        [900, 560],
        [1680, 800],
      ],
      lo: [
        [0, 460],
        [700, 460],
        [1460, 1020],
      ],
    },
    deep: {
      speed: 2.05,
      up: [
        [24, 400],
        [680, 440],
        [1400, 1080],
      ],
      lo: [
        [0, 420],
        [660, 460],
        [1400, 1080],
      ],
    },
    crown: {
      speed: 2.2,
      up: [
        [30, 430],
        [690, 420],
        [1360, 1120],
      ],
      lo: [
        [0, 430],
        [670, 440],
        [1360, 1120],
      ],
    },
  };

  GF.createPlatforms = function (layoutId) {
    if (!layoutId || layoutId === "standard" || !LAYOUTS[layoutId]) return standardPlatforms();
    return compileLayout(LAYOUTS[layoutId]);
  };

  GF.createBlocks = function (spots) {
    const list = spots || [
      { x: 300, shelf: 1 },
      { x: 340, shelf: 0 },
      { x: 1080, shelf: 1 },
      { x: 1160, shelf: 0 },
    ];
    const out = [];
    for (let i = 0; i < list.length; i++) {
      out.push({
        x: list[i].x,
        y: GF.SHELF_Y[list[i].shelf] - 102,
        w: 30,
        h: 26,
        shelf: list[i].shelf,
        cd: 0,
        bump: 0,
      });
    }
    return out;
  };

  function pool() {
    const out = [];
    for (let i = 0; i < arguments.length; i += 2) {
      out.push({ id: arguments[i], w: arguments[i + 1] });
    }
    return out;
  }

  const BASE = pool("shardlings", 4, "wisp", 3, "herald", 2, "basalt", 2);

  function withPool(extra) {
    const out = [];
    for (let i = 0; i < BASE.length; i++) out.push(BASE[i]);
    for (let i = 0; i < extra.length; i++) out.push(extra[i]);
    return out;
  }

  GF.LEVELS = [
    {
      index: 1,
      name: "First Crack",
      layout: "standard",
      blocks: [
        { x: 300, shelf: 1 },
        { x: 340, shelf: 0 },
        { x: 1080, shelf: 1 },
        { x: 1160, shelf: 0 },
      ],
      emberPlayer: 5,
      emberEnemy: 5,
      emberMul: 1,
      deployCd: 3.1,
      aiStart: 1.4,
      hpMul: 1,
      dmgMul: 1,
      monolith: 640,
      princess: 380,
      princessDmg: 14,
      princessCd: 1.15,
      crown: 820,
      crownDmg: 16,
      crownCd: 0.95,
      pool: withPool([]),
      spawns: [
        { id: "shardlings", shelf: 1, x: 1040, n: 2 },
        { id: "shardlings", shelf: 0, x: 1120, n: 1 },
      ],
      boss: {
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
    },
    {
      index: 2,
      name: "Warm Draft",
      layout: "draft",
      blocks: [
        { x: 260, shelf: 1 },
        { x: 180, shelf: 0 },
        { x: 1100, shelf: 1 },
        { x: 1200, shelf: 0 },
      ],
      emberPlayer: 5,
      emberEnemy: 5,
      emberMul: 1.06,
      deployCd: 2.85,
      aiStart: 1.25,
      hpMul: 1.12,
      dmgMul: 1.08,
      monolith: 680,
      princess: 460,
      princessDmg: 15,
      princessCd: 1.1,
      crown: 980,
      crownDmg: 17,
      crownCd: 0.91,
      pool: withPool([{ id: "brute", w: 2 }]),
      spawns: [
        { id: "shardlings", shelf: 1, x: 1100, n: 2 },
        { id: "brute", shelf: 1, x: 1280, n: 1 },
      ],
      boss: {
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
    },
    {
      index: 3,
      name: "Copper Walk",
      layout: "copper",
      blocks: [
        { x: 300, shelf: 1 },
        { x: 400, shelf: 0 },
        { x: 1120, shelf: 1 },
        { x: 1100, shelf: 0 },
      ],
      emberPlayer: 5,
      emberEnemy: 6,
      emberMul: 1.12,
      deployCd: 2.6,
      aiStart: 1.15,
      hpMul: 1.24,
      dmgMul: 1.16,
      monolith: 730,
      princess: 550,
      princessDmg: 16,
      princessCd: 1.05,
      crown: 1160,
      crownDmg: 19,
      crownCd: 0.87,
      pool: withPool([
        { id: "brute", w: 2 },
        { id: "hunter", w: 2 },
      ]),
      spawns: [
        { id: "shardlings", shelf: 1, x: 1100, n: 2 },
        { id: "hunter", shelf: 0, x: 1200, n: 1 },
      ],
      boss: {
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
    },
    {
      index: 4,
      name: "Ash Between",
      layout: "ash",
      blocks: [
        { x: 220, shelf: 1 },
        { x: 200, shelf: 0 },
        { x: 980, shelf: 1 },
      ],
      emberPlayer: 5,
      emberEnemy: 6,
      emberMul: 1.18,
      deployCd: 2.35,
      aiStart: 1.05,
      hpMul: 1.36,
      dmgMul: 1.25,
      monolith: 780,
      princess: 650,
      princessDmg: 18,
      princessCd: 1,
      crown: 1360,
      crownDmg: 20,
      crownCd: 0.83,
      pool: withPool([
        { id: "brute", w: 2 },
        { id: "hunter", w: 2 },
        { id: "rats", w: 3 },
      ]),
      spawns: [
        { id: "rats", shelf: 1, x: 980, n: 4 },
        { id: "wisp", shelf: 0, x: 1000, n: 1 },
      ],
      boss: {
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
    },
    {
      index: 5,
      name: "Split Shelf",
      layout: "split",
      blocks: [
        { x: 200, shelf: 1 },
        { x: 900, shelf: 0 },
        { x: 1000, shelf: 1 },
      ],
      emberPlayer: 5,
      emberEnemy: 7,
      emberMul: 1.10,
      deployCd: 2.55,
      aiStart: 0.95,
      hpMul: 1.28,
      dmgMul: 1.16,
      monolith: 840,
      princess: 580,
      princessDmg: 15,
      princessCd: 0.95,
      crown: 1200,
      crownDmg: 22,
      crownCd: 0.79,
      pool: withPool([
        { id: "brute", w: 2 },
        { id: "hunter", w: 2 },
        { id: "rats", w: 3 },
        { id: "mortar", w: 2 },
      ]),
      spawns: [
        { id: "mortar", shelf: 1, x: 1760, n: 1 },
        { id: "shardlings", shelf: 0, x: 1000, n: 2 },
      ],
      boss: {
        name: "Basalt Vow",
        mark: "vow",
        specials: ["slam"],
        hp: 1480,
        dmg: 26,
        speed: 46,
        w: 80,
        h: 76,
        cd: 1.3,
        range: 44,
        shield: 0.5,
        slamEvery: 3.6,
        slamWind: 0.8,
        slamReach: 120,
        slamMul: 1.75,
      },
    },
    {
      index: 6,
      name: "Ratglass",
      layout: "rats",
      blocks: [
        { x: 200, shelf: 1 },
        { x: 280, shelf: 0 },
        { x: 1000, shelf: 1 },
        { x: 1100, shelf: 0 },
      ],
      emberPlayer: 5,
      emberEnemy: 7,
      emberMul: 1.14,
      deployCd: 2.40,
      aiStart: 0.85,
      hpMul: 1.36,
      dmgMul: 1.22,
      monolith: 910,
      princess: 660,
      princessDmg: 16,
      princessCd: 0.9,
      crown: 1360,
      crownDmg: 24,
      crownCd: 0.75,
      pool: withPool([
        { id: "brute", w: 2 },
        { id: "hunter", w: 2 },
        { id: "rats", w: 4 },
        { id: "mortar", w: 2 },
        { id: "banner", w: 2 },
      ]),
      spawns: [
        { id: "rats", shelf: 1, x: 1000, n: 4 },
        { id: "banner", shelf: 0, x: 1760, n: 1 },
      ],
      boss: {
        name: "Ratglass King",
        mark: "ratking",
        specials: ["summon"],
        hp: 1640,
        dmg: 18,
        speed: 96,
        w: 76,
        h: 72,
        cd: 0.95,
        range: 38,
        summon: "rats",
        summonN: 4,
        summonEvery: 6.8,
      },
    },
    {
      index: 7,
      name: "Siege Glow",
      layout: "siege",
      blocks: [
        { x: 240, shelf: 1 },
        { x: 220, shelf: 0 },
      ],
      emberPlayer: 5,
      emberEnemy: 7,
      emberMul: 1.18,
      deployCd: 2.25,
      aiStart: 0.75,
      hpMul: 1.44,
      dmgMul: 1.28,
      monolith: 980,
      princess: 740,
      princessDmg: 17,
      princessCd: 0.86,
      crown: 1520,
      crownDmg: 26,
      crownCd: 0.72,
      pool: withPool([
        { id: "brute", w: 3 },
        { id: "hunter", w: 3 },
        { id: "rats", w: 3 },
        { id: "mortar", w: 3 },
        { id: "banner", w: 2 },
      ]),
      spawns: [
        { id: "mortar", shelf: 0, x: 1760, n: 1 },
        { id: "brute", shelf: 1, x: 1800, n: 1 },
      ],
      boss: {
        name: "Siege Kiln",
        mark: "kiln",
        specials: ["volley"],
        hp: 1860,
        dmg: 18,
        speed: 50,
        w: 78,
        h: 70,
        cd: 1.15,
        range: 42,
        volleyN: 3,
        volleyDmg: 22,
        volleyEvery: 2.8,
        lobRadius: 58,
      },
    },
    {
      index: 8,
      name: "Banner Fault",
      layout: "banner",
      blocks: [
        { x: 200, shelf: 1 },
        { x: 240, shelf: 0 },
        { x: 1000, shelf: 0 },
      ],
      emberPlayer: 5,
      emberEnemy: 7,
      emberMul: 1.22,
      deployCd: 2.10,
      aiStart: 0.65,
      hpMul: 1.54,
      dmgMul: 1.36,
      monolith: 1060,
      princess: 830,
      princessDmg: 18,
      princessCd: 0.82,
      crown: 1700,
      crownDmg: 28,
      crownCd: 0.69,
      pool: withPool([
        { id: "brute", w: 3 },
        { id: "hunter", w: 2 },
        { id: "rats", w: 3 },
        { id: "mortar", w: 3 },
        { id: "banner", w: 3 },
      ]),
      spawns: [
        { id: "banner", shelf: 1, x: 1700, n: 1 },
        { id: "hunter", shelf: 0, x: 1100, n: 1 },
        { id: "shardlings", shelf: 0, x: 1000, n: 2 },
      ],
      boss: {
        name: "Ash Banner",
        mark: "banner",
        specials: ["banner", "slam"],
        hp: 2100,
        dmg: 24,
        speed: 62,
        w: 72,
        h: 86,
        cd: 1.15,
        range: 40,
        aura: 180,
        auraDmg: 1.4,
        auraSpeed: 1.18,
        slamEvery: 4,
        slamWind: 0.72,
        slamReach: 116,
        slamMul: 1.7,
      },
    },
    {
      index: 9,
      name: "Deep Court",
      layout: "deep",
      blocks: [
        { x: 180, shelf: 1 },
        { x: 160, shelf: 0 },
        { x: 860, shelf: 0 },
      ],
      emberPlayer: 5,
      emberEnemy: 8,
      emberMul: 1.28,
      deployCd: 1.95,
      aiStart: 0.55,
      hpMul: 1.64,
      dmgMul: 1.44,
      monolith: 1150,
      princess: 920,
      princessDmg: 19,
      princessCd: 0.78,
      crown: 1900,
      crownDmg: 30,
      crownCd: 0.66,
      pool: withPool([
        { id: "brute", w: 3 },
        { id: "hunter", w: 3 },
        { id: "rats", w: 4 },
        { id: "mortar", w: 3 },
        { id: "banner", w: 3 },
      ]),
      spawns: [
        { id: "brute", shelf: 1, x: 1700, n: 1 },
        { id: "mortar", shelf: 0, x: 1760, n: 1 },
        { id: "hunter", shelf: 1, x: 900, n: 1 },
      ],
      boss: {
        name: "Court Hunter",
        mark: "hunter",
        specials: ["leap", "volley"],
        hp: 2360,
        dmg: 28,
        speed: 112,
        w: 66,
        h: 74,
        cd: 0.95,
        range: 38,
        leapEvery: 2.2,
        leapV: -880,
        volleyN: 3,
        volleyDmg: 16,
        volleyEvery: 3.6,
        lobRadius: 44,
      },
    },
    {
      index: 10,
      name: "Crownfall",
      layout: "crown",
      blocks: [
        { x: 160, shelf: 1 },
        { x: 180, shelf: 0 },
      ],
      emberPlayer: 5,
      emberEnemy: 8,
      emberMul: 1.34,
      deployCd: 1.80,
      aiStart: 0.45,
      hpMul: 1.76,
      dmgMul: 1.52,
      monolith: 1240,
      princess: 1020,
      princessDmg: 21,
      princessCd: 0.74,
      crown: 2100,
      crownDmg: 33,
      crownCd: 0.62,
      pool: pool(
        "shardlings",
        3,
        "wisp",
        2,
        "herald",
        2,
        "basalt",
        2,
        "brute",
        3,
        "hunter",
        3,
        "rats",
        4,
        "mortar",
        3,
        "banner",
        3
      ),
      spawns: [
        { id: "banner", shelf: 0, x: 1800, n: 1 },
        { id: "mortar", shelf: 1, x: 1760, n: 1 },
        { id: "rats", shelf: 1, x: 900, n: 4 },
        { id: "brute", shelf: 0, x: 1680, n: 1 },
      ],
      boss: {
        name: "Crownfault",
        mark: "crown",
        specials: ["slam", "summon", "volley"],
        hp: 2800,
        dmg: 34,
        speed: 76,
        w: 90,
        h: 96,
        cd: 1.05,
        range: 48,
        slamEvery: 4.4,
        slamWind: 0.8,
        slamReach: 132,
        slamMul: 1.8,
        summon: "herald",
        summonN: 1,
        summonEvery: 8,
        volleyN: 3,
        volleyDmg: 18,
        volleyEvery: 3.6,
        lobRadius: 52,
      },
    },
  ];

  GF.aabb = function (a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  };

  GF.platformUnder = function (platforms, shelf, x, w) {
    const cx = x + w / 2;
    let best = null;
    for (let i = 0; i < platforms.length; i++) {
      const p = platforms[i];
      if (p.shelf !== shelf) continue;
      if (cx < p.x || cx > p.x + p.w) continue;
      if (!best || p.y < best.y) best = p;
    }
    return best;
  };

  GF.snapToFloor = function (platforms, shelf, x, w, preferDir) {
    if (GF.platformUnder(platforms, shelf, x, w)) return x;
    const dirs = preferDir === 0 ? [-1, 1] : [preferDir, -preferDir];
    for (let d = 0; d < dirs.length; d++) {
      const dir = dirs[d];
      for (let i = 8; i <= 320; i += 8) {
        const nx = x + dir * i;
        if (nx < 0 || nx > GF.WORLD.w - w) continue;
        if (GF.platformUnder(platforms, shelf, nx, w)) return nx;
      }
    }
    return null;
  };

  GF.updatePlatforms = function (state, dt) {
    const list = state.platforms;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (!p.moving) {
        p.dx = 0;
        continue;
      }
      p.t += dt;
      const nx = p.origin + Math.sin(p.t * p.speed + p.phase) * p.amp;
      p.dx = nx - p.x;
      p.x = nx;
    }
  };

  GF.updateProps = function (state, dt) {
    for (let i = 0; i < state.blocks.length; i++) {
      const b = state.blocks[i];
      b.cd = Math.max(0, b.cd - dt);
      b.bump = Math.max(0, b.bump - dt * 2.5);
    }
    state.deny = Math.max(0, state.deny - dt);
    for (let i = 0; i < state.particles.length; i++) {
      const p = state.particles[i];
      p.life -= dt;
      p.vy += 420 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    state.particles = state.particles.filter(function (p) {
      return p.life > 0;
    });
    for (let i = 0; i < state.floaters.length; i++) {
      const f = state.floaters[i];
      f.life -= dt;
      f.y -= 26 * dt;
    }
    state.floaters = state.floaters.filter(function (f) {
      return f.life > 0;
    });
  };

  GF.burst = function (state, x, y, color, n) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 28 + Math.random() * 110;
      state.particles.push({
        x: x,
        y: y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 50,
        life: 0.35 + Math.random() * 0.35,
        max: 0.7,
        color: color,
        s: 2 + Math.random() * 3,
      });
    }
    if (state.particles.length > 120) {
      state.particles.splice(0, state.particles.length - 120);
    }
  };

  GF.floater = function (state, x, y, text, color) {
    state.floaters.push({
      x: x,
      y: y,
      text: text,
      life: 0.85,
      max: 0.85,
      color: color || GF.COLORS.amber,
    });
  };
})(window.GF);
