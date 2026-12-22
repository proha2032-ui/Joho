const arenaDust = Array.from({ length: 40 }, () => ({
  x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.5,
  vx: (Math.random() - 0.5) * 0.001, vy: -0.001 - Math.random() * 0.002,
  phase: Math.random() * Math.PI * 2
}));

function drawEpicArena(ctx, w, h, tick, timeInvert) {
  ctx.save();
  const horizonY = h * 0.58;

  // 1. Драматическое небо Рима (или инверсия За Варудо)
  const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
  if (timeInvert > 0) {
    sky.addColorStop(0, '#1f1f1f');
    sky.addColorStop(0.5, '#0d0d0d');
    sky.addColorStop(1, '#333333');
  } else {
    sky.addColorStop(0, '#07031a');
    sky.addColorStop(0.45, '#250e52');
    sky.addColorStop(0.8, '#5c1663');
    sky.addColorStop(1, '#9c2754');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizonY);

  // Звёзды в верхней части неба
  if (timeInvert <= 0) {
    for (let i = 0; i < 40; i++) {
      const sx = ((i * 97) % 100) / 100 * w;
      const sy = ((i * 41) % 35) / 100 * h;
      ctx.fillStyle = '#fff';
      ctx.globalAlpha = 0.25 + 0.5 * Math.sin(tick * 0.03 + i);
      ctx.fillRect(sx, sy, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  // 2. Огромная Луна и диагональные световые лучи сквозь облака
  const moonX = w * 0.5, moonY = h * 0.20, moonR = Math.min(w, h) * 0.12;
  const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.2, moonX, moonY, moonR * 3.2);
  halo.addColorStop(0, timeInvert > 0 ? 'rgba(255,255,255,0.45)' : 'rgba(255, 224, 130, 0.5)');
  halo.addColorStop(0.45, timeInvert > 0 ? 'rgba(120,120,120,0.12)' : 'rgba(224, 64, 251, 0.18)');
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(moonX, moonY, moonR * 3.2, 0, Math.PI * 2); ctx.fill();

  // Лучи света с неба
  if (timeInvert <= 0) {
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = '#ffe082';
    for (let r = -1; r <= 1; r++) {
      ctx.beginPath();
      ctx.moveTo(moonX + r * 30, moonY);
      ctx.lineTo(w * 0.5 + r * 140 - 60, horizonY);
      ctx.lineTo(w * 0.5 + r * 140 + 60, horizonY);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.fillStyle = timeInvert > 0 ? '#cfcfcf' : '#fffde7';
  ctx.beginPath(); ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2); ctx.fill();

  // 3. Силуэт замка Святого Ангела и купола на горизонте
  ctx.fillStyle = timeInvert > 0 ? '#121212' : '#110626';
  ctx.fillRect(w * 0.28, horizonY - 58, w * 0.44, 58);
  ctx.beginPath(); ctx.arc(w * 0.5, horizonY - 58, w * 0.14, Math.PI, 0); ctx.fill();
  ctx.fillRect(w * 0.485, horizonY - 98, w * 0.03, 25);

  // 4. Каменный парапет моста и пьедесталы со статуями ангелов по краям
  ctx.fillStyle = timeInvert > 0 ? '#1c1c1c' : '#1a0c38';
  ctx.fillRect(0, horizonY - 22, w, 22);
  ctx.fillStyle = timeInvert > 0 ? '#383838' : '#3a1e6e';
  ctx.fillRect(0, horizonY - 25, w, 4);

  [w * 0.10, w * 0.90].forEach((px, idx) => {
    const dir = idx === 0 ? 1 : -1;
    // Пьедестал
    const pGrad = ctx.createLinearGradient(px - 22, 0, px + 22, 0);
    pGrad.addColorStop(0, timeInvert > 0 ? '#181818' : '#160a2e');
    pGrad.addColorStop(0.5, timeInvert > 0 ? '#424242' : '#4a2b82');
    pGrad.addColorStop(1, timeInvert > 0 ? '#111' : '#0f0621');
    ctx.fillStyle = pGrad;
    ctx.fillRect(px - 20, horizonY - 78, 40, 78);
    ctx.fillRect(px - 24, horizonY - 82, 48, 6);

    // Силуэт крылатой статуи на пьедестале
    ctx.save();
    ctx.translate(px, horizonY - 82);
    ctx.scale(dir, 1);
    ctx.fillStyle = timeInvert > 0 ? '#2e2e2e' : '#2c1754';
    // Крылья
    ctx.beginPath(); ctx.moveTo(-4, -36); ctx.quadraticCurveTo(-28, -56, -22, -20); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -38); ctx.quadraticCurveTo(-18, -64, -10, -24); ctx.closePath(); ctx.fill();
    // Фигура статуи
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-5, -42); ctx.lineTo(6, -42); ctx.lineTo(10, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(1, -48, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });

  // 5. Перспективный каменный пол моста с отражениями и золотым кругом
  const floor = ctx.createLinearGradient(0, horizonY, 0, h);
  if (timeInvert > 0) {
    floor.addColorStop(0, '#181818'); floor.addColorStop(1, '#050505');
  } else {
    floor.addColorStop(0, '#22124a'); floor.addColorStop(0.45, '#120829'); floor.addColorStop(1, '#060312');
  }
  ctx.fillStyle = floor;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  // Перспективная сетка плит
  ctx.strokeStyle = timeInvert > 0 ? 'rgba(255,255,255,0.06)' : 'rgba(255, 215, 0, 0.11)';
  ctx.lineWidth = 1.5;
  for (let i = -5; i <= 5; i++) {
    ctx.beginPath();
    ctx.moveTo(w * 0.5 + i * (w * 0.07), horizonY);
    ctx.lineTo(w * 0.5 + i * (w * 0.24), h);
    ctx.stroke();
  }
  for (let r = 1; r <= 4; r++) {
    const ry = horizonY + (h - horizonY) * (r / 4.2);
    ctx.beginPath(); ctx.moveTo(0, ry); ctx.lineTo(w, ry); ctx.stroke();
  }

  // Энергетический круг арены
  const cy = horizonY + (h - horizonY) * 0.52;
  ctx.strokeStyle = timeInvert > 0 ? 'rgba(255,255,255,0.15)' : 'rgba(255, 215, 0, 0.26)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(w * 0.5, cy, w * 0.40, (h - horizonY) * 0.40, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(w * 0.5, cy, w * 0.26, (h - horizonY) * 0.26, 0, 0, Math.PI * 2); ctx.stroke();

  // 6. Искры в воздухе и парящие иероглифы "ゴゴゴ"
  if (timeInvert <= 0) {
    arenaDust.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.y < 0) p.y = 1;
      if (p.x < 0) p.x = 1; if (p.x > 1) p.x = 0;
      ctx.fillStyle = 'rgba(255, 215, 0, 0.45)';
      ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2); ctx.fill();
    });

    ctx.save();
    ctx.font = '900 22px sans-serif';
    ctx.fillStyle = 'rgba(224, 64, 251, 0.34)';
    ctx.shadowColor = '#e040fb'; ctx.shadowBlur = 10;
    ctx.fillText('ゴ', w * 0.16, h * 0.28 + Math.sin(tick * 0.04) * 7);
    ctx.fillText('ゴ', w * 0.21, h * 0.21 + Math.cos(tick * 0.04) * 6);
    ctx.fillText('ゴ', w * 0.79, h * 0.24 + Math.sin(tick * 0.04 + 1) * 7);
    ctx.fillText('ゴ', w * 0.84, h * 0.31 + Math.cos(tick * 0.04 + 1) * 6);
    ctx.restore();
  }
  ctx.restore();
}
function drawStatusBadges(ctx, u, x, y) {
  const badges = Array(0);
  if (u.shield > 0) badges.push({ icon: '🛡️', bg: '#00b0ff', val: '' });
  if (u.buff > 0) badges.push({ icon: '⚔️', bg: '#ff9100', val: u.buff });
  if (u.poison > 0) badges.push({ icon: '☠️', bg: '#aa00ff', val: u.poison });
  if (u.stun > 0) badges.push({ icon: '⏳', bg: '#ffd700', val: u.stun });
  if (!badges.length) return;

  const startX = x - ((badges.length - 1) * 19) / 2;
  badges.forEach((b, idx) => {
    const bx = startX + idx * 19;
    ctx.save();
    ctx.fillStyle = b.bg;
    ctx.beginPath(); ctx.arc(bx, y, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#07031a'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(b.icon, bx, y + 3.5);
    if (b.val) {
      ctx.fillStyle = '#fff'; ctx.font = '900 8px sans-serif';
      ctx.fillText(b.val, bx + 6, y + 7);
    }
    ctx.restore();
  });
}

function drawHitImpact(ctx, f) {
  ctx.save();
  const alpha = Math.max(0, f.life / 36);
  ctx.globalAlpha = alpha;

  // Ударная волна вокруг точки попадания
  const ringR = (36 - f.life) * 1.4;
  ctx.strokeStyle = f.color;
  ctx.lineWidth = 2.5 * alpha;
  ctx.beginPath(); ctx.arc(f.x, f.y + 15, ringR, 0, Math.PI * 2); ctx.stroke();

  // Всплывающий урон с обводкой манги
  ctx.font = '900 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#07031a';
  ctx.lineWidth = 3.5;
  ctx.strokeText(f.txt, f.x, f.y);
  ctx.fillStyle = f.color;
  ctx.fillText(f.txt, f.x, f.y);
  ctx.restore();
}
