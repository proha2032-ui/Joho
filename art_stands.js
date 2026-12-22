function drawAnatomicStand(ctx, hero, tick, active) {
  ctx.save();
  const sX = active ? 26 : -17;
  const sY = active ? -18 : -15;
  const sScale = active ? 1.18 : 0.95;
  ctx.globalAlpha = active ? 0.98 : 0.52;
  ctx.translate(sX, sY + Math.sin(tick * 0.13) * 4);
  ctx.scale(sScale, sScale);

  // Неоновая аура вокруг стенда
  const aura = ctx.createRadialGradient(0, -24, 4, 0, -24, 48);
  aura.addColorStop(0, hero.standColor);
  aura.addColorStop(1, 'transparent');
  ctx.fillStyle = aura;
  ctx.beginPath(); ctx.arc(0, -24, 48, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = '#07031a';
  ctx.lineWidth = 2;

  // Развевающийся плащ/крылья энергии за спиной стенда
  if (['jotaro', 'giorno', 'dio', 'diavolo'].includes(hero.id)) {
    const wave = Math.sin(tick * 0.18) * 5;
    ctx.fillStyle = hero.standColor;
    ctx.beginPath();
    ctx.moveTo(-8, -34);
    ctx.quadraticCurveTo(-24, -14, -28 + wave, 12);
    ctx.lineTo(-10, 6);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  }

  // Нижняя часть тела / Бедра стенда (уходящие в энергетический шлейф)
  const legGrad = ctx.createLinearGradient(0, 0, 0, 26);
  legGrad.addColorStop(0, hero.standColor);
  legGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = legGrad;
  ctx.beginPath();
  ctx.moveTo(-11, 2); ctx.lineTo(11, 2); ctx.lineTo(7, 26); ctx.lineTo(-7, 26);
  ctx.closePath(); ctx.fill();

  // Атлетичный V-образный торс стенда
  const bodyGrad = ctx.createLinearGradient(-16, -38, 16, 2);
  bodyGrad.addColorStop(0, '#ffffff');
  bodyGrad.addColorStop(0.25, hero.standColor);
  bodyGrad.addColorStop(1, '#120726');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(-18, -38);
  ctx.quadraticCurveTo(0, -42, 18, -38);
  ctx.lineTo(11, 2);
  ctx.lineTo(-11, 2);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Анатомия грудных мышц и кубиков пресса
  ctx.strokeStyle = 'rgba(7, 3, 26, 0.65)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, -36); ctx.lineTo(0, -2); ctx.stroke();
  ctx.beginPath(); ctx.quadraticCurveTo(-8, -22, -14, -25); ctx.stroke();
  ctx.beginPath(); ctx.quadraticCurveTo(8, -22, 14, -25); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-9, -15); ctx.lineTo(9, -15); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-8, -8); ctx.lineTo(8, -8); ctx.stroke();

  // Броня наплечников
  ctx.strokeStyle = '#07031a'; ctx.lineWidth = 2;
  const armorColor = ['jotaro', 'giorno', 'dio'].includes(hero.id) ? '#ffd700' : '#eceff1';
  ctx.fillStyle = armorColor;
  ctx.beginPath(); ctx.moveTo(-22, -40); ctx.lineTo(-12, -39); ctx.lineTo(-14, -26); ctx.lineTo(-24, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(22, -40); ctx.lineTo(12, -39); ctx.lineTo(14, -26); ctx.lineTo(24, -29); ctx.closePath(); ctx.fill(); ctx.stroke();

  // Мускулистая левая рука (бицепс + предплечье + кулак)
  ctx.fillStyle = hero.standColor;
  ctx.beginPath(); ctx.roundRect(-23, -28, 8, 13, 4); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-21, -16, 7, 13, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = armorColor;
  ctx.beginPath(); ctx.arc(-17.5, -2, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // Правая рука: в покое согнута в боевой стойке, при атаке — шквал кулаков!
  if (active) {
    for (let f = 0; f < 4; f++) {
      const progress = ((tick * 6 + f * 9) % 28);
      const fx = 14 + progress;
      const fy = -32 + f * 9;
      ctx.fillStyle = hero.standColor;
      ctx.globalAlpha = 0.75 + (progress / 28) * 0.25;
      ctx.beginPath(); ctx.roundRect(10, fy, fx - 6, 7, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = armorColor;
      ctx.beginPath(); ctx.arc(fx + 5, fy + 3.5, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.globalAlpha = 0.98;
  } else {
    ctx.fillStyle = hero.standColor;
    ctx.beginPath(); ctx.roundRect(14, -28, 8, 13, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(16, -18, 8, 12, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = armorColor;
    ctx.beginPath(); ctx.arc(21, -6, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Голова и шлем стенда
  ctx.fillStyle = hero.standColor;
  ctx.beginPath();
  ctx.moveTo(-9, -52); ctx.lineTo(9, -52); ctx.lineTo(8, -40); ctx.lineTo(0, -37); ctx.lineTo(-8, -40);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  // Светящиеся глаза стенда
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(1, -48); ctx.lineTo(7.5, -50); ctx.lineTo(6.5, -45.5); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0;

  // Уникальные детали каждого стенда
  if (hero.id === 'kira') {
    // Кошачьи уши Killer Queen
    ctx.fillStyle = hero.standColor;
    ctx.beginPath(); ctx.moveTo(-8, -52); ctx.lineTo(-5, -64); ctx.lineTo(-1, -52); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -52); ctx.lineTo(5, -64); ctx.lineTo(1, -52); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'jotaro') {
    // Гребень волос Star Platinum
    ctx.fillStyle = '#120726';
    ctx.beginPath(); ctx.moveTo(-7, -52); ctx.lineTo(-2, -65); ctx.lineTo(3, -62); ctx.lineTo(7, -52); ctx.fill();
  } else if (hero.id === 'dio') {
    // Корона и сердце на лбу The World
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.moveTo(-9, -52); ctx.lineTo(-11, -60); ctx.lineTo(11, -60); ctx.lineTo(9, -52); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e676';
    ctx.beginPath(); ctx.arc(3, -55, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'polnareff') {
    // Шлем с плюмажем и рапира Silver Chariot
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.moveTo(-4, -52); ctx.lineTo(0, -64); ctx.lineTo(4, -52); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(20, -6); ctx.lineTo(52, -16); ctx.stroke();
  } else if (hero.id === 'diavolo') {
    // Эпитафия на лбу King Crimson
    ctx.fillStyle = '#ff1744';
    ctx.beginPath(); ctx.arc(3, -53, 3.2, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'giorno') {
    // Крылья шлема Gold Experience
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.moveTo(-9, -50); ctx.lineTo(-16, -59); ctx.lineTo(-6, -53); ctx.fill(); ctx.stroke();
  }

  ctx.restore();
}
