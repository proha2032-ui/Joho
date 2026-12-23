function drawAnatomicStand(ctx, hero, tick, active) {
  ctx.save();
  const sX = active ? 27 : -18;
  const sY = active ? -18 : -15;
  const sScale = active ? 1.2 : 0.96;
  ctx.globalAlpha = active ? 0.98 : 0.58;
  ctx.translate(sX, sY + Math.sin(tick * 0.13) * 4);
  ctx.scale(sScale, sScale);

  const aura = ctx.createRadialGradient(0, -24, 4, 0, -24, 52);
  aura.addColorStop(0, hero.standColor);
  aura.addColorStop(1, 'transparent');
  ctx.fillStyle = aura;
  ctx.beginPath(); ctx.arc(0, -24, 52, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = '#07031a';
  ctx.lineWidth = 2;

  // 1. HERMIT PURPLE (Джозеф) — пурпурные шипастые лозы Хамона
  if (hero.id === 'joseph') {
    ctx.strokeStyle = '#e040fb';
    ctx.lineWidth = 3.5;
    for (let v = 0; v < 4; v++) {
      ctx.beginPath();
      ctx.moveTo(-14 + v * 6, 15);
      ctx.bezierCurveTo(-28, -10, 26, -25, 16 + Math.sin(tick * 0.2 + v) * 8, -48);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffd700';
    for (let s = 0; s < 5; s++) {
      ctx.beginPath();
      ctx.arc(Math.sin(tick * 0.25 + s) * 18, -10 - s * 8, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  // 2. WONDER OF U (Тоору) — тёмный джентльмен в котелке и шарфе
  if (hero.id === 'tooru') {
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.moveTo(-12, -38); ctx.lineTo(12, -38); ctx.lineTo(8, 18); ctx.lineTo(-8, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#eceff1';
    ctx.fillRect(-10, -38, 20, 6);
    ctx.beginPath(); ctx.moveTo(4, -34); ctx.lineTo(14, -12); ctx.lineTo(7, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#37474f';
    ctx.beginPath(); ctx.arc(0, -46, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff1744';
    ctx.beginPath(); ctx.arc(3, -46, 2.5, 0, Math.PI * 2); ctx.arc(-2, -46, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111';
    ctx.fillRect(-13, -53, 26, 3);
    ctx.beginPath(); ctx.arc(0, -53, 8, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ff5252'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(10, -20); ctx.lineTo(26, 22); ctx.stroke();
    ctx.restore();
    return;
  }

  // 3. TUSK ACT 4 (Джонни) — огромный розовый титан с наплечниками и бахромой
  if (hero.id === 'johnny') {
    ctx.fillStyle = '#ff80ab';
    ctx.beginPath(); ctx.moveTo(-24, -42); ctx.lineTo(24, -42); ctx.lineTo(16, 12); ctx.lineTo(-16, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#29b6f6';
    for (let k = -14; k <= 14; k += 7) {
      ctx.fillRect(k - 2, 10, 4, 14);
    }
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.arc(0, -24, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff4081';
    ctx.beginPath(); ctx.roundRect(-30, -45, 14, 18, 5); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(16, -45, 14, 18, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8bbd0';
    ctx.beginPath(); ctx.arc(0, -49, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(1, -51, 6, 3);
    if (active) {
      ctx.fillStyle = '#ff80ab';
      ctx.beginPath(); ctx.roundRect(14, -30, 32, 12, 5); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    return;
  }
  // 4. MADE IN HEAVEN (Пуччи) — белый конь-кентавр со спидометром и перьями
  if (hero.id === 'pucci') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(-4, 4, 18, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, 2); ctx.lineTo(22, -12); ctx.lineTo(14, -18); ctx.lineTo(2, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e5ff';
    ctx.beginPath(); ctx.arc(17, -14, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.moveTo(-10, -36); ctx.lineTo(8, -36); ctx.lineTo(6, -4); ctx.lineTo(-8, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.arc(-1, -44, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-8, -48); ctx.lineTo(-18, -58); ctx.lineTo(-4, -52); ctx.fill();
    ctx.restore();
    return;
  }

  // 5. HEAVY WEATHER (Уэзер Репорт) — облачный дух в вихре облаков и молний
  if (hero.id === 'weather') {
    ctx.fillStyle = '#e1f5fe';
    [[-12, 6, 12], [10, 4, 13], [0, -6, 15], [-14, -22, 11], [14, -22, 11]].forEach(c => {
      ctx.beginPath(); ctx.arc(c[0], c[1], c[2], 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = '#4fc3f7';
    ctx.beginPath(); ctx.moveTo(-13, -36); ctx.lineTo(13, -36); ctx.lineTo(8, -6); ctx.lineTo(-8, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -45, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-16, -30); ctx.lineTo(-24, -16); ctx.lineTo(-18, -14); ctx.lineTo(-25, 0); ctx.stroke();
    ctx.restore();
    return;
  }

  // 6. BALL BREAKER (Джайро) — дух золотого вращения со сферами
  if (hero.id === 'gyro') {
    ctx.strokeStyle = '#76ff03'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, -20, 26, 10, Math.sin(tick * 0.1), 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#76ff03';
    ctx.beginPath(); ctx.moveTo(-13, -36); ctx.lineTo(13, -36); ctx.lineTo(9, 2); ctx.lineTo(-9, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.arc(0, -45, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(Math.cos(tick * 0.2) * 24, -20 + Math.sin(tick * 0.2) * 9, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    return;
  }

  // ОСТАЛЬНЫЕ ГУМАНОИДНЫЕ СТЕНДЫ (с уникальной броней и головами)
  const legGrad = ctx.createLinearGradient(0, 0, 0, 26);
  legGrad.addColorStop(0, hero.standColor);
  legGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = legGrad;
  ctx.beginPath(); ctx.moveTo(-11, 2); ctx.lineTo(11, 2); ctx.lineTo(7, 26); ctx.lineTo(-7, 26); ctx.closePath(); ctx.fill();

  const bodyGrad = ctx.createLinearGradient(-16, -38, 16, 2);
  bodyGrad.addColorStop(0, '#ffffff');
  bodyGrad.addColorStop(0.28, hero.standColor);
  bodyGrad.addColorStop(1, '#120726');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(-18, -38); ctx.quadraticCurveTo(0, -42, 18, -38); ctx.lineTo(11, 2); ctx.lineTo(-11, 2);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  // Уникальные узоры на теле стендов
  if (hero.id === 'diavolo') {
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-14, -28); ctx.lineTo(14, -18); ctx.moveTo(-12, -16); ctx.lineTo(12, -26); ctx.moveTo(0, -38); ctx.lineTo(0, 0); ctx.stroke();
  } else if (hero.id === 'bruno') {
    ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-12, -36); ctx.lineTo(-6, -2); ctx.moveTo(12, -36); ctx.lineTo(6, -2); ctx.stroke();
  } else if (hero.id === 'kakyoin') {
    ctx.strokeStyle = '#07031a'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-14, -26); ctx.lineTo(14, -26); ctx.moveTo(-12, -14); ctx.lineTo(12, -14); ctx.stroke();
  }

  ctx.strokeStyle = '#07031a'; ctx.lineWidth = 2;
  const armorColor = ['jotaro', 'giorno', 'dio', 'bruno'].includes(hero.id) ? '#ffd700' : '#eceff1';
  ctx.fillStyle = armorColor;
  ctx.beginPath(); ctx.moveTo(-22, -40); ctx.lineTo(-12, -39); ctx.lineTo(-14, -26); ctx.lineTo(-24, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(22, -40); ctx.lineTo(12, -39); ctx.lineTo(14, -26); ctx.lineTo(24, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
  // Руки стенда и шквал ударов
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

  // Голова стенда
  ctx.fillStyle = hero.standColor;
  ctx.beginPath();
  ctx.moveTo(-9, -52); ctx.lineTo(9, -52); ctx.lineTo(8, -40); ctx.lineTo(0, -37); ctx.lineTo(-8, -40);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.moveTo(1, -48); ctx.lineTo(7.5, -50); ctx.lineTo(6.5, -45.5); ctx.closePath(); ctx.fill();

  // Уникальные шлемы, уши, короны и оружие
  if (hero.id === 'jotaro') {
    ctx.fillStyle = '#120726';
    ctx.beginPath(); ctx.moveTo(-9, -50); ctx.lineTo(-22, -56); ctx.lineTo(-16, -42); ctx.lineTo(-24, -36); ctx.lineTo(-9, -42); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700'; ctx.fillRect(-8, -52, 16, 3.5);
  } else if (hero.id === 'dio') {
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.moveTo(-9, -52); ctx.lineTo(-12, -62); ctx.lineTo(12, -62); ctx.lineTo(9, -52); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e676'; ctx.beginPath(); ctx.arc(3, -55, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd700'; ctx.fillRect(-13, -36, 4, 18);
  } else if (hero.id === 'giorno') {
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.moveTo(-9, -50); ctx.lineTo(-17, -60); ctx.lineTo(-6, -53); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e676'; ctx.beginPath(); ctx.arc(3, -54, 2.5, 0, Math.PI * 2); ctx.fill();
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
    ctx.fillStyle = '#ff1744';
    ctx.beginPath(); ctx.arc(3, -54, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'josuke') {
    ctx.fillStyle = '#ff80ab';
    ctx.beginPath(); ctx.moveTo(-8, -52); ctx.lineTo(-5, -60); ctx.lineTo(5, -60); ctx.lineTo(8, -52); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.arc(3, -55, 2.8, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'fugo') {
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.moveTo(-9, -46); ctx.lineTo(9, -46); ctx.lineTo(8, -38); ctx.lineTo(-8, -38); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#aa00ff'; ctx.beginPath(); ctx.arc(-4, -60, 4, 0, Math.PI * 2); ctx.arc(4, -60, 4, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore();
}
