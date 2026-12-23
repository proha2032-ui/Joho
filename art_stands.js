const PIXEL_STAND_GRID = [
  ".....HHHHHH.....",
  "....HHHHHHHH....",
  "....HSSESSSH....",
  ".....SSSSSS.....",
  "..AAABBBBBBAAA..",
  ".AAAABBBBBBBAAA.",
  ".SS..BBBBBB..SS.",
  "SS...BBBBBB...SS",
  "......BBBB......",
  ".....BBBBBB.....",
  "....BBB..BBB....",
  "...BBB....BBB..."
];

function drawAnatomicStand(ctx, hero, tick, active) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  const sX = active ? 26 : -20;
  const sY = active ? -20 : -18;
  const sScale = active ? 1.15 : 0.92;
  ctx.globalAlpha = active ? 0.96 : 0.65;
  ctx.translate(sX, sY + Math.round(Math.sin(tick * 0.16)) * 3);
  ctx.scale(sScale, sScale);

  const p = 3;
  // Пиксельная аура стенда
  ctx.fillStyle = hero.standColor + '44';
  ctx.fillRect(-26, -34, 52, 48);

  // Особые пиксельные стенды (Hermit Purple, Sex Pistols, Tusk Act 4, Wonder of U)
  if (hero.id === 'joseph') {
    ctx.fillStyle = '#e040fb';
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(-18 + i * 6, -30 + ((tick + i * 3) % 24), 4, 14);
    }
    ctx.restore(); return;
  }
  if (hero.id === 'mista') {
    for (let i = 0; i < 6; i++) {
      const ang = tick * 0.15 + i;
      ctx.fillStyle = '#070312';
      ctx.fillRect(Math.round(Math.cos(ang) * 22) - 4, Math.round(Math.sin(ang) * 16) - 18, 9, 9);
      ctx.fillStyle = '#ffd700';
      ctx.fillRect(Math.round(Math.cos(ang) * 22) - 3, Math.round(Math.sin(ang) * 16) - 17, 7, 7);
    }
    ctx.restore(); return;
  }

  const sPal = {
    H: hero.id === 'jotaro' ? '#120726' : (hero.id === 'dio' || hero.id === 'giorno' ? '#ffd700' : hero.standColor),
    S: hero.standColor,
    E: '#ffffff',
    A: ['jotaro', 'dio', 'giorno', 'bruno', 'okuyasu'].includes(hero.id) ? '#ffd700' : '#eceff1',
    B: hero.standColor
  };

  drawPixelMatrix(ctx, PIXEL_STAND_GRID, sPal, p, -24, -36);

  // Пиксельные уши/рога/шлемы стендов
  if (hero.id === 'kira' || hero.id === 'valentine') {
    ctx.fillStyle = '#070312';
    ctx.fillRect(-12, -48, 6, 12); ctx.fillRect(6, -48, 6, 12);
    ctx.fillStyle = hero.standColor;
    ctx.fillRect(-10, -46, 3, 10); ctx.fillRect(8, -46, 3, 10);
  } else if (hero.id === 'tooru') {
    ctx.fillStyle = '#111'; ctx.fillRect(-15, -42, 30, 6);
  } else if (hero.id === 'johnny') {
    ctx.fillStyle = '#ff80ab'; ctx.fillRect(-30, -24, 60, 15);
  }

  // Пиксельный шквал кулаков ORA ORA / MUDA MUDA при атаке
  if (active) {
    for (let f = 0; f < 5; f++) {
      const fx = 16 + ((tick * 5 + f * 7) % 28);
      const fy = -28 + f * 7;
      ctx.fillStyle = '#070312'; ctx.fillRect(fx - 1, fy - 1, 11, 9);
      ctx.fillStyle = sPal.A; ctx.fillRect(fx, fy, 9, 7);
    }
  }

  ctx.restore();
}
