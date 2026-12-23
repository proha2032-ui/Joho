let audioCtx = null, soundEnabled = true, bgmInterval = null, bgmStep = 0;

function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

const JOJO_NOTES = [
  369.99, 0, 293.66, 0, 293.66, 329.63, 349.23, 329.63,
  293.66, 277.18, 293.66, 329.63, 369.99, 0, 493.88, 0,
  246.94, 277.18, 293.66, 329.63, 293.66, 277.18, 440.00, 392.00,
  369.99, 0, 293.66, 0, 369.99, 440.00, 493.88, 0
];

function startJoJoMusic() {
  stopJoJoMusic();
  if (!soundEnabled) return;
  initAudio();
  bgmStep = 0;
  bgmInterval = setInterval(() => {
    if (!soundEnabled || !audioCtx) return;
    const now = audioCtx.currentTime;
    const freq = JOJO_NOTES[bgmStep % JOJO_NOTES.length];
    if (freq > 0) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.004, now + 0.16);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + 0.17);
    }
    if (bgmStep % 2 === 0) {
      const bass = audioCtx.createOscillator();
      const bGain = audioCtx.createGain();
      bass.type = 'triangle';
      bass.frequency.setValueAtTime(bgmStep % 4 === 0 ? 92.5 : 73.4, now);
      bass.frequency.exponentialRampToValueAtTime(32, now + 0.18);
      bGain.gain.setValueAtTime(0.14, now);
      bGain.gain.exponentialRampToValueAtTime(0.005, now + 0.19);
      bass.connect(bGain); bGain.connect(audioCtx.destination);
      bass.start(now); bass.stop(now + 0.2);
    }
    bgmStep++;
  }, 165);
}

function stopJoJoMusic() {
  if (bgmInterval) { clearInterval(bgmInterval); bgmInterval = null; }
}

