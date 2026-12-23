const arenaDust = Array.from({ length: 42 }, () => ({
  x: Math.random(), y: Math.random(), s: Math.random() > 0.5 ? 4 : 6,
  vx: (Math.random() - 0.5) * 0.0015, vy: -0.001 - Math.random() * 0.002
}));

function drawPixelBands(ctx, w, y0, y1, colors, invert) {
  const step = 8;
  const total = Math.max(1, Math.floor((y1 - y0) / step));
  for (let i = 0; i <= total; i++) {
    const idx = Math.min(colors.length - 1, Math.floor((i / total) * colors.length));
    ctx.fillStyle = invert > 0 ? (i % 2 === 0 ? '#1b1b1b' : '#2e2e2e') : colors[idx];
    ctx.fillRect(0, Math.round(y0 + i * step), w, step);
    // 16-битный шахматный дитеринг на стыках полос
    if (i < total && idx + 1 < colors.length && invert <= 0) {
      ctx.fillStyle = colors[idx + 1];
      for (let x = (i % 2) * 8; x < w; x += 16) {
        ctx.fillRect(x, Math.round(y0 + i * step + 4), 4, 4);
      }
    }
  }
}

function drawPixelCircle(ctx, cx, cy, r, color) {
  ctx.fillStyle = color;
  const px = 4;
  for (let dy = -r; dy <= r; dy += px) {
    for (let dx = -r; dx <= r; dx += px) {
      if (dx * dx + dy * dy <= r * r) {
        ctx.fillRect(Math.round(cx + dx), Math.round(cy + dy), px, px);
      }
    }
  }
}

function drawCairoArena(ctx, w, h, tick, timeInvert) {
  const hy = Math.round(h * 0.56);
  drawPixelBands(ctx, w, 0, hy, ['#090005', '#2b0210', '#5c0920', '#9e192d', '#d84315'], timeInvert);

  // Пиксельная багровая луна затмения
  const mx = Math.round(w * 0.5), my = Math.round(h * 0.21), mr = Math.round(Math.min(w, h) * 0.14);
  drawPixelCircle(ctx, mx, my, mr, timeInvert > 0 ? '#dcdcdc' : '#ff5252');
  drawPixelCircle(ctx, mx - 8, my - 4, Math.round(mr * 0.85), timeInvert > 0 ? '#1e1e1e' : '#2b0210');

  // Пиксельные пирамиды Гизы ступеньками
  const drawPxPyramid = (px, pw, ph) => {
    const step = 6;
    for (let y = 0; y < ph; y += step) {
      const ratio = y / ph;
      const curW = Math.round(pw * ratio);
      ctx.fillStyle = timeInvert > 0 ? '#141414' : '#1f030c';
      ctx.fillRect(Math.round(px - curW / 2), hy - ph + y, curW, step);
      ctx.fillStyle = timeInvert > 0 ? '#2b2b2b' : '#590b22';
      ctx.fillRect(Math.round(px), hy - ph + y, Math.round(curW / 2), step);
    }
  };
  drawPxPyramid(w * 0.25, 144, 72);
  drawPxPyramid(w * 0.72, 180, 90);

  // Колонны и пиксельный огонь
  [Math.round(w * 0.10), Math.round(w * 0.90)].forEach(cx => {
    ctx.fillStyle = '#070312'; ctx.fillRect(cx - 18, hy - 96, 36, 96);
    ctx.fillStyle = timeInvert > 0 ? '#333' : '#4a0e22'; ctx.fillRect(cx - 14, hy - 92, 28, 92);
    ctx.fillStyle = '#ffd700'; ctx.fillRect(cx - 20, hy - 100, 40, 8);
    if (timeInvert <= 0) {
      const f = Math.round(Math.sin(tick * 0.3 + cx)) * 4;
      ctx.fillStyle = '#ff3d00'; ctx.fillRect(cx - 10, hy - 114 - f, 20, 14 + f);
      ctx.fillStyle = '#ffea00'; ctx.fillRect(cx - 6, hy - 110 - f, 12, 10 + f);
    }
  });

  drawPixelBands(ctx, w, hy, h, ['#3b0c1c', '#260611', '#140208'], timeInvert);
}

function drawMoriohArena(ctx, w, h, tick, timeInvert) {
  const hy = Math.round(h * 0.56);
  drawPixelBands(ctx, w, 0, hy, ['#e65100', '#ff8f00', '#fbc02d', '#fff176', '#fffde7'], timeInvert);

  drawPixelCircle(ctx, Math.round(w * 0.5), Math.round(h * 0.26), Math.round(Math.min(w, h) * 0.13), timeInvert > 0 ? '#ccc' : '#ffffff');

  // Пиксельные дома Морио и телевышка
  ctx.fillStyle = timeInvert > 0 ? '#141414' : '#3e2723';
  [[0, 64, 60], [60, 56, 76], [112, 52, 48], [w - 172, 64, 80], [w - 112, 56, 56], [w - 60, 64, 68]].forEach(b => {
    ctx.fillRect(Math.round(b[0]), hy - b[2], b[1], b[2]);
    ctx.fillStyle = timeInvert > 0 ? '#444' : '#ffd700';
    ctx.fillRect(Math.round(b[0]) + 10, hy - b[2] + 12, 8, 8);
    ctx.fillStyle = timeInvert > 0 ? '#141414' : '#3e2723';
  });
  ctx.fillRect(Math.round(w * 0.5) - 4, hy - 116, 8, 116);
  ctx.fillRect(Math.round(w * 0.5) - 16, hy - 84, 32, 6);

  drawPixelBands(ctx, w, hy, h, ['#4a3525', '#2e1f15', '#170f0a'], timeInvert);
  ctx.fillStyle = timeInvert > 0 ? '#555' : '#ffee58';
  for (let y = hy + 10; y < h; y += 24) {
    ctx.fillRect(Math.round(w * 0.5) - 3, y, 6, 12);
  }
}

