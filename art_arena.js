const arenaDust = Array.from({ length: 45 }, () => ({
  x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.5,
  vx: (Math.random() - 0.5) * 0.0012, vy: -0.001 - Math.random() * 0.002
}));

function drawCairoArena(ctx, w, h, tick, timeInvert) {
  const horizonY = h * 0.57;

  // Багрово-фиолетовое ночное небо Каира
  const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
  if (timeInvert > 0) {
    sky.addColorStop(0, '#1c1c1c'); sky.addColorStop(1, '#363636');
  } else {
    sky.addColorStop(0, '#060214');
    sky.addColorStop(0.5, '#1e0836');
    sky.addColorStop(0.85, '#4a1042');
    sky.addColorStop(1, '#7c1d38');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizonY);

  // Звёздное небо и гигантская полная Луна Египта
  if (timeInvert <= 0) {
    for (let i = 0; i < 45; i++) {
      const sx = ((i * 89) % 100) / 100 * w;
      const sy = ((i * 37) % 34) / 100 * h;
      ctx.fillStyle = '#fff';
      ctx.globalAlpha = 0.25 + 0.5 * Math.sin(tick * 0.03 + i);
      ctx.fillRect(sx, sy, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  const moonX = w * 0.5, moonY = h * 0.19, moonR = Math.min(w, h) * 0.13;
  const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.2, moonX, moonY, moonR * 3.4);
  halo.addColorStop(0, timeInvert > 0 ? 'rgba(255,255,255,0.4)' : 'rgba(255, 193, 7, 0.55)');
  halo.addColorStop(0.5, timeInvert > 0 ? 'rgba(100,100,100,0.1)' : 'rgba(255, 61, 0, 0.22)');
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(moonX, moonY, moonR * 3.4, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = timeInvert > 0 ? '#d0d0d0' : '#fff8e1';
  ctx.beginPath(); ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2); ctx.fill();

  // Пирамиды Гизы на горизонте со светотенью
  const drawPyramid = (px, pw, ph) => {
    ctx.fillStyle = timeInvert > 0 ? '#141414' : '#18092b';
    ctx.beginPath(); ctx.moveTo(px - pw / 2, horizonY); ctx.lineTo(px, horizonY - ph); ctx.lineTo(px + pw / 2, horizonY); ctx.closePath(); ctx.fill();
    ctx.fillStyle = timeInvert > 0 ? '#2b2b2b' : '#321454';
    ctx.beginPath(); ctx.moveTo(px, horizonY - ph); ctx.lineTo(px + pw * 0.12, horizonY); ctx.lineTo(px + pw / 2, horizonY); ctx.closePath(); ctx.fill();
  };
  drawPyramid(w * 0.28, 130, 68);
  drawPyramid(w * 0.68, 165, 86);
  drawPyramid(w * 0.50, 100, 52);

  // Парапет крыши особняка ДИО и египетские колонны с факелами
  ctx.fillStyle = timeInvert > 0 ? '#1e1e1e' : '#24113d';
  ctx.fillRect(0, horizonY - 18, w, 18);

  [w * 0.11, w * 0.89].forEach(cx => {
    const cGrad = ctx.createLinearGradient(cx - 18, 0, cx + 18, 0);
    cGrad.addColorStop(0, timeInvert > 0 ? '#141414' : '#170a29');
    cGrad.addColorStop(0.45, timeInvert > 0 ? '#454545' : '#532c85');
    cGrad.addColorStop(1, timeInvert > 0 ? '#0d0d0d' : '#110621');
    ctx.fillStyle = cGrad;
    ctx.fillRect(cx - 16, horizonY - 96, 32, 96);
    ctx.fillRect(cx - 22, horizonY - 104, 44, 10);
    ctx.fillRect(cx - 21, horizonY - 8, 42, 8);

    // Живой огонь в чаше на вершине колонны
    if (timeInvert <= 0) {
      const fH = 14 + Math.sin(tick * 0.25 + cx) * 4;
      const fGlow = ctx.createRadialGradient(cx, horizonY - 112, 2, cx, horizonY - 112, 34);
      fGlow.addColorStop(0, 'rgba(255, 234, 0, 0.7)');
      fGlow.addColorStop(0.5, 'rgba(255, 87, 34, 0.25)');
      fGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = fGlow;
      ctx.beginPath(); ctx.arc(cx, horizonY - 112, 34, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#ff6d00';
      ctx.beginPath(); ctx.moveTo(cx - 9, horizonY - 104); ctx.quadraticCurveTo(cx, horizonY - 104 - fH * 1.4, cx + 9, horizonY - 104); ctx.fill();
      ctx.fillStyle = '#ffea00';
      ctx.beginPath(); ctx.moveTo(cx - 5, horizonY - 104); ctx.quadraticCurveTo(cx, horizonY - 104 - fH, cx + 5, horizonY - 104); ctx.fill();
    }
  });

  // Перспективный пол крыши из тёмного песчаника с золотой печатью
  const floor = ctx.createLinearGradient(0, horizonY, 0, h);
  floor.addColorStop(0, timeInvert > 0 ? '#161616' : '#261242');
  floor.addColorStop(1, timeInvert > 0 ? '#050505' : '#080314');
  ctx.fillStyle = floor;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  ctx.strokeStyle = timeInvert > 0 ? 'rgba(255,255,255,0.06)' : 'rgba(255, 193, 7, 0.14)';
  ctx.lineWidth = 1.5;
  for (let i = -5; i <= 5; i++) {
    ctx.beginPath(); ctx.moveTo(w * 0.5 + i * (w * 0.07), horizonY); ctx.lineTo(w * 0.5 + i * (w * 0.24), h); ctx.stroke();
  }
  const cy = horizonY + (h - horizonY) * 0.52;
  ctx.beginPath(); ctx.ellipse(w * 0.5, cy, w * 0.38, (h - horizonY) * 0.38, 0, 0, Math.PI * 2); ctx.stroke();
}
function drawMoriohArena(ctx, w, h, tick, timeInvert) {
  const horizonY = h * 0.57;

  // Фирменное жёлто-золотое закатное небо 4-го сезона (Diamond is Unbreakable)
  const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
  if (timeInvert > 0) {
    sky.addColorStop(0, '#1f1f1f'); sky.addColorStop(1, '#383838');
  } else {
    sky.addColorStop(0, '#c77800');
    sky.addColorStop(0.45, '#fbc02d');
    sky.addColorStop(0.85, '#fff59d');
    sky.addColorStop(1, '#ffe082');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizonY);

  // Закатное солнце и тёплые лучи
  const sunX = w * 0.5, sunY = h * 0.28, sunR = Math.min(w, h) * 0.15;
  ctx.fillStyle = timeInvert > 0 ? '#bdbdbd' : 'rgba(255, 255, 255, 0.85)';
  ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2); ctx.fill();

  // Силуэты домов Морио, крыш и радиовышки на горизонте
  ctx.fillStyle = timeInvert > 0 ? '#141414' : '#311b92';
  const buildings = [, [45, 62, 72], [104, 54, 48], [155, 70, 84],
    [w - 220, 68, 78], [w - 155, 55, 52], [w - 102, 65, 88], [w - 42, 48, 60]
  ];
  buildings.forEach(b => ctx.fillRect(b[0], horizonY - b[2], b[1], b[2]));
  // Радиовышка Морио
  ctx.strokeStyle = timeInvert > 0 ? '#222' : '#311b92'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(w * 0.5 - 12, horizonY); ctx.lineTo(w * 0.5, horizonY - 115); ctx.lineTo(w * 0.5 + 12, horizonY); ctx.stroke();

  // Фонарные столбы по краям улицы с тёплым свечением
  [w * 0.10, w * 0.90].forEach(lx => {
    ctx.fillStyle = timeInvert > 0 ? '#1a1a1a' : '#1a0e36';
    ctx.fillRect(lx - 3, horizonY - 95, 6, 95);
    ctx.fillRect(lx - 10, horizonY - 98, 20, 6);
    if (timeInvert <= 0) {
      const lGlow = ctx.createRadialGradient(lx, horizonY - 92, 2, lx, horizonY - 92, 38);
      lGlow.addColorStop(0, 'rgba(255, 245, 157, 0.8)');
      lGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = lGlow;
      ctx.beginPath(); ctx.arc(lx, horizonY - 92, 38, 0, Math.PI * 2); ctx.fill();
    }
  });

  // Асфальт призрачного переулка Морио с жёлтой разметкой
  const floor = ctx.createLinearGradient(0, horizonY, 0, h);
  floor.addColorStop(0, timeInvert > 0 ? '#181818' : '#281845');
  floor.addColorStop(1, timeInvert > 0 ? '#050505' : '#0b061a');
  ctx.fillStyle = floor;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  ctx.strokeStyle = timeInvert > 0 ? 'rgba(255,255,255,0.08)' : 'rgba(255, 235, 59, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(w * 0.22, horizonY); ctx.lineTo(w * 0.04, h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w * 0.78, horizonY); ctx.lineTo(w * 0.96, h); ctx.stroke();
}

function drawRomeArena(ctx, w, h, tick, timeInvert) {
  const horizonY = h * 0.57;

  const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
  if (timeInvert > 0) {
    sky.addColorStop(0, '#1f1f1f'); sky.addColorStop(1, '#333');
  } else {
    sky.addColorStop(0, '#07031a');
    sky.addColorStop(0.45, '#280f59');
    sky.addColorStop(0.82, '#6a1b75');
    sky.addColorStop(1, '#ad2963');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizonY);

  const moonX = w * 0.5, moonY = h * 0.19, moonR = Math.min(w, h) * 0.12;
  const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.2, moonX, moonY, moonR * 3.5);
  halo.addColorStop(0, timeInvert > 0 ? 'rgba(255,255,255,0.45)' : 'rgba(255, 224, 130, 0.55)');
  halo.addColorStop(0.45, timeInvert > 0 ? 'rgba(120,120,120,0.12)' : 'rgba(224, 64, 251, 0.24)');
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(moonX, moonY, moonR * 3.5, 0, Math.PI * 2); ctx.fill();

  if (timeInvert <= 0) {
    ctx.save();
    ctx.globalAlpha = 0.09;
    ctx.fillStyle = '#ffe082';
    for (let r = -1; r <= 1; r++) {
      ctx.beginPath();
      ctx.moveTo(moonX + r * 28, moonY);
      ctx.lineTo(w * 0.5 + r * 150 - 65, horizonY);
      ctx.lineTo(w * 0.5 + r * 150 + 65, horizonY);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  ctx.fillStyle = timeInvert > 0 ? '#cfcfcf' : '#fffde7';
  ctx.beginPath(); ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2); ctx.fill();

  // Силуэт Замка Святого Ангела и балюстрада
  ctx.fillStyle = timeInvert > 0 ? '#121212' : '#13072b';
  ctx.fillRect(w * 0.26, horizonY - 62, w * 0.48, 62);
  ctx.beginPath(); ctx.arc(w * 0.5, horizonY - 62, w * 0.15, Math.PI, 0); ctx.fill();
  ctx.fillStyle = timeInvert > 0 ? '#1e1e1e' : '#1f0e42';
  ctx.fillRect(0, horizonY - 22, w, 22);

  // Мраморные пьедесталы со статуями крылатых ангелов
  [w * 0.10, w * 0.90].forEach((px, idx) => {
    const dir = idx === 0 ? 1 : -1;
    const pGrad = ctx.createLinearGradient(px - 22, 0, px + 22, 0);
    pGrad.addColorStop(0, timeInvert > 0 ? '#181818' : '#160a2e');
    pGrad.addColorStop(0.5, timeInvert > 0 ? '#424242' : '#533091');
    pGrad.addColorStop(1, timeInvert > 0 ? '#111' : '#0f0621');
    ctx.fillStyle = pGrad;
    ctx.fillRect(px - 20, horizonY - 78, 40, 78);
    ctx.fillRect(px - 24, horizonY - 82, 48, 6);

    ctx.save();
    ctx.translate(px, horizonY - 82);
    ctx.scale(dir, 1);
    ctx.fillStyle = timeInvert > 0 ? '#2e2e2e' : '#351c66';
    ctx.beginPath(); ctx.moveTo(-4, -36); ctx.quadraticCurveTo(-28, -56, -22, -20); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -38); ctx.quadraticCurveTo(-18, -64, -10, -24); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-5, -42); ctx.lineTo(6, -42); ctx.lineTo(10, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(1, -48, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });

  const floor = ctx.createLinearGradient(0, horizonY, 0, h);
  floor.addColorStop(0, timeInvert > 0 ? '#181818' : '#241352');
  floor.addColorStop(0.45, timeInvert > 0 ? '#101010' : '#13092e');
  floor.addColorStop(1, timeInvert > 0 ? '#050505' : '#060312');
  ctx.fillStyle = floor;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  ctx.strokeStyle = timeInvert > 0 ? 'rgba(255,255,255,0.06)' : 'rgba(255, 215, 0, 0.13)';
  ctx.lineWidth = 1.5;
  for (let i = -5; i <= 5; i++) {
    ctx.beginPath(); ctx.moveTo(w * 0.5 + i * (w * 0.07), horizonY); ctx.lineTo(w * 0.5 + i * (w * 0.24), h); ctx.stroke();
  }
  const cy = horizonY + (h - horizonY) * 0.52;
  ctx.strokeStyle = timeInvert > 0 ? 'rgba(255,255,255,0.15)' : 'rgba(255, 215, 0, 0.28)';
  ctx.beginPath(); ctx.ellipse(w * 0.5, cy, w * 0.40, (h - horizonY) * 0.40, 0, 0, Math.PI * 2); ctx.stroke();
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
      ctx.fillStyle = theme === 'morioh' ? 'rgba(255, 183, 197, 0.65)' : 'rgba(255, 215, 0, 0.5)';
      ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2); ctx.fill();
    });

    ctx.save();
    ctx.font = '900 22px sans-serif';
    ctx.fillStyle = 'rgba(224, 64, 251, 0.35)';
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
  const ringR = (36 - f.life) * 1.4;
  ctx.strokeStyle = f.color;
  ctx.lineWidth = 2.5 * alpha;
  ctx.beginPath(); ctx.arc(f.x, f.y + 15, ringR, 0, Math.PI * 2); ctx.stroke();

  ctx.font = '900 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#07031a';
  ctx.lineWidth = 3.5;
  ctx.strokeText(f.txt, f.x, f.y);
  ctx.fillStyle = f.color;
  ctx.fillText(f.txt, f.x, f.y);
  ctx.restore();
}
