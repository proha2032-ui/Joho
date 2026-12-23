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
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.045, now);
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
      osc.type = 'square';
      osc.frequency.setValueAtTime(175, now);
      osc.frequency.exponentialRampToValueAtTime(36, now + 0.14);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
      osc.start(now); osc.stop(now + 0.14);
    } else if (type === 'explosion') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(115, now);
      osc.frequency.exponentialRampToValueAtTime(22, now + 0.44);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.44);
      osc.start(now); osc.stop(now + 0.44);
    } else if (type === 'timestop') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(28, now + 0.58);
      gain.gain.setValueAtTime(0.38, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.58);
      osc.start(now); osc.stop(now + 0.58);
    } else if (type === 'heal' || type === 'gacha') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554, now + 0.08);
      osc.frequency.setValueAtTime(659, now + 0.16);
      osc.frequency.setValueAtTime(880, now + 0.24);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.42);
      osc.start(now); osc.stop(now + 0.42);
    } else if (type === 'click') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(610, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.start(now); osc.stop(now + 0.05);
    }
  } catch (e) {}
}
const PIXEL_ICON_MATRICES = {
  timestop: [
    "...YYYY...",
    "..YYBBYY..",
    ".YYBBBBYY.",
    "YYBBBRBBYY",
    "YYBBBRRRYY",
    ".YYBBBBYY.",
    "..YYBBYY..",
    "...YYYY..."
  ],
  explosion: [
    "R..R..R..R",
    ".RR.YY.RR.",
    "..RYYYYR..",
    "RRYYYYYYRR",
    "..RYYYYR..",
    ".RR.YY.RR.",
    "R..R..R..R",
    "..........",
  ],
  barrage: [
    "....YYYY..",
    ".WW.YYYY..",
    "....YYYY..",
    "..WWWW....",
    "..WWWW.YY.",
    ".......YY.",
    ".WWWW.....",
    ".WWWW....."
  ],
  beam: [
    "..........",
    "......CC..",
    "CCCCCCCCC.",
    "WWWWWWWWWC",
    "CCCCCCCCC.",
    "......CC..",
    "..........",
    ".........."
  ],
  emerald: [
    "..GG......",
    ".GGGG..GG.",
    "..GG..GGGG",
    ".......GG.",
    "...GG.....",
    "..GGGG....",
    "...GG.....",
    ".........."
  ],
  slash: [
    ".......WW.",
    "......WWW.",
    ".....WWW..",
    "....WWW...",
    "...WWW....",
    "..WWW.....",
    ".WWW......",
    "WW........"
  ],
  heal: [
    ".GG...GG..",
    "GGGG.GGGG.",
    "GGGGGGGGG.",
    "GGGGGGGGG.",
    ".GGGGGGG..",
    "..GGGGG...",
    "...GGG....",
    "....G....."
  ],
  shield: [
    ".CCCCCCCC.",
    "CCCCCCCCCC",
    "CCWWWWWWCC",
    "CCWWWWWWCC",
    ".CCCCCCCC.",
    "..CCCCCC..",
    "...CCCC...",
    "....CC...."
  ],
  poison: [
    "..PPPPPP..",
    ".PPPPPPPP.",
    "PPYYPPYYPP",
    "PPPPPPPPPP",
    ".PPPPPPPP.",
    "..PP..PP..",
    "..PP..PP..",
    ".........."
  ],
  punch: [
    "..YYYYYY..",
    ".YYYYYYYY.",
    "YYYYYYYYYY",
    "YYBBBBYYYY",
    "YYYYYYYYYY",
    ".YYYYYYYY.",
    "..YYYYYY..",
    ".........."
  ]
};

