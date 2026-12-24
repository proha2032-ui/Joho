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
      gain.gain.setValueAtTime(0.05, now);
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
      bGain.gain.setValueAtTime(0.14, now);
      bGain.gain.exponentialRampToValueAtTime(0.005, now + 0.17);
      bass.connect(bGain); bGain.connect(audioCtx.destination);
      bass.start(now); bass.stop(now + 0.18);
    }

    if (bgmStep % 4 === 0) {
      const kick = audioCtx.createOscillator();
      const kGain = audioCtx.createGain();
      kick.type = 'sine';
      kick.frequency.setValueAtTime(145, now);
      kick.frequency.exponentialRampToValueAtTime(26, now + 0.12);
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
      sGain.gain.setValueAtTime(0.065, now);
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
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.exponentialRampToValueAtTime(30, now + 0.16);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
      osc.start(now); osc.stop(now + 0.16);
    } else if (type === 'explosion') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(18, now + 0.52);
      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.52);
      osc.start(now); osc.stop(now + 0.52);
    } else if (type === 'timestop') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(22, now + 0.65);
      gain.gain.setValueAtTime(0.46, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.65);
      osc.start(now); osc.stop(now + 0.65);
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

// Физические осколки при получении урона и смерти персонажа
function spawnBattleParticles(list, x, y, color, count, isDeath) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const spd = (isDeath ? 3.5 : 2.2) + Math.random() * (isDeath ? 6.5 : 4.5);
    list.push({
      x: x + (Math.random() - 0.5) * 16,
      y: y - 15 + (Math.random() - 0.5) * 24,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - (isDeath ? 4.5 : 2.5),
      floorY: y + 22,
      size: (isDeath ? 4.5 : 3) + Math.random() * 4,
      rot: Math.random() * 6.28,
      vrot: (Math.random() - 0.5) * 0.35,
      color: i % 3 === 0 ? '#ffd700' : (i % 3 === 1 ? '#ffffff' : color),
      life: isDeath ? 58 : 34,
      maxLife: isDeath ? 58 : 34
    });
  }
}

