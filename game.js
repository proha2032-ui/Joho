const SAVE_KEY = 'jojo_legends_4_save';
let state = { coins: 1200, arrows: 45, xp: 0, cleared: 0, squad: ['jotaro', 'kakyoin', 'giorno', 'polnareff'], heroes: {}, customImgs: {} };
let activeDetailId = null, autoBattle = false, battleSpeed = 1, battle = null, animId = null, tick = 0, pedestalAnim = null;
const loadedCustomImgs = {};

function defaultSave() {
  const heroes = {};
  HERO_DB.forEach(h => {
    heroes[h.id] = {
      unlocked: ['jotaro', 'kakyoin', 'giorno', 'polnareff'].includes(h.id),
      shards: h.id === 'jotaro' ? 12 : 4,
      lvl: 1, stars: 1,
      skillLvls: Array(4).fill(1)
    };
  });
  return { coins: 1200, arrows: 45, xp: 0, cleared: 0, squad: ['jotaro', 'kakyoin', 'giorno', 'polnareff'], heroes, customImgs: {} };
}

function loadSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY));
    state = Object.assign(defaultSave(), raw || {});
    if (!state.customImgs) state.customImgs = {};
    HERO_DB.forEach(h => {
      if (!state.heroes[h.id]) state.heroes[h.id] = defaultSave().heroes[h.id];
      if (!Array.isArray(state.heroes[h.id].skillLvls)) state.heroes[h.id].skillLvls = Array(4).fill(1);
      if (state.customImgs[h.id]) {
        const im = new Image();
        im.src = state.customImgs[h.id];
        loadedCustomImgs[h.id] = im;
      }
    });
  } catch (e) { state = defaultSave(); }
}

function saveGame() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
}

function getHeroStats(h, hs) {
  const starMult = 1 + (hs.stars - 1) * 0.28;
  const lvlMult = 1 + (hs.lvl - 1) * 0.14;
  const skBonus = 1 + ((hs.skillLvls[0] || 1) - 1) * 0.06;
  return {
    hp: Math.round(h.baseHp * starMult * lvlMult),
    atk: Math.round(h.baseAtk * starMult * lvlMult * skBonus),
    spd: h.speed + (hs.stars - 1) * 3
  };
}

function updateTopBar() {
  document.getElementById('res-coins').textContent = state.coins;
  document.getElementById('res-arrows').textContent = state.arrows;
  document.getElementById('res-xp').textContent = state.xp;
}


let activeModeView = 'hub';

function switchTab(tab, btn) {
  playSfx('click');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + tab).classList.add('active');
  if (tab === 'campaign') { activeModeView = 'hub'; renderCampaign(); }
  if (tab === 'heroes') renderHeroes();
  if (tab === 'gacha') renderGacha();
}

function openModeSub(view) {
  playSfx('click');
  activeModeView = view;
  renderCampaign();
}

function startTowerFloor() {
  const floor = (state.towerFloor || 1);
  const pool = HERO_DB;
  const count = Math.min(4, 2 + Math.floor(floor / 3));
  const enemies = Array(0);
  for (let i = 0; i < count; i++) {
    const h = pool[(floor * 3 + i * 5) % pool.length];
    enemies.push({ id: h.id, lvl: 1 + Math.floor(floor * 0.8), stars: Math.min(5, 1 + Math.floor(floor / 4)) });
  }
  const stage = {
    id: 900 + floor, isTower: true, floor: floor,
    title: 'Башня Реквиема: Этаж ' + floor,
    xp: 120 + floor * 35, coins: 200 + floor * 60, arrows: 6 + Math.floor(floor * 1.5),
    waves: [enemies]
  };
  startBattle(stage, true);
}