function drawRomeArena(ctx, w, h, tick, timeInvert) {
  const hy = Math.round(h * 0.56);
  drawPixelBands(ctx, w, 0, hy, ['#04061f', '#0d1b5e', '#1e3a8a', '#0277bd', '#00838f'], timeInvert);

  drawPixelCircle(ctx, Math.round(w * 0.5), Math.round(h * 0.20), Math.round(Math.min(w, h) * 0.12), timeInvert > 0 ? '#ccc' : '#e0f7fa');

  // Замок Святого Ангела и статуи пикселями
  ctx.fillStyle = timeInvert > 0 ? '#141414' : '#081036';
  ctx.fillRect(Math.round(w * 0.26), hy - 60, Math.round(w * 0.48), 60);
  drawPixelCircle(ctx, Math.round(w * 0.5), hy - 60, Math.round(w * 0.14), timeInvert > 0 ? '#141414' : '#081036');

  [Math.round(w * 0.10), Math.round(w * 0.90)].forEach(px => {
    ctx.fillStyle = timeInvert > 0 ? '#2b2b2b' : '#1a3280';
    ctx.fillRect(px - 16, hy - 76, 32, 76);
    ctx.fillStyle = timeInvert > 0 ? '#444' : '#2962ff';
    ctx.fillRect(px - 10, hy - 112, 20, 36);
  });

  drawPixelBands(ctx, w, hy, h, ['#15296e', '#0c1845', '#050a21'], timeInvert);
}

function drawEpicArena(ctx, w, h, tick, timeInvert, theme) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  if (theme === 'cairo') drawCairoArena(ctx, w, h, tick, timeInvert);
  else if (theme === 'morioh') drawMoriohArena(ctx, w, h, tick, timeInvert);
  else drawRomeArena(ctx, w, h, tick, timeInvert);

  // Пиксельная брусчатка-сетка на земле
  const hy = Math.round(h * 0.56);
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  for (let y = hy + 16; y < h; y += 22) {
    ctx.fillRect(0, y, w, 3);
  }

  if (timeInvert <= 0) {
    arenaDust.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.y < 0) p.y = 1;
      if (p.x < 0) p.x = 1; if (p.x > 1) p.x = 0;
      ctx.fillStyle = theme === 'morioh' ? '#ff80ab' : (theme === 'cairo' ? '#ff6e40' : '#00e5ff');
      ctx.fillRect(Math.round(p.x * w), Math.round(p.y * h), p.s, p.s);
    });

    ctx.font = '900 20px monospace';
    ctx.fillStyle = theme === 'cairo' ? 'rgba(255,82,82,0.5)' : 'rgba(224,64,251,0.45)';
    ctx.fillText('ゴ', Math.round(w * 0.16), Math.round(h * 0.28 + Math.sin(tick * 0.05) * 6));
    ctx.fillText('ゴ', Math.round(w * 0.82), Math.round(h * 0.25 + Math.cos(tick * 0.05) * 6));
  }
  ctx.restore();
}

function drawStatusBadges(ctx, u, x, y) {
  const badges = Array(0);
  if (u.shield > 0) badges.push({ bg: '#0288d1', ch: 'S', val: '' });
  if (u.buff > 0) badges.push({ bg: '#ef6c00', ch: 'A', val: u.buff });
  if (u.poison > 0) badges.push({ bg: '#7b1fa2', ch: 'P', val: u.poison });
  if (u.stun > 0) badges.push({ bg: '#fbc02d', ch: 'Z', val: u.stun });
  if (!badges.length) return;

  const startX = Math.round(x - ((badges.length - 1) * 20) / 2);
  badges.forEach((b, idx) => {
    const bx = startX + idx * 20;
    const by = Math.round(y);
    ctx.save();
    ctx.fillStyle = '#070312'; ctx.fillRect(bx - 9, by - 9, 18, 18);
    ctx.fillStyle = b.bg; ctx.fillRect(bx - 7, by - 7, 14, 14);
    ctx.fillStyle = '#fff'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
    ctx.fillText(b.ch, bx, by + 3.5);
    if (b.val) {
      ctx.fillStyle = '#ffd700'; ctx.font = '900 9px monospace';
      ctx.fillText(b.val, bx + 7, by + 8);
    }
    ctx.restore();
  });
}

function drawHitImpact(ctx, f) {
  ctx.save();
  const alpha = Math.max(0, f.life / 36);
  ctx.globalAlpha = alpha;
  const s = Math.round((36 - f.life) * 1.5);
  ctx.strokeStyle = f.color; ctx.lineWidth = 3;
  ctx.strokeRect(Math.round(f.x - s), Math.round(f.y + 15 - s), s * 2, s * 2);

  ctx.font = '900 16px monospace'; ctx.textAlign = 'center';
  ctx.fillStyle = '#070312'; ctx.fillText(f.txt, Math.round(f.x) + 2, Math.round(f.y) + 2);
  ctx.fillStyle = f.color; ctx.fillText(f.txt, Math.round(f.x), Math.round(f.y));
  ctx.restore();
}
