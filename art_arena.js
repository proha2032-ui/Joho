const arenaDust = Array.from({ length: 48 }, () => ({
  x: Math.random(), y: Math.random(), r: 1.2 + Math.random() * 2.5,
  vx: (Math.random() - 0.5) * 0.0015, vy: -0.001 - Math.random() * 0.0022
}));

function drawCairoArena(ctx, w, h, tick, timeInvert) {
  const horizonY = h * 0.56;

  // Кроваво-чёрное небо Каира (резкий контраст с другими аренами)
  const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
  if (timeInvert > 0) {
    sky.addColorStop(0, '#141414'); sky.addColorStop(1, '#333333');
  } else {
    sky.addColorStop(0, '#090005');
    sky.addColorStop(0.45, '#3b0214');
    sky.addColorStop(0.85, '#880e27');
    sky.addColorStop(1, '#d84315');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizonY);

  // Огромная багровая луна затмения
  const moonX = w * 0.5, moonY = h * 0.21, moonR = Math.min(w, h) * 0.15;
  const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.3, moonX, moonY, moonR * 3.2);
  halo.addColorStop(0, timeInvert > 0 ? 'rgba(255,255,255,0.4)' : 'rgba(255, 61, 0, 0.75)');
  halo.addColorStop(0.5, timeInvert > 0 ? 'rgba(120,120,120,0.15)' : 'rgba(183, 28, 28, 0.3)');
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(moonX, moonY, moonR * 3.2, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = timeInvert > 0 ? '#e0e0e0' : '#ff5252';
  ctx.beginPath(); ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = timeInvert > 0 ? '#1c1c1c' : '#24020c';
  ctx.beginPath(); ctx.arc(moonX - moonR * 0.14, moonY - moonR * 0.08, moonR * 0.88, 0, Math.PI * 2); ctx.fill();

  // Пирамиды Гизы
  const drawPyramid = (px, pw, ph) => {
    ctx.fillStyle = timeInvert > 0 ? '#111' : '#1c030b';
    ctx.beginPath(); ctx.moveTo(px - pw / 2, horizonY); ctx.lineTo(px, horizonY - ph); ctx.lineTo(px + pw / 2, horizonY); ctx.closePath(); ctx.fill();
    ctx.fillStyle = timeInvert > 0 ? '#2a2a2a' : '#4a091b';
    ctx.beginPath(); ctx.moveTo(px, horizonY - ph); ctx.lineTo(px + pw * 0.1, horizonY); ctx.lineTo(px + pw / 2, horizonY); ctx.closePath(); ctx.fill();
  };
  drawPyramid(w * 0.25, 140, 74);
  drawPyramid(w * 0.72, 175, 92);

  // Парапет особняка ДИО и пылающие жаровни
  ctx.fillStyle = timeInvert > 0 ? '#1a1a1a' : '#260610';
  ctx.fillRect(0, horizonY - 16, w, 16);

  [w * 0.10, w * 0.90].forEach(cx => {
    ctx.fillStyle = timeInvert > 0 ? '#2b2b2b' : '#3d0c1b';
    ctx.fillRect(cx - 15, horizonY - 92, 30, 92);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(cx - 20, horizonY - 98, 40, 7);
    if (timeInvert <= 0) {
      const fH = 16 + Math.sin(tick * 0.28 + cx) * 5;
      ctx.fillStyle = '#ff3d00';
      ctx.beginPath(); ctx.moveTo(cx - 10, horizonY - 98); ctx.quadraticCurveTo(cx, horizonY - 98 - fH * 1.5, cx + 10, horizonY - 98); ctx.fill();
      ctx.fillStyle = '#ffea00';
      ctx.beginPath(); ctx.moveTo(cx - 5, horizonY - 98); ctx.quadraticCurveTo(cx, horizonY - 98 - fH, cx + 5, horizonY - 98); ctx.fill();
    }
  });

  // Тёмно-бордовый песчаник пола
  const floor = ctx.createLinearGradient(0, horizonY, 0, h);
  floor.addColorStop(0, timeInvert > 0 ? '#181818' : '#330a18');
  floor.addColorStop(1, timeInvert > 0 ? '#050505' : '#0d0206');
  ctx.fillStyle = floor;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  ctx.strokeStyle = timeInvert > 0 ? 'rgba(255,255,255,0.06)' : 'rgba(255, 110, 64, 0.22)';
  ctx.lineWidth = 1.5;
  for (let i = -5; i <= 5; i++) {
    ctx.beginPath(); ctx.moveTo(w * 0.5 + i * (w * 0.07), horizonY); ctx.lineTo(w * 0.5 + i * (w * 0.24), h); ctx.stroke();
  }
}