function renderCampaign() {
  const el = document.getElementById('campaign-list');
  el.innerHTML = '';
  const floor = state.towerFloor || 1;

  if (activeModeView === 'hub') {
    const t = document.createElement('div');
    t.className = 'sec-title';
    t.innerHTML = '<span>Выбор игрового режима</span><span>Этаж башни: ' + floor + '</span>';
    el.appendChild(t);

    const modes = [
      { id: 'story', hero: 'jotaro', title: '🗺️ СЮЖЕТНАЯ КАМПАНИЯ', desc: '7 глав от Колизея Рима до Любовного Поезда • Пройдено: ' + state.cleared + '/' + CHAPTERS.length, badge: 'ИСТОРИЯ', color: '#ffd700', fn: () => openModeSub('story') },
      { id: 'tower', hero: 'giorno', title: '🗼 БАШНЯ РЕКВИЕМА', desc: 'Бесконечный штурм этажей с растущей наградой • Текущий этаж: ' + floor, badge: 'ЭТАЖ ' + floor, color: '#e040fb', boss: true, fn: () => startTowerFloor() },
      { id: 'arena', hero: 'dio', title: '🏟️ АРЕНА КОЛИЗЕЯ (4 НА 4)', desc: 'Битвы против легендарных составов вселенной JoJo', badge: 'ТУРНИР', color: '#ff5252', fn: () => openModeSub('arena') },
      { id: 'trials', hero: 'joseph', title: '⚡ ИСПЫТАНИЯ ХАМОНА', desc: 'Ежедневный фарм монет, опыта и Стрел Реквиема для Гачи', badge: 'ФАРМ', color: '#00e676', fn: () => openModeSub('trials') }
    ];

    modes.forEach(m => {
      const hObj = HERO_DB.find(x => x.id === m.hero) || HERO_DB[0];
      const card = document.createElement('div');
      card.className = 'mode-banner' + (m.boss ? ' boss' : '');
      card.style.borderColor = m.color;
      card.onclick = m.fn;

      const prev = document.createElement('canvas');
      prev.className = 'mode-preview'; prev.width = 58; prev.height = 68;
      drawFullFighter(prev.getContext('2d'), hObj, 29, 44, 0.78, true, 0, true);

      const info = document.createElement('div');
      info.className = 'ch-info';
      info.innerHTML = '<h3 style="color:' + m.color + '">' + m.title + '</h3><p>' + m.desc + '</p>';

      const btn = document.createElement('button');
      btn.className = 'play-btn';
      btn.textContent = m.badge;

      card.append(prev, info, btn);
      el.appendChild(card);
    });
    return;
  }

  const backBar = document.createElement('div');
  backBar.className = 'sec-title';
  const backBtn = document.createElement('button');
  backBtn.className = 'hud-ctrl on';
  backBtn.textContent = '◀ Все режимы';
  backBtn.onclick = () => openModeSub('hub');
  const titleSpan = document.createElement('span');
  titleSpan.textContent = activeModeView === 'story' ? 'Сюжетная кампания' : (activeModeView === 'arena' ? 'Арена Колизея' : 'Испытания');
  backBar.append(backBtn, titleSpan);
  el.appendChild(backBar);

  const list = activeModeView === 'story' ? CHAPTERS : (activeModeView === 'arena' ? ARENA_TEAMS : TRIALS);
  list.forEach((ch, idx) => {
    const locked = activeModeView === 'story' && idx > state.cleared;
    const lastWave = ch.waves[ch.waves.length - 1];
    const bossId = lastWave[lastWave.length - 1].id;
    const bossHero = HERO_DB.find(x => x.id === bossId) || HERO_DB[0];

    const card = document.createElement('div');
    card.className = 'mode-banner' + (locked ? ' locked' : '') + (ch.boss ? ' boss' : '');

    const prev = document.createElement('canvas');
    prev.className = 'mode-preview'; prev.width = 58; prev.height = 68;
    drawFullFighter(prev.getContext('2d'), bossHero, 29, 44, 0.78, true, 0, true);

    const info = document.createElement('div');
    info.className = 'ch-info';
    info.innerHTML = '<h3>' + ch.title + '</h3><p>' + ch.desc + '</p><p style="color:#ffd700;margin-top:3px">+' + ch.coins + '🪙 +' + ch.arrows + '🏹</p>';

    const btn = document.createElement('button');
    btn.className = 'play-btn';
    btn.textContent = locked ? '🔒' : 'В БОЙ';
    btn.disabled = locked;
    btn.onclick = () => startBattle(ch, activeModeView !== 'story');

    card.append(prev, info, btn);
    el.appendChild(card);
  });
}