function drawSkillArtIcon(canvas, sk, heroColor) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = '#0a041f';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = heroColor || '#651fff';
  ctx.globalAlpha = 0.35;
  ctx.fillRect(3, 3, w - 6, h - 6);
  ctx.globalAlpha = 1;

  ctx.strokeStyle = '#ffd700';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, w - 2, h - 2);

  let key = sk.fx || 'punch';
  if (sk.type && sk.type.includes('heal')) key = 'heal';
  else if (sk.type && sk.type.includes('shield')) key = 'shield';
  else if (sk.type && sk.type.includes('poison')) key = 'poison';

  const mat = PIXEL_ICON_MATRICES[key] || PIXEL_ICON_MATRICES.punch;
  const pal = { Y: '#ffd700', B: '#120729', R: '#ff3d00', W: '#ffffff', C: '#00e5ff', G: '#00e676', P: '#e040fb' };
  const px = Math.floor((w - 10) / 10);
  const ox = Math.floor((w - px * 10) / 2);
  const oy = Math.floor((h - px * 8) / 2);

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 10; c++) {
      const ch = mat[r][c];
      if (ch !== '.' && pal[ch]) {
        ctx.fillStyle = '#070312';
        ctx.fillRect(ox + c * px - 1, oy + r * px - 1, px + 2, px + 2);
        ctx.fillStyle = pal[ch];
        ctx.fillRect(ox + c * px, oy + r * px, px, px);
      }
    }
  }
}

function drawBoosterPackArt(canvas, pack) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const isLeg = pack.guaranteedLegend;
  const isArrow = pack.costType === 'arrows';
  ctx.fillStyle = '#070312'; ctx.fillRect(6, 4, w - 12, h - 8);
  ctx.fillStyle = isLeg ? '#8e24aa' : (isArrow ? '#1565c0' : '#6d4c41');
  ctx.fillRect(10, 8, w - 20, h - 16);
  ctx.fillStyle = '#ffd700';
  ctx.fillRect(10, 8, w - 20, 4); ctx.fillRect(10, h - 12, w - 20, 4);

  // Пиксельная Стрела в центре бустера
  const cx = Math.floor(w / 2), cy = Math.floor(h / 2) - 4;
  ctx.fillStyle = '#ffd700';
  ctx.fillRect(cx - 16, cy - 2, 24, 4);
  ctx.fillRect(cx + 6, cy - 8, 4, 16);
  ctx.fillRect(cx + 10, cy - 5, 4, 10);
  ctx.fillRect(cx + 14, cy - 2, 4, 4);

  ctx.fillStyle = '#fff'; ctx.font = '900 9px monospace'; ctx.textAlign = 'center';
  ctx.fillText(isLeg ? 'REQ x10' : (isArrow ? 'ARROW' : 'PACK'), w / 2, h - 16);
}
function playGachaCanvasAnim(canvas, isLegendPack, onFinish) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const w = canvas.width, h = canvas.height;
  let frame = 0;
  const maxFrames = 64;

  function step() {
    frame++;
    ctx.clearRect(0, 0, w, h);
    const cx = Math.floor(w / 2), cy = Math.floor(h / 2);
    const p = frame / maxFrames;

    // Пиксельный фон-вспышка
    ctx.fillStyle = '#070312';
    ctx.fillRect(0, 0, w, h);

    // Пиксельные лучи и кольца
    ctx.fillStyle = isLegendPack ? '#e040fb' : '#ffd700';
    for (let i = 0; i < 16; i++) {
      const ang = frame * 0.1 + (i * Math.PI) / 8;
      const dist = 24 + p * 90;
      ctx.fillRect(Math.round(cx + Math.cos(ang) * dist) - 3, Math.round(cy + Math.sin(ang) * dist) - 3, 6, 6);
    }

    // Пиксельная Золотая Стрела Реквиема в центре
    const sc = p < 0.75 ? (1 + Math.floor(p * 3)) : 4;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(-18, -2, 26, 4);
    ctx.fillRect(-22, -6, 6, 3);
    ctx.fillRect(-22, 3, 6, 3);
    ctx.fillStyle = '#fff59d';
    ctx.fillRect(6, -8, 4, 16);
    ctx.fillRect(10, -6, 4, 12);
    ctx.fillRect(14, -4, 4, 8);
    ctx.fillRect(18, -2, 4, 4);
    ctx.fillStyle = isLegendPack ? '#ff00de' : '#00e5ff';
    ctx.fillRect(9, -2, 4, 4);
    ctx.restore();

    if (frame > 50) {
      ctx.fillStyle = 'rgba(255,255,255,' + ((frame - 50) / 14) + ')';
      ctx.fillRect(0, 0, w, h);
    }

    if (frame < maxFrames) requestAnimationFrame(step);
    else if (onFinish) onFinish();
  }
  step();
}

