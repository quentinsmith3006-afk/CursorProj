window.GF = window.GF || {};

(function (GF) {
  const C = GF.COLORS;

  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function hpBar(ctx, x, y, w, hp, max) {
    if (max <= 0) return;
    const ratio = Math.max(0, Math.min(1, hp / max));
    ctx.fillStyle = "rgba(7,16,18,0.8)";
    ctx.fillRect(x, y, w, 4);
    ctx.fillStyle = ratio > 0.35 ? C.glass : C.emberDeep;
    ctx.fillRect(x, y, w * ratio, 4);
  }

  function drawSky(ctx, state) {
    ctx.fillStyle = C.abyss;
    ctx.fillRect(0, 0, GF.WORLD.viewW, GF.WORLD.viewH);
    const drift = state.cameraX * 0.22;
    ctx.fillStyle = "#10191c";
    for (let i = 0; i < 9; i++) {
      const x = ((i * 340 - drift) % 1600 + 1600) % 1600 - 160;
      ctx.globalAlpha = 0.9;
      ctx.fillRect(x, 18 + (i % 3) * 16, 70 + (i % 4) * 18, 150 + (i % 5) * 28);
    }
    for (let i = 0; i < 36; i++) {
      const x = ((i * 113 - state.cameraX * 0.06) % 960 + 960) % 960;
      const y = (i * 47) % 168;
      ctx.globalAlpha = 0.18 + (i % 5) * 0.08;
      ctx.fillStyle = i % 4 === 0 ? C.amber : C.porcelain;
      ctx.fillRect(x, y, i % 6 === 0 ? 2 : 1.5, i % 6 === 0 ? 2 : 1.5);
    }
    ctx.globalAlpha = 1;
  }

  function drawFault(ctx, state) {
    const y0 = GF.SHELF_Y[0] + 22;
    const y1 = GF.SHELF_Y[1];
    const pulse = 0.16 + Math.sin(state.time * 1.6) * 0.05;
    const gradient = ctx.createLinearGradient(0, y0, 0, y1);
    gradient.addColorStop(0, "rgba(255,177,90,0)");
    gradient.addColorStop(0.42, "rgba(255,177,90," + pulse + ")");
    gradient.addColorStop(0.58, "rgba(227,106,46," + (pulse + 0.06) + ")");
    gradient.addColorStop(1, "rgba(255,177,90,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, y0, GF.WORLD.w, y1 - y0);

    ctx.fillStyle = "#070d0f";
    ctx.fillRect(0, y1 + 22, GF.WORLD.w, GF.WORLD.h);

    for (let i = 0; i < 26; i++) {
      const speed = i % 2 === 0 ? 36 : -28;
      const x = ((i * 97 + state.time * speed) % GF.WORLD.w + GF.WORLD.w) % GF.WORLD.w;
      const y = y0 + 16 + ((Math.sin(state.time * 1.8 + i) + 1) * 0.5) * (y1 - y0 - 36);
      ctx.globalAlpha = 0.28 + (i % 4) * 0.08;
      ctx.fillStyle = i % 3 === 0 ? C.emberDeep : C.amber;
      ctx.beginPath();
      ctx.arc(x, y, 1.6 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawPlatforms(ctx, state) {
    for (let i = 0; i < state.platforms.length; i++) {
      const platform = state.platforms[i];
      ctx.fillStyle = platform.moving ? "#243844" : C.shelf;
      ctx.fillRect(platform.x, platform.y, platform.w, platform.h);
      ctx.fillStyle = platform.moving ? "#3e6270" : C.shelfHi;
      ctx.fillRect(platform.x, platform.y, platform.w, 4);
      ctx.fillStyle = platform.moving ? "rgba(255,177,90,0.8)" : "rgba(255,177,90,0.38)";
      ctx.fillRect(platform.x, platform.y + platform.h - 3, platform.w, 3);
    }
  }

  function lerpColor(from, to, t) {
    if (!(t > 0)) return from;
    if (t >= 1) return to;
    const an = parseInt(from.slice(1), 16);
    const bn = parseInt(to.slice(1), 16);
    const ar = (an >> 16) & 255;
    const ag = (an >> 8) & 255;
    const ab = an & 255;
    const br = (bn >> 16) & 255;
    const bg = (bn >> 8) & 255;
    const bb = bn & 255;
    const r = Math.round(ar + (br - ar) * t);
    const g = Math.round(ag + (bg - ag) * t);
    const b = Math.round(ab + (bb - ab) * t);
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  function drawBlocks(ctx, state) {
    for (let i = 0; i < state.blocks.length; i++) {
      const block = state.blocks[i];
      const lift = block.bump * 8;
      const y = block.y - lift;
      let shell = C.porcelain;
      let gem = C.amber;
      if (block.cd > 0) {
        shell = "#24323a";
        gem = "#1B2830";
      } else if (typeof GF.cubePayout === "function") {
        const payout = GF.cubePayout(state, block);
        const heat = payout && typeof payout.t === "number" ? payout.t : 0;
        shell = lerpColor(C.porcelain, C.amber, heat);
        gem = lerpColor(C.amber, C.emberDeep, heat);
      }
      ctx.fillStyle = shell;
      roundRect(ctx, block.x, y, block.w, block.h, 4);
      ctx.fill();
      ctx.fillStyle = gem;
      ctx.beginPath();
      ctx.moveTo(block.x + block.w / 2, y + 6);
      ctx.lineTo(block.x + block.w - 8, y + block.h / 2);
      ctx.lineTo(block.x + block.w / 2, y + block.h - 6);
      ctx.lineTo(block.x + 8, y + block.h / 2);
      ctx.closePath();
      ctx.fill();
    }
  }

  function withPose(ctx, entity, time, drawFn) {
    const pose =
      typeof GF.animPose === "function"
        ? GF.animPose(entity, time)
        : { y: 0, rot: 0, scaleX: 1, scaleY: 1 };
    const y = pose && isFinite(pose.y) ? pose.y : 0;
    const rot = pose && isFinite(pose.rot) ? pose.rot : 0;
    const scaleX = pose && isFinite(pose.scaleX) && pose.scaleX !== 0 ? pose.scaleX : 1;
    const scaleY = pose && isFinite(pose.scaleY) && pose.scaleY !== 0 ? pose.scaleY : 1;
    ctx.save();
    const px = entity.x + entity.w * 0.5;
    const py = entity.y + entity.h;
    ctx.translate(px, py + y);
    ctx.rotate(rot);
    ctx.scale(scaleX, scaleY);
    ctx.translate(-px, -py);
    const kind = entity.kind;
    if (kind === "monolith" || kind === "princess" || kind === "crown") {
      const pulse = 0.5 + 0.5 * Math.sin((time || 0) * 2.2 + (entity.x || 0) * 0.002);
      ctx.shadowBlur = 3 + pulse * 7;
      ctx.shadowColor = kind === "monolith" ? "rgba(46,196,182,0.5)" : "rgba(255,177,90,0.45)";
    }
    drawFn();
    ctx.restore();
  }

  function drawTowers(ctx, state) {
    for (let i = 0; i < state.towers.length; i++) {
      const tower = state.towers[i];
      if (tower.hp <= 0) {
        ctx.fillStyle = "#1a2428";
        ctx.fillRect(tower.x, tower.y + tower.h - 16, tower.w, 16);
        continue;
      }
      withPose(ctx, tower, state.time, function () {
        GF.drawLook(ctx, tower, state.time);
      });
      hpBar(ctx, tower.x, tower.y - 8, tower.w, tower.hp, tower.maxHp);
    }
  }

  function shadow(ctx, x, y, w) {
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y, w * 0.45, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawProjectiles(ctx, state) {
    for (let i = 0; i < state.projectiles.length; i++) {
      const shot = state.projectiles[i];
      if (shot.lob) {
        ctx.fillStyle = C.emberDeep;
        ctx.beginPath();
        ctx.arc(shot.x + shot.w / 2, shot.y + shot.h / 2, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = C.amber;
        ctx.beginPath();
        ctx.arc(shot.x + shot.w / 2, shot.y + shot.h / 2, 3, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      ctx.fillStyle = shot.team === "player" ? C.glass : C.emberDeep;
      roundRect(ctx, shot.x, shot.y, shot.w, shot.h, 3);
      ctx.fill();
      ctx.fillStyle = C.amber;
      ctx.fillRect(shot.x + 3, shot.y + 1, 4, 4);
    }
  }

  function drawFloaters(ctx, state) {
    ctx.font = "600 16px Palatino, Georgia, serif";
    ctx.textAlign = "center";
    for (let i = 0; i < state.floaters.length; i++) {
      const floater = state.floaters[i];
      ctx.globalAlpha = Math.max(0, floater.life / floater.max);
      ctx.fillStyle = floater.color;
      ctx.fillText(floater.text, floater.x, floater.y);
    }
    ctx.globalAlpha = 1;
  }

  function groundRing(ctx, x, y, rx, ry, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawActor(ctx, state, unit) {
    if (unit.aura) {
      groundRing(
        ctx,
        unit.x + unit.w / 2,
        unit.y + unit.h,
        Math.min(unit.aura, 170),
        14,
        C.wine,
        0.45
      );
    }
    if (unit.boss && unit.windup > 0) {
      const reach = unit.slamReach || 100;
      const wind = unit.slamWind || 0.72;
      const p = 1 - Math.max(0, unit.windup) / wind;
      ctx.save();
      ctx.globalAlpha = 0.28 + Math.max(0, Math.min(1, p)) * 0.45;
      ctx.fillStyle = C.amber;
      ctx.beginPath();
      ctx.ellipse(
        unit.x + unit.w / 2,
        unit.y + unit.h,
        reach * (0.4 + Math.max(0, p) * 0.6),
        12,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.restore();
    }
    if (!unit.leaping) {
      shadow(ctx, unit.x, unit.y + unit.h + (unit.floatY || 0), unit.boss ? unit.w + 8 : unit.w);
    }
    withPose(ctx, unit, state.time, function () {
      GF.drawLook(ctx, unit, state.time);
    });
    if (unit.buffed > 0) {
      ctx.fillStyle = C.wine;
      ctx.fillRect(unit.x + unit.w / 2 - 4, unit.y - 14, 8, 3);
    }
    if (unit.boss) {
      ctx.font = "600 13px Palatino, Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillStyle = C.porcelain;
      ctx.fillText(unit.name || "Boss", unit.x + unit.w / 2, unit.y - 16);
      const ratio = unit.maxHp > 0 ? Math.max(0, Math.min(1, unit.hp / unit.maxHp)) : 0;
      ctx.fillStyle = "rgba(7,16,18,0.8)";
      ctx.fillRect(unit.x, unit.y - 8, unit.w, 6);
      ctx.fillStyle = ratio > 0.35 ? C.amber : C.emberDeep;
      ctx.fillRect(unit.x, unit.y - 8, unit.w * ratio, 6);
      return;
    }
    hpBar(ctx, unit.x, unit.y - 6, unit.w, unit.hp, unit.maxHp);
  }

  function drawParticles(ctx, state) {
    for (let i = 0; i < state.particles.length; i++) {
      const particle = state.particles[i];
      ctx.globalAlpha = Math.max(0, particle.life / particle.max);
      ctx.fillStyle = particle.color;
      ctx.fillRect(particle.x, particle.y, particle.s, particle.s);
    }
    ctx.globalAlpha = 1;
  }

  GF.draw = function (ctx, state) {
    const viewW = GF.WORLD.viewW;
    const viewH = GF.WORLD.viewH;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, viewW, viewH);
    drawSky(ctx, state);

    const jitter = state.shake > 0.35 ? state.shake : 0;
    const sx = jitter ? (Math.random() - 0.5) * jitter : 0;
    const sy = jitter ? (Math.random() - 0.5) * jitter * 0.45 : 0;
    ctx.setTransform(1, 0, 0, 1, -Math.floor(state.cameraX) + sx, sy);

    drawFault(ctx, state);
    drawPlatforms(ctx, state);
    drawBlocks(ctx, state);
    drawTowers(ctx, state);
    drawProjectiles(ctx, state);
    for (let i = 0; i < state.units.length; i++) {
      if (!state.units[i].boss) drawActor(ctx, state, state.units[i]);
    }
    for (let i = 0; i < state.units.length; i++) {
      if (state.units[i].boss) drawActor(ctx, state, state.units[i]);
    }
    if (state.king.hearts > 0) {
      const king = state.king;
      if (king.invuln > 0 && Math.sin(state.time * 40) > 0) ctx.globalAlpha = 0.45;
      shadow(ctx, king.x, king.y + king.h, king.w);
      withPose(ctx, king, state.time, function () {
        GF.drawLook(ctx, king, state.time);
      });
      ctx.globalAlpha = 1;
    }
    drawParticles(ctx, state);
    drawFloaters(ctx, state);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const vignette = ctx.createLinearGradient(0, 0, 0, viewH);
    vignette.addColorStop(0, "rgba(7,16,18,0.45)");
    vignette.addColorStop(0.16, "rgba(7,16,18,0)");
    vignette.addColorStop(0.78, "rgba(7,16,18,0)");
    vignette.addColorStop(1, "rgba(7,16,18,0.55)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, viewW, viewH);
  };
})(window.GF);
