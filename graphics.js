// ==========================================
// 1. СИНТЕЗАТОР ЗВУКОВ (WEB AUDIO API)
// ==========================================
let audioCtx = null;
let soundEnabled = true;

function playSfx(type) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'punch') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
      osc.start(now); osc.stop(now + 0.14);
    } else if (type === 'explosion') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(22, now + 0.42);
      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.42);
      osc.start(now); osc.stop(now + 0.42);
    } else if (type === 'timestop') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(30, now + 0.55);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.55);
      osc.start(now); osc.stop(now + 0.55);
    } else if (type === 'heal' || type === 'gacha') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554, now + 0.08);
      osc.frequency.setValueAtTime(659, now + 0.16);
      osc.frequency.setValueAtTime(880, now + 0.24);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
      osc.start(now); osc.stop(now + 0.4);
    } else if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.start(now); osc.stop(now + 0.05);
    }
  } catch (e) {}
}

// ==========================================
// 2. ДЕТАЛЬНАЯ АРЕНА: НОЧНОЙ КОЛИЗЕЙ РИМА
// ==========================================
const bgEmbers = Array.from({ length: 28 }, () => ({
  x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.2,
  spd: 0.001 + Math.random() * 0.002, drift: Math.random() * Math.PI * 2
}));

function drawColosseumArena(ctx, w, h, tick, timeInvert) {
  ctx.save();

  // 1. Ночное небо и атмосфера
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.68);
  if (timeInvert > 0) {
    sky.addColorStop(0, '#2e2e2e');
    sky.addColorStop(0.6, '#141414');
    sky.addColorStop(1, '#050505');
  } else {
    sky.addColorStop(0, '#07041c');
    sky.addColorStop(0.45, '#1e1147');
    sky.addColorStop(1, '#3b185f');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Звёзды
  if (timeInvert <= 0) {
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 35; i++) {
      const sx = ((i * 97) % 100) / 100 * w;
      const sy = ((i * 53) % 45) / 100 * h;
      ctx.globalAlpha = 0.25 + 0.4 * Math.sin(tick * 0.04 + i);
      ctx.fillRect(sx, sy, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  // 2. Огромная мистическая Луна со свечением
  const moonX = w * 0.5, moonY = h * 0.22, moonR = Math.min(w, h) * 0.13;
  const moonGlow = ctx.createRadialGradient(moonX, moonY, moonR * 0.3, moonX, moonY, moonR * 2.6);
  moonGlow.addColorStop(0, timeInvert > 0 ? 'rgba(255,255,255,0.35)' : 'rgba(255, 215, 0, 0.35)');
  moonGlow.addColorStop(0.5, timeInvert > 0 ? 'rgba(150,150,150,0.1)' : 'rgba(224, 64, 251, 0.14)');
  moonGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = moonGlow;
  ctx.beginPath(); ctx.arc(moonX, moonY, moonR * 2.6, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = timeInvert > 0 ? '#bdbdbd' : '#fff8e1';
  ctx.beginPath(); ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2); ctx.fill();

  // 3. Дальний ярус разрушенных арок Колизея
  const horizonY = h * 0.64;
  ctx.fillStyle = timeInvert > 0 ? '#181818' : '#130b2e';
  ctx.fillRect(0, horizonY - 85, w, 85);

  const archStep = 58;
  for (let ax = -10; ax < w + archStep; ax += archStep) {
    // Разрушенный верхний край стены
    const jag = Math.sin(ax * 0.07) * 14;
    ctx.fillStyle = timeInvert > 0 ? '#181818' : '#130b2e';
    ctx.fillRect(ax, horizonY - 95 + jag, archStep - 6, 20);

    // Проёмы арок с подсветкой неба
    ctx.fillStyle = timeInvert > 0 ? '#242424' : '#2a1654';
    ctx.beginPath();
    ctx.arc(ax + (archStep - 14) / 2, horizonY - 46, 15, Math.PI, 0);
    ctx.lineTo(ax + archStep - 14, horizonY - 10);
    ctx.lineTo(ax, horizonY - 10);
    ctx.closePath();
    ctx.fill();
  }

  // 4. Мраморные колонны на среднем плане и горящие факелы
  const cols = [w * 0.08, w * 0.33, w * 0.67, w * 0.92];
  cols.forEach((cx, idx) => {
    const colW = 24, colTop = horizonY - 125;
    const colGrad = ctx.createLinearGradient(cx - colW/2, 0, cx + colW/2, 0);
    colGrad.addColorStop(0, timeInvert > 0 ? '#2b2b2b' : '#291c52');
    colGrad.addColorStop(0.4, timeInvert > 0 ? '#4a4a4a' : '#4a3585');
    colGrad.addColorStop(1, timeInvert > 0 ? '#171717' : '#160d33');
    ctx.fillStyle = colGrad;
    ctx.fillRect(cx - colW/2, colTop, colW, horizonY - colTop);

    // Капитель и база колонны
    ctx.fillStyle = timeInvert > 0 ? '#555' : '#5e469e';
    ctx.fillRect(cx - colW*0.7, colTop - 6, colW*1.4, 8);
    ctx.fillRect(cx - colW*0.75, horizonY - 8, colW*1.5, 10);

    // Жаровни с живым огнём на крайних колоннах
    if (idx === 0 || idx === 3) {
      const fy = colTop + 42;
      ctx.fillStyle = '#222';
      ctx.beginPath(); ctx.moveTo(cx - 12, fy); ctx.lineTo(cx + 12, fy); ctx.lineTo(cx + 7, fy + 10); ctx.lineTo(cx - 7, fy + 10); ctx.fill();

      if (timeInvert <= 0) {
        const flicker = Math.sin(tick * 0.3 + idx) * 4;
        const fGlow = ctx.createRadialGradient(cx, fy - 8, 2, cx, fy - 8, 34);
        fGlow.addColorStop(0, 'rgba(255, 238, 88, 0.9)');
        fGlow.addColorStop(0.5, 'rgba(255, 87, 34, 0.45)');
        fGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = fGlow;
        ctx.beginPath(); ctx.arc(cx, fy - 8, 34, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#ffab00';
        ctx.beginPath();
        ctx.moveTo(cx - 8, fy);
        ctx.quadraticCurveTo(cx - 4, fy - 18 - flicker, cx, fy - 24 - flicker);
        ctx.quadraticCurveTo(cx + 5, fy - 16 - flicker, cx + 8, fy);
        ctx.fill();
      }
    }
  });

  // 5. Каменный пол Колизея с перспективой и золотым ритуальным кругом
  const floorGrad = ctx.createLinearGradient(0, horizonY, 0, h);
  if (timeInvert > 0) {
    floorGrad.addColorStop(0, '#1c1c1c');
    floorGrad.addColorStop(1, '#0a0a0a');
  } else {
    floorGrad.addColorStop(0, '#1c123d');
    floorGrad.addColorStop(0.5, '#130b2b');
    floorGrad.addColorStop(1, '#090517');
  }
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  // Перспективные линии плитки
  ctx.strokeStyle = timeInvert > 0 ? 'rgba(255,255,255,0.06)' : 'rgba(255, 215, 0, 0.1)';
  ctx.lineWidth = 1.5;
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(w * 0.5 + i * (w * 0.08), horizonY);
    ctx.lineTo(w * 0.5 + i * (w * 0.22), h);
    ctx.stroke();
  }
  for (let row = 1; row <= 4; row++) {
    const ry = horizonY + (h - horizonY) * (row / 4.2);
    ctx.beginPath(); ctx.moveTo(0, ry); ctx.lineTo(w, ry); ctx.stroke();
  }

  // Центральный магический круг Стрелы Реквиема на полу
  const arenaCy = horizonY + (h - horizonY) * 0.48;
  ctx.strokeStyle = timeInvert > 0 ? 'rgba(255,255,255,0.12)' : 'rgba(255, 215, 0, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(w * 0.5, arenaCy, w * 0.36, (h - horizonY) * 0.38, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(w * 0.5, arenaCy, w * 0.24, (h - horizonY) * 0.25, 0, 0, Math.PI * 2); ctx.stroke();

  // 6. Парящие японские иероглифы "ゴゴゴ" (Menacing) и искры в воздухе
  if (timeInvert <= 0) {
    bgEmbers.forEach(em => {
      em.y -= em.spd;
      if (em.y < 0) em.y = 1;
      const ex = (em.x + Math.sin(tick * 0.02 + em.drift) * 0.02) * w;
      const ey = em.y * h;
      ctx.fillStyle = 'rgba(255, 193, 7, 0.45)';
      ctx.beginPath(); ctx.arc(ex, ey, em.r, 0, Math.PI * 2); ctx.fill();
    });

    ctx.save();
    ctx.font = '900 22px sans-serif';
    ctx.fillStyle = 'rgba(224, 64, 251, 0.32)';
    ctx.shadowColor = '#e040fb';
    ctx.shadowBlur = 8;
    ctx.fillText('ゴ', w * 0.14, h * 0.28 + Math.sin(tick * 0.04) * 8);
    ctx.fillText('ゴ', w * 0.19, h * 0.21 + Math.cos(tick * 0.04) * 7);
    ctx.fillText('ゴ', w * 0.81, h * 0.24 + Math.sin(tick * 0.04 + 1) * 8);
    ctx.fillText('ゴ', w * 0.86, h * 0.31 + Math.cos(tick * 0.04 + 1) * 7);
    ctx.restore();
  }

  ctx.restore();
}

// ==========================================
// 3. ДЕТАЛЬНАЯ ОТРИСОВКА БОЙЦОВ И СТЕНДОВ
// ==========================================
function drawFullFighter(ctx, hero, x, y, scale, flip = false, tick = 0, showStand = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);

  const breathe = Math.sin(tick * 0.08) * 2;

  // Контактная тень на каменном полу
  ctx.fillStyle = 'rgba(0,0,0,0.58)';
  ctx.beginPath(); ctx.ellipse(0, 38, 25, 7, 0, 0, Math.PI * 2); ctx.fill();

  // СТЕНД ПОЗАДИ БОЙЦА (при атаке выходит вперёд, увеличивается и светится)
  ctx.save();
  const sAlpha = showStand ? 0.96 : 0.32;
  const sX = showStand ? 22 : -15;
  const sY = showStand ? -16 : -14;
  const sScale = showStand ? 1.15 : 0.92;
  ctx.globalAlpha = sAlpha;
  ctx.translate(sX, sY + Math.sin(tick * 0.12) * 4);
  ctx.scale(sScale, sScale);
  ctx.shadowColor = hero.standColor;
  ctx.shadowBlur = showStand ? 22 : 10;

  // Мускулистый торс стенда с тёмным контуром
  ctx.fillStyle = hero.standColor;
  ctx.strokeStyle = '#090517';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-14, -36, 28, 40, 8); ctx.fill(); ctx.stroke();

  // Наплечники стенда
  ctx.beginPath(); ctx.roundRect(-19, -37, 10, 12, 4); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(9, -37, 10, 12, 4); ctx.fill(); ctx.stroke();

  // Голова и глаза стенда
  ctx.beginPath(); ctx.arc(0, -45, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.fillRect(2, -47, 4, 2.5);

  // Уникальные черты стендов
  if (hero.id === 'kira') {
    ctx.fillStyle = hero.standColor;
    ctx.beginPath(); ctx.moveTo(-7, -52); ctx.lineTo(-4, -61); ctx.lineTo(-1, -52); ctx.fill();
    ctx.beginPath(); ctx.moveTo(7, -52); ctx.lineTo(4, -61); ctx.lineTo(1, -52); ctx.fill();
  } else if (hero.id === 'jotaro' || hero.id === 'giorno') {
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(-10, -34, 20, 4); // золотая броня
  } else if (hero.id === 'dio') {
    ctx.fillStyle = '#00e676';
    ctx.beginPath(); ctx.arc(0, -52, 3, 0, Math.PI * 2); ctx.fill(); // сердце на лбу The World
  }
  ctx.restore();

  // Ноги и обувь бойца с контурной обводкой
  ctx.strokeStyle = '#090517';
  ctx.lineWidth = 1.8;
  const legColor = hero.id === 'dio' ? '#fbc02d' : (hero.id === 'kakyoin' ? '#008e46' : (hero.id === 'giorno' ? '#ec407a' : (hero.id === 'bruno' ? '#eceff1' : '#16142b')));
  ctx.fillStyle = legColor;
  ctx.fillRect(-11, 6, 9, 30); ctx.strokeRect(-11, 6, 9, 30);
  ctx.fillRect(3, 6, 9, 30); ctx.strokeRect(3, 6, 9, 30);

  ctx.fillStyle = '#111';
  ctx.fillRect(-11, 31, 11, 5);
  ctx.fillRect(3, 31, 11, 5);

  // Торс / Плащ / Костюм
  ctx.translate(0, breathe);
  ctx.fillStyle = hero.color;
  ctx.beginPath(); ctx.roundRect(-14, -26, 28, 34, 6); ctx.fill(); ctx.stroke();

  // Фирменные детали костюмов
  if (hero.id === 'jotaro') {
    ctx.fillStyle = '#1a0b4e';
    ctx.beginPath(); ctx.moveTo(-14, -26); ctx.lineTo(-22, 18); ctx.lineTo(-10, 18); ctx.lineTo(-10, -26); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd700'; ctx.fillRect(5, -22, 9, 3.5);
  } else if (hero.id === 'dio') {
    ctx.fillStyle = '#00e676'; ctx.beginPath(); ctx.arc(7, -15, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1c1c1c'; ctx.fillRect(-7, -24, 14, 14);
  } else if (hero.id === 'kakyoin') {
    ctx.fillStyle = '#ffd700'; ctx.fillRect(4, -23, 2.5, 22);
  } else if (hero.id === 'joseph') {
    ctx.fillStyle = '#d32f2f'; ctx.fillRect(-13, -26, 26, 6);
    ctx.fillRect(-19, -24, 7, 22); ctx.strokeRect(-19, -24, 7, 22);
  } else if (hero.id === 'giorno') {
    ctx.fillStyle = '#ffcdb2'; ctx.beginPath(); ctx.arc(5, -14, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1565c0'; ctx.beginPath(); ctx.arc(-5, -18, 3, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'josuke') {
    ctx.fillStyle = '#ffd700'; ctx.fillRect(4, -22, 6, 4);
    ctx.fillStyle = '#ff4081'; ctx.fillRect(-6, -22, 5, 4);
  } else if (hero.id === 'polnareff') {
    ctx.fillStyle = '#212121'; ctx.fillRect(-12, -25, 24, 24);
    ctx.fillStyle = '#ffcdb2'; ctx.fillRect(8, -22, 6, 24);
  } else if (hero.id === 'bruno') {
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-14, -26, 28, 34, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.fillRect(-4, -25, 4, 25);
  } else if (hero.id === 'fugo') {
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(-4, -18, 2.5, 0, Math.PI * 2); ctx.arc(6, -10, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'kira') {
    ctx.fillStyle = '#1a237e'; ctx.fillRect(3, -25, 4, 19);
  } else if (hero.id === 'diavolo') {
    ctx.fillStyle = '#ffcdb2'; ctx.beginPath(); ctx.roundRect(-13, -25, 26, 32, 5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#4a0033'; ctx.lineWidth = 2; ctx.strokeRect(-12, -24, 24, 28);
    ctx.strokeStyle = '#090517'; ctx.lineWidth = 1.8;
  }

  // Голова и лицо
  ctx.fillStyle = '#ffcdb2';
  ctx.beginPath(); ctx.arc(0, -35, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#111'; ctx.fillRect(4, -37, 3.5, 2.5);

  // Причёски и головные уборы
  if (hero.id === 'jotaro') {
    ctx.fillStyle = '#140b38'; ctx.fillRect(-11, -46, 22, 8); ctx.strokeRect(-11, -46, 22, 8);
    ctx.fillRect(5, -42, 10, 3.5);
    ctx.fillStyle = '#ffd700'; ctx.fillRect(1, -45, 5, 3.5);
  } else if (hero.id === 'dio') {
    ctx.fillStyle = '#ffea00';
    ctx.beginPath(); ctx.moveTo(-12, -38); ctx.lineTo(-3, -50); ctx.lineTo(13, -45); ctx.lineTo(9, -37); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'kakyoin') {
    ctx.fillStyle = '#d50000'; ctx.beginPath(); ctx.arc(-1, -38, 10, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(7, -40); ctx.lineTo(14, -29); ctx.lineTo(6, -31); ctx.fill();
  } else if (hero.id === 'joseph') {
    ctx.fillStyle = '#5d4037'; ctx.fillRect(-13, -46, 26, 6); ctx.strokeRect(-13, -46, 26, 6);
    ctx.fillRect(-17, -41, 34, 3);
  } else if (hero.id === 'giorno') {
    ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.arc(-1, -40, 10, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(4, -46, 4, 0, Math.PI * 2); ctx.arc(10, -44, 4, 0, Math.PI * 2); ctx.fill();
  } else if (hero.id === 'josuke') {
    ctx.fillStyle = '#1a1a2e'; ctx.beginPath(); ctx.roundRect(-11, -48, 26, 10, 4); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'polnareff') {
    ctx.fillStyle = '#eceff1'; ctx.fillRect(-8, -56, 16, 18); ctx.strokeRect(-8, -56, 16, 18);
  } else if (hero.id === 'bruno') {
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(0, -38, 10.5, Math.PI * 0.85, Math.PI * 2.15); ctx.fill();
  } else if (hero.id === 'fugo') {
    ctx.fillStyle = '#eceff1'; ctx.beginPath(); ctx.arc(0, -39, 10.5, Math.PI * 0.9, Math.PI * 2.1); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'kira') {
    ctx.fillStyle = '#fdd835';
    ctx.beginPath(); ctx.moveTo(-11, -38); ctx.lineTo(-9, -48); ctx.lineTo(10, -47); ctx.lineTo(10, -38); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hero.id === 'diavolo') {
    ctx.fillStyle = '#e91e63'; ctx.beginPath(); ctx.arc(-2, -38, 11, Math.PI * 0.8, Math.PI * 2.1); ctx.fill(); ctx.stroke();
    ctx.fillRect(-13, -38, 6, 18);
  }

  // Рука и кулак
  ctx.fillStyle = hero.color; ctx.fillRect(2, -20, 13, 7); ctx.strokeRect(2, -20, 13, 7);
  ctx.fillStyle = '#ffcdb2'; ctx.beginPath(); ctx.arc(16, -16.5, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.restore();
}

