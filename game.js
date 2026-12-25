let audioCtx = null, soundEnabled = true, bgmTimer = null, bgmIdx = 0;
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}
const BGM_NOTES = Array.of(369.99, 0, 293.66, 0, 293.66, 329.63, 349.23, 329.63, 293.66, 277.18, 293.66, 329.63, 369.99, 0, 493.88, 0, 246.94, 277.18, 293.66, 329.63, 293.66, 277.18, 440, 392, 369.99, 0, 293.66, 0, 369.99, 440, 493.88, 0);

function startMusic() {
  stopMusic(); if (!soundEnabled) return; initAudio(); bgmIdx = 0;
  bgmTimer = setInterval(() => {
    if (!soundEnabled || !audioCtx) return;
    const t = audioCtx.currentTime, f = BGM_NOTES.at(bgmIdx % BGM_NOTES.length);
    if (f > 0) {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.045, t); g.gain.exponentialRampToValueAtTime(0.004, t + 0.16);
      o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t + 0.17);
    }
    if (bgmIdx % 4 === 0) {
      const k = audioCtx.createOscillator(), kg = audioCtx.createGain();
      k.type = 'sine'; k.frequency.setValueAtTime(140, t); k.frequency.exponentialRampToValueAtTime(28, t + 0.12);
      kg.gain.setValueAtTime(0.22, t); kg.gain.exponentialRampToValueAtTime(0.005, t + 0.13);
      k.connect(kg); kg.connect(audioCtx.destination); k.start(t); k.stop(t + 0.14);
    }
    bgmIdx++;
  }, 160);
}
function stopMusic() { if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; } }

function sfx(type) {
  if (!soundEnabled) return;
  try {
    initAudio(); const t = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.connect(g); g.connect(audioCtx.destination);
    if (type === 'punch') { o.type = 'triangle'; o.frequency.setValueAtTime(200, t); o.frequency.exponentialRampToValueAtTime(32, t + 0.15); g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.01, t + 0.15); o.start(t); o.stop(t + 0.15); }
    else if (type === 'boom') { o.type = 'sawtooth'; o.frequency.setValueAtTime(135, t); o.frequency.exponentialRampToValueAtTime(20, t + 0.45); g.gain.setValueAtTime(0.45, t); g.gain.exponentialRampToValueAtTime(0.01, t + 0.45); o.start(t); o.stop(t + 0.45); }
    else if (type === 'time') { o.type = 'sawtooth'; o.frequency.setValueAtTime(410, t); o.frequency.exponentialRampToValueAtTime(24, t + 0.6); g.gain.setValueAtTime(0.42, t); g.gain.exponentialRampToValueAtTime(0.01, t + 0.6); o.start(t); o.stop(t + 0.6); }
    else if (type === 'win') { o.type = 'sine'; o.frequency.setValueAtTime(440, t); o.frequency.setValueAtTime(659, t + 0.12); o.frequency.setValueAtTime(880, t + 0.24); g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.01, t + 0.4); o.start(t); o.stop(t + 0.4); }
    else { o.type = 'sine'; o.frequency.setValueAtTime(620, t); o.frequency.exponentialRampToValueAtTime(300, t + 0.05); g.gain.setValueAtTime(0.14, t); g.gain.exponentialRampToValueAtTime(0.01, t + 0.05); o.start(t); o.stop(t + 0.05); }
  } catch (e) {}
}

const SAVE_KEY = 'jojo_tmnt_clean_v1';
let state = null, detailId = null, autoMode = false, speedMult = 1, battle = null, rafId = null, tick = 0, subView = 'hub';
let storyList = new Array(), storyDoneCb = null;

function makeShopPool() {
  const res = new Array(), copy = HERO_DB.slice();
  for (let i = 0; i < 4 && copy.length; i++) {
    const h = copy.splice(Math.floor(Math.random() * copy.length), 1).at(0);
    const leg = h.rarity === 'LEGEND';
    res.push({ id: h.id, shards: leg ? 4 : 6, cost: leg ? 480 : (h.rarity === 'EPIC' ? 320 : 200), bought: false });
  }
  return res;
}

function freshSave() {
  const heroes = {};
  HERO_DB.forEach(h => {
    const rar = RARITY[h.rarity] || RARITY.COMMON;
    const starter = Array.of('kakyoin', 'polnareff', 'joseph', 'avdol').includes(h.id);
    heroes[h.id] = { unlocked: starter, shards: starter ? 0 : 4, lvl: 1, stars: rar.startStar, skillLvls: Array.of(1, 1, 1, 1) };
  });
  return { coins: 800, arrows: 20, energy: 60, cups: 0, plrLvl: 1, plrXp: 0, cleared: 0, tower: 1, squad: Array.of('kakyoin', 'polnareff', 'joseph', 'avdol'), heroes, photos: {}, quests: { wins: 0, packs: 0, upgs: 0, claimed: {} }, shop: makeShopPool(), chestAt: 0 };
}

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY));
    state = Object.assign(freshSave(), raw || {});
    if (!Array.isArray(state.shop) || !state.shop.length) state.shop = makeShopPool();
    HERO_DB.forEach(h => { if (!state.heroes[h.id]) state.heroes[h.id] = freshSave().heroes[h.id]; });
  } catch (e) { state = freshSave(); }
}
function saveState() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {} }

function gainXp(amt) {
  state.plrXp += amt;
  const req = state.plrLvl * 200;
  if (state.plrXp >= req) { state.plrXp -= req; state.plrLvl++; state.energy = 60; }
}