function drawMoriohArena(ctx, w, h, tick, timeInvert) {
  const horizonY = h * 0.56;

  // Яркое золотисто-янтарное небо Морио (4 сезон)
  const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
  if (timeInvert > 0) {
    sky.addColorStop(0, '#1e1e1e'); sky.addColorStop(1, '#3a3a3a');
  } else {
    sky.addColorStop(0, '#e65100');
    sky.addColorStop(0.4, '#ffb300');
    sky.addColorStop(0.8, '#fff176');
    sky.addColorStop(1, '#fffde7');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizonY);

  const sunX = w * 0.5, sunY = h * 0.26, sunR = Math.min(w, h) * 0.14;
  ctx.fillStyle = timeInvert > 0 ? '#ccc' : 'rgba(255, 255, 255, 0.92)';
  ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2); ctx.fill();

  // Городские дома и телевышка Морио
  ctx.fillStyle = timeInvert > 0 ? '#141414' : '#3e2723';
  const buildings = [[0, 65, 62], [60, 58, 76], [115, 52, 50], [w - 175, 62, 82], [w - 115, 58, 56], [w - 60, 65, 70]];
  buildings.forEach(b => ctx.fillRect(b[0], horizonY - b[2], b[1], b[2]));

  ctx.strokeStyle = timeInvert > 0 ? '#222' : '#4e342e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(w * 0.5 - 14, horizonY); ctx.lineTo(w * 0.5, horizonY - 118); ctx.lineTo(w * 0.5 + 14, horizonY); ctx.stroke();

  // Асфальт улицы Морио с тёплым золотым отливом
  const floor = ctx.createLinearGradient(0, horizonY, 0, h);
  floor.addColorStop(0, timeInvert > 0 ? '#181818' : '#4a3525');
  floor.addColorStop(1, timeInvert > 0 ? '#050505' : '#140d09');
  ctx.fillStyle = floor;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  ctx.strokeStyle = timeInvert > 0 ? 'rgba(255,255,255,0.08)' : 'rgba(255, 238, 88, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(w * 0.24, horizonY); ctx.lineTo(w * 0.04, h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w * 0.76, horizonY); ctx.lineTo(w * 0.96, h); ctx.stroke();
}
function drawRomeArena(ctx, w, h, tick, timeInvert) {
  const horizonY = h * 0.56;

  // Глубокая неоново-ультрамариновая ночь Рима
  const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
  if (timeInvert > 0) {
    sky.addColorStop(0, '#1f1f1f'); sky.addColorStop(1, '#333');
  } else {
    sky.addColorStop(0, '#04061f');
    sky.addColorStop(0.45, '#0d1b5e');
    sky.addColorStop(0.82, '#1e3a8a');
    sky.addColorStop(1, '#00838f');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizonY);

  const moonX = w * 0.5, moonY = h * 0.20, moonR = Math.min(w, h) * 0.12;
  const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.2, moonX, moonY, moonR * 3.5);
  halo.addColorStop(0, timeInvert > 0 ? 'rgba(255,255,255,0.45)' : 'rgba(0, 229, 255, 0.55)');
  halo.addColorStop(0.5, timeInvert > 0 ? 'rgba(120,120,120,0.12)' : 'rgba(41, 121, 255, 0.25)');
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(moonX, moonY, moonR * 3.5, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = timeInvert > 0 ? '#cfcfcf' : '#e0f7fa';
  ctx.beginPath(); ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2); ctx.fill();

  // Силуэт Замка Святого Ангела
  ctx.fillStyle = timeInvert > 0 ? '#121212' : '#081036';
  ctx.fillRect(w * 0.25, horizonY - 64, w * 0.50, 64);
  ctx.beginPath(); ctx.arc(w * 0.5, horizonY - 64, w * 0.15, Math.PI, 0); ctx.fill();
  ctx.fillStyle = timeInvert > 0 ? '#1e1e1e' : '#10205c';
  ctx.fillRect(0, horizonY - 20, w, 20);

  // Статуи ангелов с голубой подсветкой
  [w * 0.10, w * 0.90].forEach((px, idx) => {
    const dir = idx === 0 ? 1 : -1;
    ctx.fillStyle = timeInvert > 0 ? '#2b2b2b' : '#1a3280';
    ctx.fillRect(px - 18, horizonY - 76, 36, 76);
    ctx.save();
    ctx.translate(px, horizonY - 76);
    ctx.scale(dir, 1);
    ctx.fillStyle = timeInvert > 0 ? '#3d3d3d' : '#2948a8';
    ctx.beginPath(); ctx.moveTo(-4, -36); ctx.quadraticCurveTo(-28, -56, -22, -20); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-5, -42); ctx.lineTo(6, -42); ctx.lineTo(10, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(1, -48, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });

  // Мраморная брусчатка моста
  const floor = ctx.createLinearGradient(0, horizonY, 0, h);
  floor.addColorStop(0, timeInvert > 0 ? '#181818' : '#11225c');
  floor.addColorStop(1, timeInvert > 0 ? '#050505' : '#04081c');
  ctx.fillStyle = floor;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  ctx.strokeStyle = timeInvert > 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0, 229, 255, 0.22)';
  ctx.lineWidth = 1.5;
  for (let i = -5; i <= 5; i++) {
    ctx.beginPath(); ctx.moveTo(w * 0.5 + i * (w * 0.07), horizonY); ctx.lineTo(w * 0.5 + i * (w * 0.24), h); ctx.stroke();
  }
  const cy = horizonY + (h - horizonY) * 0.52;
  ctx.beginPath(); ctx.ellipse(w * 0.5, cy, w * 0.38, (h - horizonY) * 0.38, 0, 0, Math.PI * 2); ctx.stroke();
}
function drawEpicArena(ctx, w, h, tick, timeInvert, theme) {
  ctx.save();
  if (theme === 'cairo') drawCairoArena(ctx, w, h, tick, timeInvert);
  else if (theme === 'morioh') drawMoriohArena(ctx, w, h, tick, timeInvert);
  else drawRomeArena(ctx, w, h, tick, timeInvert);

  if (timeInvert <= 0) {
    arenaDust.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.y < 0) p.y = 1;
      if (p.x < 0) p.x = 1; if (p.x > 1) p.x = 0;
      ctx.fillStyle = theme === 'morioh' ? 'rgba(255, 128, 171, 0.75)' : (theme === 'cairo' ? 'rgba(255, 110, 64, 0.65)' : 'rgba(0, 229, 255, 0.6)');
      ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2); ctx.fill();
    });

    ctx.save();
    ctx.font = '900 22px sans-serif';
    ctx.fillStyle = theme === 'cairo' ? 'rgba(255, 82, 82, 0.38)' : 'rgba(224, 64, 251, 0.35)';
    ctx.fillText('ゴ', w * 0.16, h * 0.28 + Math.sin(tick * 0.04) * 7);
    ctx.fillText('ゴ', w * 0.82, h * 0.25 + Math.cos(tick * 0.04) * 7);
    ctx.restore();
  }
  ctx.restore();
}