function renderHeroes() {
  const slotBar = document.getElementById('squad-slots');
  slotBar.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const id = state.squad[i];
    const h = HERO_DB.find(x => x.id === id);
    const div = document.createElement('div');
    div.className = 'squad-slot';
    if (h) {
      div.style.borderColor = RARITY[h.rarity].color;
      div.innerHTML = '<strong style="color:' + RARITY[h.rarity].color + '">' + h.name + '</strong><span style="font-size:9px;color:#ccc">' + h.stand + '</span>';
    } else {
      div.innerHTML = '<span style="color:#777">Слот ' + (i + 1) + '</span>';
    }
    div.onclick = () => { if (id) openHeroDetail(id); };
    slotBar.appendChild(div);
  }

  const grid = document.getElementById('hero-grid');
  grid.innerHTML = '';
  HERO_DB.forEach(h => {
    const hs = state.heroes[h.id];
    const inSquad = state.squad.includes(h.id);
    const req = hs.unlocked ? hs.stars * 12 : h.unlockShards;
    const pct = Math.min(100, Math.round((hs.shards / req) * 100));

    const card = document.createElement('div');
    card.className = 'tmnt-card' + (inSquad ? ' in-squad' : '') + (!hs.unlocked ? ' locked' : '');
    card.style.borderColor = inSquad ? '#00e676' : RARITY[h.rarity].color;

    const pWrap = document.createElement('div');
    pWrap.className = 'tmnt-portrait-wrap';

    if (state.customImgs[h.id]) {
      const img = document.createElement('img');
      img.src = state.let activeModeView = 'hub';

function switchTab(tab, btn) {
  playSfx('click');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + tab).classList.add('active');
  if (tab === 'campaign') { activeModeView = 'hub'; renderCampaign(); }
  if (tab === 'heroes') renderHeroes();
  if (tab === 'gacha') renderGacha();
}

function openModeSub(view) {
  playSfx('click');
  activeModeView = view;
  renderCampaign();
}

function startTowerFloor() {
  const floor = (state.towerFloor || 1);
  const pool = HERO_DB;
  const count = Math.min(4, 2 + Math.floor(floor / 3));
  const enemies = Array(0);
  for (let i = 0; i < count; i++) {
    const h = pool[(floor * 3 + i * 5) % pool.length];
    enemies.push({ id: h.id, lvl: 1 + Math.floor(floor * 0.8), stars: Math.min(5, 1 + Math.floor(floor / 4)) });
  }
  const stage = {
    id: 900 + floor, isTower: true, floor: floor,
    title: 'Башня Реквиема: Этаж ' + floor,
    xp: 120 + floor * 35, coins: 200 + floor * 60, arrows: 6 + Math.floor(floor * 1.5),
    waves: [enemies]
  };
  startBattle(stage, true);
}

function renderCampaign() {
  const el = document.getElementById('campaign-list');
  el.innerHTML = '';
  const floor = state.towerFloor || 1;

  if (activeModeView === 'hub') {
    const t = document.createElement('div');
    t.className = 'sec-title';
    t.innerHTML = '<span>Выбор игрового режима</span><span>Этаж башни: ' + floor + '</span>';
    el.appendChild(t);

    const modes = [
      { id: 'story', hero: 'jotaro', title: '🗺️ СЮЖЕТНАЯ КАМПАНИЯ', desc: '7 глав от Колизея Рима до Любовного Поезда • Пройдено: ' + state.cleared + '/' + CHAPTERS.length, badge: 'ИСТОРИЯ', color: '#ffd700', fn: () => openModeSub('story') },
      { id: 'tower', hero: 'giorno', title: '🗼 БАШНЯ РЕКВИЕМА', desc: 'Бесконечный штурм этажей с растущей наградой • Текущий этаж: ' + floor, badge: 'ЭТАЖ ' + floor, color: '#e040fb', boss: true, fn: () => startTowerFloor() },
      { id: 'arena', hero: 'dio', title: '🏟️ АРЕНА КОЛИЗЕЯ (4 НА 4)', desc: 'Битвы против легендарных составов вселенной JoJo', badge: 'ТУРНИР', color: '#ff5252', fn: () => openModeSub('arena') },
      { id: 'trials', hero: 'joseph', title: '⚡ ИСПЫТАНИЯ ХАМОНА', desc: 'Ежедневный фарм монет, опыта и Стрел Реквиема для Гачи', badge: 'ФАРМ', color: '#00e676', fn: () => openModeSub('trials') }
    ];

    modes.forEach(m => {
      const hObj = HERO_DB.find(x => x.id === m.hero) || HERO_DB[0];
      const card = document.createElement('div');
      card.className = 'mode-banner' + (m.boss ? ' boss' : '');
      card.style.borderColor = m.color;
      card.onclick = m.fn;

      const prev = document.createElement('canvas');
      prev.className = 'mode-preview'; prev.width = 58; prev.height = 68;
      drawFullFighter(prev.getContext('2d'), hObj, 29, 44, 0.78, true, 0, true);

      const info = document.createElement('div');
      info.className = 'ch-info';
      info.innerHTML = '<h3 style="color:' + m.color + '">' + m.title + '</h3><p>' + m.desc + '</p>';

      const btn = document.createElement('button');
      btn.className = 'play-btn';
      btn.textContent = m.badge;

      card.append(prev, info, btn);
      el.appendChild(card);
    });
    return;
  }

  // Кнопка возврата в меню режимов
  const backBar = document.createElement('div');
  backBar.className = 'sec-title';
  const backBtn = document.createElement('button');
  backBtn.className = 'hud-ctrl on';
  backBtn.textContent = '◀ Все режимы';
  backBtn.onclick = () => openModeSub('hub');
  const titleSpan = document.createElement('span');
  titleSpan.textContent = activeModeView === 'story' ? 'Сюжетная кампания' : (activeModeView === 'arena' ? 'Арена Колизея' : 'Испытания');
  backBar.append(backBtn, titleSpan);
  el.appendChild(backBar);

  const list = activeModeView === 'story' ? CHAPTERS : (activeModeView === 'arena' ? ARENA_TEAMS : TRIALS);
  list.forEach((ch, idx) => {
    const locked = activeModeView === 'story' && idx > state.cleared;
    const lastWave = ch.waves[ch.waves.length - 1];
    const bossId = lastWave[lastWave.length - 1].id;
    const bossHero = HERO_DB.find(x => x.id === bossId) || HERO_DB[0];

    const card = document.createElement('div');
    card.className = 'mode-banner' + (locked ? ' locked' : '') + (ch.boss ? ' boss' : '');

    const prev = document.createElement('canvas');
    prev.className = 'mode-preview'; prev.width = 58; prev.height = 68;
    drawFullFighter(prev.getContext('2d'), bossHero, 29, 44, 0.78, true, 0, true);

    const info = document.createElement('div');
    info.className = 'ch-info';
    info.innerHTML = '<h3>' + ch.title + '</h3><p>' + ch.desc + '</p><p style="color:#ffd700;margin-top:3px">+' + ch.coins + '🪙 +' + ch.arrows + '🏹</p>';

    const btn = document.createElement('button');
    btn.className = 'play-btn';
    btn.textContent = locked ? '🔒' : 'В БОЙ';
    btn.disabled = locked;
    btn.onclick = () => startBattle(ch, activeModeView !== 'story');

    card.append(prev, info, btn);
    el.appendChild(card);
  });
}
[h.id];
      pWrap.appendChild(img);
    } else {
      const cvs = document.createElement('canvas');
      cvs.width = 110; cvs.height = 105;
      drawFullFighter(cvs.getContext('2d'), h, 55, 68, 1.25, false, 0, true);
      pWrap.appendChild(cvs);
    }

    const lvlB = document.createElement('div');
    lvlB.className = 'tmnt-lvl-badge';
    lvlB.textContent = 'Ур.' + hs.lvl;

    const clsB = document.createElement('div');
    clsB.className = 'tmnt-cls-badge';
    clsB.style.background = CLASSES[h.cls].color;
    clsB.textContent = CLASSES[h.cls].name[0];

    const starsRow = document.createElement('div');
    starsRow.className = 'tmnt-stars-row';
    starsRow.textContent = '★'.repeat(hs.stars) + '☆'.repeat(5 - hs.stars);

    pWrap.append(lvlB, clsB, starsRow);

    const foot = document.createElement('div');
    foot.className = 'tmnt-card-foot';
    foot.innerHTML = '<div class="tmnt-card-name" style="color:' + RARITY[h.rarity].color + '">' + h.name + '</div>' +
      '<div class="shard-bar"><div class="shard-fill" style="width:' + pct + '%"></div><div class="shard-txt">' + hs.shards + '/' + req + '</div></div>';

    card.append(pWrap, foot);
    card.onclick = () => openHeroDetail(h.id);
    grid.appendChild(card);
  });
}

