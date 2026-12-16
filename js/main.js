window.GF = window.GF || {};

(function (GF) {
  const STEP = 1 / 60;

  GF.SAVE_KEY = "Glassfault";

  GF.readProgress = function () {
    const fallback = { unlocked: 1, cleared: false };
    try {
      const raw = localStorage.getItem(GF.SAVE_KEY);
      if (!raw) return fallback;
      const data = JSON.parse(raw);
      let unlocked = parseInt(data && data.unlocked, 10);
      if (!(unlocked >= 1)) unlocked = 1;
      if (unlocked > 10) unlocked = 10;
      const cleared = !!(data && data.cleared);
      if (cleared) unlocked = 10;
      return { unlocked: unlocked, cleared: cleared };
    } catch (err) {
      return fallback;
    }
  };

  GF.recordWin = function (levelNumber) {
    const progress = GF.readProgress();
    let unlocked = Math.max(progress.unlocked, Math.min(10, levelNumber + 1));
    const cleared = !!(progress.cleared || levelNumber >= 10);
    if (cleared) unlocked = 10;
    const next = { unlocked: unlocked, cleared: cleared };
    try {
      const raw = localStorage.getItem(GF.SAVE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (data && typeof data === "object" && !Array.isArray(data)) {
          const keys = Object.keys(data);
          for (let i = 0; i < keys.length; i++) {
            if (keys[i] === "unlocked" || keys[i] === "cleared") continue;
            next[keys[i]] = data[keys[i]];
          }
        }
      }
      localStorage.setItem(GF.SAVE_KEY, JSON.stringify(next));
    } catch (err) {
      /* storage unavailable */
    }
    return { unlocked: unlocked, cleared: cleared };
  };

  GF.createMatch = function (levelNumber) {
    if (typeof GF.applyLoadout === "function") GF.applyLoadout();
    const count = GF.LEVELS.length;
    let index = levelNumber || 1;
    if (index < 1 || index > count) index = 1;
    const level = GF.LEVELS[index - 1];
    const state = {
      time: 0,
      status: "playing",
      reason: "",
      levelIndex: index,
      levelName: level.name,
      ember: { player: level.emberPlayer, enemy: level.emberEnemy },
      emberMul: level.emberMul,
      hpMul: level.hpMul,
      dmgMul: level.dmgMul,
      deployCd: level.deployCd,
      pool: level.pool,
      bossDef: level.boss,
      bossSpawned: false,
      saved: false,
      selected: 0,
      deny: 0,
      cameraX: 0,
      shake: 0,
      nextId: 1,
      aiCd: level.aiStart,
      platforms: GF.createPlatforms(level.layout),
      blocks: GF.createBlocks(level.blocks),
      towers: GF.createTowers(level),
      units: [],
      projectiles: [],
      particles: [],
      floaters: [],
      king: null,
    };
    state.king = GF.createKing();
    for (let i = 0; i < level.spawns.length; i++) {
      const spawn = level.spawns[i];
      GF.spawnTroop(state, spawn.id, "enemy", spawn.shelf, spawn.x, spawn.n);
    }
    return state;
  };

  GF.step = function (state, input, dt) {
    if (state.status !== "playing") {
      input.jumpQueued = false;
      input.jabQueued = false;
      input.deployQueued = false;
      input.dropQueued = false;
      input.pointer = null;
      input.card = null;
      return;
    }

    state.time += dt;
    const surge = state.time >= 60 ? 2 : 1;
    const rate = surge / 2.8;
    if (typeof GF.ensureEconomy === "function") GF.ensureEconomy(state);
    const emberCap = typeof GF.emberCap === "function" ? GF.emberCap(state) : 10;
    state.ember.player = Math.min(emberCap, state.ember.player + rate * dt);
    state.ember.enemy = Math.min(10, state.ember.enemy + rate * (state.emberMul || 1) * dt);

    GF.updatePlatforms(state, dt);
    GF.updateKing(state, input, dt);
    GF.updateUnits(state, dt);
    GF.updateProjectiles(state, dt);
    GF.updateAI(state, dt);
    GF.updateProps(state, dt);

    const crown = state.towers.find(function (tower) {
      return tower.kind === "crown";
    });
    const heart = state.towers.find(function (tower) {
      return tower.kind === "monolith";
    });
    if (typeof GF.maybeSpawnBosses === "function") {
      GF.maybeSpawnBosses(state);
    } else if (
      crown &&
      crown.hp > 0 &&
      !state.bossSpawned &&
      crown.hp <= crown.maxHp * 0.5
    ) {
      if (GF.spawnBoss(state)) state.bossSpawned = true;
    }
    if (crown && crown.hp <= 0) {
      state.status = "won";
      state.reason = "crown";
    } else if (heart && heart.hp <= 0) {
      state.status = "lost";
      state.reason = "monolith";
    } else if (state.king.hearts <= 0) {
      state.status = "lost";
      state.reason = "hearts";
    }

    if (state.status === "won" && !state.saved) {
      state.saved = true;
      if (GF.recordWin) GF.recordWin(state.levelIndex);
      if (typeof GF.awardCullet === "function") GF.awardCullet(state.levelIndex);
    }

    const look = state.king.x + state.king.w * 0.5 - GF.WORLD.viewW * 0.4 + state.king.facing * 48;
    const max = Math.max(0, GF.WORLD.w - GF.WORLD.viewW);
    const target = Math.max(0, Math.min(max, look));
    state.cameraX += (target - state.cameraX) * Math.min(1, dt * 5);
    state.shake *= Math.exp(-3.2 * dt);

    input.jumpQueued = false;
    input.jabQueued = false;
    input.deployQueued = false;
    input.dropQueued = false;
    input.pointer = null;
    input.card = null;
  };

  function formatTime(time) {
    const seconds = Math.max(0, Math.floor(time));
    const mins = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return mins + ":" + String(rest).padStart(2, "0");
  }

  function boot() {
    const stage = document.getElementById("stage");
    const canvas = document.getElementById("view");
    const ctx = canvas.getContext("2d");
    const heartsEl = document.getElementById("hearts");
    const clockEl = document.getElementById("clock");
    const levelNameEl = document.getElementById("level-name");
    const bossLineEl = document.getElementById("boss-line");
    const emberFill = document.getElementById("ember-fill");
    const emberNum = document.getElementById("ember-num");
    const rivalFill = document.getElementById("rival-fill");
    const cardsEl = document.getElementById("cards");
    const surgeEl = document.getElementById("surge");
    const overlay = document.getElementById("overlay");
    const endTitle = document.getElementById("end-title");
    const endText = document.getElementById("end-text");
    const retryBtn = document.getElementById("retry");
    const nextBtn = document.getElementById("next");
    const menuBtn = document.getElementById("to-menu");
    const levelList = document.getElementById("level-list");

    const input = {
      left: false,
      right: false,
      down: false,
      jumpHeld: false,
      jumpQueued: false,
      jabQueued: false,
      deployQueued: false,
      dropQueued: false,
      pointer: null,
      card: null,
    };

    let screen = "menu";
    let match = null;
    const buttons = [];

    function resetInput() {
      input.left = false;
      input.right = false;
      input.down = false;
      input.jumpHeld = false;
      input.jumpQueued = false;
      input.jabQueued = false;
      input.deployQueued = false;
      input.dropQueued = false;
      input.pointer = null;
      input.card = null;
    }

    function livingBoss(state) {
      for (let i = 0; i < state.units.length; i++) {
        if (state.units[i].boss && state.units[i].hp > 0) return state.units[i];
      }
      return null;
    }

    function renderMenu() {
      const progress = GF.readProgress();
      levelList.replaceChildren();
      for (let n = 1; n <= GF.LEVELS.length; n++) {
        const level = GF.LEVELS[n - 1];
        const locked = n > progress.unlocked;
        const beaten = progress.cleared || n < progress.unlocked;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "level-btn" + (locked ? " locked" : beaten ? " cleared" : " open current");
        button.disabled = locked;
        const num = document.createElement("span");
        num.className = "num";
        num.textContent = n < 10 ? "0" + n : String(n);
        const name = document.createElement("span");
        name.className = "name";
        name.textContent = level.name;
        const state = document.createElement("span");
        state.className = "state";
        state.textContent = locked ? "Locked" : beaten ? "Cleared" : "Open";
        button.appendChild(num);
        button.appendChild(name);
        button.appendChild(state);
        button.addEventListener("click", function () {
          if (screen !== "menu" || button.disabled) return;
          startLevel(n);
        });
        levelList.appendChild(button);
      }
      const focus =
        levelList.querySelector(".level-btn.current") || levelList.querySelector(".level-btn.open");
      if (focus) focus.focus();
      const armoryHost = document.getElementById("armory-host");
      if (armoryHost && typeof GF.mountArmory === "function") GF.mountArmory(armoryHost);
    }

    function renderHand() {
      cardsEl.replaceChildren();
      buttons.length = 0;
      const cards = GF.CARDS || [];
      const count = Math.min(8, cards.length);
      for (let i = 0; i < count; i++) {
        const card = cards[i];
        const button = document.createElement("button");
        button.type = "button";
        button.className = "card";
        button.setAttribute("data-cost", String(card.cost));
        const key = document.createElement("span");
        key.className = "key";
        key.textContent = String(i + 1);
        const name = document.createElement("span");
        name.className = "name";
        name.textContent = card.name;
        const cost = document.createElement("span");
        cost.className = "cost";
        cost.textContent = String(card.cost);
        const blurb = document.createElement("span");
        blurb.className = "blurb";
        blurb.textContent = card.blurb || "";
        button.appendChild(key);
        button.appendChild(name);
        button.appendChild(cost);
        button.appendChild(blurb);
        button.addEventListener("click", function () {
          input.card = i;
        });
        cardsEl.appendChild(button);
        buttons.push(button);
      }
      if (match && match.selected >= buttons.length) match.selected = 0;
    }

    function showMenu() {
      screen = "menu";
      stage.className = "menu";
      overlay.hidden = true;
      match = null;
      resetInput();
      if (typeof GF.applyLoadout === "function") GF.applyLoadout();
      renderMenu();
      renderHand();
    }

    function startLevel(n) {
      const progress = GF.readProgress();
      if (n < 1 || n > GF.LEVELS.length || n > progress.unlocked) return;
      match = GF.createMatch(n);
      renderHand();
      screen = "play";
      stage.className = "play";
      overlay.hidden = true;
      resetInput();
      acc = 0;
      last = performance.now();
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    }

    function syncHud() {
      heartsEl.replaceChildren();
      for (let i = 0; i < 3; i++) {
        const pip = document.createElement("span");
        pip.className = "heart" + (i < match.king.hearts ? " full" : "");
        heartsEl.appendChild(pip);
      }
      clockEl.textContent = formatTime(match.time);
      if (levelNameEl) levelNameEl.textContent = match.levelName || "";
      const boss = livingBoss(match);
      if (bossLineEl) {
        bossLineEl.hidden = !boss;
        if (boss) bossLineEl.textContent = boss.name;
      }
      const emberCap = typeof GF.emberCap === "function" ? GF.emberCap(match) : 10;
      const playerEmber = Math.max(0, Math.min(emberCap, match.ember.player));
      const rivalEmber = Math.max(0, Math.min(10, match.ember.enemy));
      const span = emberCap > 0 ? emberCap : 10;
      emberFill.style.width = (playerEmber / span) * 100 + "%";
      rivalFill.style.width = (rivalEmber / 10) * 100 + "%";
      emberNum.textContent = String(Math.floor(playerEmber));
      surgeEl.hidden = match.time < 60;
      cardsEl.classList.toggle("deny", match.deny > 0);
      for (let i = 0; i < buttons.length; i++) {
        const cost = Number(buttons[i].getAttribute("data-cost"));
        buttons[i].classList.toggle("selected", i === match.selected);
        buttons[i].classList.toggle("broke", match.ember.player + 1e-4 < cost);
      }

      if (match.status === "playing") {
        overlay.hidden = true;
        return;
      }
      if (overlay.hidden) {
        const lastLevel = match.levelIndex >= GF.LEVELS.length;
        retryBtn.hidden = match.status !== "lost";
        nextBtn.hidden = !(match.status === "won" && !lastLevel);
        menuBtn.hidden = false;
        if (match.status === "won" && lastLevel) {
          endTitle.textContent = "The fault keeps peace";
          endText.textContent =
            "Crownfall splits. From the first crack to the last crown, every shelf stands open.";
          menuBtn.textContent = "Return to the court";
          menuBtn.focus();
        } else if (match.status === "won") {
          endTitle.textContent = "The crown splits";
          endText.textContent =
            match.levelName + " goes quiet. The shelves are yours. " + formatTime(match.time);
          menuBtn.textContent = "Court menu";
          nextBtn.focus();
        } else if (match.reason === "monolith") {
          endTitle.textContent = "The heart-glass falls";
          endText.textContent = "The court reached the monolith.";
          menuBtn.textContent = "Court menu";
          retryBtn.focus();
        } else {
          endTitle.textContent = "The king shatters";
          endText.textContent = "Three hearts, then the glass gives way.";
          menuBtn.textContent = "Court menu";
          retryBtn.focus();
        }
        overlay.hidden = false;
      }
    }

    retryBtn.addEventListener("click", function () {
      if (!match) return;
      startLevel(match.levelIndex);
    });
    nextBtn.addEventListener("click", function () {
      if (!match) return;
      startLevel(match.levelIndex + 1);
    });
    menuBtn.addEventListener("click", showMenu);

    window.addEventListener("keydown", function (event) {
      if (screen !== "play" || !match) return;
      if (match.status !== "playing" && (event.code === "Enter" || event.code === "KeyR")) {
        if (event.code === "KeyR" || match.status === "lost") startLevel(match.levelIndex);
        else if (match.levelIndex < GF.LEVELS.length) startLevel(match.levelIndex + 1);
        else showMenu();
        event.preventDefault();
        return;
      }
      if (match.status !== "playing") return;
      if (event.repeat) return;
      switch (event.code) {
        case "ArrowLeft":
        case "KeyA":
          input.left = true;
          event.preventDefault();
          break;
        case "ArrowRight":
        case "KeyD":
          input.right = true;
          event.preventDefault();
          break;
        case "ArrowDown":
        case "KeyS":
          input.dropQueued = true;
          event.preventDefault();
          break;
        case "ArrowUp":
        case "KeyW":
        case "Space":
          input.jumpHeld = true;
          input.jumpQueued = true;
          event.preventDefault();
          break;
        case "KeyJ":
          input.jabQueued = true;
          event.preventDefault();
          break;
        case "KeyF":
          input.deployQueued = true;
          event.preventDefault();
          break;
        case "Digit1":
        case "Digit2":
        case "Digit3":
        case "Digit4":
        case "Digit5":
        case "Digit6":
        case "Digit7":
        case "Digit8": {
          const index = Number(event.code.slice(5)) - 1;
          if (index >= 0 && index < 8 && GF.CARDS && index < GF.CARDS.length) input.card = index;
          break;
        }
        case "KeyU":
          if (typeof GF.buyMatchUpgrade === "function") GF.buyMatchUpgrade(match, "yield");
          event.preventDefault();
          break;
        case "KeyI":
          if (typeof GF.buyMatchUpgrade === "function") GF.buyMatchUpgrade(match, "hold");
          event.preventDefault();
          break;
        case "KeyO":
          if (typeof GF.buyMatchUpgrade === "function") GF.buyMatchUpgrade(match, "regen");
          event.preventDefault();
          break;
        default:
          break;
      }
    });

    window.addEventListener("keyup", function (event) {
      switch (event.code) {
        case "ArrowLeft":
        case "KeyA":
          input.left = false;
          break;
        case "ArrowRight":
        case "KeyD":
          input.right = false;
          break;
        case "ArrowUp":
        case "KeyW":
        case "Space":
          input.jumpHeld = false;
          break;
        default:
          break;
      }
    });

    canvas.addEventListener("pointerdown", function (event) {
      if (screen !== "play" || !match || match.status !== "playing") return;
      const rect = canvas.getBoundingClientRect();
      const x = ((event.clientX - rect.left) * canvas.width) / rect.width + match.cameraX;
      const y = ((event.clientY - rect.top) * canvas.height) / rect.height;
      input.pointer = { x: x, y: y };
    });

    window.addEventListener("blur", function () {
      input.left = false;
      input.right = false;
      input.jumpHeld = false;
    });

    let last = performance.now();
    let acc = 0;

    function frame(now) {
      let delta = (now - last) / 1000;
      last = now;
      if (delta > 0.1) delta = 0.1;
      if (screen === "play" && match) {
        acc += delta;
        let guard = 0;
        while (acc >= STEP && guard < 5) {
          GF.step(match, input, STEP);
          acc -= STEP;
          guard++;
        }
        GF.draw(ctx, match);
        syncHud();
      }
      requestAnimationFrame(frame);
    }

    const upgradeHost = document.getElementById("match-upgrades");
    if (upgradeHost && typeof GF.mountMatchUpgrades === "function") {
      GF.mountMatchUpgrades(upgradeHost, function () {
        return match;
      });
    }

    showMenu();
    requestAnimationFrame(frame);
  }

  if (typeof document !== "undefined") boot();
})(window.GF);