// Новые чёткие векторные иконки статусов (Щит, Бафф атаки, Яд, Стан)
function drawStatusBadges(ctx, u, x, y) {
  const badges = Array(0);
  if (u.shield > 0) badges.push({ type: 'shield', bg: '#0288d1', val: '' });
  if (u.buff > 0) badges.push({ type: 'buff', bg: '#ef6c00', val: u.buff });
  if (u.poison > 0) badges.push({ type: 'poison', bg: '#7b1fa2', val: u.poison });
  if (u.stun > 0) badges.push({ type: 'stun', bg: '#fbc02d', val: u.stun });
  if (!badges.length) return;

  const startX = x - ((badges.length - 1) * 20) / 2;
  badges.forEach((b, idx) => {
    const bx = startX + idx * 20;
    ctx.save();
    ctx.fillStyle = b.bg;
    ctx.beginPath(); ctx.roundRect(bx - 8, y - 8, 16, 16, 4); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.3; ctx.stroke();

    ctx.fillStyle = '#ffffff';
    if (b.type === 'shield') {
      ctx.beginPath(); ctx.moveTo(bx, y - 5); ctx.lineTo(bx + 5, y - 2); ctx.lineTo(bx, y + 5); ctx.lineTo(bx - 5, y - 2); ctx.closePath(); ctx.fill();
    } else if (b.type === 'buff') {
      ctx.beginPath(); ctx.moveTo(bx, y - 5); ctx.lineTo(bx + 5, y + 2); ctx.lineTo(bx + 2, y + 2); ctx.lineTo(bx + 2, y + 5); ctx.lineTo(bx - 2, y + 5); ctx.lineTo(bx - 2, y + 2); ctx.lineTo(bx - 5, y + 2); ctx.closePath(); ctx.fill();
    } else if (b.type === 'poison') {
      ctx.beginPath(); ctx.arc(bx, y - 1, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(bx - 2.5, y + 2, 5, 2.5);
    } else if (b.type === 'stun') {
      ctx.fillStyle = '#000';
      ctx.beginPath(); ctx.arc(bx, y, 4.5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx, y - 3); ctx.moveTo(bx, y); ctx.lineTo(bx + 3, y); ctx.stroke();
    }

    if (b.val) {
      ctx.fillStyle = '#ffd700'; ctx.font = '900 9px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(b.val, bx + 7, y + 8);
    }
    ctx.restore();
  });
}

function drawHitImpact(ctx, f) {
  ctx.save();
  const alpha = Math.max(0, f.life / 36);
  ctx.globalAlpha = alpha;
  const ringR = (36 - f.life) * 1.45;
  ctx.strokeStyle = f.color;
  ctx.lineWidth = 2.8 * alpha;
  ctx.beginPath(); ctx.arc(f.x, f.y + 15, ringR, 0, Math.PI * 2); ctx.stroke();

  ctx.font = '900 17px sans-serif';
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#07031a';
  ctx.lineWidth = 4;
  ctx.strokeText(f.txt, f.x, f.y);
  ctx.fillStyle = f.color;
  ctx.fillText(f.txt, f.x, f.y);
  ctx.restore();
}
