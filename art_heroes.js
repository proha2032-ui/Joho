function drawFullFighter(ctx, hero, x, y, scale, flip = false, tick = 0, showStand = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);

  const breathe = Math.sin(tick * 0.08) * 2;
  const capeWave = Math.sin(tick * 0.14) * 5;

  const shadow = ctx.createRadialGradient(0, 38, 2, 0, 38, 28);
  shadow.addColorStop(0, 'rgba(0,0,0,0.75)');
  shadow.addColorStop(1, 'transparent');
  ctx.fillStyle = shadow;
  ctx.beginPath(); ctx.ellipse(0, 38, 28, 8, 0, 0, Math.PI * 2); ctx.fill();

  if (typeof drawAnatomicStand === 'function') {
    drawAnatomicStand(ctx, hero, tick, showStand);
  }

  ctx.strokeStyle = '#07031a';
  ctx.lineWidth = 2;

  if (['jotaro', 'dio', 'giorno', 'bruno'].includes(hero.id)) {
    ctx.fillStyle = hero.id === 'jotaro' ? '#120836' : (hero.id === 'dio' ? '#d4a017' : hero.color);
    ctx.beginPath();
    ctx.moveTo(-10, -24 + breathe);
    ctx.quadraticCurveTo(-24, 0, -28 + capeWave, 30);
    ctx.lineTo(-10, 26);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  }

  const legColor = hero.id === 'dio' ? '#fbc02d' : (hero.id === 'kakyoin' ? '#008e46' : (hero.id === 'giorno' ? '#ec407a' : (hero.id === 'bruno' ? '#eceff1' : '#14112b')));
  ctx.fillStyle = legColor;
  ctx.beginPath();
  ctx.moveTo(-13, 4); ctx.lineTo(-3, 4); ctx.lineTo(-6, 20); ctx.lineTo(-15, 36); ctx.lineTo(-21, 36); ctx.lineTo(-14, 19);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(2, 4); ctx.lineTo(13, 4); ctx.lineTo(16, 20); ctx.lineTo(18, 36); ctx.lineTo(10, 36); ctx.lineTo(7, 20);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(-14, 10, 4, 22);
  ctx.fillRect(3, 10, 4, 22);

  ctx.fillStyle = '#0d0d12';
  ctx.beginPath(); ctx.moveTo(-22, 36); ctx.lineTo(-12, 36); ctx.lineTo(-11, 32); ctx.lineTo(-20, 32); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(9, 36); ctx.lineTo(22, 36); ctx.lineTo(19, 32); ctx.lineTo(9, 32); ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.translate(0, breathe);
  ctx.fillStyle = '#ffd700';
  ctx.fillRect(-13, 2, 26, 4.5); ctx.strokeRect(-13, 2, 26, 4.5);

  const torsoGrad = ctx.createLinearGradient(-16, -28, 16, 4);
  torsoGrad.addColorStop(0, hero.color);
  torsoGrad.addColorStop(1, '#0d0621');
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.moveTo(-17, -28); ctx.lineTo(17, -28); ctx.lineTo(12, 2); ctx.lineTo(-12, 2);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-3, -26); ctx.lineTo(-2, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-12, -16); ctx.lineTo(-5, -12); ctx.stroke();

  ctx.strokeStyle = '#07031a'; ctx.lineWidth = 1.6;
  if (hero.id === 'jotaro') {
    ctx.beginPath(); ctx.moveTo(4, -25); ctx.quadraticCurveTo(10, -21, 14, -24); ctx.lineWidth = 3; ctx.strokeStyle = '#ffd700'; ctx.stroke();
    ctx.strokeStyle = '#07031a'; ctx.lineWidth = 1.8;
  } else if (hero.id === 'dio') {
    ctx.fillStyle = '#181818'; ctx.fillRect(-7, -27, 14, 15);
    ctx.fillStyle = '#00e676'; ctx.beginPath(); ctx.arc(8, -16, 3.8, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'kakyoin') {
    ctx.fillStyle = '#ffd700'; ctx.fillRect(4, -25, 2.5, 24);
  } else if (hero.id === 'joseph') {
    ctx.fillStyle = '#d32f2f'; ctx.fillRect(-16, -28, 32, 6);
    ctx.beginPath(); ctx.moveTo(-16, -24); ctx.lineTo(-22 + capeWave * 0.5, 4); ctx.lineTo(-14, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'giorno') {
    ctx.fillStyle = '#ffcdb2'; ctx.beginPath(); ctx.ellipse(5, -15, 4.5, 6.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1565c0'; ctx.beginPath(); ctx.arc(-6, -19, 3.2, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'josuke') {
    ctx.fillStyle = '#ffd700'; ctx.fillRect(4, -23, 6, 4.5);
    ctx.fillStyle = '#ff4081'; ctx.fillRect(-7, -23, 5.5, 4.5);
  } else if (hero.id === 'polnareff') {
    ctx.fillStyle = '#1c1c1c'; ctx.fillRect(-13, -27, 26, 26);
    ctx.fillStyle = '#ffcdb2'; ctx.fillRect(9, -24, 6, 25);
  } else if (hero.id === 'bruno') {
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(-17, -28); ctx.lineTo(17, -28); ctx.lineTo(12, 2); ctx.lineTo(-12, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-5, -18, 2.8, 0, Math.PI * 2); ctx.arc(3, -10, 2.8, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'fugo') {
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-5, -19, 3, 0, Math.PI * 2); ctx.arc(6, -11, 3, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'kira') {
    ctx.fillStyle = '#1a237e'; ctx.fillRect(3, -27, 4, 21);
  } else if (hero.id === 'diavolo') {
    ctx.fillStyle = '#ffcdb2'; ctx.beginPath(); ctx.moveTo(-16, -27); ctx.lineTo(16, -27); ctx.lineTo(11, 2); ctx.lineTo(-11, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#6a0036'; ctx.lineWidth = 1.6; ctx.strokeRect(-13, -25, 26, 25);
    ctx.strokeStyle = '#07031a'; ctx.lineWidth = 1.8;
 } else if (hero.id === 'gyro') {
    ctx.fillStyle = '#4e342e';
    ctx.beginPath(); ctx.ellipse(0, -45, 16, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillRect(-9, -53, 18, 8); ctx.strokeRect(-9, -53, 18, 8);
    ctx.fillStyle = '#ffd700'; ctx.fillRect(-3, -33, 6, 3);
  } else if (hero.id === 'johnny') {
    ctx.fillStyle = '#29b6f6';
    ctx.beginPath(); ctx.arc(0, -43, 11, Math.PI * 0.9, Math.PI * 2.1); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.arc(4, -50, 3.5, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'tooru') {
    ctx.fillStyle = '#1c1c1c';
    ctx.beginPath(); ctx.arc(0, -45, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
ctx.fillStyle = '#ffcdb2';
  ctx.fillRect(-4, -32, 8, 6);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(-4, -32, 8, 2.5);

  ctx.fillStyle = '#ffcdb2';
  ctx.beginPath();
  ctx.moveTo(-9.5, -45); ctx.lineTo(9.5, -45); ctx.lineTo(8.5, -35); ctx.lineTo(1, -29); ctx.lineTo(-8.5, -35);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = 'rgba(7, 3, 26, 0.28)';
  ctx.beginPath();
  ctx.moveTo(-9.5, -45); ctx.lineTo(-1, -45); ctx.lineTo(-2, -31); ctx.lineTo(-8.5, -35);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = '#07031a';
  ctx.beginPath(); ctx.moveTo(1, -40); ctx.lineTo(8, -42); ctx.lineTo(7.5, -39.5); ctx.lineTo(1.5, -38.5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = hero.standColor;
  ctx.fillRect(3.5, -39.5, 2.5, 2);

  ctx.strokeStyle = '#07031a'; ctx.lineWidth = 1.8;
  if (hero.id === 'jotaro') {
    ctx.fillStyle = '#140b38';
    ctx.beginPath(); ctx.moveTo(-11, -43); ctx.lineTo(-10, -52); ctx.lineTo(11, -52); ctx.lineTo(11, -43); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(5, -45, 12, 3.5);
    ctx.fillStyle = '#ffd700'; ctx.fillRect(1, -50, 5.5, 4);
  } else if (hero.id === 'dio') {
    ctx.fillStyle = '#ffea00';
    ctx.beginPath(); ctx.moveTo(-12, -41); ctx.lineTo(-4, -56); ctx.lineTo(3, -51); ctx.lineTo(14, -50); ctx.lineTo(9, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'kakyoin') {
    ctx.fillStyle = '#d50000';
    ctx.beginPath(); ctx.arc(-1, -42, 10.5, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(7, -44); ctx.quadraticCurveTo(16, -36, 13, -27); ctx.lineTo(6, -32); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'joseph') {
    ctx.fillStyle = '#5d4037';
    ctx.fillRect(-12, -50, 24, 6); ctx.strokeRect(-12, -50, 24, 6);
    ctx.fillRect(-17, -45, 34, 3);
  } else if (hero.id === 'giorno') {
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.arc(-1, -43, 10.5, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(3, -49, 4.2, 0, Math.PI * 2); ctx.arc(9.5, -47, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'josuke') {
    ctx.fillStyle = '#1a1a2e';
    ctx.beginPath(); ctx.roundRect(-11, -53, 28, 11, 5); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'polnareff') {
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.moveTo(-8, -44); ctx.lineTo(-9, -62); ctx.lineTo(9, -62); ctx.lineTo(8, -44); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'bruno') {
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(0, -42, 11, Math.PI * 0.85, Math.PI * 2.15); ctx.fill();
    ctx.fillStyle = '#ffd700'; ctx.fillRect(-5, -49, 3, 3); ctx.fillRect(2, -49, 3, 3);
  } else if (hero.id === 'fugo') {
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.arc(0, -43, 11, Math.PI * 0.9, Math.PI * 2.1); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'kira') {
    ctx.fillStyle = '#fdd835';
    ctx.beginPath(); ctx.moveTo(-11, -42); ctx.lineTo(-9, -53); ctx.lineTo(10, -52); ctx.lineTo(10, -42); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'diavolo') {
    ctx.fillStyle = '#e91e63';
    ctx.beginPath(); ctx.arc(-2, -42, 11.5, Math.PI * 0.8, Math.PI * 2.1); ctx.fill(); ctx.stroke();
    ctx.fillRect(-13, -42, 6, 22);
  }

  ctx.fillStyle = hero.color;
  ctx.beginPath(); ctx.roundRect(-2, -24, 8, 12, 3); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(4, -18, 12, 6.5, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffcdb2';
  ctx.beginPath(); ctx.arc(17, -15, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.restore();
}
