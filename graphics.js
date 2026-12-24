let audioCtx = null, soundEnabled = true, bgmInterval = null, bgmStep = 0;

function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

const JOJO_NOTES = Array.of(
  369.99, 0, 293.66, 0, 293.66, 329.63, 349.23, 329.63,
  293.66, 277.18, 293.66, 329.63, 369.99, 0, 493.88, 0,
  246.94, 277.18, 293.66, 329.63, 293.66, 277.18, 440.00, 392.00,
  369.99, 0, 293.66, 0, 369.99, 440.00, 493.88, 0
);

function startJoJoMusic() {
  stopJoJoMusic();
  if (!soundEnabled) return;
  initAudio();
  bgmStep = 0;
  bgmInterval = setInterval(() => {
    if (!soundEnabled || !audioCtx) return;
    const now = audioCtx.currentTime;
    const freq = JOJO_NOTES.at(bgmStep % JOJO_NOTES.length);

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
      bass.frequency.exponentialRampToValueAtTime(34, now + 0.16);
      bGain.gain.setValueAtTime(0.15, now);
      bGain.gain.exponentialRampToValueAtTime(0.005, now + 0.17);
      bass.connect(bGain); bGain.connect(audioCtx.destination);
      bass.start(now); bass.stop(now + 0.18);
    }

    if (bgmStep % 4 === 0) {
      const kick = audioCtx.createOscillator();
      const kGain = audioCtx.createGain();
      kick.type = 'sine';
      kick.frequency.setValueAtTime(140, now);
      kick.frequency.exponentialRampToValueAtTime(28, now + 0.12);
      kGain.gain.setValueAtTime(0.24, now);
      kGain.gain.exponentialRampToValueAtTime(0.005, now + 0.13);
      kick.connect(kGain); kGain.connect(audioCtx.destination);
      kick.start(now); kick.stop(now + 0.14);
    } else if (bgmStep % 4 === 2) {
      const snare = audioCtx.createOscillator();
      const sGain = audioCtx.createGain();
      snare.type = 'square';
      snare.frequency.setValueAtTime(220, now);
      snare.frequency.exponentialRampToValueAtTime(65, now + 0.08);
      sGain.gain.setValueAtTime(0.07, now);
      sGain.gain.exponentialRampToValueAtTime(0.004, now + 0.09);
      snare.connect(sGain); sGain.connect(audioCtx.destination);
      snare.start(now); snare.stop(now + 0.1);
    }
    bgmStep++;
  }, 158);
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
      osc.frequency.setValueAtTime(195, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.15);
      gain.gain.setValueAtTime(0.38, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      osc.start(now); osc.stop(now + 0.15);
    } else if (type === 'explosion') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(130, now);
      osc.frequency.exponentialRampToValueAtTime(20, now + 0.48);
      gain.gain.setValueAtTime(0.48, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.48);
      osc.start(now); osc.stop(now + 0.48);
    } else if (type === 'timestop') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(390, now);
      osc.frequency.exponentialRampToValueAtTime(26, now + 0.62);
      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.62);
      osc.start(now); osc.stop(now + 0.62);
    } else if (type === 'heal' || type === 'gacha') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554, now + 0.08);
      osc.frequency.setValueAtTime(659, now + 0.16);
      osc.frequency.setValueAtTime(880, now + 0.24);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.44);
      osc.start(now); osc.stop(now + 0.44);
    } else if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.05);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.start(now); osc.stop(now + 0.05);
    }
  } catch (e) {}
}
function drawSkillArtIcon(canvas, sk, heroColor) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Фон со световыми лучами комикса (Sunburst)
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 2, w * 0.5, h * 0.5, w * 0.72);
  bg.addColorStop(0, heroColor || '#e040fb');
  bg.addColorStop(0.65, '#260c5c');
  bg.addColorStop(1, '#09021a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  for (let r = 0; r < 8; r++) {
    ctx.rotate(Math.PI / 4);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(24, -4); ctx.lineTo(24, 4); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // Глянцевый верхний блик как в TMNT Legends
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.fillRect(2, 2, w - 4, h * 0.36);

  // Толстая чёрная комикс-обводка + внутренняя золотая рамка
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, w - 3, h - 3);
  ctx.strokeStyle = '#ffd700';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(3, 3, w - 6, h - 6);

  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2;

  if (sk.fx === 'timestop') {
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.arc(w/2, h/2, 12, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#140633';
    ctx.beginPath(); ctx.arc(w/2, h/2, 8.5, 0, Math.PI*2); ctx.fill();
    ctx.strokeStyle = '#ff1744'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(w/2, h/2); ctx.lineTo(w/2, h/2 - 6); ctx.moveTo(w/2, h/2); ctx.lineTo(w/2 + 5, h/2 + 2); ctx.stroke();
  } else if (sk.fx === 'explosion') {
    ctx.fillStyle = '#ff3d00';
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const r = i % 2 === 0 ? 15 : 7;
      const a = (i * Math.PI) / 8;
      ctx.lineTo(w/2 + Math.cos(a)*r, h/2 + Math.sin(a)*r);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff59d';
    ctx.beginPath(); ctx.arc(w/2, h/2, 5, 0, Math.PI*2); ctx.fill();
  } else if (sk.fx === 'barrage') {
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i === 1 ? '#ffd700' : '#ffffff';
      ctx.beginPath(); ctx.roundRect(9 + i*5.5, 6 + i*7.5, 11.5, 9.5, 3); ctx.fill(); ctx.stroke();
    }
  } else if (sk.fx === 'beam') {
    ctx.fillStyle = '#00e5ff';
    ctx.beginPath(); ctx.moveTo(4, h/2 - 6); ctx.lineTo(w - 11, h/2 - 2.5); ctx.lineTo(w - 4, h/2); ctx.lineTo(w - 11, h/2 + 2.5); ctx.lineTo(4, h/2 + 6); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (sk.fx === 'emerald') {
    Array.of(Array.of(-6, -5), Array.of(6, -3), Array.of(0, 6)).forEach(pt => {
      ctx.fillStyle = '#00e676';
      ctx.beginPath(); ctx.moveTo(w/2 + pt.at(0), h/2 + pt.at(1) - 6); ctx.lineTo(w/2 + pt.at(0) + 5, h/2 + pt.at(1)); ctx.lineTo(w/2 + pt.at(0), h/2 + pt.at(1) + 6); ctx.lineTo(w/2 + pt.at(0) - 5, h/2 + pt.at(1)); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
  } else if (sk.fx === 'slash') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(5, h - 6); ctx.quadraticCurveTo(w/2, h/2 - 7, w - 5, 5); ctx.quadraticCurveTo(w/2 + 5, h/2 + 5, 5, h - 6); ctx.fill(); ctx.stroke();
  } else if (sk.type && sk.type.includes('heal')) {
    ctx.fillStyle = '#76ff03';
    ctx.beginPath(); ctx.arc(w/2 - 4.5, h/2 - 2, 5.5, 0, Math.PI*2); ctx.arc(w/2 + 4.5, h/2 - 2, 5.5, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w/2 - 10, h/2); ctx.lineTo(w/2 + 10, h/2); ctx.lineTo(w/2, h/2 + 11); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (sk.type && sk.type.includes('shield')) {
    ctx.fillStyle = '#00b0ff';
    ctx.beginPath(); ctx.moveTo(w/2, 5); ctx.lineTo(w - 7, 11); ctx.lineTo(w - 9, 23); ctx.lineTo(w/2, h - 4); ctx.lineTo(9, 23); ctx.lineTo(7, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (sk.type && sk.type.includes('poison')) {
    ctx.fillStyle = '#e040fb';
    ctx.beginPath(); ctx.arc(w/2, h/2 - 2, 9.5, 0, Math.PI*2); ctx.fill(); ctx.stroke();
  } else {
    ctx.fillStyle = '#ffd700';
    ctx.beginPath(); ctx.roundRect(9, 10, 19, 16, 4); ctx.fill(); ctx.stroke();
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
  ctx.beginPath(); ctx.roundRect(6, 5, w - 12, h - 10, 8); ctx.fill();
  ctx.strokeStyle = '#000000'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 1.4; ctx.strokeRect(9, 8, w - 18, h - 16);

  ctx.save();
  ctx.translate(w / 2, h / 2 - 4);
  ctx.rotate(-0.45);
  ctx.fillStyle = '#fff59d'; ctx.strokeStyle = '#000000'; ctx.lineWidth = 2;
  ctx.fillRect(-19, -3, 29, 6); ctx.strokeRect(-19, -3, 29, 6);
  ctx.beginPath(); ctx.moveTo(8, -10); ctx.lineTo(26, 0); ctx.lineTo(8, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#fff'; ctx.font = '900 9px sans-serif'; ctx.textAlign = 'center';
  ctx.strokeStyle = '#000'; ctx.lineWidth = 2.5;
  const lbl = isLeg ? 'REQUIEM x10' : (isArrow ? 'ARROW PACK' : 'STAND PACK');
  ctx.strokeText(lbl, w / 2, h - 11);
  ctx.fillText(lbl, w / 2, h - 11);
}
function playGachaCanvasAnim(canvas, isLegendPack, onFinish) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  let frame = 0;
  const maxFrames = 68;
  const sparks = Array.from({ length: 36 }, (_, i) => ({
    ang: (i * Math.PI * 2) / 36,
    spd: 2.5 + Math.random() * 4.5,
    size: 2.5 + Math.random() * 3.5,
    col: i % 2 === 0 ? '#ffd700' : (isLegendPack ? '#ff00de' : '#00e5ff')
  }));

  function step() {
    frame++;
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    const p = frame / maxFrames;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(frame * 0.08);
    for (let r = 0; r < 12; r++) {
      ctx.rotate((Math.PI * 2) / 12);
      const grad = ctx.createLinearGradient(0, 0, 140, 0);
      grad.addColorStop(0, isLegendPack ? 'rgba(255, 0, 222, 0.55)' : 'rgba(255, 215, 0, 0.45)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(140, -10); ctx.lineTo(140, 10); ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = isLegendPack ? '#ff00de' : '#ffd700';
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy, 24 + Math.sin(frame * 0.3) * 8 + p * 35, 0, Math.PI * 2); ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    const scale = p < 0.75 ? (0.4 + p * 1.1) : (1.22 + (p - 0.75) * 2.5);
    ctx.scale(scale, scale);
    ctx.rotate(-0.5 + Math.sin(frame * 0.4) * 0.08);
    ctx.shadowColor = '#ffd700'; ctx.shadowBlur = 22;

    ctx.fillStyle = '#ffd700'; ctx.strokeStyle = '#000000'; ctx.lineWidth = 2.5;
    ctx.fillRect(-44, -4, 64, 8); ctx.strokeRect(-44, -4, 64, 8);
    ctx.beginPath(); ctx.moveTo(-44, -4); ctx.lineTo(-56, -14); ctx.lineTo(-36, -4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-44, 4); ctx.lineTo(-56, 14); ctx.lineTo(-36, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff59d';
    ctx.beginPath(); ctx.moveTo(18, -18); ctx.lineTo(52, 0); ctx.lineTo(18, 18); ctx.lineTo(24, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = isLegendPack ? '#ff00de' : '#00e5ff';
    ctx.beginPath(); ctx.arc(30, 0, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    if (frame > 38) {
      const blast = frame - 38;
      sparks.forEach(s => {
        const sx = cx + Math.cos(s.ang) * s.spd * blast * 2.2;
        const sy = cy + Math.sin(s.ang) * s.spd * blast * 2.2;
        ctx.fillStyle = s.col;
        ctx.beginPath(); ctx.arc(sx, sy, s.size, 0, Math.PI * 2); ctx.fill();
      });
    }

    if (frame > 54) {
      ctx.fillStyle = 'rgba(255, 255, 255, ' + ((frame - 54) / 14) + ')';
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
  if (anim.fx === 'beam') {
    ctx.globalAlpha = Math.sin(p * Math.PI);
    ctx.strokeStyle = anim.color;
    ctx.lineWidth = 22 * (1 - p * 0.5);
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(anim.sx, anim.sy - 15); ctx.lineTo(anim.tx, anim.ty - 15); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(anim.sx, anim.sy - 15); ctx.lineTo(anim.tx, anim.ty - 15); ctx.stroke();
  } else if (anim.fx === 'barrage') {
    for (let i = 0; i < 12; i++) {
      const prog = ((p * 2.6 + i * 0.12) % 1);
      const bx = anim.sx + (anim.tx - anim.sx) * prog;
      const by = (anim.sy - 15) + (anim.ty - anim.sy) * prog + Math.sin(i * 2.3) * 28;
      ctx.fillStyle = i % 2 === 0 ? anim.color : '#ffd700';
      ctx.strokeStyle = '#000000'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(bx, by, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (anim.fx === 'slash') {
    ctx.globalAlpha = 1 - p;
    ctx.strokeStyle = '#000000'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(anim.tx - 32, anim.ty - 46); ctx.lineTo(anim.tx + 32, anim.ty + 18); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(anim.tx - 32, anim.ty - 46); ctx.lineTo(anim.tx + 32, anim.ty + 18); ctx.stroke();
  }
  ctx.restore();
}

function drawHitImpact(ctx, f) {
  ctx.save();
  const alpha = Math.max(0, f.life / 36);
  ctx.globalAlpha = alpha;
  const cx = f.x, cy = f.y;

  // Зубчатое комикс-облако взрыва как в TMNT Legends!
  if (f.txt && f.txt.startsWith('-')) {
    ctx.fillStyle = f.color || '#ffd700';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    const spikes = 10;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? 28 : 17;
      const a = (i * Math.PI) / spikes;
      ctx.lineTo(cx + Math.cos(a) * r, cy - 5 + Math.sin(a) * (r * 0.72));
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Комикс-выкрик над цифрой
    ctx.font = '900 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#000000';
    ctx.fillText(f.tag || 'ORA!', cx, cy - 18);
  }

  ctx.font = '900 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 4.5;
  ctx.strokeText(f.txt, cx, cy + 2);
  ctx.fillStyle = f.txt && f.txt.startsWith('+') ? '#76ff03' : '#ffffff';
  ctx.fillText(f.txt, cx, cy + 2);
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
    char: Math.random() > 0.72 ? 'ゴ' : ''
  }));
  function animLobby() {
    ctx.clearRect(0, 0, c.width, c.height);
    pts.forEach(p => {
      p.y += p.vy;
      if (p.y < -20) { p.y = c.height + 10; p.x = Math.random() * c.width; }
      if (p.char) {
        ctx.font = '900 18px sans-serif';
        ctx.fillStyle = 'rgba(224, 64, 251, 0.24)';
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