function getSynergy() {
  const sq = state.squad || new Array();
  const has = ids => sq.filter(id => ids.includes(id)).length;
  if (has(Array.of('jotaro', 'kakyoin', 'polnareff', 'joseph', 'avdol', 'iggy')) >= 3) return { name: 'Крестоносцы', desc: '+15% HP/ATK', hp: 1.15, atk: 1.15, spd: 4 };
  if (has(Array.of('giorno', 'bruno', 'mista', 'fugo', 'polnareff')) >= 3) return { name: 'Пассионе', desc: '+18% ATK +8 SPD', hp: 1.08, atk: 1.18, spd: 8 };
  if (has(Array.of('josuke', 'okuyasu', 'jotaro', 'joseph')) >= 3) return { name: 'Морио', desc: '+18% HP +12% ATK', hp: 1.18, atk: 1.12, spd: 4 };
  if (has(Array.of('dio', 'kira', 'diavolo', 'pucci', 'valentine', 'tooru')) >= 3) return { name: 'Антагонисты', desc: '+22% ATK', hp: 1.1, atk: 1.22, spd: 5 };
  return null;
}
function drawFighterSprite(ctx, h, x, y, sc, flip, t, standOn, flashWhite) {
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  ctx.scale(sc, sc);
  const bob = Math.sin(t * 0.1) * 2.5;

  // 3D-пьедестал под бойцом как в TMNT Legends
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.beginPath(); ctx.ellipse(0, 26, 26, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = standOn ? '#ffd700' : (h.standColor || '#e040fb');
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(0, 26, 24, 7, 0, 0, Math.PI * 2); ctx.stroke();

  // Силуэт Стенда за спиной
  if (standOn) {
    ctx.save();
    ctx.translate(-18, -14 + Math.sin(t * 0.16) * 4);
    ctx.globalAlpha = 0.78;
    ctx.fillStyle = h.standColor || '#e040fb';
    ctx.strokeStyle = '#000'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(-14, -22, 28, 36, 8); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -32, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.fillRect(2, -35, 6, 3);
    ctx.restore();
  }

  // Плащ / пиджак
  ctx.fillStyle = flashWhite ? '#ffffff' : (h.color || '#311b92');
  ctx.strokeStyle = '#000'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(-10, -14 + bob); ctx.lineTo(-22, 20); ctx.lineTo(-4, 20); ctx.closePath(); ctx.fill(); ctx.stroke();

  // Ноги
  ctx.fillStyle = flashWhite ? '#ffffff' : '#140b2e';
  ctx.fillRect(-9, 4 + bob, 7, 20); ctx.strokeRect(-9, 4 + bob, 7, 20);
  ctx.fillRect(2, 4 + bob, 7, 20); ctx.strokeRect(2, 4 + bob, 7, 20);

  // Атлетический торс
  ctx.fillStyle = flashWhite ? '#ffffff' : (h.color || '#311b92');
  ctx.beginPath(); ctx.moveTo(-14, -18 + bob); ctx.lineTo(14, -18 + bob); ctx.lineTo(10, 6 + bob); ctx.lineTo(-10, 6 + bob); ctx.closePath(); ctx.fill(); ctx.stroke();

  // Золотой ремень и нагрудный акцент
  ctx.fillStyle = '#ffd700'; ctx.fillRect(-10, 2 + bob, 20, 4);

  // Голова, глаза и причёска
  const skin = (h.id === 'pucci' || h.id === 'avdol') ? '#795548' : '#ffd8be';
  ctx.fillStyle = flashWhite ? '#ffffff' : skin;
  ctx.beginPath(); ctx.arc(0, -28 + bob, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = h.standColor || '#00e5ff';
  ctx.fillRect(2, -30 + bob, 4, 3);

  ctx.fillStyle = flashWhite ? '#ffffff' : (['dio', 'giorno', 'kira', 'valentine'].includes(h.id) ? '#ffd700' : (h.id === 'kakyoin' ? '#d50000' : (['polnareff', 'pucci', 'weather'].includes(h.id) ? '#eceff1' : '#120829')));
  ctx.beginPath(); ctx.arc(0, -32 + bob, 11.5, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
  if (h.id === 'jotaro') { ctx.fillRect(2, -34 + bob, 14, 3.5); }
  if (h.id === 'polnareff') { ctx.fillRect(-8, -54 + bob, 16, 22); ctx.strokeRect(-8, -54 + bob, 16, 22); }
  if (h.id === 'josuke' || h.id === 'okuyasu') { ctx.beginPath(); ctx.roundRect(-6, -44 + bob, 22, 10, 4); ctx.fill(); ctx.stroke(); }

  // Кулак в боевой стойке
  ctx.fillStyle = flashWhite ? '#ffffff' : skin;
  ctx.beginPath(); ctx.arc(15, -8 + bob, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
}

function drawSkillBadge(cvs, sk, col) {
  const ctx = cvs.getContext('2d'), w = cvs.width, h = cvs.height;
  ctx.clearRect(0, 0, w, h);
  const g = ctx.createRadialGradient(w/2, h/2, 2, w/2, h/2, w*0.7);
  g.addColorStop(0, col || '#e040fb'); g.addColorStop(1, '#120530');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(2, 2, w - 4, h * 0.35);
  ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.strokeRect(1.5, 1.5, w - 3, h - 3);
  ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 1.2; ctx.strokeRect(3, 3, w - 6, h - 6);
  ctx.fillStyle = '#fff'; ctx.font = '900 16px sans-serif'; ctx.textAlign = 'center';
  const ic = sk.fx === 'timestop' ? '⏳' : (sk.fx === 'explosion' ? '💥' : (sk.fx === 'emerald' ? '💎' : (sk.fx === 'slash' ? '⚔️' : (sk.type.includes('heal') ? '💚' : '👊'))));
  ctx.fillText(ic, w/2, h/2 + 6);
}

function drawArena25D(ctx, w, h, t, inv, theme) {
  const cairo = theme === 'cairo', morioh = theme === 'morioh';
  const g = ctx.createLinearGradient(0, 0, 0, h);
  if (cairo) { g.addColorStop(0, '#1a030c'); g.addColorStop(0.55, '#4a0d23'); g.addColorStop(1, '#140309'); }
  else if (morioh) { g.addColorStop(0, '#3e1d6b'); g.addColorStop(0.55, '#ff8f00'); g.addColorStop(1, '#29150e'); }
  else { g.addColorStop(0, '#070e33'); g.addColorStop(0.55, '#1a2f80'); g.addColorStop(1, '#090d26'); }
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

  // Луна / Солнце и горизонт
  ctx.fillStyle = cairo ? '#ff1744' : (morioh ? '#fff59d' : '#e0f7fa');
  ctx.beginPath(); ctx.arc(w * 0.5, h * 0.25, 36, 0, Math.PI * 2); ctx.fill();

  // Перспективный пол арены с линиями сетки
  const hor = h * 0.44;
  ctx.fillStyle = cairo ? '#2b0714' : (morioh ? '#3e2723' : '#0f1c52');
  ctx.fillRect(0, hor, w, h - hor);
  ctx.strokeStyle = 'rgba(255, 215, 0, 0.22)'; ctx.lineWidth = 1.5;
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(w * 0.5 + i * 35, hor); ctx.lineTo(w * 0.5 + i * 110, h); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, hor); ctx.lineTo(w, hor); ctx.stroke();

  if (inv > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'difference';
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.restore();
  }
}
function refreshHeader() {
  document.getElementById('ui-lvl').textContent = state.plrLvl;
  document.getElementById('ui-energy').textContent = state.energy;
  document.getElementById('ui-coins').textContent = state.coins;
  document.getElementById('ui-arrows').textContent = state.arrows;
  document.getElementById('ui-cups').textContent = state.cups;
  document.getElementById('ui-xp-bar').style.width = Math.min(100, Math.round((state.plrXp / (state.plrLvl * 200)) * 100)) + '%';
}

function goTab(tab, btn) {
  sfx('click');
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + tab).classList.add('active');
  if (tab === 'modes') { subView = 'hub'; renderModes(); }
  if (tab === 'heroes') renderHeroes();
  if (tab === 'shop') renderShop();
  if (tab === 'quests') renderQuests();
  if (tab === 'gacha') renderGacha();
}

function renderModes() {
  const el = document.getElementById('modes-container'); el.innerHTML = '';
  if (subView === 'hub') {
    const hd = document.createElement('div'); hd.className = 'sec-head';
    hd.innerHTML = '<span>ВЫБОР РЕЖИМА</span><span>🏆 КУБКОВ: ' + state.cups + '</span>';
    el.appendChild(hd);

    const list = Array.of(
      { hero: 'jotaro', title: '🗺️ СЮЖЕТНАЯ КАМПАНИЯ', desc: '7 глав саги с комикс-диалогами (' + state.cleared + '/' + CHAPTERS.length + ')', btn: 'СЮЖЕТ', cls: 'gold', fn: () => { subView = 'story'; renderModes(); } },
      { hero: 'dio', title: '🏆 ТУРНИР ЛИГ (4 НА 4)', desc: 'Сражения за кубки и славу Стендов', btn: 'ТУРНИР', cls: 'red', fn: () => { subView = 'arena'; renderModes(); } },
      { hero: 'giorno', title: '🗼 БАШНЯ РЕКВИЕМА', desc: 'Бесконечные этажи без траты энергии • Этаж ' + state.tower, btn: 'ЭТАЖ ' + state.tower, cls: 'purple', fn: () => launchTower() },
      { hero: 'joseph', title: '⚡ ИСПЫТАНИЯ ХАМОНА', desc: 'Фарм монет и Стрел Реквиема', btn: 'ФАРМ', cls: 'green', fn: () => { subView = 'trials'; renderModes(); } }
    );
    list.forEach(m => {
      const h = HERO_DB.find(x => x.id === m.hero) || HERO_DB.at(0);
      const row = document.createElement('div'); row.className = 'card-row'; row.onclick = m.fn;
      const cvs = document.createElement('canvas'); cvs.className = 'card-ava'; cvs.width = 56; cvs.height = 66;
      drawFighterSprite(cvs.getContext('2d'), h, 28, 42, 0.75, true, 0, true, false);
      const txt = document.createElement('div'); txt.className = 'card-txt';
      txt.innerHTML = '<h4>' + m.title + '</h4><p>' + m.desc + '</p>';
      const b = document.createElement('button'); b.className = 'btn-3d ' + m.cls; b.textContent = m.btn;
      row.append(cvs, txt, b); el.appendChild(row);
    });
    return;
  }

  const bar = document.createElement('div'); bar.className = 'sec-head';
  const back = document.createElement('button'); back.className = 'btn-mini on'; back.textContent = '◀ НАЗАД'; back.onclick = () => { subView = 'hub'; renderModes(); };
  const sp = document.createElement('span'); sp.textContent = subView === 'story' ? 'СЮЖЕТ' : (subView === 'arena' ? 'ТУРНИР' : 'ИСПЫТАНИЯ');
  bar.append(back, sp); el.appendChild(bar);

  const stages = subView === 'story' ? CHAPTERS : (subView === 'arena' ? ARENA_TEAMS : TRIALS);
  stages.forEach((st, idx) => {
    const locked = subView === 'story' && idx > state.cleared;
    const canRaid = (subView === 'story' && idx < state.cleared) || subView === 'trials';
    const cost = subView === 'story' ? 6 : 8;
    const boss = HERO_DB.find(x => x.id === st.waves.at(-1).at(-1).id) || HERO_DB.at(0);

    const row = document.createElement('div'); row.className = 'card-row' + (locked ? ' locked' : '');
    const cvs = document.createElement('canvas'); cvs.className = 'card-ava'; cvs.width = 56; cvs.height = 66;
    drawFighterSprite(cvs.getContext('2d'), boss, 28, 42, 0.75, true, 0, true, false);
    const txt = document.createElement('div'); txt.className = 'card-txt';
    txt.innerHTML = '<h4>' + st.title + '</h4><p>' + st.desc + '</p><p style="color:#ffd700">+' + st.coins + '🪙 +' + st.arrows + '🏹</p>';
    row.append(cvs, txt);

    if (canRaid) {
      const rb = document.createElement('button'); rb.className = 'btn-3d gold'; rb.textContent = '⚡РЕЙД';
      rb.onclick = () => {
        if (state.energy < 6) return openMsg('Мало энергии ⚡', 'Пополни энергию в Лавке ДНК!');
        state.energy -= 6; state.coins += st.coins; state.arrows += st.arrows; gainXp(st.xp); state.quests.wins++;
        sfx('win'); saveState(); refreshHeader(); openMsg('⚡ РЕЙД ЗАВЕРШЁН!', '+' + st.coins + '🪙 +' + st.arrows + '🏹 +' + st.xp + ' XP');
      };
      row.appendChild(rb);
    }

    const pb = document.createElement('button'); pb.className = 'btn-3d green'; pb.disabled = locked;
    pb.textContent = locked ? '🔒' : ('БОЙ ' + cost + '⚡');
    pb.onclick = () => {
      if (state.energy < cost) return openMsg('Мало энергии ⚡', 'Забери посылку в Миссиях или купи кофе в Лавке!');
      state.energy -= cost; saveState(); refreshHeader();
      const copy = Object.assign({}, st, { isArena: subView === 'arena' });
      if (st.storyPre) playStory(st.storyPre, () => startBattle(copy, subView !== 'story'));
      else startBattle(copy, subView !== 'story');
    };
    row.appendChild(pb); el.appendChild(row);
  });
}

function launchTower() {
  const fl = state.tower, cnt = Math.min(4, 2 + Math.floor(fl / 3)), enemies = new Array();
  for (let i = 0; i < cnt; i++) {
    const h = HERO_DB.at((fl * 3 + i * 5) % HERO_DB.length);
    enemies.push({ id: h.id, lvl: 1 + Math.floor(fl * 0.8), stars: Math.min(5, 1 + Math.floor(fl / 3)) });
  }
  startBattle({ id: 900 + fl, isTower: true, title: 'Башня Реквиема: Этаж ' + fl, xp: 90 + fl * 25, coins: 150 + fl * 40, arrows: 3 + Math.floor(fl * 1.1), waves: Array.of(enemies) }, true);
}
function renderShop() {
  const el = document.getElementById('shop-container'); el.innerHTML = '';
  const hd = document.createElement('div'); hd.className = 'sec-head';
  const sp = document.createElement('span'); sp.textContent = 'ЛАВКА ДНК И ЭНЕРГИИ';
  const rb = document.createElement('button'); rb.className = 'btn-mini on'; rb.textContent = '🔄 100🪙';
  rb.onclick = () => {
    if (state.coins < 100) return openMsg('Мало монет', 'Нужно 100🪙.');
    state.coins -= 100; state.shop = makeShopPool(); sfx('click'); saveState(); refreshHeader(); renderShop();
  };
  hd.append(sp, rb); el.appendChild(hd);

  const en = document.createElement('div'); en.className = 'card-row'; en.style.borderColor = '#76ff03';
  en.innerHTML = '<div class="card-txt"><h4 style="color:#76ff03">⚡ КОФЕ ЭСПРЕССО ПАССИОНЕ</h4><p>Восстанавливает +40 Энергии</p></div>';
  const eb = document.createElement('button'); eb.className = 'btn-3d green'; eb.textContent = '80 🪙';
  eb.onclick = () => {
    if (state.coins < 80) return openMsg('Мало монет', 'Нужно 80🪙.');
    state.coins -= 80; state.energy = Math.min(60, state.energy + 40); sfx('win'); saveState(); refreshHeader(); openMsg('ЭНЕРГИЯ +40⚡', 'Запас: ' + state.energy + '/60');
  };
  en.appendChild(eb); el.appendChild(en);

  const grid = document.createElement('div'); grid.className = 'shop-grid';
  state.shop.forEach(it => {
    const h = HERO_DB.find(x => x.id === it.id) || HERO_DB.at(0);
    const rar = RARITY[h.rarity] || RARITY.COMMON;
    const tile = document.createElement('div'); tile.className = 'shop-tile'; tile.style.borderColor = rar.color;
    const cvs = document.createElement('canvas'); cvs.width = 86; cvs.height = 86;
    drawFighterSprite(cvs.getContext('2d'), h, 43, 56, 1.0, false, 0, true, false);
    const nm = document.createElement('div'); nm.style.cssText = 'font-weight:900;font-size:12px;color:' + rar.color; nm.textContent = h.name;
    const sh = document.createElement('div'); sh.style.cssText = 'font-size:11px;color:#ffd700;margin:4px 0 8px;font-weight:900'; sh.textContent = '+' + it.shards + ' осколков';
    const b = document.createElement('button'); b.className = 'btn-3d gold'; b.style.width = '100%'; b.disabled = it.bought; b.textContent = it.bought ? 'КУПЛЕНО ✓' : (it.cost + ' 🪙');
    b.onclick = () => {
      if (it.bought || state.coins < it.cost) return openMsg('Мало монет', 'Пройди испытания.');
      state.coins -= it.cost; state.heroes[h.id].shards += it.shards; it.bought = true; sfx('win'); saveState(); refreshHeader(); renderShop();
    };
    tile.append(cvs, nm, sh, b); grid.appendChild(tile);
  });
  el.appendChild(grid);
}

function renderQuests() {
  const el = document.getElementById('quests-container'); el.innerHTML = '';
  const wait = Math.max(0, (state.chestAt || 0) - Date.now());
  const box = document.createElement('div'); box.className = 'card-row'; box.style.borderColor = '#ffd700';
  box.innerHTML = '<div class="card-txt"><h4 style="color:#ffd700">🎁 ПОСЫЛКА ФОНДА СПИДВАГОНА</h4><p>+300🪙 +10🏹 +30⚡ каждые 60 мин</p></div>';
  const cb = document.createElement('button'); cb.className = 'btn-3d gold'; cb.disabled = wait > 0; cb.textContent = wait > 0 ? (Math.ceil(wait / 60000) + ' м') : 'ЗАБРАТЬ';
  cb.onclick = () => { state.coins += 300; state.arrows += 10; state.energy = Math.min(60, state.energy + 30); state.chestAt = Date.now() + 3600000; sfx('win'); saveState(); refreshHeader(); renderQuests(); };
  box.appendChild(cb); el.appendChild(box);

  Array.of(
    { id: 'w3', title: 'Победить в 3 боях', cur: state.quests.wins, req: 3, c: 350, a: 12 },
    { id: 'p1', title: 'Открыть 1 капсулу', cur: state.quests.packs, req: 1, c: 300, a: 15 },
    { id: 'u2', title: 'Улучшить бойца/навык 2 раза', cur: state.quests.upgs, req: 2, c: 400, a: 10 }
  ).forEach(q => {
    const done = q.cur >= q.req, clm = state.quests.claimed[q.id];
    const r = document.createElement('div'); r.className = 'card-row';
    r.innerHTML = '<div class="card-txt"><h4>' + q.title + ' (' + Math.min(q.cur, q.req) + '/' + q.req + ')</h4><p style="color:#ffd700">+' + q.c + '🪙 +' + q.a + '🏹</p></div>';
    const b = document.createElement('button'); b.className = 'btn-3d green'; b.disabled = clm || !done; b.textContent = clm ? '✓' : (done ? 'ЗАБРАТЬ' : 'В ПУТИ');
    b.onclick = () => { state.coins += q.c; state.arrows += q.a; state.quests.claimed[q.id] = true; sfx('win'); saveState(); refreshHeader(); renderQuests(); };
    r.appendChild(b); el.appendChild(r);
  });
}

function renderHeroes() {
  const syn = getSynergy();
  document.getElementById('synergy-tag').textContent = syn ? ('✨ ' + syn.name + ' (' + syn.desc + ')') : '';
  const sqEl = document.getElementById('squad-container'); sqEl.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const id = state.squad.at(i), h = HERO_DB.find(x => x.id === id);
    const cell = document.createElement('div'); cell.className = 'squad-cell';
    if (h) {
      cell.style.borderColor = RARITY[h.rarity].color;
      cell.innerHTML = '<strong style="font-size:10px;color:' + RARITY[h.rarity].color + '">' + h.name + '</strong><span style="font-size:8.5px;color:#ccc">' + h.stand + '</span>';
      cell.onclick = () => openHeroModal(id);
    } else cell.innerHTML = '<span style="font-size:10px;color:#777">Слот ' + (i + 1) + '</span>';
    sqEl.appendChild(cell);
  }

  const grid = document.getElementById('heroes-container'); grid.innerHTML = '';
  HERO_DB.forEach(h => {
    const hs = state.heroes[h.id], rar = RARITY[h.rarity] || RARITY.COMMON, inSq = state.squad.includes(h.id);
    const req = hs.unlocked ? hs.stars * 20 : rar.unlockCost;
    const tile = document.createElement('div'); tile.className = 'hero-tile' + (!hs.unlocked ? ' locked' : '');
    tile.style.borderColor = inSq ? '#76ff03' : rar.color;

    const top = document.createElement('div'); top.className = 'tile-top';
    if (state.photos[h.id]) { const im = document.createElement('img'); im.src = state.photos[h.id]; top.appendChild(im); }
    else { const c = document.createElement('canvas'); c.width = 100; c.height = 100; drawFighterSprite(c.getContext('2d'), h, 50, 64, 1.15, false, 0, true, false); top.appendChild(c); }
    top.innerHTML += '<div class="tile-lvl">Ур.' + hs.lvl + '</div><div class="tile-cls" style="background:' + CLASSES[h.cls].color + '">' + CLASSES[h.cls].name.at(0) + '</div><div class="tile-stars">' + '★'.repeat(hs.stars) + '☆'.repeat(5 - hs.stars) + '</div>';

    const bot = document.createElement('div'); bot.className = 'tile-bot';
    bot.innerHTML = '<div class="tile-name" style="color:' + rar.color + '">' + h.name + '</div><div class="dna-bar"><div class="dna-fill" style="width:' + Math.min(100, Math.round(hs.shards / req * 100)) + '%"></div><div class="dna-txt">' + hs.shards + '/' + req + '</div></div>';
    tile.append(top, bot); tile.onclick = () => openHeroModal(h.id); grid.appendChild(tile);
  });
}
function getStats(h, hs) {
  const sm = 1 + (hs.stars - 1) * 0.28, lm = 1 + (hs.lvl - 1) * 0.14;
  return { hp: Math.round(h.baseHp * sm * lm), atk: Math.round(h.baseAtk * sm * lm), spd: h.speed + (hs.stars - 1) * 3 };
}

function openHeroModal(id) {
  sfx('click'); detailId = id;
  const h = HERO_DB.find(x => x.id === id), hs = state.heroes[id], rar = RARITY[h.rarity] || RARITY.COMMON, st = getStats(h, hs);
  document.getElementById('hm-title').textContent = h.name + ' • ' + h.stand;
  document.getElementById('hm-title').style.color = rar.color;
  document.getElementById('hm-rank').textContent = rar.label + ' • ' + CLASSES[h.cls].name + ' • Ур.' + hs.lvl;
  document.getElementById('hm-stars').textContent = '★'.repeat(hs.stars) + '☆'.repeat(5 - hs.stars);

  const cvs = document.getElementById('hm-canvas'), ctx = cvs.getContext('2d');
  ctx.clearRect(0, 0, cvs.width, cvs.height);
  drawFighterSprite(ctx, h, 60, 88, 1.45, false, 0, true, false);

  document.getElementById('hm-stats').innerHTML = '<div class="st-pill"><span>HP</span><strong>' + st.hp + '</strong></div><div class="st-pill"><span>АТАКА</span><strong>' + st.atk + '</strong></div><div class="st-pill"><span>СКОРОСТЬ</span><strong>' + st.spd + '</strong></div>';

  const act = document.getElementById('hm-actions'); act.innerHTML = '';
  const addB = (t, c, fn) => { const b = document.createElement('button'); b.className = 'btn-3d ' + c; b.textContent = t; b.onclick = fn; act.appendChild(b); };
  if (!hs.unlocked) {
    addB('ОТКРЫТЬ (' + hs.shards + '/' + rar.unlockCost + ')', hs.shards >= rar.unlockCost ? 'green' : 'red', () => {
      if (hs.shards < rar.unlockCost) return;
      hs.shards -= rar.unlockCost; hs.unlocked = true; if (state.squad.length < 4) state.squad.push(id);
      state.quests.upgs++; sfx('win'); saveState(); openHeroModal(id);
    });
  } else {
    addB('УР.+1 (' + hs.lvl * 180 + '🪙)', 'gold', () => { if (state.coins < hs.lvl * 180) return; state.coins -= hs.lvl * 180; hs.lvl++; state.quests.upgs++; sfx('win'); saveState(); refreshHeader(); openHeroModal(id); });
    addB(hs.stars >= 5 ? 'MAX 5★' : 'ЗВЕЗДА (' + hs.shards + '/' + hs.stars * 20 + ')', 'purple', () => { if (hs.stars >= 5 || hs.shards < hs.stars * 20) return; hs.shards -= hs.stars * 20; hs.stars++; state.quests.upgs++; sfx('win'); saveState(); openHeroModal(id); });
    const inSq = state.squad.includes(id);
    addB(inSq ? 'УБРАТЬ' : 'В ОТРЯД', inSq ? 'red' : 'green', () => {
      const idx = state.squad.indexOf(id);
      if (idx >= 0) { if (state.squad.length > 1) state.squad.splice(idx, 1); } else if (state.squad.length < 4) state.squad.push(id);
      sfx('click'); saveState(); openHeroModal(id);
    });
  }
  addB('📷 ФОТО', 'purple', () => document.getElementById('photo-picker').click());

  const sks = document.getElementById('hm-skills'); sks.innerHTML = '';
  h.skills.forEach((sk, i) => {
    const locked = hs.stars < sk.reqStar, sl = hs.skillLvls.at(i) || 1;
    const row = document.createElement('div'); row.className = 'sk-card';
    const ic = document.createElement('canvas'); ic.width = 38; ic.height = 38; drawSkillBadge(ic, sk, h.standColor);
    const info = document.createElement('div'); info.style.flex = '1';
    info.innerHTML = '<strong style="font-size:12px">' + sk.name + ' Ур.' + sl + '</strong><div style="font-size:10px;color:#ccc">' + sk.desc + ' • КД ' + sk.cd + '</div>';
    row.append(ic, info);
    if (locked) row.innerHTML += '<span style="font-size:10px;color:#ff8a80;font-weight:900">С ' + sk.reqStar + '★</span>';
    else {
      const ub = document.createElement('button'); ub.className = 'btn-mini on'; ub.textContent = '+' + sl * 130 + '🪙';
      ub.onclick = () => { if (state.coins < sl * 130) return; state.coins -= sl * 130; hs.skillLvls.splice(i, 1, sl + 1); state.quests.upgs++; sfx('win'); saveState(); refreshHeader(); openHeroModal(id); };
      row.appendChild(ub);
    }
    sks.appendChild(row);
  });
  document.getElementById('hero-modal').style.display = 'flex';
}
function closeHeroModal() { document.getElementById('hero-modal').style.display = 'none'; renderHeroes(); }
function onPhotoPicked(e) {
  const f = e.target.files.item(0); if (!f || !detailId) return;
  const r = new FileReader(); r.onload = ev => { state.photos[detailId] = ev.target.result; saveState(); openHeroModal(detailId); }; r.readAsDataURL(f);
}

function renderGacha() {
  const el = document.getElementById('gacha-container'); el.innerHTML = '<div class="sec-head"><span>КАПСУЛЫ РЕКВИЕМА И СТРЕЛЫ</span></div>';
  GACHA_PACKS.forEach(p => {
    const ic = p.costType === 'coins' ? '🪙' : '🏹';
    const row = document.createElement('div'); row.className = 'card-row';
    row.innerHTML = '<div class="card-txt"><h4 style="color:#ffd700">' + p.title + '</h4><p>' + p.desc + '</p></div>';
    const b = document.createElement('button'); b.className = 'btn-3d gold'; b.textContent = p.cost + ' ' + ic;
    b.onclick = () => openGacha(p);
    row.appendChild(b); el.appendChild(row);
  });
}

function openGacha(p) {
  const cur = p.costType === 'coins' ? state.coins : state.arrows;
  if (cur < p.cost) return openMsg('Мало ресурсов', 'Пройди испытания или Башню Реквиема.');
  if (p.costType === 'coins') state.coins -= p.cost; else state.arrows -= p.cost;
  state.quests.packs++;
  const legs = HERO_DB.filter(h => h.rarity === 'LEGEND'), loot = document.getElementById('gacha-loot');
  loot.innerHTML = '';
  for (let i = 0; i < p.cardsCount; i++) {
    const pool = (p.guaranteedLegend && i === p.cardsCount - 1) || Math.random() < p.minLegendChance ? legs : HERO_DB;
    const h = pool.at(Math.floor(Math.random() * pool.length));
    const sh = h.rarity === 'LEGEND' ? 5 : 4;
    state.heroes[h.id].shards += sh;
    loot.innerHTML += '<div class="loot-tile"><strong style="color:' + RARITY[h.rarity].color + ';font-size:12px">' + h.name + '</strong><div style="font-size:11px;color:#ffd700">+' + sh + ' осколков</div></div>';
  }
  saveState(); refreshHeader(); sfx('win');
  document.getElementById('gacha-modal').style.display = 'flex';
}
function closeGachaModal() { document.getElementById('gacha-modal').style.display = 'none'; }
function startBattle(stage, isTrial) {
  sfx('click'); startMusic();
  document.body.classList.add('in-battle');
  document.getElementById('view-battle').classList.add('active');
  const wrap = document.getElementById('arena-wrap'), cvs = document.getElementById('arena-canvas');
  cvs.width = wrap.clientWidth || window.innerWidth; cvs.height = wrap.clientHeight || (window.innerHeight - 180);
  const theme = stage.id <= 3 ? 'cairo' : (stage.id === 4 ? 'morioh' : 'rome');
  battle = { stage, isTrial, theme, wave: 0, allies: new Array(), enemies: new Array(), active: null, targetIdx: 0, fx: new Array(), anims: new Array(), parts: new Array(), shake: 0, inv: 0, busy: false, aiTick: 0 };
  setupWave();
  if (rafId) cancelAnimationFrame(rafId);
  battleLoop();
}

function setupWave() {
  const w = battle.stage.waves.at(battle.wave), syn = getSynergy();
  battle.allies = state.squad.map(id => {
    const h = HERO_DB.find(x => x.id === id), hs = state.heroes[id], st = getStats(h, hs);
    const hp = syn ? Math.round(st.hp * syn.hp) : st.hp, atk = syn ? Math.round(st.atk * syn.atk) : st.atk, spd = syn ? st.spd + syn.spd : st.spd;
    return { side: 'ally', h, hs, hp, maxHp: hp, atk, spd, shield: 0, stun: 0, poison: 0, buff: 0, cd: Array.of(0, 0, 0, 0), gauge: Math.random() * 20, ox: 0, recoil: 0, flash: 0, standFx: 0, x: 90, y: 200 };
  });
  battle.enemies = w.map(e => {
    const h = HERO_DB.find(x => x.id === e.id), st = getStats(h, { lvl: e.lvl, stars: e.stars });
    return { side: 'enemy', h, hs: { stars: e.stars }, hp: st.hp, maxHp: st.hp, atk: st.atk, spd: st.spd, shield: 0, stun: 0, poison: 0, buff: 0, cd: Array.of(0, 0, 0, 0), gauge: Math.random() * 20, ox: 0, recoil: 0, flash: 0, standFx: 0, x: 260, y: 200 };
  });
  battle.targetIdx = 0; battle.active = null; battle.busy = false;
  document.getElementById('wave-label').textContent = 'ВОЛНА ' + (battle.wave + 1) + '/' + battle.stage.waves.length;
  updateTurnQueue();
}

function updateTurnQueue() {
  const qEl = document.getElementById('turn-queue'); if (!qEl || !battle) return;
  const alive = battle.allies.concat(battle.enemies).filter(u => u.hp > 0).sort((a, b) => b.gauge - a.gauge).slice(0, 6);
  qEl.innerHTML = '';
  alive.forEach(u => {
    const chip = document.createElement('div'); chip.className = 'q-chip ' + u.side;
    chip.style.background = u.h.color || '#311b92'; chip.textContent = u.h.name.slice(0, 2).toUpperCase();
    qEl.appendChild(chip);
  });
}

function exitBattle() { stopMusic(); if (rafId) cancelAnimationFrame(rafId); battle = null; document.body.classList.remove('in-battle'); document.getElementById('view-battle').classList.remove('active'); goTab('modes', document.querySelector('.nav-item')); }
function toggleAuto() { autoMode = !autoMode; document.getElementById('btn-auto').classList.toggle('on', autoMode); }
function toggleSpeed() { speedMult = speedMult === 1 ? 2 : 1; document.getElementById('btn-spd').textContent = 'x' + speedMult; }
function toggleSound() { soundEnabled = !soundEnabled; document.getElementById('btn-snd').classList.toggle('on', soundEnabled); if (soundEnabled && battle) startMusic(); else stopMusic(); }
function renderSkillBar() {
  const u = battle.active, row = document.getElementById('skills-container'), lbl = document.getElementById('turn-owner');
  row.innerHTML = '';
  if (!u || u.side !== 'ally') { lbl.textContent = 'ХОД ПРОТИВНИКА...'; return; }
  lbl.textContent = 'ХОД: ' + u.h.name.toUpperCase();
  u.h.skills.forEach((sk, i) => {
    const locked = u.hs.stars < sk.reqStar, cd = u.cd.at(i) || 0;
    const btn = document.createElement('button'); btn.className = 'sk-btn'; btn.disabled = locked || cd > 0 || battle.busy;
    const cvs = document.createElement('canvas'); cvs.width = 38; cvs.height = 38; cvs.style.cssText = 'border-radius:8px;display:block;margin:0 auto';
    drawSkillBadge(cvs, sk, u.h.standColor);
    const sp = document.createElement('span'); sp.className = 'sk-lbl'; sp.textContent = locked ? (sk.reqStar + '★') : sk.name.split(' ').at(0);
    btn.append(cvs, sp);
    if (cd > 0) btn.innerHTML += '<div class="sk-cd">' + cd + '</div>';
    btn.onclick = () => { if (!battle.busy && !locked && cd === 0) runSkill(u, sk, i); };
    row.appendChild(btn);
  });
}

function runSkill(u, sk, idx) {
  battle.busy = true; u.cd.splice(idx, 1, sk.cd); u.standFx = 36;
  const foes = (u.side === 'ally' ? battle.enemies : battle.allies).filter(x => x.hp > 0);
  const mates = (u.side === 'ally' ? battle.allies : battle.enemies).filter(x => x.hp > 0);
  if (!foes.length) { battle.busy = false; return; }
  const target = foes.at(Math.min(battle.targetIdx, foes.length - 1)) || foes.at(0);
  u.ox = u.side === 'ally' ? 58 : -58;
  if (sk.fx === 'timestop') { battle.inv = 42; sfx('time'); } else if (sk.fx === 'explosion') { battle.shake = 16; sfx('boom'); } else { battle.shake = 8; sfx('punch'); }
  battle.anims.push({ fx: sk.fx || 'punch', sx: u.x, sy: u.y, tx: target.x, ty: target.y, col: u.h.standColor, life: 26, max: 26 });
  const mult = sk.mult * (1 + ((u.hs.skillLvls && u.hs.skillLvls.at(idx) ? u.hs.skillLvls.at(idx) : 1) - 1) * 0.12) * (1 + u.buff * 0.3);
  const dealHit = (t, m) => {
    if (!t || t.hp <= 0) return;
    let dmg = Math.max(12, Math.round(u.atk * m));
    const sup = CLASSES[u.h.cls].beats === t.h.cls;
    if (sup) dmg = Math.round(dmg * 1.25);
    t.hp = Math.max(0, t.hp - dmg); t.flash = 14; t.recoil = t.side === 'enemy' ? 28 : -28;
    const ko = t.hp <= 0;
    for (let p = 0; p < (ko ? 28 : 12); p++) {
      const a = Math.random() * 6.28, sp = 2 + Math.random() * (ko ? 6 : 4);
      battle.parts.push({ x: t.x, y: t.y - 12, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3, fy: t.y + 24, col: p % 2 === 0 ? '#ffd700' : u.h.standColor, life: 34 });
    }
    battle.fx.push({ x: t.x, y: t.y - 24, col: u.h.standColor, txt: '-' + dmg, tag: ko ? 'K.O.!' : (sup ? 'SUPER!' : 'ORA!'), life: 34 });
  };
  if (sk.type.includes('aoe') || sk.type === 'ger_ult') foes.forEach(f => dealHit(f, mult)); else dealHit(target, mult);
  if (sk.type.includes('stun')) target.stun = 1;
  if (sk.type.includes('heal')) mates.forEach(m => { const hAmt = Math.round(u.maxHp * 0.25); m.hp = Math.min(m.maxHp, m.hp + hAmt); battle.fx.push({ x: m.x, y: m.y - 26, col: '#76ff03', txt: '+' + hAmt, tag: 'HEAL', life: 32 }); });
  if (sk.type.includes('buff')) mates.forEach(m => { m.buff = 1; });
  setTimeout(() => {
    if (!battle) return;
    try { u.ox = 0; battle.active = null; battle.busy = false; battle.aiTick = 0; updateTurnQueue(); verifyBattleEnd(); }
    catch (e) { battle.active = null; battle.busy = false; }
  }, 440 / speedMult);
}

function verifyBattleEnd() {
  if (!battle) return;
  const enAlive = battle.enemies.filter(x => x.hp > 0), alAlive = battle.allies.filter(x => x.hp > 0);
  if (!alAlive.length) { exitBattle(); openMsg('ПОРАЖЕНИЕ', 'Усиль героев в Лавке ДНК или Капсулах.'); return; }
  if (!enAlive.length) {
    if (battle.wave + 1 < battle.stage.waves.length) { battle.wave++; setupWave(); }
    else {
      const st = battle.stage; state.coins += st.coins; state.arrows += st.arrows; gainXp(st.xp); state.quests.wins++;
      if (!battle.isTrial && st.id > state.cleared) state.cleared = st.id;
      if (st.isTower) state.tower++;
      if (st.isArena) state.cups += 35;
      sfx('win'); saveState(); refreshHeader(); exitBattle();
      const winMsg = () => openMsg('ПОБЕДА!', '+' + st.coins + '🪙 +' + st.arrows + '🏹 +' + st.xp + ' XP' + (st.isArena ? ' +35🏆' : ''));
      if (st.storyPost) playStory(st.storyPost, winMsg); else winMsg();
    }
  }
}

document.getElementById('arena-canvas').addEventListener('touchstart', e => {
  if (!battle) return;
  const r = e.target.getBoundingClientRect(), t = e.touches.item(0);
  battle.enemies.filter(x => x.hp > 0).forEach((en, idx) => { if (Math.hypot(t.clientX - r.left - en.x, t.clientY - r.top - en.y) < 52) battle.targetIdx = idx; });
});

function battleLoop() {
  if (!battle) return; tick += speedMult;
  if (battle.inv > 0) battle.inv--; if (battle.shake > 0) battle.shake *= 0.85;
  const cvs = document.getElementById('arena-canvas'), ctx = cvs.getContext('2d'), w = cvs.width, h = cvs.height;
  ctx.save();
  if (battle.shake > 0.5) ctx.translate((Math.random() - 0.5) * battle.shake, (Math.random() - 0.5) * battle.shake);
  drawArena25D(ctx, w, h, tick, battle.inv, battle.theme);
  const all = battle.allies.concat(battle.enemies).filter(x => x.hp > 0);
  if (!battle.active && !battle.busy && all.length) {
    all.forEach(u => { u.gauge += (u.spd / 100) * 1.6 * speedMult; });
    const ready = all.filter(u => u.gauge >= 100).sort((a, b) => b.gauge - a.gauge).at(0);
    if (ready) {
      ready.gauge = 0; ready.cd = ready.cd.map(c => Math.max(0, c - 1)); updateTurnQueue();
      if (ready.stun > 0) { ready.stun--; battle.fx.push({ x: ready.x, y: ready.y - 34, col: '#ffd700', txt: 'СТАН', tag: 'STUN', life: 28 }); }
      else { battle.active = ready; renderSkillBar(); }
    }
  }
  if (battle.active && !battle.busy && (battle.active.side === 'enemy' || autoMode)) {
    battle.aiTick += speedMult;
    if (battle.aiTick >= 24) {
      const u = battle.active, avail = Array.of(0, 1, 2, 3).filter(i => u.hs.stars >= u.h.skills.at(i).reqStar && u.cd.at(i) === 0);
      runSkill(u, u.h.skills.at(avail.at(-1) || 0), avail.at(-1) || 0);
    }
  }

  const drawSide = (list, enemy) => {
    const alive = list.filter(x => x.hp > 0);
    alive.forEach((u, i) => {
      if (u.recoil) u.recoil *= 0.8;
      if (u.flash > 0) u.flash--;
      if (u.standFx > 0) u.standFx--;
      const y = h * 0.52 + i * 54;
      const x = (enemy ? w * 0.74 : w * 0.26) + (i % 2 === 0 ? -12 : 12) * (enemy ? -1 : 1) + u.ox + u.recoil;
      u.x = x; u.y = y;
      if (enemy && alive.at(Math.min(battle.targetIdx, alive.length - 1)) === u) {
        ctx.strokeStyle = '#ff1744'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(x, y + 26, 30, 10, 0, 0, Math.PI * 2); ctx.stroke();
      }
      drawFighterSprite(ctx, u.h, x, y, 0.92, enemy, tick, u.standFx > 0 || battle.active === u, u.flash > 0);
      ctx.fillStyle = '#000'; ctx.fillRect(x - 26, y - 56, 52, 7);
      ctx.fillStyle = enemy ? '#ff1744' : '#76ff03'; ctx.fillRect(x - 24, y - 54, 48 * (u.hp / u.maxHp), 3.5);
    });
  };
  drawSide(battle.allies, false);
  drawSide(battle.enemies, true);

  for (let i = battle.parts.length - 1; i >= 0; i--) {
    const p = battle.parts.at(i);
    p.life--; p.vy += 0.35; p.x += p.vx; p.y += p.vy;
    if (p.y > p.fy) { p.y = p.fy; p.vy *= -0.5; }
    ctx.fillStyle = p.col; ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
    if (p.life <= 0) battle.parts.splice(i, 1);
  }
  battle.anims.forEach((a, i) => {
    a.life--; const p = 1 - a.life / a.max;
    ctx.strokeStyle = a.col; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(a.tx, a.ty - 14, 14 + p * 48, 0, Math.PI * 2); ctx.stroke();
    if (a.life <= 0) battle.anims.splice(i, 1);
  });
  battle.fx.forEach((f, i) => {
    f.life--; f.y -= 1.2;
    ctx.font = '900 16px sans-serif'; ctx.textAlign = 'center';
    ctx.strokeStyle = '#000'; ctx.lineWidth = 4; ctx.strokeText(f.tag + ' ' + f.txt, f.x, f.y);
    ctx.fillStyle = f.col; ctx.fillText(f.tag + ' ' + f.txt, f.x, f.y);
    if (f.life <= 0) battle.fx.splice(i, 1);
  });
  ctx.restore();
  rafId = requestAnimationFrame(battleLoop);

function playStory(lines, cb) {
  storyList = lines.slice(); storyDoneCb = cb;
  document.getElementById('story-modal').style.display = 'flex';
  advanceStory();
}
function advanceStory() {
  if (!storyList.length) {
    document.getElementById('story-modal').style.display = 'none';
    if (storyDoneCb) storyDoneCb();
    return;
  }
  const l = storyList.shift(), h = HERO_DB.find(x => x.id === l.hero) || HERO_DB.at(0);
  document.getElementById('story-name').textContent = l.name;
  document.getElementById('story-line').textContent = l.text;
  const c = document.getElementById('story-cvs'), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  drawFighterSprite(ctx, h, 38, 56, 0.95, false, 0, true, false);
}
function openMsg(t, b) { document.getElementById('msg-title').textContent = t; document.getElementById('msg-body').textContent = b; document.getElementById('msg-modal').style.display = 'flex'; }
function closeMsgModal() { document.getElementById('msg-modal').style.display = 'none'; }
}
loadState();
refreshHeader();
renderModes();

