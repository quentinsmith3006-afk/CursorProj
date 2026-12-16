window.GF = window.GF || {};

(function (GF) {
  const MOVE = 255;

  GF.createKing = function () {
    const y = GF.SHELF_Y[1];
    return {
      x: 210,
      y: y - 52,
      w: 26,
      h: 52,
      vx: 0,
      vy: 0,
      facing: 1,
      shelf: 1,
      hearts: 3,
      onGround: true,
      platform: null,
      coyote: 0.12,
      jumpBuffer: 0,
      dropT: 0,
      invuln: 0,
      jabCd: 0,
      jabT: 0,
      jabHit: false,
      knockT: 0,
      knockV: 0,
    };
  };

  GF.hurtKing = function (state) {
    const king = state.king;
    if (state.status !== "playing" || king.invuln > 0 || king.hearts <= 0) return;
    king.hearts -= 1;
    king.invuln = 1.1;
    king.vy = Math.min(king.vy, -280);
    king.knockT = 0.16;
    king.knockV = -king.facing * 200;
    state.shake = 8;
    GF.burst(state, king.x + king.w / 2, king.y + 14, GF.COLORS.amber, 8);
  };

  function towerBlocks(tower, king) {
    if (tower.hp <= 0) return false;
    const foot = king.y + king.h;
    const head = king.y;
    if (foot < tower.y + 8) return false;
    if (head > tower.y + tower.h) return false;
    return king.x < tower.x + tower.w && king.x + king.w > tower.x;
  }

  function resolveSolids(state) {
    const king = state.king;
    for (let i = 0; i < state.towers.length; i++) {
      const tower = state.towers[i];
      if (!towerBlocks(tower, king)) continue;
      const kingMid = king.x + king.w / 2;
      const towerMid = tower.x + tower.w / 2;
      if (kingMid < towerMid) king.x = tower.x - king.w - 0.2;
      else king.x = tower.x + tower.w + 0.2;
    }
    if (king.x < 0) king.x = 0;
    if (king.x > GF.WORLD.w - king.w) king.x = GF.WORLD.w - king.w;
  }

  function tryLand(state, prevBottom) {
    const king = state.king;
    if (king.dropT > 0 || king.vy < 0) {
      king.onGround = false;
      king.platform = null;
      return;
    }
    const bottom = king.y + king.h;
    let best = null;
    let bestOverlap = 0;
    for (let i = 0; i < state.platforms.length; i++) {
      const platform = state.platforms[i];
      const overlap =
        Math.min(king.x + king.w, platform.x + platform.w) - Math.max(king.x, platform.x);
      if (overlap < 8) continue;
      if (prevBottom > platform.y + 12) continue;
      if (bottom < platform.y) continue;
      if (
        !best ||
        platform.y < best.y - 0.5 ||
        (Math.abs(platform.y - best.y) <= 0.5 && overlap > bestOverlap)
      ) {
        best = platform;
        bestOverlap = overlap;
      }
    }
    if (!best) {
      king.onGround = false;
      king.platform = null;
      return;
    }
    king.y = best.y - king.h;
    king.vy = 0;
    king.onGround = true;
    king.shelf = best.shelf;
    king.platform = best;
    king.coyote = 0.12;
  }

  function bonkBlocks(state, prevY) {
    const king = state.king;
    if (king.vy >= 0) return;
    for (let i = 0; i < state.blocks.length; i++) {
      const block = state.blocks[i];
      if (block.cd > 0) continue;
      const overlap =
        king.x < block.x + block.w && king.x + king.w > block.x;
      if (!overlap) continue;
      const bottom = block.y + block.h;
      if (prevY < bottom - 2) continue;
      if (king.y > bottom) continue;
      if (king.y < block.y - 12) continue;
      let gained = 2;
      if (typeof GF.grantCube === "function") {
        gained = GF.grantCube(state, block).ember;
      } else {
        block.cd = 5;
        block.bump = 1;
        state.ember.player = Math.min(10, state.ember.player + 2);
      }
      king.vy = 160;
      GF.floater(state, block.x, block.y - 8, "+" + gained);
      GF.burst(state, block.x + block.w / 2, block.y, GF.COLORS.amber, 8);
    }
  }

  function stompAndTouch(state, prevY) {
    const king = state.king;
    const prevBottom = prevY + king.h;
    for (let i = 0; i < state.units.length; i++) {
      const unit = state.units[i];
      if (unit.team !== "enemy" || unit.hp <= 0 || unit.leaping) continue;
      const overlapX = king.x < unit.x + unit.w && king.x + king.w > unit.x;
      if (!overlapX) continue;
      const feet = king.y + king.h;
      const stomped =
        king.vy > 0 &&
        unit.shelf === king.shelf &&
        prevBottom <= unit.y + 12 &&
        feet >= unit.y - 6 &&
        feet < unit.y + unit.h * 0.62;
      if (stomped) {
        GF.hurt(state, unit, 34);
        king.vy = -420;
        king.y = unit.y - king.h - 1;
        king.onGround = false;
        king.platform = null;
        continue;
      }
      if (king.invuln <= 0 && unit.shelf === king.shelf && GF.aabb(king, unit)) {
        GF.hurtKing(state);
      }
    }
  }

  function jab(state) {
    const king = state.king;
    if (king.jabT <= 0 || king.jabHit) return;
    const hx = king.facing > 0 ? king.x + king.w - 4 : king.x - 32;
    const hitbox = { x: hx, y: king.y + 8, w: 36, h: king.h - 14, shelf: king.shelf };
    for (let i = 0; i < state.units.length; i++) {
      const unit = state.units[i];
      if (unit.team !== "enemy" || unit.hp <= 0 || unit.leaping) continue;
      if (unit.shelf !== king.shelf) continue;
      if (GF.aabb(hitbox, unit)) GF.hurt(state, unit, 22, king.x + king.w / 2);
    }
    for (let i = 0; i < state.towers.length; i++) {
      const tower = state.towers[i];
      if (tower.team !== "enemy" || tower.hp <= 0) continue;
      if (tower.shelf !== "both" && tower.shelf !== king.shelf) continue;
      if (GF.aabb(hitbox, tower)) GF.hurt(state, tower, 6);
    }
    king.jabHit = true;
    king.swing = 0.1;
  }

  function deploy(state, input) {
    if (input.card != null) state.selected = input.card;
    const king = state.king;
    let x = null;
    const shelfY = GF.SHELF_Y[king.shelf];
    if (
      input.pointer &&
      input.pointer.x < king.x - 8 &&
      Math.abs(input.pointer.y - shelfY) < 120
    ) {
      x = input.pointer.x;
    } else if (input.deployQueued) {
      x = king.x - 36;
    }
    if (x == null) return;
    const card = GF.CARDS[state.selected];
    if (!card) return;
    const ok = GF.deployTeam(state, "player", card.id, king.shelf, x);
    if (!ok) state.deny = 0.28;
  }

  function respawnFromPit(state) {
    const king = state.king;
    king.hearts -= 1;
    king.invuln = 1.2;
    king.vy = 0;
    king.vx = 0;
    king.onGround = true;
    king.platform = null;
    king.dropT = 0;
    const shelf = 1;
    const sx = GF.snapToFloor(state.platforms, shelf, Math.max(120, king.x - 40), king.w, 0);
    king.shelf = shelf;
    if (sx != null) {
      king.x = sx;
      const platform = GF.platformUnder(state.platforms, shelf, king.x, king.w);
      if (platform) king.y = platform.y - king.h;
    }
    state.shake = 9;
    if (king.hearts < 0) king.hearts = 0;
  }

  GF.updateKing = function (state, input, dt) {
    const king = state.king;
    king.invuln = Math.max(0, king.invuln - dt);
    king.jabCd = Math.max(0, king.jabCd - dt);
    if (king.jabT > 0) king.jabT -= dt;
    if (king.jumpBuffer > 0) king.jumpBuffer -= dt;
    if (king.dropT > 0) king.dropT -= dt;
    if (king.knockT > 0) king.knockT -= dt;

    if (input.jumpQueued) king.jumpBuffer = 0.12;

    if (king.onGround && king.platform && king.platform.moving) {
      king.x += king.platform.dx;
    }

    if (king.knockT > 0) king.vx = king.knockV;
    else {
      king.vx = 0;
      if (input.left) king.vx -= MOVE;
      if (input.right) king.vx += MOVE;
      if (king.vx !== 0) king.facing = king.vx > 0 ? 1 : -1;
    }

    const lowerFloor =
      king.onGround &&
      king.shelf === 0 &&
      GF.platformUnder(state.platforms, 1, king.x, king.w);
    if (input.dropQueued && lowerFloor) {
      king.dropT = 0.2;
      king.onGround = false;
      king.platform = null;
      king.coyote = 0;
      king.jumpBuffer = 0;
      king.vy = 40;
    } else if (king.jumpBuffer > 0 && king.coyote > 0) {
      king.vy = GF.JUMP_V;
      king.onGround = false;
      king.platform = null;
      king.coyote = 0;
      king.jumpBuffer = 0;
    }

    if (!input.jumpHeld && king.vy < -420) king.vy = -420;

    king.vy += GF.GRAVITY * dt;
    if (king.vy > 980) king.vy = 980;

    const prevX = king.x;
    const prevY = king.y;
    king.x += king.vx * dt;
    if (king.x < 0) king.x = 0;
    if (king.x > GF.WORLD.w - king.w) king.x = GF.WORLD.w - king.w;
    king.y += king.vy * dt;

    tryLand(state, prevY + king.h);
    if (!king.onGround) king.coyote -= dt;
    bonkBlocks(state, prevY);
    resolveSolids(state);

    if (king.y > GF.WORLD.h + 36) {
      respawnFromPit(state);
    } else {
      stompAndTouch(state, prevY);
    }

    if (input.jabQueued && king.jabCd <= 0) {
      king.jabCd = 0.42;
      king.jabT = 0.12;
      king.jabHit = false;
    }
    jab(state);
    deploy(state, input);

    if (king.x === prevX && king.knockT > 0) king.knockT = 0;
  };
})(window.GF);
