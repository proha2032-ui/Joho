function drawFullFighter(ctx, hero, x, y, scale, flip = false, tick = 0, showStand = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);

  const breathe = Math.sin(tick * 0.09) * 2.2;
  const capeWave = Math.sin(tick * 0.15) * 6;
  const skinColor = (hero.id === 'pucci' || hero.id === 'avdol') ? '#795548' : '#ffd5bd';
  const skinShade = (hero.id === 'pucci' || hero.id === 'avdol') ? '#4e342e' : '#e0a98d';

  // Мягкая тень под персонажем
  const shadow = ctx.createRadialGradient(0, 38, 2, 0, 38, 30);
  shadow.addColorStop(0, 'rgba(0,0,0,0.82)');
  shadow.addColorStop(1, 'transparent');
  ctx.fillStyle = shadow;
  ctx.beginPath(); ctx.ellipse(0, 38, 30, 8.5, 0, 0, Math.PI * 2); ctx.fill();

  // Отрисовка стенда за спиной / в атаке
  if (typeof drawAnatomicStand === 'function') {
    drawAnatomicStand(ctx, hero, tick, showStand);
  }

  ctx.strokeStyle = '#07031a';
  ctx.lineWidth = 2;

  // Уникальная аниме-модель бостон-терьера Игги
  if (hero.id === 'iggy') {
    ctx.translate(0, 12 + breathe);
    ctx.fillStyle = '#1c1c1c';
    ctx.beginPath(); ctx.ellipse(-2, 10, 16, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(4, 12, 8.5, 7.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1c1c1c';
    ctx.fillRect(-12, 16, 5.5, 10); ctx.fillRect(4, 16, 5.5, 10);
    ctx.beginPath(); ctx.arc(10, -2, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(14, 1, 6.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1c1c1c';
    ctx.beginPath(); ctx.moveTo(4, -10); ctx.lineTo(0, -24); ctx.lineTo(9, -12); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(13, -10); ctx.lineTo(18, -24); ctx.lineTo(18, -10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(12, -4, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(13.2, -4, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    return;
  }

  // Развевающиеся плащи и пальто
  if (['jotaro', 'dio', 'giorno', 'bruno', 'gyro', 'valentine', 'pucci', 'avdol'].includes(hero.id)) {
    const cGrad = ctx.createLinearGradient(-10, -24, -30, 32);
    cGrad.addColorStop(0, hero.id === 'jotaro' ? '#1a0e4a' : (hero.id === 'dio' ? '#f57f17' : (hero.id === 'gyro' ? '#4527a0' : hero.color)));
    cGrad.addColorStop(1, '#09031a');
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.moveTo(-9, -22 + breathe);
    ctx.quadraticCurveTo(-25, 2, -31 + capeWave, 32);
    ctx.lineTo(-9, 27);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  }

  // Ноги в фирменной стойке JoJo
  const legColor = hero.id === 'dio' ? '#fbc02d' : (hero.id === 'kakyoin' ? '#008e46' : (hero.id === 'giorno' ? '#ec407a' : (hero.id === 'bruno' ? '#eceff1' : (hero.id === 'valentine' ? '#f48fb1' : '#14112b'))));
  ctx.fillStyle = legColor;
  ctx.beginPath(); ctx.moveTo(-13, 5); ctx.lineTo(-3, 5); ctx.lineTo(-6, 21); ctx.lineTo(-15, 36); ctx.lineTo(-21, 36); ctx.lineTo(-14, 20); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2, 5); ctx.lineTo(13, 5); ctx.lineTo(16, 21); ctx.lineTo(18, 36); ctx.lineTo(10, 36); ctx.lineTo(7, 21); ctx.closePath(); ctx.fill(); ctx.stroke();

  // Обувь с бликом
  ctx.fillStyle = '#0d0d12';
  ctx.beginPath(); ctx.moveTo(-22, 36); ctx.lineTo(-12, 36); ctx.lineTo(-11, 32); ctx.lineTo(-20, 32); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(9, 36); ctx.lineTo(22, 36); ctx.lineTo(19, 32); ctx.lineTo(9, 32); ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.translate(0, breathe);

  // Пояс с золотой пряжкой
  ctx.fillStyle = '#ffd700';
  ctx.fillRect(-12.5, 2, 25, 4.5); ctx.strokeRect(-12.5, 2, 25, 4.5);

  // Объёмный торс костюма
  const torsoGrad = ctx.createLinearGradient(-16, -26, 16, 4);
  torsoGrad.addColorStop(0, hero.color);
  torsoGrad.addColorStop(0.7, '#1a0a3d');
  torsoGrad.addColorStop(1, '#090418');
  ctx.fillStyle = torsoGrad;
  ctx.beginPath(); ctx.moveTo(-16, -26); ctx.lineTo(16, -26); ctx.lineTo(11.5, 2); ctx.lineTo(-11.5, 2); ctx.closePath(); ctx.fill(); ctx.stroke();

  // Воротник и индивидуальные детали костюмов
  ctx.fillStyle = '#ffd700';
  ctx.beginPath(); ctx.moveTo(-6, -26); ctx.lineTo(0, -19); ctx.lineTo(6, -26); ctx.fill();

  if (hero.id === 'jotaro') {
    ctx.beginPath(); ctx.moveTo(3, -23); ctx.quadraticCurveTo(10, -19, 15, -22); ctx.lineWidth = 3.2; ctx.strokeStyle = '#ffd700'; ctx.stroke();
    ctx.strokeStyle = '#07031a'; ctx.lineWidth = 2;
  } else if (hero.id === 'dio') {
    ctx.fillStyle = '#181818'; ctx.fillRect(-6.5, -24, 13, 14);
    ctx.fillStyle = '#00e676'; ctx.beginPath(); ctx.arc(8, -14, 3.8, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'pucci') {
    ctx.fillStyle = '#ffd700'; ctx.fillRect(4, -22, 3, 15); ctx.fillRect(0, -17, 11, 3);
  } else if (hero.id === 'avdol') {
    ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.arc(5, -16, 4, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'mista') {
    ctx.fillStyle = '#ff1744'; ctx.fillRect(-13, -24, 26, 4.5); ctx.fillRect(-3, -24, 6, 24);
  } else if (hero.id === 'okuyasu') {
    ctx.fillStyle = '#ffd700'; ctx.fillRect(4, -22, 5, 5); ctx.fillRect(-7, -22, 5, 5);
  } else if (hero.id === 'valentine') {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(2, -24, 7, 13);
  } else if (hero.id === 'gyro') {
    ctx.fillStyle = '#76ff03'; ctx.beginPath(); ctx.arc(-9, 3, 4.6, 0, Math.PI * 2); ctx.arc(9, 3, 4.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'johnny') {
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-5, -16, 2.8, 0, Math.PI * 2); ctx.arc(6, -10, 2.8, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'tooru') {
    ctx.fillStyle = '#d7ccc8'; ctx.beginPath(); ctx.arc(-15, -22, 5, 0, Math.PI * 2); ctx.arc(15, -22, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff1744'; ctx.fillRect(-10, -25, 20, 5.5);
  } else if (hero.id === 'giorno') {
    ctx.fillStyle = skinColor; ctx.beginPath(); ctx.ellipse(5, -13, 4.5, 6.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1565c0'; ctx.beginPath(); ctx.arc(-6, -17, 3.2, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'bruno') {
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(-16, -26); ctx.lineTo(16, -26); ctx.lineTo(11.5, 2); ctx.lineTo(-11.5, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-5, -16, 2.8, 0, Math.PI * 2); ctx.arc(3, -8, 2.8, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'diavolo') {
    ctx.fillStyle = skinColor; ctx.beginPath(); ctx.moveTo(-15, -25); ctx.lineTo(15, -25); ctx.lineTo(11, 2); ctx.lineTo(-11, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#880e4f'; ctx.lineWidth = 1.6; ctx.strokeRect(-12, -23, 24, 23);
    ctx.strokeStyle = '#07031a'; ctx.lineWidth = 2;
  }
    // Шея с тенью
  ctx.fillStyle = skinShade;
  ctx.fillRect(-4, -30, 8, 5);

  // Укрупнённая аниме-голова (чиби-стиль)
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.moveTo(-11.5, -49); ctx.lineTo(11.5, -49);
  ctx.lineTo(10.5, -35); ctx.lineTo(1.5, -28); ctx.lineTo(-10.5, -35);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  // Фирменные тени-штрихи Араки на скулах и подбородке
  ctx.strokeStyle = skinShade; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-6, -35); ctx.lineTo(-3, -32); ctx.moveTo(-3, -36); ctx.lineTo(0, -33); ctx.stroke();

  // Детализированные аниме-глаза со зрачками и белыми бликами
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(4.5, -40, 4.2, 2.8, -0.1, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#07031a'; ctx.lineWidth = 1.5; ctx.stroke();

  ctx.fillStyle = hero.standColor;
  ctx.beginPath(); ctx.arc(5.5, -40, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#07031a';
  ctx.beginPath(); ctx.arc(5.8, -40, 1.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(4.8, -40.8, 0.9, 0, Math.PI * 2); ctx.fill();

  // Нахмуренная бровь и волевой рот
  ctx.strokeStyle = '#07031a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -44.5); ctx.lineTo(9.5, -42.5); ctx.stroke();
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(1.5, -33); ctx.lineTo(6.5, -33.5); ctx.stroke();

  // Уникальные многослойные причёски и шляпы
  ctx.strokeStyle = '#07031a'; ctx.lineWidth = 2;
  if (hero.id === 'jotaro') {
    ctx.fillStyle = '#140b38';
    ctx.beginPath(); ctx.moveTo(-13, -46); ctx.lineTo(-11, -56); ctx.lineTo(13, -56); ctx.lineTo(13, -46); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(5, -48, 15, 4);
    ctx.fillStyle = '#ffd700'; ctx.fillRect(1, -54, 6.5, 4.5);
  } else if (hero.id === 'dio') {
    ctx.fillStyle = '#ffea00';
    ctx.beginPath(); ctx.moveTo(-14, -44); ctx.lineTo(-5, -60); ctx.lineTo(3, -54); ctx.lineTo(16, -53); ctx.lineTo(10, -43); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e676'; ctx.beginPath(); ctx.arc(4, -47, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'kakyoin') {
    ctx.fillStyle = '#d50000';
    ctx.beginPath(); ctx.arc(-1, -46, 12, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -47); ctx.quadraticCurveTo(18, -37, 15, -27); ctx.lineTo(7, -33); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'joseph') {
    ctx.fillStyle = '#5d4037';
    ctx.fillRect(-13.5, -54, 27, 7); ctx.strokeRect(-13.5, -54, 27, 7);
    ctx.fillRect(-20, -48, 40, 3.5);
  } else if (hero.id === 'giorno') {
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.arc(-1, -46, 12, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(2, -52, 4.6, 0, Math.PI * 2); ctx.arc(9.5, -50, 4.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'josuke') {
    ctx.fillStyle = '#1a1a2e';
    ctx.beginPath(); ctx.roundRect(-12.5, -57, 31, 12, 5); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'polnareff') {
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.moveTo(-9, -47); ctx.lineTo(-10, -68); ctx.lineTo(10, -68); ctx.lineTo(9, -47); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'bruno') {
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(0, -45, 12.5, Math.PI * 0.85, Math.PI * 2.15); ctx.fill();
    ctx.fillStyle = '#ffd700'; ctx.fillRect(-5, -52, 3, 3); ctx.fillRect(2, -52, 3, 3);
  } else if (hero.id === 'fugo') {
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.arc(0, -46, 12.5, Math.PI * 0.9, Math.PI * 2.1); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'kira') {
    ctx.fillStyle = '#fdd835';
    ctx.beginPath(); ctx.moveTo(-12.5, -45); ctx.lineTo(-10, -57); ctx.lineTo(11, -56); ctx.lineTo(11, -45); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'diavolo') {
    ctx.fillStyle = '#e91e63';
    ctx.beginPath(); ctx.arc(-2, -45, 13, Math.PI * 0.8, Math.PI * 2.1); ctx.fill(); ctx.stroke();
    ctx.fillRect(-14.5, -45, 7, 24);
  } else if (hero.id === 'pucci') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(0, -47, 12.5, Math.PI * 0.9, Math.PI * 2.1); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'valentine') {
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.arc(-6, -50, 8, 0, Math.PI * 2); ctx.arc(3, -52, 8.5, 0, Math.PI * 2); ctx.arc(10, -47, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'weather') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(0, -53, 16.5, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'gyro') {
    ctx.fillStyle = '#4e342e';
    ctx.beginPath(); ctx.ellipse(0, -48, 18, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillRect(-10, -57, 20, 9); ctx.strokeRect(-10, -57, 20, 9);
  } else if (hero.id === 'johnny') {
    ctx.fillStyle = '#29b6f6';
    ctx.beginPath(); ctx.arc(0, -46, 12.5, Math.PI * 0.9, Math.PI * 2.1); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'tooru') {
    ctx.fillStyle = '#1c1c1c';
    ctx.beginPath(); ctx.arc(0, -50, 15.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'avdol') {
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-2, -46, 12.5, Math.PI * 0.8, Math.PI * 2.1); ctx.fill();
    ctx.fillStyle = '#ffd700'; ctx.fillRect(-11.5, -48, 23, 4.5);
  } else if (hero.id === 'mista') {
    ctx.fillStyle = '#1565c0'; ctx.beginPath(); ctx.arc(0, -46, 12.5, Math.PI * 0.85, Math.PI * 2.15); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff1744'; ctx.fillRect(-9, -49, 18, 3.5);
    ctx.fillStyle = '#eceff1'; ctx.fillRect(16, -19, 13, 5.2); ctx.strokeRect(16, -19, 13, 5.2);
  } else if (hero.id === 'okuyasu') {
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(-9, -47); ctx.lineTo(-4, -60); ctx.lineTo(10, -57); ctx.lineTo(9, -47); ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Передняя рука в боевой позе
  ctx.fillStyle = hero.color;
  ctx.beginPath(); ctx.roundRect(-2, -22, 8.5, 11, 3); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(4, -17, 12.5, 6.8, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skinColor;
  ctx.beginPath(); ctx.arc(17.5, -14, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.restore();
}
