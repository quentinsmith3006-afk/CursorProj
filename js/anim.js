window.GF = window.GF || {};

(function (GF) {
  const memory = new WeakMap();

  function clamp(v, lo, hi) {
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
  }

  function faceOf(entity) {
    const facing = typeof entity.facing === "number" ? entity.facing : entity.dir;
    if (typeof facing !== "number" || facing === 0) return 1;
    return facing > 0 ? 1 : -1;
  }

  function heavyOf(entity) {
    if (entity.boss || entity.isBoss) return 1.75;
    const kind = entity.kind ? String(entity.kind) : "";
    if (kind.toLowerCase().indexOf("boss") !== -1) return 1.75;
    return 1;
  }

  function isTower(entity) {
    const kind = entity.kind;
    return kind === "monolith" || kind === "princess" || kind === "crown";
  }

  function phaseOf(entity) {
    let hash = 0;
    const kind = String(entity.kind || "king");
    for (let i = 0; i < kind.length; i++) hash += kind.charCodeAt(i) * (i + 3);
    if (typeof entity.id === "number") hash += entity.id * 17;
    hash += Math.round((entity.y || 0) * 0.05);
    return hash * 0.21;
  }

  function pose(y, rot, scaleX, scaleY) {
    return {
      y: clamp(y, -6, 3),
      rot: clamp(rot, -0.14, 0.14),
      scaleX: clamp(scaleX, 0.86, 1.14),
      scaleY: clamp(scaleY, 0.86, 1.14),
    };
  }

  GF.animPose = function (entity, time) {
    if (!entity) return { y: 0, rot: 0, scaleX: 1, scaleY: 1 };
    if (typeof time !== "number" || !isFinite(time)) time = 0;

    const prev = memory.get(entity);
    const dt = prev && time > prev.time ? Math.min(0.05, time - prev.time) : 0.016;
    const phase = prev && typeof prev.phase === "number" ? prev.phase : phaseOf(entity);
    const x = typeof entity.x === "number" ? entity.x : 0;

    let land = prev ? Math.max(0, prev.land - dt) : 0;
    const air = entity.leaping === true || entity.onGround === false;
    if (prev && prev.air && !air) land = 0.13;

    let strike = prev ? Math.max(0, prev.strike - dt) : 0;
    const swing = typeof entity.swing === "number" ? entity.swing : 0;
    const jabT = typeof entity.jabT === "number" ? entity.jabT : 0;
    if (jabT > 0) strike = Math.max(strike, Math.min(0.14, jabT));
    if (swing > 0) {
      const prevSwing = prev ? prev.swing : 0;
      if (prevSwing <= 0 || Math.abs(swing - prevSwing) > 0.0001) {
        strike = Math.max(strike, Math.min(0.16, Math.max(swing, 0.08)));
      }
    }

    let leapAge = 0;
    if (entity.leaping) leapAge = (prev && prev.leapAge ? prev.leapAge : 0) + dt;

    memory.set(entity, {
      x: x,
      time: time,
      phase: phase,
      air: air,
      land: land,
      strike: strike,
      swing: swing,
      leapAge: leapAge,
    });

    const heavy = heavyOf(entity);

    if (isTower(entity)) {
      const sway = Math.sin(time * 1.15 + phase);
      const pulse = Math.sin(time * 2.05 + phase);
      const pennant = entity.kind === "princess" ? 0.032 : 0.011;
      return pose(sway * 0.45 * heavy, sway * pennant, 1 + pulse * 0.012, 1 + pulse * 0.02 * heavy);
    }

    const face = faceOf(entity);
    let vx = 0;
    if (typeof entity.vx === "number" && isFinite(entity.vx)) vx = entity.vx;
    else if (prev && dt > 0) vx = (x - prev.x) / dt;
    if (!isFinite(vx)) vx = 0;
    vx = clamp(vx, -420, 420);
    const moving = Math.abs(vx) > 30;

    let y = 0;
    let rot = 0;
    let scaleX = 1;
    let scaleY = 1;

    if (entity.leaping) {
      const arc = Math.sin(Math.min(Math.PI, leapAge * 2.5));
      y -= arc * 3.2 * heavy;
      rot += face * 0.04;
      scaleY += arc * 0.035;
      scaleX -= arc * 0.015;
    } else if (!air && moving) {
      const step = Math.sin(time * 11 + phase);
      const amp = 2.3 * heavy;
      y += (step - 1) * 0.5 * amp;
      rot += face * Math.min(1, Math.abs(vx) / 220) * 0.05;
      rot += step * 0.018 * face;
    } else if (!air) {
      const breathe = Math.sin(time * 1.45 + phase);
      y += breathe * 0.8 * heavy;
      scaleY += breathe * 0.018;
      scaleX -= breathe * 0.01;
    } else if (moving) {
      rot += face * Math.min(1, Math.abs(vx) / 220) * 0.04;
    }

    if (entity.kind === "herald") rot += Math.sin(time * 2.4 + phase) * 0.05;
    if ((entity.kind === "cinderMotes" || entity.kind === "shelfMite") && !air && moving) {
      const quick = Math.sin(time * 22 + phase);
      y += quick * 1.35;
      rot += quick * 0.04 * face;
    }
    if (entity.kind === "ashColossus" || entity.mark === "titan") {
      if (y < 0) y *= 0.42;
      scaleY -= 0.04;
      scaleX += 0.028;
      if (land > 0) {
        const planted = Math.sin((land / 0.13) * Math.PI);
        scaleY -= 0.055 * planted;
        scaleX += 0.04 * planted;
      }
    }
    if (entity.kind === "galeWisp" || entity.kind === "kilnWhelp") {
      y -= 0.7 + Math.sin(time * 2.2 + phase) * 0.85;
    }
    if (entity.kind === "choirBell" || entity.mark === "bell") {
      rot += Math.sin(time * 1.65 + phase) * 0.055;
    }
    if (entity.kind === "glassLances" && moving) rot += face * 0.06;

    if (land > 0) {
      const squash = Math.sin((land / 0.13) * Math.PI);
      scaleY -= 0.09 * squash;
      scaleX += 0.06 * squash;
    }

    if (strike > 0) {
      const pop = Math.sin(Math.min(1, strike / 0.12) * Math.PI);
      scaleX += 0.07 * pop;
      scaleY -= 0.08 * pop;
      rot += face * 0.06 * pop;
    }

    return pose(y, rot, scaleX, scaleY);
  };
})(window.GF);
