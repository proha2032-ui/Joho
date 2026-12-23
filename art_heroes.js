function drawFullFighter(ctx, hero, x, y, scale, flip = false, tick = 0, showStand = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);

  const breathe = Math.sin(tick * 0.08) * 1.8;
  const capeWave = Math.sin(tick * 0.14) * 5;
  const skinColor = (hero.id === 'pucci' || hero.id === 'avdol') ? '#795548' : '#ffd8be';
  const skinShade = (hero.id === 'pucci' || hero.id === 'avdol') ? '#4e342e' : '#d99e7e';

  // Глубокая тень под ногами
  const shadow = ctx.createRadialGradient(0, 38, 2, 0, 38, 30);
  shadow.addColorStop(0, 'rgba(0,0,0,0.85)');
  shadow.addColorStop(1, 'transparent');
  ctx.fillStyle = shadow;
  ctx.beginPath(); ctx.ellipse(0, 38, 30, 8, 0, 0, Math.PI * 2); ctx.fill();

  // Стенд за спиной или в атаке
  if (typeof drawAnatomicStand === 'function') {
    drawAnatomicStand(ctx, hero, tick, showStand);
  }

  ctx.strokeStyle = '#090418';
  ctx.lineWidth = 1.9;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Уникальная модель пса Игги
  if (hero.id === 'iggy') {
    ctx.translate(0, 13 + breathe);
    ctx.fillStyle = '#1b1b1b';
    ctx.beginPath(); ctx.ellipse(-2, 10, 16, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(5, 11, 8, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1b1b1b';
    ctx.fillRect(-12, 16, 5, 10); ctx.fillRect(4, 16, 5, 10);
    // Голова бостон-терьера
    ctx.beginPath(); ctx.arc(10, -2, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(13, 1, 6.5, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(17, -1, 2.2, 0, Math.PI * 2); ctx.fill();
    // Стоячие уши
    ctx.fillStyle = '#1b1b1b';
    ctx.beginPath(); ctx.moveTo(3, -10); ctx.lineTo(-1, -24); ctx.lineTo(9, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, -10); ctx.lineTo(17, -24); ctx.lineTo(17, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Глаз
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(11, -5, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(12.2, -5, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    return;
  }

  // Развевающиеся плащи
  if (['jotaro', 'dio', 'giorno', 'bruno', 'gyro', 'valentine', 'pucci', 'avdol'].includes(hero.id)) {
    const cGrad = ctx.createLinearGradient(-8, -22, -30, 32);
    cGrad.addColorStop(0, hero.id === 'jotaro' ? '#1a0e4a' : (hero.id === 'dio' ? '#f57f17' : (hero.id === 'gyro' ? '#4527a0' : hero.color)));
    cGrad.addColorStop(1, '#080317');
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.moveTo(-8, -21 + breathe);
    ctx.quadraticCurveTo(-24, 2, -29 + capeWave, 32);
    ctx.lineTo(-8, 27);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  }

  // Ноги в боевой стойке
  const legColor = hero.id === 'dio' ? '#fbc02d' : (hero.id === 'kakyoin' ? '#008e46' : (hero.id === 'giorno' ? '#ec407a' : (hero.id === 'bruno' ? '#eceff1' : (hero.id === 'valentine' ? '#f48fb1' : '#15112e'))));
  ctx.fillStyle = legColor;
  ctx.beginPath(); ctx.moveTo(-12, 5); ctx.lineTo(-2, 5); ctx.lineTo(-5, 21); ctx.lineTo(-14, 36); ctx.lineTo(-20, 36); ctx.lineTo(-13, 20); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2, 5); ctx.lineTo(12, 5); ctx.lineTo(15, 21); ctx.lineTo(17, 36); ctx.lineTo(9, 36); ctx.lineTo(6, 21); ctx.closePath(); ctx.fill(); ctx.stroke();

  // Обувь
  ctx.fillStyle = '#0d0d12';
  ctx.beginPath(); ctx.moveTo(-21, 36); ctx.lineTo(-11, 36); ctx.lineTo(-10, 32); ctx.lineTo(-19, 32); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, 36); ctx.lineTo(21, 36); ctx.lineTo(18, 32); ctx.lineTo(8, 32); ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.translate(0, breathe);

  // Пояс
  ctx.fillStyle = '#ffd700';
  ctx.fillRect(-11.5, 2, 23, 4.2); ctx.strokeRect(-11.5, 2, 23, 4.2);

  // Объёмный торс
  const torsoGrad = ctx.createLinearGradient(-15, -24, 15, 4);
  torsoGrad.addColorStop(0, hero.color);
  torsoGrad.addColorStop(0.75, '#19093b');
  torsoGrad.addColorStop(1, '#080317');
  ctx.fillStyle = torsoGrad;
  ctx.beginPath(); ctx.moveTo(-15, -24); ctx.lineTo(15, -24); ctx.lineTo(11, 2); ctx.lineTo(-11, 2); ctx.closePath(); ctx.fill(); ctx.stroke();

  // Детали костюмов
  if (hero.id === 'jotaro') {
    ctx.beginPath(); ctx.moveTo(2, -22); ctx.quadraticCurveTo(9, -18, 14, -21); ctx.lineWidth = 3; ctx.strokeStyle = '#ffd700'; ctx.stroke();
    ctx.strokeStyle = '#090418'; ctx.lineWidth = 1.9;
  } else if (hero.id === 'dio') {
    ctx.fillStyle = '#181818'; ctx.fillRect(-6, -23, 12, 13);
    ctx.fillStyle = '#00e676'; ctx.beginPath(); ctx.arc(7, -14, 3.5, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'pucci') {
    ctx.fillStyle = '#ffd700'; ctx.fillRect(3, -21, 2.8, 14); ctx.fillRect(-1, -16, 10, 2.8);
  } else if (hero.id === 'avdol') {
    ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.arc(4, -15, 3.8, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'mista') {
    ctx.fillStyle = '#ff1744'; ctx.fillRect(-12, -23, 24, 4); ctx.fillRect(-2.5, -23, 5, 23);
  } else if (hero.id === 'okuyasu') {
    ctx.fillStyle = '#ffd700'; ctx.fillRect(3, -21, 4.5, 4.5); ctx.fillRect(-6, -21, 4.5, 4.5);
  } else if (hero.id === 'valentine') {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(2, -23, 6.5, 12);
  } else if (hero.id === 'gyro') {
    ctx.fillStyle = '#76ff03'; ctx.beginPath(); ctx.arc(-8, 3, 4.2, 0, Math.PI * 2); ctx.arc(8, 3, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'johnny') {
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-5, -15, 2.5, 0, Math.PI * 2); ctx.arc(5, -10, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'tooru') {
    ctx.fillStyle = '#d7ccc8'; ctx.beginPath(); ctx.arc(-14, -21, 4.8, 0, Math.PI * 2); ctx.arc(14, -21, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff1744'; ctx.fillRect(-9, -24, 18, 5);
  } else if (hero.id === 'giorno') {
    ctx.fillStyle = skinColor; ctx.beginPath(); ctx.ellipse(4.5, -13, 4, 5.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1565c0'; ctx.beginPath(); ctx.arc(-5, -16, 3, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'bruno') {
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(-15, -24); ctx.lineTo(15, -24); ctx.lineTo(11, 2); ctx.lineTo(-11, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-4.5, -15, 2.5, 0, Math.PI * 2); ctx.arc(3, -8, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'diavolo') {
    ctx.fillStyle = skinColor; ctx.beginPath(); ctx.moveTo(-14, -23); ctx.lineTo(14, -23); ctx.lineTo(10, 2); ctx.lineTo(-10, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#880e4f'; ctx.lineWidth = 1.4; ctx.strokeRect(-11, -21, 22, 21);
    ctx.strokeStyle = '#090418'; ctx.lineWidth = 1.9;
  }
    // Шея с тенью под подбородком
  ctx.fillStyle = skinColor;
  ctx.fillRect(-3.8, -29, 7.6, 6);
  ctx.fillStyle = skinShade;
  ctx.beginPath(); ctx.moveTo(-3.8, -29); ctx.lineTo(3.8, -29); ctx.lineTo(1, -25.5); ctx.lineTo(-3.8, -26.5); ctx.closePath(); ctx.fill();

  // Выверенная голова в развороте 3/4 (лицо смотрит вправо-вперёд)
  ctx.fillStyle = skinColor;
  ctx.beginPath();
  ctx.moveTo(-10.5, -45); // левый висок
  ctx.quadraticCurveTo(0, -49, 10.5, -44); // лоб
  ctx.lineTo(11, -36.5); // правая скула
  ctx.lineTo(5, -28.5); // подбородок (смещён к центру взгляда)
  ctx.lineTo(-5.5, -31); // левая челюсть
  ctx.lineTo(-10.5, -37.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Ухо слева
  ctx.fillStyle = skinShade;
  ctx.beginPath(); ctx.ellipse(-10.5, -38.5, 2.2, 3.8, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Фирменная штриховка Араки на левой скуле
  ctx.strokeStyle = skinShade;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-7.5, -36.5); ctx.lineTo(-4.8, -33.8);
  ctx.moveTo(-5.2, -37.2); ctx.lineTo(-2.5, -34.5);
  ctx.stroke();

  // Функция отрисовки одного аниме-глаза в перспективе 3/4
  const drawEye = (ex, ey, ew, eh) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(ex, ey, ew, eh, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#090418'; ctx.lineWidth = 1.4; ctx.stroke();

    // Радужка в цвет стенда
    ctx.fillStyle = hero.standColor;
    ctx.beginPath(); ctx.arc(ex + ew * 0.22, ey, eh * 0.85, 0, Math.PI * 2); ctx.fill();

    // Тёмный зрачок
    ctx.fillStyle = '#090418';
    ctx.beginPath(); ctx.arc(ex + ew * 0.28, ey, eh * 0.45, 0, Math.PI * 2); ctx.fill();

    // Яркий белый блик в глазу
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(ex - ew * 0.1, ey - eh * 0.35, 1.0, 0, Math.PI * 2); ctx.fill();
  };

  // Левый (дальний) глаз и правый (ближний) глаз
  drawEye(-0.5, -39.5, 3.1, 2.2);
  drawEye(7.2, -39.5, 2.7, 2.2);

  // Волевые нахмуренные брови
  ctx.strokeStyle = '#090418';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-4.2, -43); ctx.lineTo(2.4, -41.5);
  ctx.moveTo(4.6, -41.5); ctx.lineTo(10.2, -43);
  ctx.stroke();

  // Нос в 3/4 с маленькой тенью
  ctx.strokeStyle = '#090418';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(3.8, -39.5); ctx.lineTo(5.0, -35.8); ctx.lineTo(3.4, -35.3);
  ctx.stroke();

  // Волевые губы
  ctx.strokeStyle = '#8d493a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(1.5, -32.4); ctx.quadraticCurveTo(4.2, -33.1, 6.8, -32.2);
  ctx.stroke();
  ctx.strokeStyle = '#090418';
  ctx.lineWidth = 1.9;

  if (hero.id === 'jotaro') {
    // Фуражка Джотаро с золотой эмблемой и рваным затылком
    ctx.fillStyle = '#140b38';
    ctx.beginPath();
    ctx.moveTo(-12.5, -42); ctx.lineTo(-10.5, -52); ctx.lineTo(11.5, -52); ctx.lineTo(11.5, -43);
    ctx.lineTo(-3, -43); ctx.lineTo(-9, -39);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Козырёк
    ctx.fillStyle = '#0c0624';
    ctx.beginPath(); ctx.moveTo(2, -44.5); ctx.lineTo(16.5, -43); ctx.lineTo(15, -40.5); ctx.lineTo(1, -42); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Золотые значки на фуражке
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(-2, -49.5, 4.5, 4); ctx.fillRect(4, -49, 3.5, 3.5);
  } else if (hero.id === 'dio') {
    // Золотая шевелюра ДИО и зелёное сердце на лбу
    ctx.fillStyle = '#ffea00';
    ctx.beginPath();
    ctx.moveTo(-13, -38); ctx.lineTo(-15, -49); ctx.lineTo(-6, -57); ctx.lineTo(2, -52); ctx.lineTo(11, -55); ctx.lineTo(14, -44); ctx.lineTo(8, -45); ctx.lineTo(0, -47); ctx.lineTo(-7, -43);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e676'; ctx.beginPath(); ctx.arc(3.8, -45.5, 2.3, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'kakyoin') {
    // Красные волосы Какёина и длинный завиток чёлки
    ctx.fillStyle = '#d50000';
    ctx.beginPath(); ctx.arc(-1, -43, 11.5, Math.PI * 0.9, Math.PI * 2.05); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, -46); ctx.quadraticCurveTo(17, -38, 13, -27); ctx.quadraticCurveTo(9, -33, 4, -41); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'joseph') {
    // Шляпа Джозефа с лентой
    ctx.fillStyle = '#5d4037';
    ctx.beginPath(); ctx.roundRect(-12, -53, 24, 7.5, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e676'; ctx.fillRect(-11.5, -48, 23, 2.5);
    ctx.fillStyle = '#4e342e'; ctx.beginPath(); ctx.ellipse(1, -45.5, 18, 3.2, 0.05, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'giorno') {
    // Золотые волосы Джорно и 3 фирменных завитка спереди
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.arc(-1.5, -43.5, 11.2, Math.PI * 0.9, Math.PI * 2.05); ctx.fill(); ctx.stroke();
    [-1.5, 4.5, 10.2].forEach((rx, idx) => {
      ctx.beginPath(); ctx.arc(rx, -47.5 + idx * 0.6, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#090418'; ctx.beginPath(); ctx.arc(rx, -47.5 + idx * 0.6, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd700';
    });
  } else if (hero.id === 'josuke') {
    // Глянцевый помпадур Джоске
    ctx.fillStyle = '#1a1a2e';
    ctx.beginPath(); ctx.roundRect(-11, -55, 29, 11.5, 5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#5c6bc0'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-4, -52); ctx.lineTo(13, -52); ctx.stroke();
    ctx.strokeStyle = '#090418'; ctx.lineWidth = 1.9;
  } else if (hero.id === 'polnareff') {
    // Высокий цилиндр волос Польнареффа
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.moveTo(-9, -44); ctx.lineTo(-10, -65); ctx.lineTo(9.5, -65); ctx.lineTo(8.5, -44); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'bruno') {
    // Каре Буччеллати и золотые заколки
    ctx.fillStyle = '#111111';
    ctx.beginPath(); ctx.moveTo(-12.5, -35); ctx.lineTo(-12, -48); ctx.quadraticCurveTo(0, -55, 11.5, -45); ctx.lineTo(11.5, -42); ctx.lineTo(-6, -42); ctx.lineTo(-7, -34); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700'; ctx.fillRect(-3, -49, 2.8, 2.8); ctx.fillRect(2, -49, 2.8, 2.8);
  } else if (hero.id === 'fugo') {
    ctx.fillStyle = '#eceff1';
    ctx.beginPath(); ctx.arc(-1, -43.5, 11.5, Math.PI * 0.9, Math.PI * 2.08); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'kira') {
    ctx.fillStyle = '#fdd835';
    ctx.beginPath(); ctx.moveTo(-11.5, -42); ctx.lineTo(-9, -54); ctx.lineTo(10.5, -53); ctx.lineTo(10.5, -43); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'diavolo') {
    ctx.fillStyle = '#e91e63';
    ctx.beginPath(); ctx.arc(-1.5, -43, 12, Math.PI * 0.85, Math.PI * 2.08); ctx.fill(); ctx.stroke();
    ctx.fillRect(-13.5, -43, 6, 22);
  } else if (hero.id === 'pucci') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-1, -44.5, 11.5, Math.PI * 0.9, Math.PI * 2.08); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'valentine') {
    ctx.fillStyle = '#ffd700';
    [-6, 1, 8].forEach(cx => { ctx.beginPath(); ctx.arc(cx, -48.5, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
  } else if (hero.id === 'weather') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(-1, -49.5, 15.5, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'gyro') {
    ctx.fillStyle = '#4e342e';
    ctx.beginPath(); ctx.ellipse(1, -45.5, 17, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillRect(-9, -54, 18, 8.5); ctx.strokeRect(-9, -54, 18, 8.5);
  } else if (hero.id === 'johnny') {
    ctx.fillStyle = '#29b6f6';
    ctx.beginPath(); ctx.arc(-1, -43.5, 11.5, Math.PI * 0.9, Math.PI * 2.08); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'tooru') {
    ctx.fillStyle = '#1c1c1c';
    ctx.beginPath(); ctx.arc(-1, -47, 14.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'avdol') {
    ctx.fillStyle = '#111111'; ctx.beginPath(); ctx.arc(-1.5, -43.5, 11.5, Math.PI * 0.85, Math.PI * 2.08); ctx.fill();
    ctx.fillStyle = '#ffd700'; ctx.fillRect(-10.5, -45.5, 21, 4);
  } else if (hero.id === 'mista') {
    ctx.fillStyle = '#1565c0'; ctx.beginPath(); ctx.arc(-1, -43.5, 11.5, Math.PI * 0.88, Math.PI * 2.1); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff1744'; ctx.fillRect(-8.5, -46.5, 17, 3);
    ctx.fillStyle = '#eceff1'; ctx.fillRect(15, -18, 12, 5); ctx.strokeRect(15, -18, 12, 5);
  } else if (hero.id === 'okuyasu') {
    ctx.fillStyle = '#111111'; ctx.beginPath(); ctx.moveTo(-8.5, -44); ctx.lineTo(-4, -56); ctx.lineTo(9, -53); ctx.lineTo(8, -44); ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Передняя рука в боевой стойке
  ctx.fillStyle = hero.color;
  ctx.beginPath(); ctx.roundRect(-2, -21, 8, 10.5, 3); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(4, -16, 12, 6.5, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skinColor;
  ctx.beginPath(); ctx.arc(16.5, -13, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.restore();
}