function openHeroDetail(id) {
  playSfx('click');
  activeDetailId = id;
  const h = HERO_DB.find(x => x.id === id);
  const hs = state.heroes[id];
  const st = getHeroStats(h, hs);
  const inSquad = state.squad.includes(id);
  const reqStar = hs.stars * 12;

  document.getElementById('hd-name').textContent = h.name + ' • ' + h.stand;
  document.getElementById('hd-name').style.color = RARITY[h.rarity].color;
  document.getElementById('hd-meta').innerHTML = RARITY[h.rarity].label + ' • ' + CLASSES[h.cls].name + '<br><span style="color:#ffd700">' + '★'.repeat(hs.stars) + '</span> • Ур.' + hs.lvl;

  // Запуск живой анимации бойца на пьедестале (как 3D в TMNT Legends)
  if (pedestalAnim) cancelAnimationFrame(pedestalAnim);
  const av = document.getElementById('hd-avatar');
  let pTick = 0;
  function animPedestal() {
    if (document.getElementById('hero-detail-modal').style.display !== 'flex') return;
    pTick++;
    const pCtx = av.getContext('2d');
    pCtx.clearRect(0, 0, av.width, av.height);
    // Светящийся диск пьедестала
    pCtx.strokeStyle = RARITY[h.rarity].color;
    pCtx.lineWidth = 2;
    pCtx.beginPath(); pCtx.ellipse(63, 126, 42, 11, 0, 0, Math.PI * 2); pCtx.stroke();
    drawFullFighter(pCtx, h, 63, 88, 1.32, false, pTick, true);
    pedestalAnim = requestAnimationFrame(animPedestal);
  }
  animPedestal();

  document.getElementById('hd-stats').innerHTML =
    '<div class="stat-box"><span>HP</span><strong>' + st.hp + '</strong></div>' +
    '<div class="stat-box"><span>АТАКА</span><strong>' + st.atk + '</strong></div>' +
    '<div class="stat-box"><span>СКОРОСТЬ</span><strong>' + st.spd + '</strong></div>';

  const actBox = document.getElementById('hd-actions');
  actBox.innerHTML = '';
  const mkBtn = (txt, bg, color, fn) => {
    const b = document.createElement('button');
    b.className = 'upg-btn'; b.textContent = txt; b.style.background = bg; b.style.color = color;
    b.onclick = fn; actBox.appendChild(b);
  };

  if (!hs.unlocked) {
    const canUnlock = hs.shards >= h.unlockShards;
    mkBtn('ОТКРЫТЬ (' + hs.shards + '/' + h.unlockShards + ')', canUnlock ? '#00e676' : '#444', '#000', () => unlockHero(id));
  } else {
    const canStar = hs.stars < 5 && hs.shards >= reqStar;
    mkBtn('УР.+1 (' + (hs.lvl * 120) + '🪙)', '#ffd700', '#000', () => lvlUpHero(id));
    mkBtn('ЗВЕЗДА (' + hs.shards + '/' + reqStar + ')', canStar ? '#e040fb' : '#333', '#fff', () => starUpHero(id));
    mkBtn(inSquad ? 'УБРАТЬ' : 'В ОТРЯД', inSquad ? '#ff5252' : '#00e5ff', '#000', () => toggleSquad(id));
  }
  mkBtn('📷 ФОТО', '#7e57c2', '#fff', () => document.getElementById('photo-picker').click());
  const skBox = document.getElementById('hd-skills');
  skBox.innerHTML = '<div class="skill-item passive"><div><strong style="color:#ffd700">ПАССИВКА: ' + h.passive.name + '</strong><div style="font-size:11px;color:#ddd">' + h.passive.desc + '</div></div><span>' + (hs.stars >= 2 ? 'АКТИВНА' : 'С 2★') + '</span></div>';
  h.skills.forEach((sk, i) => {
    const locked = hs.stars < sk.reqStar;
    const slvl = hs.skillLvls[i] || 1;
    const cost = slvl * 80;
    const item = document.createElement('div');
    item.className = 'skill-item' + (locked ? ' locked-sk' : '');

    const iconCvs = document.createElement('canvas');
    iconCvs.width = 36; iconCvs.height = 36;
    iconCvs.style.cssText = 'border-radius:8px;border:1px solid #ffd700;flex-shrink:0';
    if (typeof drawSkillArtIcon === 'function') drawSkillArtIcon(iconCvs, sk, h.standColor);

    const txtDiv = document.createElement('div');
    txtDiv.style.flex = '1';
    txtDiv.innerHTML = '<strong>' + sk.name + ' <span style="color:#ffd700">Ур.' + slvl + '</span></strong><div style="font-size:10px;color:#ccc">' + sk.desc + ' • КД ' + sk.cd + '</div>';

    item.append(iconCvs, txtDiv);
    if (locked) {
      const sp = document.createElement('span');
      sp.style.cssText = 'font-size:10px;color:#ff8a80';
      sp.textContent = 'С ' + sk.reqStar + '★';
      item.appendChild(sp);
    } else {
      const b = document.createElement('button');
      b.className = 'hud-ctrl on';
      b.textContent = '+' + cost + '🪙';
      b.onclick = () => upgSkill(id, i);
      item.appendChild(b);
    }
    skBox.appendChild(item);
  });
  document.getElementById('hero-detail-modal').style.display = 'flex';
}

