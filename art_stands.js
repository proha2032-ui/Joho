function drawAnatomicStand(ctx, hero, tick, active) {
  ctx.save();
  const sX = active ? 29 : -19;
  const sY = active ? -18 : -15;
  const sScale = active ? 1.24 : 0.98;
  ctx.globalAlpha = active ? 0.98 : 0.68;
  ctx.translate(sX, sY + Math.sin(tick * 0.14) * 4);
  ctx.scale(sScale, sScale);

  // Энергетическая аура стенда с пульсацией
  const pulse = 50 + Math.sin(tick * 0.2) * 6;
  const aura = ctx.createRadialGradient(0, -24, 4, 0, -24, pulse);
  aura.addColorStop(0, hero.standColor);
  aura.addColorStop(0.55, hero.standColor + '55');
  aura.addColorStop(1, 'transparent');
  ctx.fillStyle = aura;
  ctx.beginPath(); ctx.arc(0, -24, pulse, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = '#07031a';
  ctx.lineWidth = 2.2;

  // 1. HERMIT PURPLE (Джозеф)
  if (hero.id === 'joseph') {
    ctx.strokeStyle = '#e040fb';
    ctx.lineWidth = 4;
    for (let v = 0; v < 5; v++) {
      ctx.beginPath();
      ctx.moveTo(-16 + v * 7, 16);
      ctx.bezierCurveTo(-30, -8, 28, -26, 18 + Math.sin(tick * 0.22 + v) * 9, -50);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffea00';
    for (let s = 0; s < 6; s++) {
      ctx.beginPath();
      ctx.arc(Math.cos(tick * 0.25 + s) * 19, -8 - s * 7, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  // 2. SEX PISTOLS (Миста)
  if (hero.id === 'mista') {
    for (let p = 0; p < 6; p++) {
      const ang = tick * 0.14 + p * (Math.PI / 3);
      const px = Math.cos(ang) * 28;
      const py = -22 + Math.sin(ang) * 19;
      ctx.fillStyle = '#ffd700';
      ctx.beginPath(); ctx.arc(px, py, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#07031a';
      ctx.font = '900 8px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(p === 3 ? 7 : p + 1, px, py + 3);
    }
    ctx.restore();
    return;
  }

  // 3. THE FOOL (Игги)
  if (hero.id === 'iggy') {
    ctx.fillStyle = '#ffe082';
    ctx.beginPath(); ctx.ellipse(0, -16, 24, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff6f00';
    for (let f = -16; f <= 16; f += 8) {
      ctx.beginPath(); ctx.moveTo(f, -27); ctx.lineTo(f - 4, -42); ctx.lineTo(f + 4, -42); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.arc(-14, -1, 6.5, 0, Math.PI * 2); ctx.arc(14, -1, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.moveTo(6, -24); ctx.lineTo(25, -30); ctx.lineTo(20, -15); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    return;
  }

  // 4. MAGICIAN'S RED (Абдул)
  if (hero.id === 'avdol') {
    ctx.fillStyle = '#ff6d00';
    ctx.beginPath(); ctx.moveTo(-12, -32); ctx.quadraticCurveTo(-34, -52, -24, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff3d00';
    ctx.beginPath(); ctx.moveTo(-17, -38); ctx.lineTo(17, -38); ctx.lineTo(10, 4); ctx.lineTo(-10, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.moveTo(0, -56); ctx.lineTo(16, -46); ctx.lineTo(0, -39); ctx.lineTo(-10, -46); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    return;
  }

  // 5. WONDER OF U (Тоору)
  if (hero.id === 'tooru') {
    ctx.fillStyle = '#1c262b';
    ctx.beginPath(); ctx.moveTo(-13, -38); ctx.lineTo(13, -38); ctx.lineTo(8, 20); ctx.lineTo(-8, 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#eceff1'; ctx.fillRect(-11, -38, 22, 6);
    ctx.beginPath(); ctx.moveTo(3, -32); ctx.lineTo(14, -10); ctx.lineTo(6, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#37474f'; ctx.beginPath(); ctx.arc(0, -47, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff1744'; ctx.beginPath(); ctx.arc(3.5, -47, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0a0a0a'; ctx.fillRect(-14, -54, 28, 3.5);
    ctx.beginPath(); ctx.arc(0, -54, 8.5, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    return;
  }
    // 6. TUSK ACT 4 (Джонни)
  if (hero.id === 'johnny') {
    ctx.fillStyle = '#ff80ab';
    ctx.beginPath(); ctx.moveTo(-26, -44); ctx.lineTo(26, -44); ctx.lineTo(17, 12); ctx.lineTo(-17, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00b0ff';
    for (let k = -15; k <= 15; k += 7.5) {
      ctx.fillRect(k - 2, 10, 4.5, 16); ctx.strokeRect(k - 2, 10, 4.5, 16);
    }
    ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.arc(0, -24, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff4081';
    ctx.beginPath(); ctx.roundRect(-32, -47, 15, 19, 5); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(17, -47, 15, 19, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8bbd0'; ctx.beginPath(); ctx.arc(0, -51, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e5ff'; ctx.fillRect(1, -53, 7, 3.5);
    ctx.restore();
    return;
  }

  // 7. MADE IN HEAVEN (Пуччи)
  if (hero.id === 'pucci') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(-4, 4, 19, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, 2); ctx.lineTo(24, -13); ctx.lineTo(15, -19); ctx.lineTo(2, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e5ff'; ctx.beginPath(); ctx.arc(18, -15, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.moveTo(-11, -38); ctx.lineTo(9, -38); ctx.lineTo(7, -4); ctx.lineTo(-9, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.arc(-1, -46, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-8, -50); ctx.lineTo(-20, -60); ctx.lineTo(-4, -54); ctx.fill();
    ctx.restore();
    return;
  }

  // 8. HEAVY WEATHER (Уэзер Репорт)
  if (hero.id === 'weather') {
    ctx.fillStyle = '#e1f5fe';
    [[-13, 6, 13], [11, 4, 14], [0, -6, 16], [-15, -23, 12], [15, -23, 12]].forEach(c => {
      ctx.beginPath(); ctx.arc(c[0], c[1], c[2], 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = '#29b6f6';
    ctx.beginPath(); ctx.moveTo(-14, -38); ctx.lineTo(14, -38); ctx.lineTo(9, -6); ctx.lineTo(-9, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -47, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    return;
  }

  // 9. BALL BREAKER (Джайро)
  if (hero.id === 'gyro') {
    ctx.strokeStyle = '#76ff03'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(0, -20, 28, 11, Math.sin(tick * 0.1), 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#76ff03';
    ctx.beginPath(); ctx.moveTo(-14, -38); ctx.lineTo(14, -38); ctx.lineTo(10, 2); ctx.lineTo(-10, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.arc(0, -47, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    return;
  }

  // ГУМАНОИДНЫЕ СТЕНДЫ (с объёмным торсом и уникальными узорами)
  const legGrad = ctx.createLinearGradient(0, 0, 0, 28);
  legGrad.addColorStop(0, hero.standColor); legGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = legGrad;
  ctx.beginPath(); ctx.moveTo(-12, 2); ctx.lineTo(12, 2); ctx.lineTo(8, 28); ctx.lineTo(-8, 28); ctx.closePath(); ctx.fill();

  const bodyGrad = ctx.createLinearGradient(-18, -40, 18, 2);
  bodyGrad.addColorStop(0, '#ffffff');
  bodyGrad.addColorStop(0.25, hero.standColor);
  bodyGrad.addColorStop(0.85, '#160930');
  bodyGrad.addColorStop(1, '#070314');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(-19, -40); ctx.quadraticCurveTo(0, -44, 19, -40); ctx.lineTo(12, 2); ctx.lineTo(-12, 2);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  // Рельеф груди и пресса
  ctx.strokeStyle = 'rgba(7, 3, 26, 0.55)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, -36); ctx.lineTo(0, -4); ctx.moveTo(-13, -24); ctx.lineTo(13, -24); ctx.stroke();

  if (hero.id === 'diavolo') {
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-15, -30); ctx.lineTo(15, -18); ctx.moveTo(-13, -16); ctx.lineTo(13, -28); ctx.stroke();
  } else if (hero.id === 'bruno') {
    ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-12, -38); ctx.lineTo(-6, -2); ctx.moveTo(12, -38); ctx.lineTo(6, -2); ctx.stroke();
  }

  ctx.strokeStyle = '#07031a'; ctx.lineWidth = 2;
  const armorColor = ['jotaro', 'giorno', 'dio', 'bruno', 'okuyasu'].includes(hero.id) ? '#ffd700' : '#eceff1';
  ctx.fillStyle = armorColor;
  ctx.beginPath(); ctx.moveTo(-23, -42); ctx.lineTo(-12, -40); ctx.lineTo(-15, -26); ctx.lineTo(-25, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(23, -42); ctx.lineTo(12, -40); ctx.lineTo(15, -26); ctx.lineTo(25, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = hero.standColor;
  ctx.beginPath(); ctx.roundRect(-24, -29, 8.5, 13, 4); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-22, -17, 7.5, 13, 3); ctx.fill(); ctx.stroke();

  if (active) {
    for (let f = 0; f < 5; f++) {
      const progress = ((tick * 6.5 + f * 8) % 30);
      const fx = 14 + progress;
      const fy = -34 + f * 8;
      ctx.fillStyle = hero.standColor;
      ctx.globalAlpha = 0.75 + (progress / 30) * 0.25;
      ctx.beginPath(); ctx.roundRect(10, fy, fx - 6, 7.5, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = hero.id === 'okuyasu' ? '#ffffff' : armorColor;
      ctx.beginPath(); ctx.arc(fx + 5, fy + 3.8, 5.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.globalAlpha = 0.98;
  } else {
    ctx.fillStyle = hero.standColor;
    ctx.beginPath(); ctx.roundRect(14, -29, 8.5, 13, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(16, -18, 8.5, 12, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = hero.id === 'okuyasu' ? '#ffffff' : armorColor;
    ctx.beginPath(); ctx.arc(21, -6, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  ctx.fillStyle = hero.standColor;
  ctx.beginPath();
  ctx.moveTo(-9.5, -54); ctx.lineTo(9.5, -54); ctx.lineTo(8.5, -41); ctx.lineTo(0, -38); ctx.lineTo(-8.5, -41);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.moveTo(1, -49); ctx.lineTo(8, -51); ctx.lineTo(7, -46.5); ctx.closePath(); ctx.fill();

  if (hero.id === 'jotaro') {
    ctx.fillStyle = '#120726';
    ctx.beginPath(); ctx.moveTo(-9, -52); ctx.lineTo(-24, -58); ctx.lineTo(-17, -43); ctx.lineTo(-26, -36); ctx.lineTo(-9, -43); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700'; ctx.fillRect(-8.5, -54, 17, 3.8);
  } else if (hero.id === 'dio') {
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.moveTo(-9.5, -54); ctx.lineTo(-13, -64); ctx.lineTo(13, -64); ctx.lineTo(9.5, -54); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e676'; ctx.beginPath(); ctx.arc(3, -57, 2.8, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'giorno') {
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.moveTo(-9, -52); ctx.lineTo(-18, -62); ctx.lineTo(-6, -55); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e676'; ctx.beginPath(); ctx.arc(3, -56, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'kira') {
    ctx.fillStyle = hero.standColor;
    ctx.beginPath(); ctx.moveTo(-8.5, -54); ctx.lineTo(-5, -67); ctx.lineTo(-1, -54); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8.5, -54); ctx.lineTo(5, -67); ctx.lineTo(1, -54); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'valentine') {
    ctx.fillStyle = '#80d8ff';
    ctx.beginPath(); ctx.roundRect(-7.5, -74, 5.5, 22, 3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(2, -74, 5.5, 22, 3); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'polnareff') {
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.moveTo(-3.5, -54); ctx.lineTo(0, -67); ctx.lineTo(3.5, -54); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(20, -6); ctx.lineTo(56, -18); ctx.stroke();
  } else if (hero.id === 'diavolo') {
    ctx.fillStyle = '#ff1744'; ctx.beginPath(); ctx.arc(3, -56, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'okuyasu') {
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.moveTo(-8.5, -54); ctx.lineTo(-13, -64); ctx.lineTo(-2, -54); ctx.fill();
    ctx.beginPath(); ctx.moveTo(8.5, -54); ctx.lineTo(13, -64); ctx.lineTo(2, -54); ctx.fill();
  }

  ctx.restore();
}