function updateAndDrawParticles(ctx, list) {
  for (let i = list.length - 1; i >= 0; i--) {
    const p = list.at(i);
    p.life--;
    p.vy += 0.36; // гравитация
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vrot;
    if (p.y > p.floorY) {
      p.y = p.floorY;
      p.vy *= -0.52; // отскок от пола арены
      p.vx *= 0.82;
    }
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.lineTo(p.size * 0.8, 0);
    ctx.lineTo(0, p.size);
    ctx.lineTo(-p.size * 0.8, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (p.life <= 0) list.splice(i, 1);
  }
}
function drawSkillAnimation(ctx, anim) {
  const p = 1 - (anim.life / anim.maxLife);
  const col = anim.color || '#ffd700';
  ctx.save();

  if (anim.fx === 'timestop') {
    const r = Math.sin(Math.min(1, p * 1.4) * Math.PI * 0.5) * 260;
    ctx.globalCompositeOperation = 'difference';
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(anim.sx, anim.sy - 20, r, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(anim.sx, anim.sy - 20, 58, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(anim.sx, anim.sy - 20);
    ctx.lineTo(anim.sx + Math.cos(p * 12) * 48, anim.sy - 20 + Math.sin(p * 12) * 48); ctx.stroke();

    const knifeProg = Math.min(1, Math.max(0, (p - 0.25) / 0.65));
    for (let k = 0; k < 12; k++) {
      const spreadY = (k - 5.5) * 14;
      const kx = anim.sx + 40 + (anim.tx - anim.sx - 40) * knifeProg;
      const ky = (anim.sy - 20 + spreadY) * (1 - knifeProg) + (anim.ty - 15 + (k % 3 - 1) * 12) * knifeProg;
      ctx.fillStyle = '#e0f7fa'; ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(kx - 14, ky - 3); ctx.lineTo(kx + 14, ky); ctx.lineTo(kx - 14, ky + 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (anim.fx === 'barrage') {
    for (let i = 0; i < 22; i++) {
      const prog = ((p * 2.8 + i * 0.09) % 1);
      const bx = anim.sx + (anim.tx - anim.sx) * prog;
      const by = (anim.sy - 18) + (anim.ty - anim.sy) * prog + Math.sin(i * 2.7 + p * 10) * 34;
      ctx.fillStyle = i % 2 === 0 ? col : '#ffd700';
      ctx.strokeStyle = '#000000'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(bx, by, 10.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.strokeStyle = col; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(anim.tx, anim.ty - 15, 15 + p * 55, 0, Math.PI * 2); ctx.stroke();
  } else if (anim.fx === 'emerald') {
    ctx.strokeStyle = 'rgba(0, 230, 118, 0.45)'; ctx.lineWidth = 2;
    for (let w = -3; w <= 3; w++) {
      ctx.beginPath(); ctx.moveTo(anim.sx, anim.sy - 20); ctx.lineTo(anim.tx, anim.ty + w * 22); ctx.stroke();
    }
    for (let e = 0; e < 18; e++) {
      const prog = Math.min(1, Math.max(0, p * 1.6 - (e % 5) * 0.1));
      const ex = anim.sx + (anim.tx - anim.sx) * prog;
      const ey = (anim.sy - 25 + Math.sin(e * 1.9) * 36) * (1 - prog) + (anim.ty - 15 + Math.cos(e) * 18) * prog;
      ctx.fillStyle = e % 2 === 0 ? '#00e676' : '#b9f6ca';
      ctx.strokeStyle = '#000'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(ex, ey - 8); ctx.lineTo(ex + 9, ey); ctx.lineTo(ex, ey + 8); ctx.lineTo(ex - 9, ey); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (anim.fx === 'explosion') {
    const rad = 18 + Math.sin(p * Math.PI * 0.7) * 78;
    ctx.fillStyle = 'rgba(255, 61, 0, ' + (1 - p * 0.7) + ')';
    ctx.beginPath(); ctx.arc(anim.tx, anim.ty - 18, rad, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255, 215, 0, ' + (1 - p * 0.6) + ')';
    ctx.beginPath(); ctx.arc(anim.tx, anim.ty - 18, rad * 0.65, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(anim.tx, anim.ty + 14, rad * 1.4, rad * 0.35, 0, 0, Math.PI * 2); ctx.stroke();
  } else if (anim.fx === 'slash') {
    const cuts = Array.of(Array.of(-38, -48, 38, 22), Array.of(38, -48, -38, 22), Array.of(-45, -15, 45, -15), Array.of(-25, -55, 25, 30));
    cuts.forEach((c, idx) => {
      if (p * 4 < idx) return;
      ctx.globalAlpha = Math.max(0, 1 - (p - idx * 0.15));
      ctx.strokeStyle = '#000000'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(anim.tx + c.at(0), anim.ty + c.at(1)); ctx.lineTo(anim.tx + c.at(2), anim.ty + c.at(3)); ctx.stroke();
      ctx.strokeStyle = idx % 2 === 0 ? '#ffffff' : col; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(anim.tx + c.at(0), anim.ty + c.at(1)); ctx.lineTo(anim.tx + c.at(2), anim.ty + c.at(3)); ctx.stroke();
    });
  } else if (anim.fx === 'beam') {
    const pulse = Math.sin(p * Math.PI);
    ctx.globalAlpha = pulse;
    ctx.strokeStyle = col; ctx.lineWidth = 34 * pulse; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(anim.sx, anim.sy - 18); ctx.lineTo(anim.tx, anim.ty - 18); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 12 * pulse;
    ctx.beginPath(); ctx.moveTo(anim.sx, anim.sy - 18); ctx.lineTo(anim.tx, anim.ty - 18); ctx.stroke();
  } else {
    ctx.globalAlpha = 1 - p;
    ctx.strokeStyle = col; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(anim.tx, anim.ty - 16, 14 + p * 48, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}
function drawHitImpact(ctx, f) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, f.life / 38);
  const cx = f.x, cy = f.y;

  if (f.txt && f.txt.startsWith('-')) {
    ctx.fillStyle = f.color || '#ffd700';
    ctx.strokeStyle = '#000000'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i < 20; i++) {
      const r = i % 2 === 0 ? 30 : 18;
      const a = (i * Math.PI) / 10;
      ctx.lineTo(cx + Math.cos(a) * r, cy - 5 + Math.sin(a) * (r * 0.72));
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.font = '900 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#000000';
    ctx.fillText(f.tag || 'ORA!', cx, cy - 19);
  }

  ctx.font = '900 19px sans-serif'; ctx.textAlign = 'center';
  ctx.strokeStyle = '#000000'; ctx.lineWidth = 4.5;
  ctx.strokeText(f.txt, cx, cy + 3);
  ctx.fillStyle = f.txt && f.txt.startsWith('+') ? '#76ff03' : '#ffffff';
  ctx.fillText(f.txt, cx, cy + 3);
  ctx.restore();
}

function drawSkillArtIcon(canvas, sk, heroColor) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 2, w * 0.5, h * 0.5, w * 0.72);
  bg.addColorStop(0, heroColor || '#e040fb');
  bg.addColorStop(0.65, '#260c5c');
  bg.addColorStop(1, '#09021a');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.24)'; ctx.fillRect(2, 2, w - 4, h * 0.36);
  ctx.strokeStyle = '#000000'; ctx.lineWidth = 3; ctx.strokeRect(1.5, 1.5, w - 3, h - 3);
  ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 1.2; ctx.strokeRect(3, 3, w - 6, h - 6);
  ctx.strokeStyle = '#000000'; ctx.lineWidth = 2;

  if (sk.fx === 'timestop') {
    ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.arc(w/2, h/2, 12, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#140633'; ctx.beginPath(); ctx.arc(w/2, h/2, 8.5, 0, Math.PI*2); ctx.fill();
  } else if (sk.fx === 'explosion') {
    ctx.fillStyle = '#ff3d00'; ctx.beginPath(); ctx.arc(w/2, h/2, 12, 0, Math.PI*2); ctx.fill(); ctx.stroke();
  } else if (sk.fx === 'barrage') {
    for (let i = 0; i < 3; i++) { ctx.fillStyle = i === 1 ? '#ffd700' : '#ffffff'; ctx.beginPath(); ctx.roundRect(9 + i*5.5, 6 + i*7.5, 11.5, 9.5, 3); ctx.fill(); ctx.stroke(); }
  } else if (sk.fx === 'beam') {
    ctx.fillStyle = '#00e5ff'; ctx.fillRect(6, h/2 - 5, w - 12, 10); ctx.strokeRect(6, h/2 - 5, w - 12, 10);
  } else if (sk.fx === 'emerald') {
    ctx.fillStyle = '#00e676'; ctx.beginPath(); ctx.moveTo(w/2, 6); ctx.lineTo(w - 8, h/2); ctx.lineTo(w/2, h - 6); ctx.lineTo(8, h/2); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (sk.fx === 'slash') {
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(5, h - 6); ctx.lineTo(w - 5, 5); ctx.lineWidth = 4; ctx.stroke();
  } else if (sk.type && sk.type.includes('heal')) {
    ctx.fillStyle = '#76ff03'; ctx.beginPath(); ctx.arc(w/2, h/2, 10, 0, Math.PI*2); ctx.fill(); ctx.stroke();
  } else {
    ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.roundRect(9, 10, 19, 16, 4); ctx.fill(); ctx.stroke();
  }
}

function drawBoosterPackArt(canvas, pack) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const g = ctx.createLinearGradient(0, 0, w, h);
  if (pack.guaranteedLegend) { g.addColorStop(0, '#ff00de'); g.addColorStop(0.5, '#ffd700'); g.addColorStop(1, '#4a0072'); }
  else { g.addColorStop(0, '#00e5ff'); g.addColorStop(0.5, '#651fff'); g.addColorStop(1, '#120538'); }
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(6, 5, w - 12, h - 10, 8); ctx.fill();
  ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.stroke();
}

function playGachaCanvasAnim(canvas, isLegendPack, onFinish) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  let frame = 0;
  function step() {
    frame++;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = isLegendPack ? '#ffd700' : '#00e5ff';
    ctx.beginPath(); ctx.arc(w/2, h/2, 15 + frame * 2.5, 0, Math.PI * 2); ctx.fill();
    if (frame < 42) requestAnimationFrame(step);
    else if (onFinish) onFinish();
  }
  step();
}

function initLobbyParticles() {
  const c = document.getElementById('lobby-fx');
  if (!c) return;
  const ctx = c.getContext('2d');
  const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
  resize(); window.addEventListener('resize', resize);
  const pts = Array.from({ length: 22 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, vy: -0.5 - Math.random() * 0.6 }));
  function animLobby() {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.font = '900 18px sans-serif';
    ctx.fillStyle = 'rgba(224, 64, 251, 0.25)';
    pts.forEach(p => {
      p.y += p.vy;
      if (p.y < -20) { p.y = c.height + 10; p.x = Math.random() * c.width; }
      ctx.fillText('ゴ', p.x, p.y);
    });
    requestAnimationFrame(animLobby);
  }
  animLobby();
}