function drawSkillAnimation(ctx, anim) {
  const p = 1 - (anim.life / anim.maxLife);
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  if (anim.fx === 'beam') {
    ctx.fillStyle = anim.color;
    ctx.fillRect(Math.min(anim.sx, anim.tx), Math.round(anim.ty - 22), Math.abs(anim.tx - anim.sx), 14);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.min(anim.sx, anim.tx), Math.round(anim.ty - 18), Math.abs(anim.tx - anim.sx), 6);
  } else if (anim.fx === 'barrage') {
    for (let i = 0; i < 10; i++) {
      const prog = ((p * 2.5 + i * 0.14) % 1);
      const bx = Math.round(anim.sx + (anim.tx - anim.sx) * prog);
      const by = Math.round((anim.sy - 15) + (anim.ty - anim.sy) * prog + Math.sin(i * 2.3) * 24);
      ctx.fillStyle = '#070312'; ctx.fillRect(bx - 7, by - 7, 14, 14);
      ctx.fillStyle = i % 2 === 0 ? anim.color : '#ffd700'; ctx.fillRect(bx - 5, by - 5, 10, 10);
    }
  } else if (anim.fx === 'emerald') {
    for (let i = 0; i < 8; i++) {
      const prog = Math.min(1, p * 1.4 + i * 0.06);
      const bx = Math.round(anim.sx + (anim.tx - anim.sx) * prog);
      const by = Math.round((anim.sy - 15) + (anim.ty - anim.sy) * prog + (i - 3.5) * 10 * prog);
      ctx.fillStyle = '#070312'; ctx.fillRect(bx - 5, by - 5, 10, 10);
      ctx.fillStyle = anim.color; ctx.fillRect(bx - 3, by - 3, 6, 6);
    }
  } else if (anim.fx === 'explosion') {
    const r = Math.round(14 + p * 52);
    ctx.fillStyle = '#ff3d00'; ctx.fillRect(Math.round(anim.tx - r), Math.round(anim.ty - 10 - r), r * 2, r * 2);
    ctx.fillStyle = '#ffea00'; ctx.fillRect(Math.round(anim.tx - r * 0.6), Math.round(anim.ty - 10 - r * 0.6), Math.round(r * 1.2), Math.round(r * 1.2));
  } else if (anim.fx === 'timestop') {
    const r = Math.round(p * 150);
    ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 4;
    ctx.strokeRect(Math.round(anim.sx - r), Math.round(anim.sy - r), r * 2, r * 2);
    for (let k = -2; k <= 2; k++) {
      const kx = Math.round(anim.tx + k * 16);
      const ky = Math.round(anim.ty - 80 + p * 75);
      ctx.fillStyle = '#eceff1'; ctx.fillRect(kx - 2, ky, 4, 14);
    }
  } else if (anim.fx === 'slash') {
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(anim.tx - 28, anim.ty - 40); ctx.lineTo(anim.tx + 28, anim.ty + 14); ctx.stroke();
  } else if (anim.fx === 'shield' || anim.fx === 'heal') {
    const r = Math.round(22 + p * 26);
    ctx.strokeStyle = anim.fx === 'shield' ? '#00b0ff' : '#00e676'; ctx.lineWidth = 4;
    ctx.strokeRect(Math.round(anim.sx - r), Math.round(anim.sy - 10 - r), r * 2, r * 2);
  }
  ctx.restore();
}

function initLobbyParticles() {
  const c = document.getElementById('lobby-fx');
  if (!c) return;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
  resize(); window.addEventListener('resize', resize);
  const pts = Array.from({ length: 24 }, () => ({
    x: Math.random() * c.width, y: Math.random() * c.height,
    vy: -0.5 - Math.random() * 0.8, s: Math.random() > 0.5 ? 4 : 6,
    char: Math.random() > 0.78 ? 'ゴ' : ''
  }));
  function animLobby() {
    ctx.clearRect(0, 0, c.width, c.height);
    pts.forEach(p => {
      p.y += p.vy;
      if (p.y < -20) { p.y = c.height + 10; p.x = Math.random() * c.width; }
      if (p.char) {
        ctx.font = '900 18px monospace';
        ctx.fillStyle = 'rgba(224, 64, 251, 0.28)';
        ctx.fillText(p.char, Math.round(p.x), Math.round(p.y));
      } else {
        ctx.fillStyle = 'rgba(255, 215, 0, 0.45)';
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
      }
    });
    requestAnimationFrame(animLobby);
  }
  animLobby();
}
