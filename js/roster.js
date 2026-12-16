window.GF = window.GF || {};

(function (GF) {
  GF.STARTER_IDS = ["shardlings", "wisp", "herald", "basalt"];

  GF.ROSTER = [
    {
      id: "shardlings",
      name: "Shardlings",
      cost: 2,
      pack: 3,
      cullet: 0,
      blurb: "Three fast bits",
      starter: true,
    },
    {
      id: "wisp",
      name: "Wisp",
      cost: 3,
      pack: 1,
      cullet: 0,
      blurb: "Floats and fires",
      starter: true,
    },
    {
      id: "herald",
      name: "Herald",
      cost: 4,
      pack: 1,
      cullet: 0,
      blurb: "Leaps, draws fire",
      starter: true,
    },
    {
      id: "basalt",
      name: "Basalt",
      cost: 5,
      pack: 1,
      cullet: 0,
      blurb: "Slow stone wall",
      starter: true,
    },
    {
      id: "cinderMotes",
      name: "Cinder Motes",
      cost: 2,
      pack: 5,
      cullet: 30,
      blurb: "Fast specks, very low HP",
      starter: false,
    },
    {
      id: "glassLances",
      name: "Glass Lances",
      cost: 3,
      pack: 2,
      cullet: 36,
      blurb: "Long melee reach, low HP",
      starter: false,
    },
    {
      id: "kilnWhelp",
      name: "Kiln Whelp",
      cost: 3,
      pack: 1,
      cullet: 40,
      blurb: "Burn shot, thin hide",
      starter: false,
    },
    {
      id: "shelfMite",
      name: "Shelf Mite",
      cost: 2,
      pack: 4,
      cullet: 34,
      blurb: "Cheap shelf leaper, light hits",
      starter: false,
    },
    {
      id: "mirrorAcolyte",
      name: "Mirror Acolyte",
      cost: 4,
      pack: 1,
      cullet: 48,
      blurb: "Reflects melee, slow walker",
      starter: false,
    },
    {
      id: "choirBell",
      name: "Choir Bell",
      cost: 4,
      pack: 1,
      cullet: 52,
      blurb: "Slow aura, soft strikes",
      starter: false,
    },
    {
      id: "emberNurse",
      name: "Ember Nurse",
      cost: 4,
      pack: 1,
      cullet: 56,
      blurb: "Heals an ally, barely fights",
      starter: false,
    },
    {
      id: "faultMiner",
      name: "Fault Miner",
      cost: 3,
      pack: 1,
      cullet: 44,
      blurb: "Drops ember on death, plain fight",
      starter: false,
    },
    {
      id: "copperRam",
      name: "Copper Ram",
      cost: 5,
      pack: 1,
      cullet: 60,
      blurb: "Heavy first hit, then slow",
      starter: false,
    },
    {
      id: "prismSnare",
      name: "Prism Snare",
      cost: 4,
      pack: 1,
      cullet: 58,
      blurb: "Ranged slow, low damage",
      starter: false,
    },
    {
      id: "ashColossus",
      name: "Ash Colossus",
      cost: 7,
      pack: 1,
      cullet: 80,
      blurb: "Huge HP, very slow, heavy hits",
      starter: false,
    },
    {
      id: "galeWisp",
      name: "Gale Wisp",
      cost: 3,
      pack: 1,
      cullet: 46,
      blurb: "Fast floater, low shot damage",
      starter: false,
    },
    {
      id: "graveChorus",
      name: "Grave Chorus",
      cost: 5,
      pack: 1,
      cullet: 64,
      blurb: "Spawns 3 Cinder Motes on death",
      starter: false,
    },
    {
      id: "crownThief",
      name: "Crown Thief",
      cost: 4,
      pack: 2,
      cullet: 70,
      blurb: "Runs at towers, fragile siege",
      starter: false,
    },
    {
      id: "twinShards",
      name: "Twin Shards",
      cost: 3,
      pack: 3,
      cullet: 42,
      blurb: "Faster when a twin is adjacent",
      starter: false,
    },
  ];

  GF.cardById = function (id) {
    for (let i = 0; i < GF.ROSTER.length; i++) {
      if (GF.ROSTER[i].id === id) return GF.ROSTER[i];
    }
    return null;
  };

  GF.packOf = function (id) {
    const card = GF.cardById(id);
    if (card && typeof card.pack === "number") return card.pack;
    return 1;
  };
})(window.GF);