function handleHeroPhotoUpload(e) {
  const file = e.target.files[0];
  if (!file || !activeDetailId) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 140; c.height = 140;
      c.getContext('2d').drawImage(img, 0, 0, 140, 140);
      const dataUrl = c.toDataURL('image/jpeg', 0.82);
      state.customImgs[activeDetailId] = dataUrl;
      loadedCustomImgs[activeDetailId] = img;
      saveGame();
      openHeroDetail(activeDetailId);
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function closeHeroDetail() {
  if (pedestalAnim) cancelAnimationFrame(pedestalAnim);
  document.getElementById('hero-detail-modal').style.display = 'none';
  renderHeroes();
}
function unlockHero(id) {
  const h = HERO_DB.find(x => x.id === id); const hs = state.heroes[id];
  if (hs.shards < h.unlockShards) return;
  hs.shards -= h.unlockShards; hs.unlocked = true;
  if (state.squad.length < 4) state.squad.push(id);
  playSfx('gacha'); saveGame(); openHeroDetail(id);
}
function lvlUpHero(id) {
  const hs = state.heroes[id]; const cost = hs.lvl * 120;
  if (state.coins < cost) return;
  state.coins -= cost; hs.lvl++; playSfx('heal'); saveGame(); updateTopBar(); openHeroDetail(id);
}
function starUpHero(id) {
  const hs = state.heroes[id]; const req = hs.stars * 12;
  if (hs.stars >= 5 || hs.shards < req) return;
  hs.shards -= req; hs.stars++; playSfx('gacha'); saveGame(); openHeroDetail(id);
}
function upgSkill(id, idx) {
  const hs = state.heroes[id]; const cost = (hs.skillLvls[idx] || 1) * 80;
  if (state.coins < cost) return;
  state.coins -= cost; hs.skillLvls[idx] = (hs.skillLvls[idx] || 1) + 1;
  playSfx('heal'); saveGame(); updateTopBar(); openHeroDetail(id);
}
function toggleSquad(id) {
  const idx = state.squad.indexOf(id);
  if (idx >= 0) { if (state.squad.length > 1) state.squad.splice(idx, 1); }
  else if (state.squad.length < 4) state.squad.push(id);
  playSfx('click'); saveGame(); openHeroDetail(id);
}

function renderGacha() {
  const el = document.getElementById('gacha-list');
  el.innerHTML = '<div class="sec-title"><span>Витрина капсул и Стрел Реквиема</span></div>';
  GACHA_PACKS.forEach(p => {
    const icon = p.costType === 'coins' ? '🪙' : '🏹';
    const card = document.createElement('div');
    card.className = 'pack-showcase' + (p.guaranteedLegend ? ' legendary' : '');

    const art = document.createElement('canvas');
    art.className = 'pack-art'; art.width = 74; art.height = 94;
    if (typeof drawBoosterPackArt === 'function') drawBoosterPackArt(art, p);

    const body = document.createElement('div');
    body.className = 'pack-body';
    body.innerHTML = '<h3>' + p.title + '</h3><p>' + p.desc + '</p>';

    const btn = document.createElement('button');
    btn.className = 'pull-btn';
    btn.style.cssText = 'background:linear-gradient(180deg,#ffe082,#ff8f00);color:#000';
    btn.textContent = 'КУПИТЬ ПАК (' + p.cost + icon + ')';
    btn.onclick = () => openPack(p.id);

    body.appendChild(btn);
    card.append(art, body);
    el.appendChild(card);
  });
}
function openPack(packId) {
  const p = GACHA_PACKS.find(x => x.id === packId);
  const cur = p.costType === 'coins' ? state.coins : state.arrows;
  if (!p || cur < p.cost) return showModal('Не хватает ресурсов', 'Пройди главы кампании или фарм-испытания, чтобы накопить на пак.');
  if (p.costType === 'coins') state.coins -= p.cost; else state.arrows -= p.cost;

  const legends = HERO_DB.filter(h => h.rarity === 'LEGEND');
  const drops = Array(0);
  for (let i = 0; i < p.cardsCount; i++) {
    let pool = HERO_DB;
    if (p.guaranteedLegend && i === p.cardsCount - 1) pool = legends;
    else if (Math.random() < p.minLegendChance) pool = legends;
    const h = pool[Math.floor(Math.random() * pool.length)];
    const shards = h.rarity === 'LEGEND' ? 6 : (h.rarity === 'EPIC' ? 5 : 4);
    state.heroes[h.id].shards += shards;
    drops.push({ h, shards });
  }
  saveGame(); updateTopBar(); renderGacha();

  const overlay = document.getElementById('gacha-overlay');
  const grid = document.getElementById('loot-grid');
  const animBox = document.getElementById('gacha-anim-stage');
  grid.innerHTML = '';
  grid.style.display = 'none';
  animBox.style.display = 'flex';
  overlay.style.display = 'flex';
  playSfx('timestop');

  setTimeout(() => {
    playSfx('gacha');
    animBox.style.display = 'none';
    grid.style.display = 'grid';
    drops.forEach((d, i) => {
      const item = document.createElement('div');
      item.className = 'loot-card ' + RARITY[d.h.rarity].cls;
      item.style.animationDelay = (i * 0.08) + 's';
      item.innerHTML = '<div style="font-size:9px;color:' + RARITY[d.h.rarity].color + ';font-weight:900">' + RARITY[d.h.rarity].label + '</div>' +
        '<div style="font-size:13px;font-weight:900;margin:4px 0">' + d.h.name + '</div>' +
        '<div style="font-size:10px;color:#ccc">' + d.h.stand + '</div>' +
        '<div style="font-size:12px;color:#ffd700;font-weight:bold;margin-top:4px">+' + d.shards + ' осколков</div>';
      grid.appendChild(item);
    });
  }, 850);
}

function closeGacha() {
  document.getElementById('gacha-overlay').style.display = 'none';
}
function startBattle(stage, isTrial) {
  playSfx('click');
  startJoJoMusic();
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('battle-screen').classList.add('active');
  const canvas = document.getElementById('battle-canvas');
  canvas.width = canvas.clientWidth || window.innerWidth;
  canvas.height = canvas.clientHeight || (window.innerHeight - 160);
  battle = {
    stage, isTrial, wave: 0, allies: Array(0), enemies: Array(0),
    active: null, targetIdx: 0, fx: Array(0), shake: 0, timeInvert: 0, busy: false, aiTimer: 0
  };
  loadWave();
  if (animId) cancelAnimationFrame(animId);
  loopBattle();
}
function loadWave() {
  const w = battle.stage.waves[battle.wave];
  const allyIds = state.squad.length ? state.squad : ['jotaro'];
  battle.allies = allyIds.map(id => {
    const h = HERO_DB.find(x => x.id === id);
    const hs = state.heroes[id];
    const st = getHeroStats(h, hs);
    return { side: 'ally', h, hs, hp: st.hp, maxHp: st.hp, atk: st.atk, spd: st.spd, shield: 0, stun: 0, poison: 0, buff: 0, cd: Array(4).fill(0), gauge: 0, ox: 0, standFx: 0, drawX: 100, drawY: 200 };
  });
  battle.enemies = w.map(e => {
    const h = HERO_DB.find(x => x.id === e.id);
    const st = getHeroStats(h, { lvl: e.lvl, stars: e.stars, skillLvls: Array(4).fill(1) });
    return { side: 'enemy', h, hs: { stars: e.stars }, hp: st.hp, maxHp: st.hp, atk: st.atk, spd: st.spd, shield: 0, stun: 0, poison: 0, buff: 0, cd: Array(4).fill(0), gauge: 0, ox: 0, standFx: 0, drawX: 250, drawY: 200 };
  });
  battle.targetIdx = 0; battle.active = null; battle.busy = false;
  document.getElementById('battle-wave-lbl').textContent = 'Волна ' + (battle.wave + 1) + '/' + battle.stage.waves.length;
}

function toggleAuto() { autoBattle = !autoBattle; document.getElementById('btn-auto').classList.toggle('on', autoBattle); }
function toggleSpeed() { battleSpeed = battleSpeed === 1 ? 2 : 1; document.getElementById('btn-speed').textContent = 'x' + battleSpeed; }
function toggleSound() {
  soundEnabled = !soundEnabled;
  document.getElementById('btn-sound').classList.toggle('on', soundEnabled);
  if (soundEnabled && battle) startJoJoMusic(); else stopJoJoMusic();
}
function retreatBattle() {
  stopJoJoMusic();
  if (animId) cancelAnimationFrame(animId);
  battle = null;
  switchTab('campaign', document.querySelector('.nav-btn'));
}
function spawnFx(x, y, color, txt) { battle.fx.push({ x, y, color, txt, life: 36 }); }

function useSkill(skIdx) {
  const u = battle.active;
  if (!u || u.side !== 'ally' || battle.busy || u.cd[skIdx] > 0) return;
  const sk = u.h.skills[skIdx];
  if (u.hs.stars < sk.reqStar) return;
  document.getElementById('skill-tooltip').style.display = 'none';
  executeSkill(u, sk, skIdx);
}

function executeSkill(u, sk, skIdx) {
  battle.busy = true;
  u.cd[skIdx] = sk.cd;
  u.standFx = 38;
  u.ox = u.side === 'ally' ? 38 : -38;
  const foes = (u.side === 'ally' ? battle.enemies : battle.allies).filter(x => x.hp > 0);
  const mates = (u.side === 'ally' ? battle.allies : battle.enemies).filter(x => x.hp > 0);
  if (!foes.length) return;
  const mainTarget = foes[Math.min(battle.targetIdx, foes.length - 1)] || foes[0];

  if (sk.fx === 'timestop') { battle.timeInvert = 48; playSfx('timestop'); }
  else if (sk.fx === 'explosion') { battle.shake = 14; playSfx('explosion'); }
  else if (sk.type.includes('heal') || sk.type.includes('shield')) { playSfx('heal'); }
  else { battle.shake = 7; playSfx('punch'); }

  const mult = sk.mult * (1 + ((u.hs.skillLvls && u.hs.skillLvls[skIdx] ? u.hs.skillLvls[skIdx] : 1) - 1) * 0.12) * (1 + u.buff * 0.35);
  const hit = (t, m) => {
    if (!t || t.hp <= 0) return;
    let dmg = Math.max(10, Math.round(u.atk * m));
    if (CLASSES[u.h.cls].beats === t.h.cls) dmg = Math.round(dmg * 1.25);
    const absorbed = Math.min(t.shield, dmg);
    t.shield -= absorbed;
    t.hp = Math.max(0, t.hp - (dmg - absorbed));
    if (u.h.id === 'dio') u.hp = Math.min(u.maxHp, u.hp + Math.round(dmg * 0.15));
    spawnFx(t.drawX, t.drawY - 22, u.h.standColor, '-' + dmg);
  };
  if (sk.type === 'single' || sk.type === 'single_haste') hit(mainTarget, mult);
  else if (sk.type === 'stun') { hit(mainTarget, mult); mainTarget.stun = 1; }
  else if (sk.type === 'aoe' || sk.type === 'aoe_heal' || sk.type === 'aoe_shield' || sk.type === 'aoe_buff') foes.forEach(f => hit(f, mult));
  else if (sk.type === 'aoe_stun' || sk.type === 'ger_ult') foes.forEach(f => { hit(f, mult); f.stun = 1; });
  else if (sk.type === 'poison') { hit(mainTarget, mult); mainTarget.poison = 3; }
  else if (sk.type === 'aoe_poison') foes.forEach(f => { hit(f, mult); f.poison = 3; });

  if (sk.type.includes('heal')) mates.forEach(m => { const hAmt = Math.round(u.maxHp * 0.25); m.hp = Math.min(m.maxHp, m.hp + hAmt); spawnFx(m.drawX, m.drawY - 28, '#00e676', '+' + hAmt); });
  if (sk.type.includes('shield')) mates.forEach(m => { m.shield += Math.round(u.maxHp * 0.22); });
  if (sk.type.includes('buff')) mates.forEach(m => { m.buff = Math.min(2, m.buff + 1); });

  setTimeout(() => {
    if (!battle) return;
    u.ox = 0; battle.active = null; battle.busy = false; battle.aiTimer = 0;
    checkBattleState();
  }, 420 / battleSpeed);
}

function checkBattleState() {
  const aliveEnemies = battle.enemies.filter(e => e.hp > 0);
  const aliveAllies = battle.allies.filter(a => a.hp > 0);
  if (!aliveAllies.length) {
    stopJoJoMusic(); cancelAnimationFrame(animId);
    showModal('ПОРАЖЕНИЕ', 'Прокачай героев в гаче или усиль навыки в окне бойца.');
    return;
  }
  if (!aliveEnemies.length) {
    if (battle.wave + 1 < battle.stage.waves.length) {
      battle.wave++; loadWave();
    } else {
      stopJoJoMusic(); cancelAnimationFrame(animId);
      state.coins += battle.stage.coins; state.arrows += battle.stage.arrows; state.xp += battle.stage.xp;
      if (battle.stage.isTower) state.towerFloor = (state.towerFloor || 1) + 1;
      if (!battle.isTrial && battle.stage.id > state.cleared) state.cleared = battle.stage.id;
      playSfx('gacha'); saveGame(); updateTopBar();
      showModal('ПОБЕДА!', '+' + battle.stage.coins + ' 🪙  +' + battle.stage.arrows + ' 🏹  +' + battle.stage.xp + ' ✨');
    }
  }
}

function renderSkillPanel() {
  const u = battle.active;
  const row = document.getElementById('skills-row');
  const lbl = document.getElementById('active-turn-lbl');
  const tip = document.getElementById('skill-tooltip');
  tip.style.display = 'none';
  row.innerHTML = '';
  if (!u || u.side !== 'ally') { lbl.textContent = 'Ход противника...'; return; }
  lbl.innerHTML = '<span>Ход: <strong style="color:#fff">' + u.h.name + '</strong></span><span style="font-size:10px;color:#bbb">Зажми иконку = описание</span>';

  u.h.skills.forEach((sk, i) => {
    const locked = u.hs.stars < sk.reqStar;
    const cd = u.cd[i] || 0;
    const btn = document.createElement('button');
    btn.className = 'skill-btn';
    btn.disabled = locked || cd > 0 || battle.busy;

    const cvs = document.createElement('canvas');
    cvs.width = 38; cvs.height = 38;
    cvs.style.cssText = 'border-radius:8px;border:1px solid #ffd700;display:block;margin:0 auto';
    btn.appendChild(cvs);
    if (typeof drawSkillArtIcon === 'function') drawSkillArtIcon(cvs, sk, u.h.standColor);

    const nm = document.createElement('span');
    nm.className = 'sk-name';
    nm.style.marginTop = '4px';
    nm.textContent = locked ? (sk.reqStar + '★') : sk.name.split(' ')[0];
    btn.appendChild(nm);

    if (cd > 0) {
      const badge = document.createElement('div');
      badge.className = 'cd-badge';
      badge.textContent = cd;
      btn.appendChild(badge);
    }

    let holdTimer = null, didHold = false;
    btn.addEventListener('touchstart', () => {
      didHold = false;
      holdTimer = setTimeout(() => {
        didHold = true;
        tip.innerHTML = '<strong style="color:#ffd700">' + sk.name + '</strong> (КД: ' + sk.cd + ' ход.)<br>' + sk.desc + (locked ? ' • Требуется ' + sk.reqStar + '★' : '');
        tip.style.display = 'block';
      }, 240);
    });
    btn.addEventListener('touchend', e => {
      clearTimeout(holdTimer);
      if (didHold) { e.preventDefault(); tip.style.display = 'none'; }
    });
    btn.onclick = () => { if (!didHold) useSkill(i); };
    row.appendChild(btn);
  });
}
document.getElementById('battle-canvas').addEventListener('touchstart', e => {
  if (!battle) return;
  const rect = e.target.getBoundingClientRect();
  const tx = e.touches[0].clientX - rect.left, ty = e.touches[0].clientY - rect.top;
  const alive = battle.enemies.filter(x => x.hp > 0);
  alive.forEach((en, idx) => {
    if (Math.hypot(tx - en.drawX, ty - en.drawY) < 46) battle.targetIdx = idx;
  });
});

function loopBattle() {
  if (!battle) return;
  tick += battleSpeed;
  if (battle.timeInvert > 0) battle.timeInvert--;
  if (battle.shake > 0) battle.shake *= 0.85;

  const canvas = document.getElementById('battle-canvas');
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;

  ctx.save();
  if (battle.shake > 0.5) ctx.translate((Math.random() - 0.5) * battle.shake, (Math.random() - 0.5) * battle.shake);
  drawEpicArena(ctx, w, h, tick, battle.timeInvert);

  const all = [...battle.allies, ...battle.enemies].filter(x => x.hp > 0);
  if (!battle.active && !battle.busy && all.length) {
    all.forEach(u => { u.gauge += (u.spd / 100) * 1.4 * battleSpeed; });
    const ready = all.filter(u => u.gauge >= 100).sort((a, b) => b.gauge - a.gauge)[0];
    if (ready) {
      ready.gauge = 0;
      ready.cd = ready.cd.map(c => Math.max(0, c - 1));
      if (ready.poison > 0) { const pd = Math.round(ready.maxHp * 0.08); ready.hp = Math.max(1, ready.hp - pd); ready.poison--; spawnFx(ready.drawX, ready.drawY - 30, '#aa00ff', '-' + pd); }
      if (ready.stun > 0) { ready.stun--; spawnFx(ready.drawX, ready.drawY - 42, '#ffd700', 'СТАН'); }
      else { battle.active = ready; renderSkillPanel(); }
    }
  }

  if (battle.active && !battle.busy) {
    if (battle.active.side === 'enemy' || autoBattle) {
      battle.aiTimer += battleSpeed;
      if (battle.aiTimer >= 26) {
        const u = battle.active;
        const avail = [0, 1, 2, 3].filter(i => u.hs.stars >= u.h.skills[i].reqStar && u.cd[i] === 0);
        const pick = avail[avail.length - 1] || 0;
        executeSkill(u, u.h.skills[pick], pick);
      }
    }
  }

  const drawGroup = (list, isEnemy) => {
    const alive = list.filter(x => x.hp > 0);
    alive.forEach((u, i) => {
      const y = h * 0.54 + i * 56;
      const stagger = (i % 2 === 0 ? -15 : 15) * (isEnemy ? -1 : 1);
      const x = (isEnemy ? w * 0.74 : w * 0.26) + stagger + u.ox;
      u.drawX = x; u.drawY = y;
      if (u.standFx > 0) u.standFx--;
      drawFullFighter(ctx, u.h, x, y, 0.88, isEnemy, tick, u.standFx > 0 || battle.active === u);
      if (isEnemy && i === Math.min(battle.targetIdx, alive.length - 1)) {
        ctx.strokeStyle = '#ff1744'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(x, y + 36, 26, 8, 0, 0, Math.PI * 2); ctx.stroke();
      }
      if (battle.active === u) {
        ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(x, y + 36, 26, 8, 0, 0, Math.PI * 2); ctx.stroke();
      }
      if (typeof drawStatusBadges === 'function') drawStatusBadges(ctx, u, x, y - 68);
      ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fillRect(x - 24, y - 56, 48, 5);
      ctx.fillStyle = isEnemy ? '#ff1744' : '#00e676'; ctx.fillRect(x - 24, y - 56, 48 * (u.hp / u.maxHp), 5);
    });
  };
  drawGroup(battle.allies, false);
  drawGroup(battle.enemies, true);

  battle.fx.forEach((f, idx) => {
    f.life--; f.y -= 1.2;
    if (typeof drawHitImpact === 'function') drawHitImpact(ctx, f);
    if (f.life <= 0) battle.fx.splice(idx, 1);
  });
  ctx.restore();
  animId = requestAnimationFrame(loopBattle);
}

function showModal(title, text) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-text').textContent = text;
  document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
  document.getElementById('battle-screen').classList.remove('active');
  switchTab('campaign', document.querySelector('.nav-btn'));
}

loadSave();
updateTopBar();
renderCampaign();
if (typeof initLobbyParticles === 'function') initLobbyParticles();
