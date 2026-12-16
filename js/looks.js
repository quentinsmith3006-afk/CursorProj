window.GF = window.GF || {};

(function (GF) {
  const C = GF.COLORS;

  function fillPoly(ctx, pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
    ctx.closePath();
    ctx.fill();
  }

  function fillArch(ctx, x, y, w, h) {
    const r = Math.min(w / 2, h);
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + r);
    ctx.arc(x + r, y + r, r, Math.PI, 0);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fill();
  }

  function palette(entity) {
    if (entity.flash > 0) {
      return {
        main: C.porcelain,
        alt: C.amber,
        trim: C.amber,
        dark: C.abyss,
        hot: C.porcelain,
        pole: C.shelfHi,
      };
    }
    if (entity.team === "enemy") {
      return {
        main: C.copper,
        alt: C.wine,
        trim: C.amber,
        dark: C.abyss,
        hot: C.emberDeep,
        pole: C.shelfHi,
      };
    }
    return {
      main: C.glass,
      alt: C.porcelain,
      trim: C.amber,
      dark: C.abyss,
      hot: C.amber,
      pole: C.shelfHi,
    };
  }

  function paintFacing(ctx, entity, draw) {
    const x = entity.x;
    const y = entity.y;
    const w = entity.w;
    const h = entity.h;
    const facing = typeof entity.dir === "number" && entity.dir !== 0 ? entity.dir : entity.facing;
    ctx.save();
    if (typeof facing === "number" && facing < 0) {
      ctx.translate(x + w, y);
      ctx.scale(-1, 1);
      draw(0, 0, w, h);
    } else {
      draw(x, y, w, h);
    }
    ctx.restore();
  }

  function strike(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    const reach = Math.max(7, Math.min(16, w * 0.5));
    fillPoly(ctx, [
      x + w * 0.68,
      y + h * 0.3,
      x + w + reach,
      y + h * 0.5,
      x + w * 0.8,
      y + h * 0.7,
    ]);
  }

  function drawKing(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.22,
        y + h * 0.46,
        x + w * 0.78,
        y + h * 0.46,
        x + w * 1.06,
        y + h,
        x - w * 0.06,
        y + h,
      ]);
      ctx.fillStyle = pal.alt;
      ctx.fillRect(x - w * 0.06, y + h - Math.max(4, h * 0.08), w * 1.12, Math.max(4, h * 0.08));
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.36, w * 0.26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.04,
        y + h * 0.28,
        x + w * 0.5,
        y - h * 0.16,
        x + w * 0.96,
        y + h * 0.28,
      ]);
      ctx.fillStyle = pal.alt;
      ctx.fillRect(x + w * 0.44, y - h * 0.02, Math.max(2, w * 0.12), h * 0.22);
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.5,
        y + h * 0.08,
        x + w * 0.66,
        y + h * 0.18,
        x + w * 0.5,
        y + h * 0.28,
        x + w * 0.34,
        y + h * 0.18,
      ]);
      ctx.fillStyle = pal.dark;
      const eye = Math.max(2, w * 0.08);
      ctx.fillRect(x + w * 0.32, y + h * 0.34, eye, eye);
      ctx.fillRect(x + w * 0.6, y + h * 0.34, eye, eye);
      if (entity.jabT > 0) {
        ctx.fillStyle = pal.main;
        fillPoly(ctx, [
          x + w * 0.58,
          y + h * 0.42,
          x + w + 26,
          y + h * 0.54,
          x + w * 0.58,
          y + h * 0.66,
        ]);
        ctx.fillStyle = pal.trim;
        fillPoly(ctx, [
          x + w + 12,
          y + h * 0.5,
          x + w + 26,
          y + h * 0.54,
          x + w + 12,
          y + h * 0.58,
        ]);
      }
    });
  }

  function drawShardlings(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.02,
        y + h * 0.06,
        x + w * 0.36,
        y,
        x + w * 0.2,
        y + h * 0.38,
      ]);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.16,
        y + h * 0.16,
        x + w,
        y + h * 0.5,
        x + w * 0.12,
        y + h * 0.96,
      ]);
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.34,
        y + h * 0.34,
        x + w * 0.7,
        y + h * 0.5,
        x + w * 0.3,
        y + h * 0.7,
      ]);
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawWisp(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const cx = x + w * 0.58;
      const cy = y + h * 0.62;
      const r = Math.min(w, h) * 0.32;
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        cx - r * 0.7,
        cy,
        x + w * 0.02,
        cy - r * 0.35,
        x + w * 0.04,
        cy + r * 0.9,
      ]);
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        cx,
        y + h * 0.02,
        cx + r * 0.62,
        cy - r * 0.2,
        cx - r * 0.48,
        cy - r * 0.05,
      ]);
      ctx.fillStyle = pal.alt;
      ctx.beginPath();
      ctx.arc(cx - r * 0.42, cy - r * 0.36, r * 0.92, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.main;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.dark;
      ctx.beginPath();
      ctx.arc(cx + r * 0.22, cy - r * 0.04, Math.max(1.6, r * 0.22), 0, Math.PI * 2);
      ctx.fill();
      if (entity.swing > 0) {
        ctx.fillStyle = pal.hot;
        ctx.beginPath();
        ctx.arc(cx + r * 1.25, cy, Math.max(2, r * 0.32), 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function drawHerald(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const pole = x + w * 0.3;
      const pw = Math.max(3, w * 0.14);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        pole + pw * 0.4,
        y + h * 0.36,
        x + w * 0.9,
        y + h,
        x + w * 0.02,
        y + h,
      ]);
      ctx.beginPath();
      ctx.arc(pole + pw * 0.15, y + h * 0.32, w * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.pole;
      ctx.fillRect(pole, y + h * 0.02, pw, h * 0.96);
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        pole + pw,
        y + h * 0.04,
        x + w + 13,
        y + h * 0.2,
        pole + pw,
        y + h * 0.28,
      ]);
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        pole + pw,
        y + h * 0.34,
        x + w + 9,
        y + h * 0.46,
        pole + pw,
        y + h * 0.56,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(pole + pw + 1, y + h * 0.28, Math.max(2, w * 0.1), Math.max(2, h * 0.05));
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawBasalt(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      ctx.fillRect(x + w * 0.08, y + h * 0.7, w * 0.22, h * 0.3);
      ctx.fillRect(x + w * 0.7, y + h * 0.7, w * 0.22, h * 0.3);
      ctx.fillStyle = pal.alt;
      ctx.fillRect(x + w * 0.18, y + h * 0.4, w * 0.64, h * 0.36);
      ctx.fillStyle = pal.main;
      ctx.fillRect(x, y + h * 0.12, w, h * 0.32);
      fillPoly(ctx, [
        x + w * 0.88,
        y + h * 0.22,
        x + w + Math.max(6, w * 0.16),
        y + h * 0.4,
        x + w * 0.9,
        y + h * 0.56,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.18, y + h * 0.22, w * 0.46, Math.max(3, h * 0.12));
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.5,
        y + h * 0.5,
        x + w * 0.6,
        y + h * 0.58,
        x + w * 0.5,
        y + h * 0.66,
        x + w * 0.4,
        y + h * 0.58,
      ]);
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawMonolith(ctx, entity) {
    const pal = palette(entity);
    const x = entity.x;
    const y = entity.y;
    const w = entity.w;
    const h = entity.h;
    ctx.fillStyle = pal.alt;
    ctx.fillRect(x + w * 0.06, y + h * 0.9, w * 0.88, h * 0.1);
    ctx.fillStyle = pal.main;
    fillPoly(ctx, [
      x + w * 0.3,
      y + h * 0.11,
      x + w * 0.7,
      y + h * 0.11,
      x + w * 0.86,
      y + h * 0.9,
      x + w * 0.14,
      y + h * 0.9,
    ]);
    ctx.fillStyle = pal.alt;
    fillPoly(ctx, [
      x + w * 0.5,
      y + h * 0.008,
      x + w * 0.78,
      y + h * 0.13,
      x + w * 0.22,
      y + h * 0.13,
    ]);
    ctx.fillRect(x + w * 0.46, y + h * 0.16, Math.max(3, w * 0.08), h * 0.7);
    const dx = x + w * 0.5;
    const dy = y + h * 0.38;
    const dw = w * 0.2;
    const dh = h * 0.055;
    ctx.fillStyle = pal.trim;
    fillPoly(ctx, [dx, dy - dh, dx + dw, dy, dx, dy + dh, dx - dw, dy]);
    ctx.fillStyle = pal.dark;
    fillPoly(ctx, [
      dx,
      dy - dh * 0.42,
      dx + dw * 0.38,
      dy,
      dx,
      dy + dh * 0.42,
      dx - dw * 0.38,
      dy,
    ]);
  }

  function drawPrincess(ctx, entity) {
    const pal = palette(entity);
    const x = entity.x;
    const y = entity.y;
    const w = entity.w;
    const h = entity.h;
    ctx.fillStyle = pal.alt;
    fillPoly(ctx, [
      x + w * 0.3,
      y + h * 0.5,
      x + w * 0.7,
      y + h * 0.5,
      x + w * 0.98,
      y + h,
      x + w * 0.02,
      y + h,
    ]);
    ctx.fillStyle = pal.main;
    fillPoly(ctx, [
      x + w * 0.2,
      y + h * 0.32,
      x + w * 0.38,
      y + h * 0.32,
      x + w * 0.06,
      y + h * 0.6,
    ]);
    fillPoly(ctx, [
      x + w * 0.62,
      y + h * 0.32,
      x + w * 0.8,
      y + h * 0.32,
      x + w * 0.94,
      y + h * 0.6,
    ]);
    ctx.fillRect(x + w * 0.32, y + h * 0.34, w * 0.36, h * 0.22);
    fillPoly(ctx, [
      x + w * 0.2,
      y + h * 0.34,
      x + w * 0.5,
      y + h * 0.015,
      x + w * 0.8,
      y + h * 0.34,
    ]);
    ctx.fillStyle = pal.trim;
    ctx.fillRect(x + w * 0.24, y + h * 0.3, w * 0.52, Math.max(3, h * 0.035));
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + h * 0.44, Math.max(3, w * 0.07), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pal.dark;
    fillPoly(ctx, [
      x + w * 0.5,
      y + h * 0.62,
      x + w * 0.64,
      y + h * 0.72,
      x + w * 0.5,
      y + h * 0.88,
      x + w * 0.36,
      y + h * 0.72,
    ]);
  }

  function drawCrown(ctx, entity) {
    const pal = palette(entity);
    const x = entity.x;
    const y = entity.y;
    const w = entity.w;
    const h = entity.h;
    ctx.fillStyle = pal.main;
    fillPoly(ctx, [
      x + w * 0.02,
      y + h * 0.46,
      x + w * 0.16,
      y + h * 0.3,
      x + w * 0.22,
      y + h * 0.96,
      x,
      y + h * 0.96,
    ]);
    fillPoly(ctx, [
      x + w * 0.98,
      y + h * 0.46,
      x + w * 0.84,
      y + h * 0.3,
      x + w * 0.78,
      y + h * 0.96,
      x + w,
      y + h * 0.96,
    ]);
    ctx.fillStyle = pal.alt;
    ctx.fillRect(x + w * 0.14, y + h * 0.22, w * 0.72, h * 0.7);
    ctx.fillStyle = pal.main;
    ctx.fillRect(x + w * 0.06, y + h * 0.88, w * 0.88, h * 0.12);
    ctx.fillRect(x + w * 0.14, y + h * 0.48, w * 0.72, Math.max(4, h * 0.018));
    ctx.fillRect(x + w * 0.14, y + h * 0.64, w * 0.72, Math.max(4, h * 0.018));
    fillPoly(ctx, [
      x + w * 0.06,
      y + h * 0.2,
      x + w * 0.1,
      y + h * 0.07,
      x + w * 0.18,
      y + h * 0.2,
      x + w * 0.28,
      y + h * 0.04,
      x + w * 0.38,
      y + h * 0.2,
      x + w * 0.5,
      y + h * 0.006,
      x + w * 0.62,
      y + h * 0.2,
      x + w * 0.72,
      y + h * 0.04,
      x + w * 0.82,
      y + h * 0.2,
      x + w * 0.9,
      y + h * 0.07,
      x + w * 0.94,
      y + h * 0.2,
    ]);
    const gx = x + w * 0.36;
    const gy = y + h * 0.7;
    const gw = w * 0.28;
    const gh = h * 0.16;
    ctx.fillStyle = pal.main;
    fillArch(ctx, gx - w * 0.03, gy - h * 0.012, gw + w * 0.06, gh + h * 0.012);
    ctx.fillStyle = pal.dark;
    fillArch(ctx, gx, gy, gw, gh);
    ctx.fillStyle = pal.trim;
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + h * 0.32, Math.max(5, w * 0.07), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pal.hot;
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + h * 0.32, Math.max(2.5, w * 0.03), 0, Math.PI * 2);
    ctx.fill();
    const slitW = Math.max(3, w * 0.04);
    const slitH = h * 0.07;
    ctx.fillRect(x + w * 0.28, y + h * 0.4, slitW, slitH);
    ctx.fillRect(x + w * 0.68, y + h * 0.4, slitW, slitH);
  }

  function drawBrute(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      ctx.fillRect(x + w * 0.08, y + h * 0.74, w * 0.14, h * 0.26);
      ctx.fillRect(x + w * 0.26, y + h * 0.74, w * 0.12, h * 0.26);
      ctx.beginPath();
      ctx.arc(x + w * 0.32, y + h * 0.28, w * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.24, y + h * 0.24, Math.max(2, w * 0.08), Math.max(2, h * 0.08));
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.38,
        y,
        x + w * 0.98,
        y + h * 0.34,
        x + w * 0.72,
        y + h,
        x + w * 0.16,
        y + h * 0.4,
      ]);
      ctx.fillStyle = pal.trim;
      ctx.beginPath();
      ctx.arc(x + w * 0.56, y + h * 0.42, Math.max(3, w * 0.08), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.main;
      ctx.beginPath();
      ctx.arc(x + w * 0.56, y + h * 0.42, Math.max(1.5, w * 0.03), 0, Math.PI * 2);
      ctx.fill();
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawHunter(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.5,
        y + h * 0.02,
        x + w * 0.96,
        y + h * 0.42,
        x + w * 0.72,
        y + h,
        x + w * 0.22,
        y + h,
        x + w * 0.02,
        y + h * 0.48,
      ]);
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.78,
        y + h * 0.28,
        x + w + 8,
        y + h * 0.55,
        x + w * 0.7,
        y + h * 0.62,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.38, y + h * 0.28, Math.max(2, w * 0.1), Math.max(2, h * 0.1));
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawRats(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.alt;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.08, y + h * 0.7);
      ctx.quadraticCurveTo(x - w * 0.35, y + h * 0.1, x + w * 0.2, y + h * 0.55);
      ctx.fill();
      ctx.fillStyle = pal.main;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.48, y + h * 0.62, w * 0.38, h * 0.32, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.78,
        y + h * 0.4,
        x + w + 6,
        y + h * 0.62,
        x + w * 0.78,
        y + h * 0.82,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.62, y + h * 0.5, Math.max(2, w * 0.08), Math.max(2, h * 0.1));
    });
  }

  function drawMortar(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      ctx.fillRect(x + w * 0.04, y + h * 0.55, w * 0.92, h * 0.38);
      ctx.fillStyle = pal.trim;
      ctx.fillRect(x + w * 0.1, y + h * 0.88, w * 0.16, h * 0.12);
      ctx.fillRect(x + w * 0.72, y + h * 0.88, w * 0.16, h * 0.12);
      ctx.save();
      ctx.translate(x + w * 0.42, y + h * 0.48);
      ctx.rotate(-0.7);
      ctx.fillStyle = pal.alt;
      ctx.fillRect(0, -h * 0.12, w * 0.7, Math.max(4, h * 0.22));
      ctx.fillStyle = pal.dark;
      ctx.fillRect(w * 0.5, -h * 0.08, w * 0.16, Math.max(3, h * 0.14));
      ctx.restore();
      if (entity.swing > 0) {
        ctx.fillStyle = pal.hot;
        ctx.beginPath();
        ctx.arc(x + w * 0.2, y + h * 0.2, Math.max(3, w * 0.1), 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function drawBanner(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const pole = x + w * 0.28;
      const pw = Math.max(3, w * 0.16);
      ctx.fillStyle = pal.pole;
      ctx.fillRect(pole, y, pw, h);
      ctx.fillStyle = pal.alt;
      ctx.fillRect(pole + pw, y + h * 0.04, w * 1.15, h * 0.42);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        pole + pw + w * 0.35,
        y + h * 0.12,
        pole + pw + w * 0.7,
        y + h * 0.24,
        pole + pw + w * 0.35,
        y + h * 0.36,
        pole + pw + w * 0.12,
        y + h * 0.24,
      ]);
      ctx.fillStyle = pal.trim;
      ctx.fillRect(pole + pw, y + h * 0.46, w * 0.7, Math.max(3, h * 0.08));
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawWarden(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.alt;
      ctx.fillRect(x + w * 0.22, y + h * 0.78, w * 0.18, h * 0.22);
      ctx.fillRect(x + w * 0.52, y + h * 0.78, w * 0.18, h * 0.22);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.08,
        y + h * 0.42,
        x + w * 0.92,
        y + h * 0.34,
        x + w * 0.78,
        y + h * 0.82,
        x + w * 0.16,
        y + h * 0.82,
      ]);
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x,
        y + h * 0.4,
        x + w * 0.28,
        y + h * 0.22,
        x + w * 0.34,
        y + h * 0.5,
      ]);
      fillPoly(ctx, [
        x + w,
        y + h * 0.36,
        x + w * 0.7,
        y + h * 0.18,
        x + w * 0.66,
        y + h * 0.48,
      ]);
      ctx.fillStyle = pal.main;
      ctx.beginPath();
      ctx.arc(x + w * 0.48, y + h * 0.28, w * 0.16, 0, Math.PI * 2);
      ctx.fill();
      fillPoly(ctx, [
        x + w * 0.34,
        y + h * 0.2,
        x + w * 0.48,
        y + h * 0.02,
        x + w * 0.62,
        y + h * 0.2,
      ]);
      ctx.fillStyle = pal.hot;
      ctx.fillRect(x + w * 0.36, y + h * 0.26, w * 0.24, Math.max(3, h * 0.06));
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.82,
        y + h * 0.4,
        x + w + 12,
        y + h * 0.32,
        x + w + 12,
        y + h * 0.5,
        x + w * 0.8,
        y + h * 0.58,
      ]);
      ctx.fillRect(x + w * 0.68, y + h * 0.46, w * 0.18, Math.max(3, h * 0.06));
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawLeaper(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.06,
        y + h * 0.72,
        x + w * 0.4,
        y + h * 0.36,
        x + w * 0.58,
        y + h * 0.58,
        x + w * 0.18,
        y + h,
      ]);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.34,
        y + h * 0.4,
        x + w * 0.76,
        y + h * 0.26,
        x + w * 0.68,
        y + h * 0.6,
        x + w * 0.38,
        y + h * 0.64,
      ]);
      fillPoly(ctx, [
        x + w * 0.64,
        y + h * 0.32,
        x + w + 8,
        y + h * 0.46,
        x + w * 0.66,
        y + h * 0.54,
      ]);
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.46,
        y + h * 0.32,
        x + w * 0.72,
        y + h * 0.06,
        x + w * 0.56,
        y + h * 0.36,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.66, y + h * 0.34, Math.max(2, w * 0.08), Math.max(2, h * 0.06));
      ctx.fillStyle = pal.hot;
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.48, Math.max(2.5, w * 0.05), 0, Math.PI * 2);
      ctx.fill();
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawCaller(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.32,
        y + h * 0.3,
        x + w * 0.68,
        y + h * 0.3,
        x + w * 0.98,
        y + h,
        x + w * 0.02,
        y + h,
      ]);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.3,
        y + h * 0.34,
        x + w * 0.06,
        y + h * 0.02,
        x + w * 0.2,
        y + h * 0.02,
        x + w * 0.42,
        y + h * 0.32,
      ]);
      fillPoly(ctx, [
        x + w * 0.7,
        y + h * 0.34,
        x + w * 0.94,
        y + h * 0.02,
        x + w * 0.8,
        y + h * 0.02,
        x + w * 0.58,
        y + h * 0.32,
      ]);
      ctx.fillStyle = pal.trim;
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.22, Math.max(4, w * 0.07), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.dark;
      fillArch(ctx, x + w * 0.36, y + h * 0.48, w * 0.28, h * 0.26);
      ctx.fillStyle = pal.hot;
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.62, Math.max(2.5, w * 0.035), 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawVolley(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.alt;
      ctx.fillRect(x + w * 0.06, y + h * 0.72, w * 0.88, h * 0.14);
      ctx.beginPath();
      ctx.arc(x + w * 0.18, y + h * 0.86, w * 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + w * 0.82, y + h * 0.86, w * 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.16,
        y + h * 0.7,
        x + w * 0.06,
        y + h * 0.16,
        x + w * 0.2,
        y + h * 0.08,
        x + w * 0.32,
        y + h * 0.66,
      ]);
      fillPoly(ctx, [
        x + w * 0.38,
        y + h * 0.68,
        x + w * 0.44,
        y + h * 0.02,
        x + w * 0.58,
        y + h * 0.02,
        x + w * 0.6,
        y + h * 0.68,
      ]);
      fillPoly(ctx, [
        x + w * 0.64,
        y + h * 0.66,
        x + w * 0.78,
        y + h * 0.1,
        x + w * 0.96,
        y + h * 0.2,
        x + w * 0.78,
        y + h * 0.7,
      ]);
      ctx.fillStyle = pal.hot;
      ctx.beginPath();
      ctx.arc(x + w * 0.12, y + h * 0.12, Math.max(2.5, w * 0.035), 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + w * 0.51, y + h * 0.04, Math.max(2.5, w * 0.035), 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + w * 0.9, y + h * 0.14, Math.max(2.5, w * 0.035), 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawVow(ctx, entity) {
    const pal = palette(entity);
    const x = entity.x;
    const y = entity.y;
    const w = entity.w;
    const h = entity.h;
    ctx.fillStyle = pal.main;
    ctx.fillRect(x + w * 0.04, y + h * 0.84, w * 0.92, h * 0.16);
    ctx.fillStyle = pal.alt;
    ctx.fillRect(x + w * 0.08, y + h * 0.42, w * 0.18, h * 0.44);
    ctx.fillRect(x + w * 0.72, y + h * 0.28, w * 0.16, h * 0.58);
    ctx.fillStyle = pal.main;
    fillPoly(ctx, [
      x + w * 0.34,
      y + h * 0.14,
      x + w * 0.66,
      y + h * 0.14,
      x + w * 0.6,
      y + h * 0.86,
      x + w * 0.4,
      y + h * 0.86,
    ]);
    ctx.fillStyle = pal.trim;
    ctx.fillRect(x + w * 0.1, y + h * 0.24, w * 0.8, Math.max(4, h * 0.06));
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + h * 0.46, Math.max(5, w * 0.07), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pal.dark;
    ctx.fillRect(x + w * 0.44, y + h * 0.32, Math.max(3, w * 0.045), Math.max(3, h * 0.06));
    ctx.fillRect(x + w * 0.54, y + h * 0.32, Math.max(3, w * 0.045), Math.max(3, h * 0.06));
    ctx.fillStyle = pal.hot;
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + h * 0.46, Math.max(2, w * 0.025), 0, Math.PI * 2);
    ctx.fill();
  }

  function drawRatking(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.02,
        y + h * 0.72,
        x + w * 0.26,
        y + h * 0.5,
        x + w * 0.18,
        y + h * 0.92,
      ]);
      fillPoly(ctx, [
        x + w * 0.72,
        y + h * 0.64,
        x + w,
        y + h * 0.48,
        x + w * 0.9,
        y + h * 0.9,
      ]);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.14,
        y + h * 0.46,
        x + w * 0.8,
        y + h * 0.36,
        x + w * 0.94,
        y + h * 0.64,
        x + w * 0.7,
        y + h,
        x + w * 0.1,
        y + h * 0.94,
      ]);
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.24,
        y + h * 0.34,
        x + w * 0.34,
        y + h * 0.1,
        x + w * 0.44,
        y + h * 0.34,
      ]);
      fillPoly(ctx, [
        x + w * 0.42,
        y + h * 0.28,
        x + w * 0.52,
        y + h * 0.02,
        x + w * 0.62,
        y + h * 0.28,
      ]);
      fillPoly(ctx, [
        x + w * 0.62,
        y + h * 0.32,
        x + w * 0.74,
        y + h * 0.08,
        x + w * 0.84,
        y + h * 0.32,
      ]);
      ctx.fillStyle = pal.hot;
      ctx.beginPath();
      ctx.arc(x + w * 0.46, y + h * 0.52, Math.max(2.5, w * 0.045), 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + w * 0.62, y + h * 0.5, Math.max(2.5, w * 0.045), 0, Math.PI * 2);
      ctx.fill();
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawKiln(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      ctx.fillRect(x + w * 0.14, y + h * 0.82, w * 0.2, h * 0.18);
      ctx.fillRect(x + w * 0.64, y + h * 0.82, w * 0.2, h * 0.18);
      fillPoly(ctx, [
        x + w * 0.58,
        y + h * 0.3,
        x + w * 0.78,
        y,
        x + w * 0.94,
        y,
        x + w * 0.74,
        y + h * 0.38,
      ]);
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.1,
        y + h * 0.38,
        x + w * 0.9,
        y + h * 0.3,
        x + w * 0.98,
        y + h * 0.84,
        x + w * 0.02,
        y + h * 0.84,
      ]);
      ctx.fillStyle = pal.main;
      ctx.fillRect(x + w * 0.12, y + h * 0.48, w * 0.76, Math.max(4, h * 0.06));
      ctx.fillStyle = pal.hot;
      fillArch(ctx, x + w * 0.3, y + h * 0.54, w * 0.36, h * 0.26);
      ctx.fillStyle = pal.trim;
      ctx.beginPath();
      ctx.arc(x + w * 0.46, y + h * 0.26, Math.max(3, w * 0.05), 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawBannerBoss(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.18,
        y + h * 0.44,
        x + w * 0.55,
        y + h * 0.44,
        x + w * 0.68,
        y + h,
        x + w * 0.06,
        y + h,
      ]);
      ctx.beginPath();
      ctx.arc(x + w * 0.34, y + h * 0.38, w * 0.11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.pole;
      ctx.fillRect(x + w * 0.46, y + h * 0.04, Math.max(4, w * 0.07), h * 0.72);
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.53,
        y + h * 0.06,
        x + w + 14,
        y + h * 0.18,
        x + w * 0.58,
        y + h * 0.32,
        x + w + 8,
        y + h * 0.46,
        x + w * 0.53,
        y + h * 0.4,
      ]);
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.56,
        y + h * 0.14,
        x + w * 0.92,
        y + h * 0.24,
        x + w * 0.58,
        y + h * 0.3,
      ]);
      ctx.fillStyle = pal.hot;
      ctx.beginPath();
      ctx.arc(x + w * 0.34, y + h * 0.58, Math.max(4, w * 0.06), 0, Math.PI * 2);
      ctx.fill();
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawHunterBoss(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x,
        y + h * 0.62,
        x + w * 0.18,
        y + h * 0.4,
        x + w * 0.1,
        y + h * 0.76,
      ]);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.08,
        y + h * 0.48,
        x + w * 0.7,
        y + h * 0.34,
        x + w * 0.62,
        y + h * 0.82,
        x + w * 0.06,
        y + h * 0.92,
      ]);
      fillPoly(ctx, [
        x + w * 0.6,
        y + h * 0.4,
        x + w + 10,
        y + h * 0.52,
        x + w * 0.66,
        y + h * 0.64,
        x + w * 0.52,
        y + h * 0.56,
      ]);
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.18,
        y + h * 0.46,
        x + w * 0.28,
        y + h * 0.14,
        x + w * 0.38,
        y + h * 0.44,
      ]);
      fillPoly(ctx, [
        x + w * 0.34,
        y + h * 0.42,
        x + w * 0.44,
        y + h * 0.04,
        x + w * 0.54,
        y + h * 0.38,
      ]);
      fillPoly(ctx, [
        x + w * 0.5,
        y + h * 0.38,
        x + w * 0.6,
        y + h * 0.12,
        x + w * 0.68,
        y + h * 0.36,
      ]);
      ctx.fillStyle = pal.hot;
      ctx.beginPath();
      ctx.arc(x + w * 0.7, y + h * 0.46, Math.max(2.5, w * 0.045), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.78, y + h * 0.52, w * 0.1, Math.max(2, h * 0.045));
      ctx.fillRect(x + w * 0.88, y + h * 0.58, w * 0.1, Math.max(2, h * 0.045));
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawCrownBoss(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.28,
        y + h * 0.42,
        x + w * 0.72,
        y + h * 0.42,
        x + w,
        y + h,
        x,
        y + h,
      ]);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.06,
        y + h * 0.48,
        x + w * 0.26,
        y + h * 0.32,
        x + w * 0.32,
        y + h * 0.54,
      ]);
      fillPoly(ctx, [
        x + w * 0.94,
        y + h * 0.48,
        x + w * 0.74,
        y + h * 0.32,
        x + w * 0.68,
        y + h * 0.54,
      ]);
      ctx.fillRect(x + w * 0.3, y + h * 0.4, w * 0.4, h * 0.26);
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.36, w * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.2,
        y + h * 0.26,
        x + w * 0.26,
        y + h * 0.1,
        x + w * 0.34,
        y + h * 0.26,
        x + w * 0.42,
        y + h * 0.04,
        x + w * 0.5,
        y + h * 0.26,
        x + w * 0.58,
        y,
        x + w * 0.66,
        y + h * 0.26,
        x + w * 0.74,
        y + h * 0.04,
        x + w * 0.82,
        y + h * 0.26,
        x + w * 0.88,
        y + h * 0.1,
        x + w * 0.94,
        y + h * 0.26,
      ]);
      ctx.fillStyle = pal.hot;
      ctx.fillRect(x + w * 0.4, y + h * 0.34, w * 0.07, Math.max(3, h * 0.045));
      ctx.fillRect(x + w * 0.54, y + h * 0.34, w * 0.07, Math.max(3, h * 0.045));
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.54, Math.max(5, w * 0.07), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.trim;
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.54, Math.max(2, w * 0.03), 0, Math.PI * 2);
      ctx.fill();
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawCinderMotes(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const specks = [
        [0.22, 0.26, 0.34, pal.main, 1],
        [0.7, 0.16, 0.26, pal.alt, 0],
        [0.8, 0.56, 0.3, pal.main, 1],
        [0.38, 0.74, 0.28, pal.alt, 0],
        [0.5, 0.44, 0.22, pal.hot, 1],
      ];
      for (let i = 0; i < specks.length; i++) {
        const sx = x + w * specks[i][0];
        const sy = y + h * specks[i][1];
        const a = Math.min(w, h) * specks[i][2];
        const spin = specks[i][4];
        ctx.fillStyle = specks[i][3];
        if (spin) {
          fillPoly(ctx, [
            sx,
            sy - a,
            sx + a * 0.35,
            sy - a * 0.1,
            sx + a * 0.9,
            sy + a * 0.4,
            sx + a * 0.05,
            sy + a * 0.15,
            sx - a * 0.1,
            sy + a * 0.85,
            sx - a * 0.75,
            sy + a * 0.05,
          ]);
        } else {
          fillPoly(ctx, [
            sx - a * 0.15,
            sy - a * 0.9,
            sx + a * 0.8,
            sy - a * 0.15,
            sx + a * 0.15,
            sy + a * 0.2,
            sx + a * 0.55,
            sy + a * 0.85,
            sx - a * 0.5,
            sy + a * 0.3,
            sx - a * 0.85,
            sy - a * 0.2,
          ]);
        }
      }
      if (entity.swing > 0) {
        ctx.fillStyle = pal.hot;
        ctx.beginPath();
        ctx.arc(x + w * 0.92, y + h * 0.32, Math.max(2, w * 0.08), 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function drawGlassLances(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const shaftW = Math.max(2, w * 0.12);
      const cx = x + w * 0.5;
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        cx,
        y + h * 0.02,
        cx + w * 0.2,
        y + h * 0.32,
        cx - w * 0.2,
        y + h * 0.32,
      ]);
      ctx.fillStyle = pal.alt;
      ctx.fillRect(cx - shaftW * 0.5, y + h * 0.28, shaftW, h * 0.7);
      ctx.fillStyle = pal.trim;
      ctx.fillRect(cx - w * 0.26, y + h * 0.3, w * 0.52, Math.max(2, h * 0.055));
      ctx.fillStyle = pal.dark;
      ctx.fillRect(cx - Math.max(1, shaftW * 0.2), y + h * 0.12, Math.max(2, shaftW * 0.4), Math.max(2, h * 0.07));
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawKilnWhelp(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      ctx.fillRect(x + w * 0.24, y + h * 0.78, w * 0.14, h * 0.2);
      ctx.fillRect(x + w * 0.6, y + h * 0.78, w * 0.14, h * 0.2);
      ctx.fillStyle = pal.alt;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.5, y + h * 0.5, w * 0.38, h * 0.34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.62,
        y + h * 0.24,
        x + w * 0.74,
        y + h * 0.04,
        x + w * 0.86,
        y + h * 0.24,
      ]);
      ctx.fillStyle = pal.hot;
      fillArch(ctx, x + w * 0.32, y + h * 0.42, w * 0.36, h * 0.22);
      ctx.fillStyle = pal.trim;
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.52, Math.max(2, w * 0.06), 0, Math.PI * 2);
      ctx.fill();
      if (entity.swing > 0) {
        ctx.fillStyle = pal.hot;
        ctx.beginPath();
        ctx.arc(x + w * 0.5, y + h * 0.5, Math.max(3, w * 0.12), 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function drawShelfMite(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const legs = [0.1, 0.3, 0.5, 0.7];
      ctx.fillStyle = pal.dark;
      for (let i = 0; i < legs.length; i++) {
        fillPoly(ctx, [
          x + w * legs[i],
          y + h * 0.68,
          x + w * (legs[i] + 0.05),
          y + h * 0.66,
          x + w * (legs[i] + 0.14),
          y + h * 0.98,
          x + w * (legs[i] + 0.05),
          y + h,
        ]);
      }
      ctx.fillStyle = pal.main;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.46, y + h * 0.7, w * 0.36, h * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.alt;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.7, y + h * 0.62, w * 0.18, h * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.74,
        y + h * 0.52,
        x + w * 0.96,
        y + h * 0.16,
        x + w * 0.8,
        y + h * 0.5,
      ]);
      fillPoly(ctx, [
        x + w * 0.66,
        y + h * 0.5,
        x + w * 0.86,
        y + h * 0.06,
        x + w * 0.72,
        y + h * 0.46,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.74, y + h * 0.58, Math.max(2, w * 0.07), Math.max(2, h * 0.08));
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawMirrorAcolyte(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.08,
        y + h * 0.14,
        x + w * 0.92,
        y + h * 0.14,
        x + w * 0.84,
        y + h * 0.46,
        x + w * 0.5,
        y + h * 0.98,
        x + w * 0.16,
        y + h * 0.46,
      ]);
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.22,
        y + h * 0.24,
        x + w * 0.78,
        y + h * 0.24,
        x + w * 0.68,
        y + h * 0.48,
        x + w * 0.5,
        y + h * 0.78,
        x + w * 0.32,
        y + h * 0.48,
      ]);
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.5,
        y + h * 0.32,
        x + w * 0.64,
        y + h * 0.46,
        x + w * 0.5,
        y + h * 0.6,
        x + w * 0.36,
        y + h * 0.46,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.46, y + h * 0.42, Math.max(2, w * 0.08), Math.max(2, h * 0.08));
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawChoirBell(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const cx = x + w * 0.5;
      ctx.fillStyle = pal.trim;
      ctx.beginPath();
      ctx.arc(cx, y + h * 0.07, Math.max(2, w * 0.1), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.dark;
      ctx.beginPath();
      ctx.arc(cx, y + h * 0.07, Math.max(1.4, w * 0.045), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.pole;
      ctx.fillRect(cx - Math.max(1, w * 0.04), y + h * 0.1, Math.max(2, w * 0.08), h * 0.08);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.36,
        y + h * 0.16,
        x + w * 0.64,
        y + h * 0.16,
        x + w * 0.98,
        y + h * 0.78,
        x + w * 0.02,
        y + h * 0.78,
      ]);
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        cx,
        y + h * 0.3,
        x + w * 0.68,
        y + h * 0.48,
        cx,
        y + h * 0.66,
        x + w * 0.32,
        y + h * 0.48,
      ]);
      ctx.fillStyle = pal.dark;
      fillPoly(ctx, [
        cx,
        y + h * 0.36,
        x + w * 0.6,
        y + h * 0.48,
        cx,
        y + h * 0.6,
        x + w * 0.4,
        y + h * 0.48,
      ]);
      fillArch(ctx, x + w * 0.24, y + h * 0.64, w * 0.52, h * 0.16);
      ctx.fillStyle = entity.swing > 0 ? pal.hot : pal.trim;
      ctx.beginPath();
      ctx.arc(cx, y + h * 0.7, Math.max(2, w * 0.055), 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawEmberNurse(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      function hands() {
        ctx.fillStyle = pal.main;
        fillPoly(ctx, [
          x + w * 0.1,
          y + h * 0.72,
          x + w * 0.36,
          y + h * 0.4,
          x + w * 0.44,
          y + h * 0.58,
          x + w * 0.18,
          y + h * 0.96,
        ]);
        fillPoly(ctx, [
          x + w * 0.9,
          y + h * 0.72,
          x + w * 0.64,
          y + h * 0.4,
          x + w * 0.56,
          y + h * 0.58,
          x + w * 0.82,
          y + h * 0.96,
        ]);
      }
      ctx.fillStyle = pal.alt;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.5, y + h * 0.4, w * 0.26, h * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
      const glow = entity.swing > 0 ? Math.max(4, w * 0.2) : Math.max(3, w * 0.14);
      ctx.fillStyle = pal.hot;
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.56, glow, 0, Math.PI * 2);
      ctx.fill();
      hands();
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.5,
        y + h * 0.16,
        x + w * 0.58,
        y + h * 0.32,
        x + w * 0.5,
        y + h * 0.26,
        x + w * 0.42,
        y + h * 0.32,
      ]);
    });
  }

  function drawFaultMiner(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      ctx.fillRect(x + w * 0.3, y + h * 0.78, w * 0.14, h * 0.22);
      ctx.fillRect(x + w * 0.52, y + h * 0.78, w * 0.14, h * 0.22);
      ctx.fillRect(x + w * 0.2, y + h * 0.48, w * 0.54, h * 0.32);
      ctx.beginPath();
      ctx.arc(x + w * 0.46, y + h * 0.38, w * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.alt;
      ctx.fillRect(x + w * 0.26, y + h * 0.26, w * 0.4, Math.max(3, h * 0.08));
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.52, y + h * 0.34, Math.max(2, w * 0.08), Math.max(2, h * 0.08));
      ctx.save();
      ctx.translate(x + w * 0.68, y + h * 0.46);
      ctx.rotate(-0.85);
      ctx.fillStyle = pal.pole;
      ctx.fillRect(0, -Math.max(1.5, h * 0.035), w * 0.52, Math.max(2, h * 0.07));
      ctx.fillStyle = pal.trim;
      ctx.fillRect(w * 0.42, -h * 0.14, Math.max(3, w * 0.1), h * 0.28);
      fillPoly(ctx, [w * 0.42, -h * 0.14, w * 0.68, -h * 0.02, w * 0.42, h * 0.02]);
      ctx.restore();
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawCopperRam(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      ctx.fillRect(x + w * 0.16, y + h * 0.74, w * 0.18, h * 0.26);
      ctx.fillRect(x + w * 0.46, y + h * 0.74, w * 0.18, h * 0.26);
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.04,
        y + h * 0.4,
        x + w * 0.86,
        y + h * 0.32,
        x + w * 0.78,
        y + h * 0.8,
        x + w * 0.08,
        y + h * 0.8,
      ]);
      ctx.fillStyle = pal.main;
      ctx.beginPath();
      ctx.arc(x + w * 0.74, y + h * 0.48, w * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.62,
        y + h * 0.4,
        x + w * 0.48,
        y + h * 0.08,
        x + w * 0.58,
        y + h * 0.02,
        x + w * 0.72,
        y + h * 0.32,
      ]);
      fillPoly(ctx, [
        x + w * 0.78,
        y + h * 0.36,
        x + w * 0.92,
        y,
        x + w * 1.06,
        y + h * 0.1,
        x + w * 0.88,
        y + h * 0.34,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.8, y + h * 0.44, Math.max(2, w * 0.07), Math.max(2, h * 0.08));
      ctx.fillStyle = pal.hot;
      ctx.fillRect(x + w * 0.22, y + h * 0.5, w * 0.28, Math.max(2, h * 0.08));
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawPrismSnare(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const cx = x + w * 0.4;
      const cy = y + h * 0.38;
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.28,
        y + h * 0.46,
        x + w * 0.42,
        y + h * 0.4,
        x + w * 0.9,
        y + h * 0.64,
        x + w * 0.74,
        y + h * 0.76,
      ]);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        cx,
        y + h * 0.04,
        x + w * 0.72,
        cy,
        cx,
        y + h * 0.72,
        x + w * 0.08,
        cy,
      ]);
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        cx,
        y + h * 0.2,
        x + w * 0.58,
        cy,
        cx,
        y + h * 0.56,
        x + w * 0.22,
        cy,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.beginPath();
      ctx.arc(cx + w * 0.02, cy, Math.max(2, w * 0.07), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.hot;
      fillPoly(ctx, [
        x + w * 0.7,
        y + h * 0.56,
        x + w * 0.98,
        y + h * 0.68,
        x + w * 0.72,
        y + h * 0.86,
      ]);
      if (entity.swing > 0) {
        ctx.beginPath();
        ctx.arc(x + w * 0.96, y + h * 0.66, Math.max(2, w * 0.08), 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function drawAshColossus(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      ctx.fillRect(x + w * 0.06, y + h * 0.72, w * 0.24, h * 0.28);
      ctx.fillRect(x + w * 0.68, y + h * 0.72, w * 0.26, h * 0.28);
      ctx.fillRect(x - w * 0.08, y + h * 0.28, w * 0.18, h * 0.7);
      ctx.fillRect(x + w * 0.9, y + h * 0.22, w * 0.18, h * 0.76);
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.08,
        y + h * 0.26,
        x + w * 0.92,
        y + h * 0.16,
        x + w * 0.84,
        y + h * 0.78,
        x + w * 0.12,
        y + h * 0.78,
      ]);
      ctx.fillStyle = pal.main;
      ctx.fillRect(x + w * 0.32, y + h * 0.04, w * 0.36, h * 0.2);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.38, y + h * 0.1, w * 0.08, Math.max(2, h * 0.08));
      ctx.fillRect(x + w * 0.52, y + h * 0.1, w * 0.08, Math.max(2, h * 0.08));
      ctx.fillRect(x + w * 0.24, y + h * 0.42, w * 0.52, Math.max(2, h * 0.06));
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.5,
        y + h * 0.5,
        x + w * 0.6,
        y + h * 0.58,
        x + w * 0.5,
        y + h * 0.66,
        x + w * 0.4,
        y + h * 0.58,
      ]);
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawGaleWisp(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.3,
        y + h * 0.4,
        x - w * 0.1,
        y + h * 0.26,
        x + w * 0.04,
        y + h * 0.52,
      ]);
      fillPoly(ctx, [
        x + w * 0.36,
        y + h * 0.58,
        x,
        y + h * 0.72,
        x + w * 0.1,
        y + h * 0.9,
      ]);
      fillPoly(ctx, [
        x + w * 0.42,
        y + h * 0.32,
        x + w * 0.08,
        y + h * 0.16,
        x + w * 0.16,
        y + h * 0.36,
      ]);
      ctx.fillStyle = pal.main;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.6, y + h * 0.52, w * 0.4, h * 0.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.trim;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.74, y + h * 0.4, w * 0.14, h * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.dark;
      ctx.beginPath();
      ctx.arc(x + w * 0.78, y + h * 0.5, Math.max(2, w * 0.055), 0, Math.PI * 2);
      ctx.fill();
      if (entity.swing > 0) {
        ctx.fillStyle = pal.hot;
        ctx.beginPath();
        ctx.ellipse(x + w * 0.96, y + h * 0.48, Math.max(3, w * 0.1), Math.max(2, h * 0.08), 0, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function drawGraveChorus(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const tops = [0, 0.34, 0.68];
      const shifts = [-0.04, 0.06, -0.01];
      for (let i = 0; i < tops.length; i++) {
        const ry = y + h * tops[i];
        const rh = h * 0.3;
        const shift = w * shifts[i];
        ctx.fillStyle = i === 1 ? pal.alt : pal.main;
        fillPoly(ctx, [
          x + w * 0.2 + shift,
          ry,
          x + w * 0.78 + shift,
          ry + rh * 0.08,
          x + w * 0.7 + shift,
          ry + rh,
          x + w * 0.16 + shift,
          ry + rh * 0.84,
        ]);
        ctx.fillStyle = entity.swing > 0 ? pal.hot : pal.dark;
        ctx.fillRect(x + w * 0.32 + shift, ry + rh * 0.36, w * 0.36, Math.max(2, rh * 0.16));
        ctx.fillStyle = pal.trim;
        fillPoly(ctx, [
          x + w * 0.42 + shift,
          ry + rh * 0.58,
          x + w * 0.58 + shift,
          ry + rh * 0.64,
          x + w * 0.46 + shift,
          ry + rh * 0.8,
        ]);
      }
    });
  }

  function drawCrownThief(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.4,
        y + h * 0.4,
        x + w * 0.52,
        y + h * 0.44,
        x + w * 0.66,
        y + h,
        x + w * 0.46,
        y + h,
      ]);
      fillPoly(ctx, [
        x + w * 0.36,
        y + h * 0.5,
        x + w * 0.48,
        y + h * 0.44,
        x + w * 0.24,
        y + h * 0.96,
        x + w * 0.08,
        y + h,
      ]);
      ctx.fillRect(x + w * 0.4, y + h * 0.34, w * 0.14, h * 0.24);
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.26, w * 0.11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.36,
        y + h * 0.2,
        x + w * 0.4,
        y + h * 0.08,
        x + w * 0.48,
        y + h * 0.18,
        x + w * 0.54,
        y + h * 0.04,
        x + w * 0.6,
        y + h * 0.18,
        x + w * 0.68,
        y + h * 0.1,
        x + w * 0.7,
        y + h * 0.22,
      ]);
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.5,
        y + h * 0.4,
        x + w * 0.88,
        y + h * 0.56,
        x + w * 0.48,
        y + h * 0.52,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.52, y + h * 0.22, Math.max(2, w * 0.06), Math.max(2, h * 0.06));
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawTwinShards(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      function rhomb(cx, cy, rw, rh, color) {
        ctx.fillStyle = color;
        fillPoly(ctx, [cx, cy - rh, cx + rw, cy, cx, cy + rh, cx - rw, cy]);
      }
      rhomb(x + w * 0.3, y + h * 0.52, w * 0.2, h * 0.38, pal.main);
      rhomb(x + w * 0.72, y + h * 0.48, w * 0.18, h * 0.36, pal.alt);
      ctx.fillStyle = pal.trim;
      ctx.fillRect(x + w * 0.4, y + h * 0.46, w * 0.22, Math.max(2, h * 0.08));
      ctx.fillStyle = pal.hot;
      fillPoly(ctx, [
        x + w * 0.5,
        y + h * 0.38,
        x + w * 0.58,
        y + h * 0.5,
        x + w * 0.5,
        y + h * 0.62,
        x + w * 0.42,
        y + h * 0.5,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.24, y + h * 0.46, Math.max(2, w * 0.06), Math.max(2, h * 0.08));
      ctx.fillRect(x + w * 0.68, y + h * 0.42, Math.max(2, w * 0.06), Math.max(2, h * 0.08));
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawTitan(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      ctx.fillRect(x + w * 0.08, y + h * 0.7, w * 0.28, h * 0.3);
      ctx.fillRect(x + w * 0.64, y + h * 0.7, w * 0.28, h * 0.3);
      ctx.fillRect(x - w * 0.1, y + h * 0.16, w * 0.16, h * 0.82);
      ctx.fillRect(x + w * 0.94, y + h * 0.12, w * 0.16, h * 0.86);
      ctx.fillStyle = pal.alt;
      ctx.fillRect(x + w * 0.06, y + h * 0.08, w * 0.88, h * 0.66);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.2, y + h * 0.24, w * 0.6, Math.max(4, h * 0.08));
      ctx.fillRect(x + w * 0.28, y + h * 0.4, Math.max(3, w * 0.05), h * 0.22);
      ctx.fillRect(x + w * 0.62, y + h * 0.36, Math.max(3, w * 0.045), h * 0.18);
      ctx.fillStyle = pal.trim;
      ctx.fillRect(x - w * 0.08, y + h * 0.86, w * 0.14, Math.max(4, h * 0.08));
      ctx.fillRect(x + w * 0.94, y + h * 0.88, w * 0.14, Math.max(4, h * 0.08));
      ctx.fillRect(x + w * 0.4, y + h * 0.46, w * 0.2, h * 0.1);
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawBellBoss(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const cx = x + w * 0.5;
      ctx.fillStyle = pal.pole;
      ctx.fillRect(x + w * 0.18, y + h * 0.02, w * 0.64, Math.max(4, h * 0.06));
      ctx.fillRect(cx - Math.max(2, w * 0.05), y, Math.max(4, w * 0.1), h * 0.16);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.32,
        y + h * 0.14,
        x + w * 0.68,
        y + h * 0.14,
        x + w * 0.98,
        y + h * 0.76,
        x + w * 0.9,
        y + h * 0.94,
        x + w * 0.1,
        y + h * 0.94,
        x + w * 0.02,
        y + h * 0.76,
      ]);
      ctx.fillStyle = pal.alt;
      ctx.fillRect(x + w * 0.14, y + h * 0.7, w * 0.72, Math.max(4, h * 0.07));
      ctx.fillStyle = pal.dark;
      fillArch(ctx, x + w * 0.22, y + h * 0.7, w * 0.56, h * 0.2);
      const wind = entity.windup > 0;
      ctx.save();
      ctx.translate(cx, y + h * 0.22);
      if (wind) ctx.rotate(-0.65);
      const rodW = Math.max(3, w * 0.06);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(-rodW * 0.5, 0, rodW, h * 0.46);
      ctx.fillStyle = wind ? pal.hot : pal.trim;
      ctx.beginPath();
      ctx.arc(0, h * 0.48, Math.max(4, w * 0.09), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawWidow(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const t = Math.max(1.4, w * 0.02);
      function leg(x0, y0, x1, y1) {
        const dx = x1 - x0;
        const dy = y1 - y0;
        const len = Math.sqrt(dx * dx + dy * dy) || 1;
        const px = (-dy / len) * t;
        const py = (dx / len) * t;
        fillPoly(ctx, [x0 + px, y0 + py, x1 + px, y1 + py, x1 - px, y1 - py, x0 - px, y0 - py]);
      }
      ctx.fillStyle = pal.main;
      const pairs = [
        [0.28, 0.58, -0.02, 0.98],
        [0.36, 0.62, 0.1, 1],
        [0.44, 0.6, 0.26, 0.98],
        [0.5, 0.58, 0.46, 1],
        [0.58, 0.6, 0.68, 0.98],
        [0.64, 0.56, 0.86, 1],
        [0.7, 0.54, 1.04, 0.88],
        [0.74, 0.5, 1.02, 0.34],
      ];
      for (let i = 0; i < pairs.length; i++) {
        const p = pairs[i];
        leg(x + w * p[0], y + h * p[1], x + w * p[2], y + h * p[3]);
      }
      ctx.fillStyle = pal.alt;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.4, y + h * 0.66, w * 0.26, h * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.main;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.64, y + h * 0.56, w * 0.16, h * 0.11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.hot;
      ctx.beginPath();
      ctx.arc(x + w * 0.66, y + h * 0.54, Math.max(2, w * 0.03), 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + w * 0.74, y + h * 0.52, Math.max(2, w * 0.03), 0, Math.PI * 2);
      ctx.fill();
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawPrismBoss(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const cx = x + w * 0.5;
      const cy = y + h * 0.46;
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        cx,
        y + h * 0.04,
        x + w * 0.9,
        y + h * 0.28,
        x + w * 0.9,
        y + h * 0.66,
        cx,
        y + h * 0.9,
        x + w * 0.1,
        y + h * 0.66,
        x + w * 0.1,
        y + h * 0.28,
      ]);
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        cx,
        y + h * 0.16,
        x + w * 0.76,
        y + h * 0.34,
        x + w * 0.76,
        y + h * 0.6,
        cx,
        y + h * 0.76,
        x + w * 0.24,
        y + h * 0.6,
        x + w * 0.24,
        y + h * 0.34,
      ]);
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        cx,
        y + h * 0.28,
        x + w * 0.64,
        cy,
        cx,
        y + h * 0.64,
        x + w * 0.36,
        cy,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(3, w * 0.055), 0, Math.PI * 2);
      ctx.fill();
      const shots = [
        [0.1, 0.18],
        [0.86, 0.14],
        [0.88, 0.74],
      ];
      ctx.fillStyle = entity.swing > 0 ? pal.hot : pal.trim;
      for (let i = 0; i < shots.length; i++) {
        const sx = x + w * shots[i][0];
        const sy = y + h * shots[i][1];
        fillPoly(ctx, [
          sx,
          sy,
          sx + w * 0.07,
          sy + h * 0.05,
          sx,
          sy + h * 0.1,
          sx - w * 0.07,
          sy + h * 0.05,
        ]);
      }
    });
  }

  function drawSaint(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const hx = x + w * 0.5;
      const hy = y + h * 0.22;
      ctx.strokeStyle = pal.main;
      ctx.lineWidth = Math.max(4, w * 0.07);
      ctx.beginPath();
      ctx.arc(hx, hy, Math.max(7, w * 0.22), 0, Math.PI * 2);
      ctx.stroke();
      if (entity.swing > 0) {
        ctx.strokeStyle = pal.hot;
        ctx.lineWidth = Math.max(3, w * 0.04);
        ctx.beginPath();
        ctx.arc(hx, hy, Math.max(9, w * 0.3), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = pal.alt;
      fillPoly(ctx, [
        x + w * 0.36,
        y + h * 0.32,
        x + w * 0.64,
        y + h * 0.32,
        x + w * 0.94,
        y + h,
        x + w * 0.06,
        y + h,
      ]);
      fillPoly(ctx, [
        x + w * 0.38,
        y + h * 0.32,
        x + w * 0.5,
        y + h * 0.16,
        x + w * 0.62,
        y + h * 0.32,
      ]);
      ctx.fillStyle = pal.trim;
      ctx.beginPath();
      ctx.arc(hx, hy, w * 0.11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.dark;
      const eye = Math.max(2, w * 0.04);
      ctx.fillRect(hx - w * 0.06, hy - h * 0.01, eye, eye);
      ctx.fillRect(hx + w * 0.02, hy - h * 0.01, eye, eye);
      ctx.fillStyle = pal.hot;
      fillPoly(ctx, [
        hx,
        y + h * 0.5,
        hx + w * 0.07,
        y + h * 0.58,
        hx,
        y + h * 0.68,
        hx - w * 0.07,
        y + h * 0.58,
      ]);
    });
  }

  function drawMime(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      ctx.fillRect(x + w * 0.16, y + h * 0.72, w * 0.14, h * 0.28);
      ctx.fillRect(x + w * 0.06, y + h * 0.32, w * 0.42, h * 0.42);
      ctx.beginPath();
      ctx.arc(x + w * 0.28, y + h * 0.24, w * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.02,
        y + h * 0.34,
        x + w * 0.16,
        y + h * 0.26,
        x + w * 0.14,
        y + h * 0.62,
        x,
        y + h * 0.54,
      ]);
      ctx.fillStyle = pal.alt;
      ctx.fillRect(x + w * 0.7, y + h * 0.8, w * 0.1, h * 0.2);
      fillPoly(ctx, [
        x + w * 0.5,
        y + h * 0.42,
        x + w * 0.96,
        y + h * 0.28,
        x + w * 0.82,
        y + h * 0.76,
        x + w * 0.5,
        y + h * 0.7,
      ]);
      ctx.beginPath();
      ctx.arc(x + w * 0.72, y + h * 0.36, w * 0.09, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.82,
        y + h * 0.4,
        x + w * 0.98,
        y + h * 0.08,
        x + w * 0.9,
        y + h * 0.46,
      ]);
      ctx.fillStyle = pal.dark;
      fillPoly(ctx, [
        x + w * 0.48,
        y + h * 0.14,
        x + w * 0.56,
        y + h * 0.3,
        x + w * 0.46,
        y + h * 0.46,
        x + w * 0.56,
        y + h * 0.62,
        x + w * 0.48,
        y + h * 0.86,
        x + w * 0.42,
        y + h * 0.7,
        x + w * 0.5,
        y + h * 0.5,
        x + w * 0.42,
        y + h * 0.28,
      ]);
      ctx.fillStyle = pal.hot;
      ctx.fillRect(x + w * 0.22, y + h * 0.2, Math.max(2, w * 0.06), Math.max(2, h * 0.05));
      ctx.fillRect(x + w * 0.7, y + h * 0.34, Math.max(2, w * 0.07), Math.max(2, h * 0.045));
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawGardener(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      ctx.fillStyle = pal.main;
      fillPoly(ctx, [
        x + w * 0.12,
        y + h * 0.8,
        x + w * 0.22,
        y + h * 0.34,
        x + w * 0.46,
        y + h * 0.16,
        x + w * 0.68,
        y + h * 0.36,
        x + w * 0.56,
        y + h * 0.64,
        x + w * 0.34,
        y + h * 0.98,
      ]);
      ctx.fillStyle = pal.alt;
      ctx.fillRect(x + w * 0.18, y + h * 0.78, w * 0.12, h * 0.2);
      ctx.beginPath();
      ctx.arc(x + w * 0.64, y + h * 0.32, w * 0.11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.main;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.76, y + h * 0.7, w * 0.2, h * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.alt;
      ctx.fillRect(x + w * 0.58, y + h * 0.78, w * 0.34, h * 0.08);
      ctx.fillStyle = pal.hot;
      fillArch(ctx, x + w * 0.64, y + h * 0.62, w * 0.22, h * 0.14);
      ctx.fillStyle = pal.trim;
      fillPoly(ctx, [
        x + w * 0.72,
        y + h * 0.52,
        x + w * 0.8,
        y + h * 0.18,
        x + w * 0.86,
        y + h * 0.52,
      ]);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(x + w * 0.66, y + h * 0.28, Math.max(2, w * 0.055), Math.max(2, h * 0.055));
      if (entity.swing > 0) {
        ctx.fillStyle = pal.hot;
        ctx.beginPath();
        ctx.arc(x + w * 0.76, y + h * 0.66, Math.max(3, w * 0.08), 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function drawKindling(ctx, entity) {
    const pal = palette(entity);
    paintFacing(ctx, entity, function (x, y, w, h) {
      const gap = entity.windup > 0 ? 0.06 : 0;
      function twin(ox, oy) {
        const x0 = x + w * ox;
        const y0 = y + h * oy;
        ctx.fillStyle = pal.trim;
        fillPoly(ctx, [
          x0 + w * 0.04,
          y0 + h * 0.42,
          x0 - w * 0.06,
          y0 + h * 0.5,
          x0 + w * 0.06,
          y0 + h * 0.52,
        ]);
        ctx.fillStyle = pal.main;
        fillPoly(ctx, [
          x0 + w * 0.16,
          y0 + h * 0.36,
          x0 + w * 0.32,
          y0 + h * 0.22,
          x0 + w * 0.34,
          y0 + h * 0.48,
          x0 + w * 0.2,
          y0 + h * 0.52,
        ]);
        ctx.fillStyle = pal.alt;
        fillPoly(ctx, [
          x0 + w * 0.18,
          y0 + h * 0.5,
          x0 + w * 0.32,
          y0 + h * 0.46,
          x0 + w * 0.28,
          y0 + h * 0.96,
          x0 + w * 0.16,
          y0 + h * 0.96,
        ]);
        fillPoly(ctx, [
          x0 + w * 0.08,
          y0 + h * 0.62,
          x0 + w * 0.2,
          y0 + h * 0.52,
          x0 + w * 0.16,
          y0 + h * 0.98,
          x0 + w * 0.04,
          y0 + h * 0.98,
        ]);
        ctx.fillStyle = pal.hot;
        ctx.beginPath();
        ctx.arc(x0 + w * 0.26, y0 + h * 0.32, Math.max(2, w * 0.03), 0, Math.PI * 2);
        ctx.fill();
      }
      twin(0.04 - gap, 0.02);
      twin(0.52 + gap, 0.06);
      ctx.fillStyle = entity.windup > 0 ? pal.trim : pal.hot;
      fillPoly(ctx, [
        x + w * (0.46 - gap),
        y + h * 0.28,
        x + w * (0.54 + gap),
        y + h * 0.48,
        x + w * (0.48 - gap * 0.4),
        y + h * 0.8,
        x + w * (0.4 - gap),
        y + h * 0.52,
      ]);
      if (entity.swing > 0) strike(ctx, x, y, w, h, pal.hot);
    });
  }

  function drawBoss(ctx, entity) {
    const marks = {
      warden: drawWarden,
      leaper: drawLeaper,
      caller: drawCaller,
      volley: drawVolley,
      vow: drawVow,
      ratking: drawRatking,
      kiln: drawKiln,
      banner: drawBannerBoss,
      hunter: drawHunterBoss,
      crown: drawCrownBoss,
      titan: drawTitan,
      bell: drawBellBoss,
      widow: drawWidow,
      prism: drawPrismBoss,
      saint: drawSaint,
      mime: drawMime,
      gardener: drawGardener,
      kindling: drawKindling,
    };
    const paint = marks[entity.mark] || drawWarden;
    paint(ctx, entity);
    if (entity.windup > 0) {
      const pal = palette(entity);
      ctx.fillStyle = pal.trim;
      ctx.fillRect(entity.x - 8, entity.y + entity.h * 0.18, 6, entity.h * 0.28);
      ctx.fillRect(entity.x + entity.w + 2, entity.y + entity.h * 0.18, 6, entity.h * 0.28);
    }
  }

  const looks = GF.LOOKS || {};
  looks.king = drawKing;
  looks.shardlings = drawShardlings;
  looks.wisp = drawWisp;
  looks.herald = drawHerald;
  looks.basalt = drawBasalt;
  looks.brute = drawBrute;
  looks.hunter = drawHunter;
  looks.rats = drawRats;
  looks.mortar = drawMortar;
  looks.banner = drawBanner;
  looks.boss = drawBoss;
  looks.monolith = drawMonolith;
  looks.princess = drawPrincess;
  looks.crown = drawCrown;
  looks.cinderMotes = drawCinderMotes;
  looks.glassLances = drawGlassLances;
  looks.kilnWhelp = drawKilnWhelp;
  looks.shelfMite = drawShelfMite;
  looks.mirrorAcolyte = drawMirrorAcolyte;
  looks.choirBell = drawChoirBell;
  looks.emberNurse = drawEmberNurse;
  looks.faultMiner = drawFaultMiner;
  looks.copperRam = drawCopperRam;
  looks.prismSnare = drawPrismSnare;
  looks.ashColossus = drawAshColossus;
  looks.galeWisp = drawGaleWisp;
  looks.graveChorus = drawGraveChorus;
  looks.crownThief = drawCrownThief;
  looks.twinShards = drawTwinShards;
  GF.LOOKS = looks;

  GF.drawLook = function (ctx, entity) {
    if (!entity) return;
    const kind = entity.kind || (entity.hearts != null && entity.facing != null ? "king" : "");
    const paint = GF.LOOKS[kind];
    if (typeof paint !== "function") return;
    ctx.save();
    paint(ctx, entity);
    ctx.restore();
  };
})(window.GF);