function playSfx(type) {
  if (!soundEnabled) return;
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);

    if (type === 'punch') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(175, now);
      osc.frequency.exponentialRampToValueAtTime(36, now + 0.14);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
      osc.start(now); osc.stop(now + 0.14);
    } else if (type === 'explosion') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(115, now);
      osc.frequency.exponentialRampToValueAtTime(22, now + 0.44);
      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.44);
      osc.start(now); osc.stop(now + 0.44);
    } else if (type === 'timestop') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(28, now + 0.58);
      gain.gain.setValueAtTime(0.42, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.58);
      osc.start(now); osc.stop(now + 0.58);
    } else if (type === 'heal' || type === 'gacha') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554, now + 0.08);
      osc.frequency.setValueAtTime(659, now + 0.16);
      osc.frequency.setValueAtTime(880, now + 0.24);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.42);
      osc.start(now); osc.stop(now + 0.42);
    } else if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(610, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.start(now); osc.stop(now + 0.05);
    }
  } catch (e) {}
}
function drawSkillArtIcon(canvas, sk, heroColor) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, heroColor || '#aa00ff');
  bg.addColorStop(0.65, '#1e0b47');
  bg.addColorStop(1, '#080318');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Внутренняя золотая рамка манги
  ctx.strokeStyle = 'rgba(255, 215, 0, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(2, 2, w - 4, h - 4);

  ctx.strokeStyle = '#07031a';
  ctx.lineWidth = 1.6;

  if (sk.fx === 'timestop') {
    // Шестерня и часы ZA WARUDO
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.arc(w/2, h/2, 13, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0d0524';
    ctx.beginPath(); ctx.arc(w/2, h/2, 9.5, 0, Math.PI*2); ctx.fill();
    ctx.strokeStyle = '#ff1744'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(w/2, h/2); ctx.lineTo(w/2, h/2 - 7); ctx.moveTo(w/2, h/2); ctx.lineTo(w/2 + 6, h/2 + 2); ctx.stroke();
  } else if (sk.fx === 'explosion') {
    // Огненная звезда взрыва Killer Queen / Magician's Red
    ctx.fillStyle = '#ff3d00';
    ctx.beginPath();
    for (let i = 0; i < 14; i++) {
      const r = i % 2 === 0 ? 15.5 : 7;
      const a = (i * Math.PI) / 7;
      ctx.lineTo(w/2 + Math.cos(a)*r, h/2 + Math.sin(a)*r);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffea00';
    ctx.beginPath(); ctx.arc(w/2, h/2, 5.5, 0, Math.PI*2); ctx.fill();
  } else if (sk.fx === 'barrage') {
    // Шквал кулаков ORA ORA / MUDA MUDA со следами скорости
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(4, 12); ctx.lineTo(14, 12); ctx.moveTo(4, 24); ctx.lineTo(14, 24); ctx.stroke();
    ctx.strokeStyle = '#07031a'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i === 1 ? '#ffd700' : '#ffffff';
      ctx.beginPath(); ctx.roundRect(10 + i*6, 7 + i*7, 12, 10, 3); ctx.fill(); ctx.stroke();
    }
  } else if (sk.fx === 'beam') {
    // Пробивной луч Star Finger / Гравитация / Хамон
    ctx.fillStyle = '#00e5ff';
    ctx.beginPath(); ctx.moveTo(4, h/2 - 5); ctx.lineTo(w - 10, h/2 - 2); ctx.lineTo(w - 4, h/2); ctx.lineTo(w - 10, h/2 + 2); ctx.lineTo(4, h/2 + 5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(6, h/2 - 1.5, w - 16, 3);
  } else if (sk.fx === 'emerald') {
    // Кристаллы Emerald Splash / Пули / Стальные шары
    [[-6, -5], [6, -3], [0, 6]].forEach(pt => {
      ctx.fillStyle = '#00e676';
      ctx.beginPath(); ctx.moveTo(w/2 + pt[0], h/2 + pt[1] - 6); ctx.lineTo(w/2 + pt[0] + 5, h/2 + pt[1]); ctx.lineTo(w/2 + pt[0], h/2 + pt[1] + 6); ctx.lineTo(w/2 + pt[0] - 5, h/2 + pt[1]); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
  } else if (sk.fx === 'slash') {
    // Энергетический разрез клинком / The Hand
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(6, h - 7); ctx.quadraticCurveTo(w/2, h/2 - 6, w - 6, 6); ctx.quadraticCurveTo(w/2 + 4, h/2 + 4, 6, h - 7); ctx.fill(); ctx.stroke();
  } else if (sk.type && sk.type.includes('heal')) {
    // Крылатое сердце исцеления Gold Experience
    ctx.fillStyle = '#00e676';
    ctx.beginPath(); ctx.arc(w/2 - 4.5, h/2 - 2, 5.5, 0, Math.PI*2); ctx.arc(w/2 + 4.5, h/2 - 2, 5.5, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w/2 - 10, h/2); ctx.lineTo(w/2 + 10, h/2); ctx.lineTo(w/2, h/2 + 11); ctx.closePath(); ctx.fill();
  } else if (sk.type && sk.type.includes('shield')) {
    // Энергетический щит-барьер
    ctx.fillStyle = '#00b0ff';
    ctx.beginPath(); ctx.moveTo(w/2, 6); ctx.lineTo(w - 8, 11); ctx.lineTo(w - 10, 23); ctx.lineTo(w/2, h - 5); ctx.lineTo(10, 23); ctx.lineTo(8, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (sk.type && sk.type.includes('poison')) {
    // Ядовитый череп Purple Haze / Wonder of U
    ctx.fillStyle = '#d500f9';
    ctx.beginPath(); ctx.arc(w/2, h/2 - 2, 9.5, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffea00';
    ctx.fillRect(w/2 - 4, h/2 - 4, 3, 3); ctx.fillRect(w/2 + 1.5, h/2 - 4, 3, 3);
  } else {
    // Тяжёлый кулак
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.roundRect(10, 10, 18, 16, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, 16); ctx.lineTo(26, 16); ctx.stroke();
  }
}

function drawBoosterPackArt(canvas, pack) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const isLeg = pack.guaranteedLegend;
  const isArrow = pack.costType === 'arrows';
  const g = ctx.createLinearGradient(0, 0, w, h);
  if (isLeg) { g.addColorStop(0, '#ff00de'); g.addColorStop(0.5, '#ffd700'); g.addColorStop(1, '#4a0072'); }
  else if (isArrow) { g.addColorStop(0, '#00e5ff'); g.addColorStop(0.5, '#651fff'); g.addColorStop(1, '#120538'); }
  else { g.addColorStop(0, '#ff9100'); g.addColorStop(0.5, '#5d4037'); g.addColorStop(1, '#1c0f0a'); }

  ctx.fillStyle = g;
  ctx.beginPath(); ctx.roundRect(10, 8, w - 20, h - 16, 6); ctx.fill();
  ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 2; ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath(); ctx.moveTo(14, 12); ctx.lineTo(w*0.55, 12); ctx.lineTo(w*0.3, h-12); ctx.lineTo(14, h-12); ctx.closePath(); ctx.fill();

  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(-0.45);
  ctx.fillStyle = '#fff59d'; ctx.strokeStyle = '#07031a'; ctx.lineWidth = 1.5;
  ctx.fillRect(-18, -2.5, 28, 5); ctx.strokeRect(-18, -2.5, 28, 5);
  ctx.beginPath(); ctx.moveTo(8, -9); ctx.lineTo(24, 0); ctx.lineTo(8, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#fff'; ctx.font = '900 9px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(isLeg ? 'REQUIEM x10' : (isArrow ? 'ARROW PACK' : 'STAND PACK'), w / 2, h - 14);
}
function drawSkillAnimation(ctx, anim) {
  const p = 1 - (anim.life / anim.maxLife);
  ctx.save();

  if (anim.fx === 'beam') {
    // Яркий пробивной лазер от атакующего до цели
    ctx.globalAlpha = Math.sin(p * Math.PI);
    ctx.strokeStyle = anim.color;
    ctx.lineWidth = 18 * (1 - p * 0.5);
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(anim.sx, anim.sy - 15); ctx.lineTo(anim.tx, anim.ty - 15); ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(anim.sx, anim.sy - 15); ctx.lineTo(anim.tx, anim.ty - 15); ctx.stroke();
  } else if (anim.fx === 'barrage') {
    // Шквал летящих кулаков ORA ORA / MUDA MUDA
    for (let i = 0; i < 9; i++) {
      const prog = ((p * 2.5 + i * 0.14) % 1);
      const bx = anim.sx + (anim.tx - anim.sx) * prog;
      const by = (anim.sy - 15) + (anim.ty - anim.sy) * prog + Math.sin(i * 2.3) * 24;
      ctx.fillStyle = i % 2 === 0 ? anim.color : '#ffd700';
      ctx.strokeStyle = '#07031a'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(bx, by, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (anim.fx === 'emerald') {
    // Поток изумрудов / пуль / стальных шаров
    for (let i = 0; i < 7; i++) {
      const prog = Math.min(1, p * 1.4 + i * 0.06);
      const bx = anim.sx + (anim.tx - anim.sx) * prog;
      const by = (anim.sy - 15) + (anim.ty - anim.sy) * prog + (i - 3) * 10 * prog;
      ctx.fillStyle = anim.color;
      ctx.beginPath(); ctx.arc(bx, by, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(bx - 1.5, by - 1.5, 2, 0, Math.PI * 2); ctx.fill();
    }
  } else if (anim.fx === 'explosion') {
    // Огненный взрыв Killer Queen / Magician's Red на цели
    const r = 12 + p * 54;
    ctx.globalAlpha = 1 - p;
    const g = ctx.createRadialGradient(anim.tx, anim.ty - 10, 4, anim.tx, anim.ty - 10, r);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.35, '#ffea00');
    g.addColorStop(0.7, '#ff3d00');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(anim.tx, anim.ty - 10, r, 0, Math.PI * 2); ctx.fill();
  } else if (anim.fx === 'timestop') {
    // Остановка времени ZA WARUDO + падающие ножи
    ctx.globalAlpha = 1 - p;
    ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(anim.sx, anim.sy - 15, p * 160, 0, Math.PI * 2); ctx.stroke();
    for (let k = -2; k <= 2; k++) {
      const kx = anim.tx + k * 16;
      const ky = anim.ty - 80 + p * 75;
      ctx.fillStyle = '#eceff1';
      ctx.beginPath(); ctx.moveTo(kx, ky + 12); ctx.lineTo(kx - 3, ky); ctx.lineTo(kx + 3, ky); ctx.closePath(); ctx.fill();
    }
  } else if (anim.fx === 'slash') {
    // Энергетический разрез клинком / The Hand
    ctx.globalAlpha = 1 - p;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(anim.tx - 28, anim.ty - 42); ctx.lineTo(anim.tx + 28, anim.ty + 14); ctx.stroke();
    ctx.strokeStyle = anim.color; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(anim.tx + 28, anim.ty - 42); ctx.lineTo(anim.tx - 28, anim.ty + 14); ctx.stroke();
  } else if (anim.fx === 'shield' || anim.fx === 'heal') {
    // Купол щита или столбы света исцеления на союзниках
    ctx.globalAlpha = 1 - p;
    ctx.strokeStyle = anim.fx === 'shield' ? '#00b0ff' : '#00e676';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(anim.sx, anim.sy - 10, 22 + p * 26, 0, Math.PI * 2); ctx.stroke();
  }

  ctx.restore();
}

function initLobbyParticles() {
  const c = document.getElementById('lobby-fx');
  if (!c) return;
  const ctx = c.getContext('2d');
  const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
  resize(); window.addEventListener('resize', resize);
  const pts = Array.from({ length: 24 }, () => ({
    x: Math.random() * c.width, y: Math.random() * c.height,
    vy: -0.4 - Math.random() * 0.7, r: 1.5 + Math.random() * 2.5,
    char: Math.random() > 0.75 ? 'ゴ' : ''
  }));
  function animLobby() {
    ctx.clearRect(0, 0, c.width, c.height);
    pts.forEach(p => {
      p.y += p.vy;
      if (p.y < -20) { p.y = c.height + 10; p.x = Math.random() * c.width; }
      if (p.char) {
        ctx.font = '900 18px sans-serif';
        ctx.fillStyle = 'rgba(224, 64, 251, 0.22)';
        ctx.fillText(p.char, p.x, p.y);
      } else {
        ctx.fillStyle = 'rgba(255, 215, 0, 0.35)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
    });
    requestAnimationFrame(animLobby);
  }
  animLobby();
}
