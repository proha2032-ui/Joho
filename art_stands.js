function drawAnatomicStand(ctx, hero, tick, active) {
  ctx.save();
  const sX = active ? 27 : -18;
  const sY = active ? -18 : -15;
  const sScale = active ? 1.2 : 0.96;
  ctx.globalAlpha = active ? 0.98 : 0.62;
  ctx.translate(sX, sY + Math.sin(tick * 0.13) * 4);
  ctx.scale(sScale, sScale);

  const aura = ctx.createRadialGradient(0, -24, 4, 0, -24, 52);
  aura.addColorStop(0, hero.standColor);
  aura.addColorStop(1, 'transparent');
  ctx.fillStyle = aura;
  ctx.beginPath(); ctx.arc(0, -24, 52, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = '#07031a';
  ctx.lineWidth = 2;

  // 1. HERMIT PURPLE (Джозеф) — пурпурные лозы Хамона
  if (hero.id === 'joseph') {
    ctx.strokeStyle = '#e040fb';
    ctx.lineWidth = 3.5;
    for (let v = 0; v < 4; v++) {
      ctx.beginPath();
      ctx.moveTo(-14 + v * 6, 15);
      ctx.bezierCurveTo(-28, -10, 26, -25, 16 + Math.sin(tick * 0.2 + v) * 8, -48);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  // 2. SEX PISTOLS (Миста) — 6 золотых пуль-духов вокруг
  if (hero.id === 'mista') {
    for (let p = 0; p < 6; p++) {
      const ang = tick * 0.12 + p * (Math.PI / 3);
      const px = Math.cos(ang) * 26;
      const py = -22 + Math.sin(ang) * 18;
      ctx.fillStyle = '#ffd700';
      ctx.beginPath(); ctx.arc(px, py, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#07031a';
      ctx.font = 'bold 7px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(p + 1, px, py + 2.5);
    }
    ctx.restore();
    return;
  }

  // 3. THE FOOL (Игги) — песчано-золотой зверь на колёсах и в перьях
  if (hero.id === 'iggy') {
    ctx.fillStyle = '#ffe082';
    ctx.beginPath(); ctx.ellipse(0, -16, 22, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff6f00';
    for (let f = -16; f <= 16; f += 8) {
      ctx.beginPath(); ctx.moveTo(f, -26); ctx.lineTo(f - 3, -38); ctx.lineTo(f + 3, -38); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.arc(-14, -2, 6, 0, Math.PI * 2); ctx.arc(14, -2, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.moveTo(6, -24); ctx.lineTo(22, -28); ctx.lineTo(18, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    return;
  }

  // 4. MAGICIAN'S RED (Абдул) — огненный человек-феникс
  if (hero.id === 'avdol') {
    ctx.fillStyle = '#ff3d00';
    ctx.beginPath(); ctx.moveTo(-16, -36); ctx.lineTo(16, -36); ctx.lineTo(10, 4); ctx.lineTo(-10, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.moveTo(0, -54); ctx.lineTo(14, -46); ctx.lineTo(0, -40); ctx.lineTo(-9, -46); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffea00';
    for (let fl = -18; fl <= 18; fl += 12) {
      ctx.beginPath(); ctx.arc(fl, -38 + Math.sin(tick * 0.3 + fl) * 4, 6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    return;
  }

  // 5. WONDER OF U (Тоору) — мрачный джентльмен в котелке
  if (hero.id === 'tooru') {
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.moveTo(-12, -38); ctx.lineTo(12, -38); ctx.lineTo(8, 18); ctx.lineTo(-8, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#eceff1'; ctx.fillRect(-10, -38, 20, 6);
    ctx.fillStyle = '#37474f'; ctx.beginPath(); ctx.arc(0, -46, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff1744'; ctx.beginPath(); ctx.arc(3, -46, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillRect(-13, -53, 26, 3);
    ctx.beginPath(); ctx.arc(0, -53, 8, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    return;
  }
  // 6. TUSK ACT 4 (Джонни) — массивный розовый робот-титан
  if (hero.id === 'johnny') {
    ctx.fillStyle = '#ff80ab';
    ctx.beginPath(); ctx.moveTo(-24, -42); ctx.lineTo(24, -42); ctx.lineTo(16, 12); ctx.lineTo(-16, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#29b6f6';
    for (let k = -14; k <= 14; k += 7) ctx.fillRect(k - 2, 10, 4, 14);
    ctx.fillStyle = '#ff4081';
    ctx.beginPath(); ctx.roundRect(-30, -45, 14, 18, 5); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(16, -45, 14, 18, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8bbd0'; ctx.beginPath(); ctx.arc(0, -49, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e5ff'; ctx.fillRect(1, -51, 6, 3);
    ctx.restore();
    return;
  }

  // 7. MADE IN HEAVEN (Пуччи) — белый кентавр времени
  if (hero.id === 'pucci') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(-4, 4, 18, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, 2); ctx.lineTo(22, -12); ctx.lineTo(14, -18); ctx.lineTo(2, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.moveTo(-10, -36); ctx.lineTo(8, -36); ctx.lineTo(6, -4); ctx.lineTo(-8, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.arc(-1, -44, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    return;
  }

  // 8. HEAVY WEATHER (Уэзер Репорт) — облачный гуманоид
  if (hero.id === 'weather') {
    ctx.fillStyle = '#e1f5fe';
    [[-12, 6, 12], [10, 4, 13], [0, -6, 15], [-14, -22, 11], [14, -22, 11]].forEach(c => {
      ctx.beginPath(); ctx.arc(c[0], c[1], c[2], 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = '#4fc3f7';
    ctx.beginPath(); ctx.moveTo(-13, -36); ctx.lineTo(13, -36); ctx.lineTo(8, -6); ctx.lineTo(-8, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -45, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    return;
  }

  // 9. BALL BREAKER (Джайро) — дух золотого вращения
  if (hero.id === 'gyro') {
    ctx.strokeStyle = '#76ff03'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, -20, 26, 10, Math.sin(tick * 0.1), 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#76ff03';
    ctx.beginPath(); ctx.moveTo(-13, -36); ctx.lineTo(13, -36); ctx.lineTo(9, 2); ctx.lineTo(-9, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.arc(0, -45, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    return;
  }

  // ОСТАЛЬНЫЕ ГУМАНОИДНЫЕ СТЕНДЫ
  const legGrad = ctx.createLinearGradient(0, 0, 0, 26);
  legGrad.addColorStop(0, hero.standColor); legGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = legGrad;
  ctx.beginPath(); ctx.moveTo(-11, 2); ctx.lineTo(11, 2); ctx.lineTo(7, 26); ctx.lineTo(-7, 26); ctx.closePath(); ctx.fill();

  const bodyGrad = ctx.createLinearGradient(-16, -38, 16, 2);
  bodyGrad.addColorStop(0, '#ffffff'); bodyGrad.addColorStop(0.28, hero.standColor); bodyGrad.addColorStop(1, '#120726');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath(); ctx.moveTo(-18, -38); ctx.quadraticCurveTo(0, -42, 18, -38); ctx.lineTo(11, 2); ctx.lineTo(-11, 2); ctx.closePath(); ctx.fill(); ctx.stroke();

  if (hero.id === 'diavolo') {
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-14, -28); ctx.lineTo(14, -18); ctx.moveTo(-12, -16); ctx.lineTo(12, -26); ctx.moveTo(0, -38); ctx.lineTo(0, 0); ctx.stroke();
  } else if (hero.id === 'bruno') {
    ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-12, -36); ctx.lineTo(-6, -2); ctx.moveTo(12, -36); ctx.lineTo(6, -2); ctx.stroke();
  }

  ctx.strokeStyle = '#07031a'; ctx.lineWidth = 2;
  const armorColor = ['jotaro', 'giorno', 'dio', 'bruno', 'okuyasu'].includes(hero.id) ? '#ffd700' : '#eceff1';
  ctx.fillStyle = armorColor;
  ctx.beginPath(); ctx.moveTo(-22, -40); ctx.lineTo(-12, -39); ctx.lineTo(-14, -26); ctx.lineTo(-24, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(22, -40); ctx.lineTo(12, -39); ctx.lineTo(14, -26); ctx.lineTo(24, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = hero.standColor;
  ctx.beginPath(); ctx.roundRect(-23, -28, 8, 13, 4); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-21, -16, 7, 13, 3); ctx.fill(); ctx.stroke();

  if (active) {
    for (let f = 0; f < 4; f++) {
      const progress = ((tick * 6 + f * 9) % 28);
      const fx = 14 + progress;
      const fy = -32 + f * 9;
      ctx.fillStyle = hero.standColor;
      ctx.globalAlpha = 0.75 + (progress / 28) * 0.25;
      ctx.beginPath(); ctx.roundRect(10, fy, fx - 6, 7, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = hero.id === 'okuyasu' ? '#ffffff' : armorColor;
      ctx.beginPath(); ctx.arc(fx + 5, fy + 3.5, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.globalAlpha = 0.98;
  } else {
    ctx.fillStyle = hero.standColor;
    ctx.beginPath(); ctx.roundRect(14, -28, 8, 13, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(16, -18, 8, 12, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = hero.id === 'okuyasu' ? '#ffffff' : armorColor;
    ctx.beginPath(); ctx.arc(21, -6, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  ctx.fillStyle = hero.standColor;
  ctx.beginPath();
  ctx.moveTo(-9, -52); ctx.lineTo(9, -52); ctx.lineTo(8, -40); ctx.lineTo(0, -37); ctx.lineTo(-8, -40);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.moveTo(1, -48); ctx.lineTo(7.5, -50); ctx.lineTo(6.5, -45.5); ctx.closePath(); ctx.fill();

  if (hero.id === 'jotaro') {
    ctx.fillStyle = '#120726';
    ctx.beginPath(); ctx.moveTo(-9, -50); ctx.lineTo(-22, -56); ctx.lineTo(-16, -42); ctx.lineTo(-24, -36); ctx.lineTo(-9, -42); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700'; ctx.fillRect(-8, -52, 16, 3.5);
  } else if (hero.id === 'dio') {
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.moveTo(-9, -52); ctx.lineTo(-12, -62); ctx.lineTo(12, -62); ctx.lineTo(9, -52); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e676'; ctx.beginPath(); ctx.arc(3, -55, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'giorno') {
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.moveTo(-9, -50); ctx.lineTo(-17, -60); ctx.lineTo(-6, -53); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'kira') {
    ctx.fillStyle = hero.standColor;
    ctx.beginPath(); ctx.moveTo(-8, -52); ctx.lineTo(-5, -65); ctx.lineTo(-1, -52); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -52); ctx.lineTo(5, -65); ctx.lineTo(1, -52); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'valentine') {
    ctx.fillStyle = '#80d8ff';
    ctx.beginPath(); ctx.roundRect(-7, -72, 5, 22, 3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(2, -72, 5, 22, 3); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'polnareff') {
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.moveTo(-3, -52); ctx.lineTo(0, -65); ctx.lineTo(3, -52); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(20, -6); ctx.lineTo(54, -18); ctx.stroke();
  } else if (hero.id === 'diavolo') {
    ctx.fillStyle = '#ff1744'; ctx.beginPath(); ctx.arc(3, -54, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'okuyasu') {
    // Наглазники и рога The Hand
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.moveTo(-8, -52); ctx.lineTo(-12, -62); ctx.lineTo(-2, -52); ctx.fill();
    ctx.beginPath(); ctx.moveTo(8, -52); ctx.lineTo(12, -62); ctx.lineTo(2, -52); ctx.fill();
  }

  ctx.restore();
}
