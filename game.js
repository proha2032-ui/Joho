const SAVE_KEY = 'jojo_legends_10_save';
let state = {
  coins: 450, arrows: 15, xp: 0, cleared: 0, towerFloor: 1,
  squad: Array.of('kakyoin', 'polnareff', 'joseph', 'avdol'),
  heroes: {}, customImgs: {},
  quests: { wins: 0, packs: 0, upgs: 0, claimed: {} },
  freeChestTime: 0
};
let activeDetailId = null, autoBattle = false, battleSpeed = 1, battle = null, animId = null, tick = 0, pedestalAnim = null, activeModeView = 'hub';
let storyQueue = new Array(), storyCallback = null;

function defaultSave() {
  const heroes = {};
  (window.HERO_DB || new Array()).forEach(h => {
    const rar = RARITY[h.rarity] || RARITY.COMMON;
    const starter = Array.of('kakyoin', 'polnareff', 'joseph', 'avdol').includes(h.id);
    heroes[h.id] = {
      unlocked: starter,
      shards: starter ? 0 : (h.id === 'okuyasu' ? 6 : 2),
      lvl: 1, stars: rar.startStar, skillLvls: Array.of(1, 1, 1, 1)
    };
  });
  return {
    coins: 450, arrows: 15, xp: 0, cleared: 0, towerFloor: 1,
    squad: Array.of('kakyoin', 'polnareff', 'joseph', 'avdol'),
    heroes, customImgs: {},
    quests: { wins: 0, packs: 0, upgs: 0, claimed: {} },
    freeChestTime: 0
  };
}

function loadSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY)) || JSON.parse(localStorage.getItem('jojo_legends_9_save'));
    state = Object.assign(defaultSave(), raw || {});
    if (!state.customImgs) state.customImgs = {};
    if (!state.quests) state.quests = { wins: 0, packs: 0, upgs: 0, claimed: {} };
    HERO_DB.forEach(h => {
      if (!state.heroes[h.id]) state.heroes[h.id] = defaultSave().heroes[h.id];
      if (!Array.isArray(state.heroes[h.id].skillLvls)) state.heroes[h.id].skillLvls = Array.of(1, 1, 1, 1);
    });
  } catch (e) { state = defaultSave(); }
}

function saveGame() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
}

function safeDrawFighter(ctx, hero, x, y, scale, flip, t, stand) {
  try {
    if (typeof drawFullFighter === 'function') drawFullFighter(ctx, hero, x, y, scale, flip, t, stand);
  } catch (e) {}
}
function getSquadSynergy() {
  const sq = state.squad || new Array();
  const countIn = ids => sq.filter(id => ids.includes(id)).length;
  if (countIn(Array.of('jotaro', 'kakyoin', 'polnareff', 'joseph', 'avdol', 'iggy')) >= 3) {
    return { name: 'Крестоносцы Звёздной Пыли', desc: '+15% HP и Атаки отряду', hpMult: 1.15, atkMult: 1.15, spdAdd: 4 };
  }
  if (countIn(Array.of('giorno', 'bruno', 'mista', 'fugo', 'polnareff')) >= 3) {
    return { name: 'Банда Пассионе', desc: '+18% Атаки и +8 Скорости', hpMult: 1.08, atkMult: 1.18, spdAdd: 8 };
  }
  if (countIn(Array.of('josuke', 'okuyasu', 'jotaro', 'joseph')) >= 3) {
    return { name: 'Защитники Морио', desc: '+18% HP и +12% Атаки', hpMult: 1.18, atkMult: 1.12, spdAdd: 4 };
  }
  if (countIn(Array.of('dio', 'kira', 'diavolo', 'pucci', 'valentine', 'tooru')) >= 3) {
    return { name: 'Злодеи Вселенной', desc: '+22% Атаки всем врагам мира', hpMult: 1.1, atkMult: 1.22, spdAdd: 5 };
  }
  if (countIn(Array.of('gyro', 'johnny', 'valentine')) >= 2) {
    return { name: 'Золотое Вращение SBR', desc: '+15% Атаки и +10 Скорости', hpMult: 1.1, atkMult: 1.15, spdAdd: 10 };
  }
  return null;
}

function playStory(lines, cb) {
  if (!lines || !lines.length) { if (cb) cb(); return; }
  storyQueue = lines.slice();
  storyCallback = cb;
  document.getElementById('story-overlay').style.display = 'flex';
  nextStoryLine();
}

function nextStoryLine() {
  if (!storyQueue.length) {
    document.getElementById('story-overlay').style.display = 'none';
    if (storyCallback) { const fn = storyCallback; storyCallback = null; fn(); }
    return;
  }
  playSfx('click');
  const line = storyQueue.shift();
  const hObj = HERO_DB.find(x => x.id === line.hero) || HERO_DB.at(0);
  document.getElementById('story-speaker').textContent = line.name;
  document.getElementById('story-text').textContent = line.text;
  const pCvs = document.getElementById('story-portrait');
  const pCtx = pCvs.getContext('2d');
  pCtx.clearRect(0, 0, pCvs.width, pCvs.height);
  safeDrawFighter(pCtx, hObj, 38, 60, 0.98, false, 0, true);
}

function getHeroStats(h, hs) {
  const starMult = 1 + (hs.stars - 1) * 0.26;
  const lvlMult = 1 + (hs.lvl - 1) * 0.13;
  const skBonus = 1 + ((hs.skillLvls.at(0) || 1) - 1) * 0.06;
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

function switchTab(tab, btn) {
  playSfx('click');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + tab).classList.add('active');
  if (tab === 'campaign') { activeModeView = 'hub'; renderCampaign(); }
  if (tab === 'heroes') renderHeroes();
  if (tab === 'quests') renderQuests();
  if (tab === 'gacha') renderGacha();
}
function openModeSub(view) {
  playSfx('click');
  activeModeView = view;
  renderCampaign();
}

function instantRaid(ch) {
  const cost = 60;
  if (state.coins < cost) return showModal('Нужно 60🪙', 'Для мгновенного рейда требуется 60 монет на припасы.');
  state.coins += (ch.coins - cost);
  state.arrows += ch.arrows;
  state.xp += ch.xp;
  state.quests.wins = (state.quests.wins || 0) + 1;
  playSfx('gacha');
  saveGame(); updateTopBar();
  showModal('⚡ РЕЙД ЗАВЕРШЁН!', 'Чистая прибыль: +' + (ch.coins - cost) + ' 🪙  +' + ch.arrows + ' 🏹  +' + ch.xp + ' ✨');
}

function startTowerFloor() {
  const floor = (state.towerFloor || 1);
  const count = Math.min(4, 2 + Math.floor(floor / 3));
  const enemies = new Array();
  for (let i = 0; i < count; i++) {
    const h = HERO_DB.at((floor * 3 + i * 5) % HERO_DB.length);
    enemies.push({ id: h.id, lvl: 1 + Math.floor(floor * 0.8), stars: Math.min(5, 1 + Math.floor(floor / 3)) });
  }
  const stage = {
    id: 900 + floor, isTower: true, floor: floor, arenaTheme: 'rome',
    title: 'Башня Реквиема: Этаж ' + floor,
    xp: 80 + floor * 25, coins: 120 + floor * 40, arrows: 3 + Math.floor(floor * 1.1),
    waves: Array.of(enemies)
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
    t.innerHTML = '<span>Выбор режима</span><span>Этаж башни: ' + floor + '</span>';
    el.appendChild(t);

    const modes = Array.of(
      { hero: 'jotaro', title: '🗺️ СЮЖЕТНАЯ САГА JOJO', desc: 'Диалоги из манги и 7 глав от Каира до Steel Ball Run • ' + state.cleared + '/' + CHAPTERS.length, badge: 'СЮЖЕТ', color: '#ffd700', fn: () => openModeSub('story') },
      { hero: 'giorno', title: '🗼 БАШНЯ РЕКВИЕМА', desc: 'Бесконечные этажи с растущей наградой • Этаж ' + floor, badge: 'ЭТАЖ ' + floor, color: '#e040fb', boss: true, fn: () => startTowerFloor() },
      { hero: 'dio', title: '🏟️ АРЕНА КОЛИЗЕЯ (4 НА 4)', desc: 'Битвы против легендарных составов вселенной JoJo', badge: 'ТУРНИР', color: '#ff5252', fn: () => openModeSub('arena') },
      { hero: 'joseph', title: '⚡ ИСПЫТАНИЯ ХАМОНА', desc: 'Добыча монет и Стрел для Гачи', badge: 'ФАРМ', color: '#00e676', fn: () => openModeSub('trials') }
    );

    modes.forEach(m => {
      const hObj = HERO_DB.find(x => x.id === m.hero) || HERO_DB.at(0);
      const card = document.createElement('div');
      card.className = 'mode-banner' + (m.boss ? ' boss' : '');
      card.style.borderColor = m.color;
      card.onclick = m.fn;

      const prev = document.createElement('canvas');
      prev.className = 'mode-preview'; prev.width = 58; prev.height = 68;
      safeDrawFighter(prev.getContext('2d'), hObj, 29, 44, 0.78, true, 0, true);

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
  titleSpan.textContent = activeModeView === 'story' ? 'Сюжетная сага' : (activeModeView === 'arena' ? 'Арена Колизея' : 'Испытания');
  backBar.append(backBtn, titleSpan);
  el.appendChild(backBar);

  const list = activeModeView === 'story' ? CHAPTERS : (activeModeView === 'arena' ? ARENA_TEAMS : TRIALS);
  list.forEach((ch, idx) => {
    const locked = activeModeView === 'story' && idx > state.cleared;
    const canRaid = (activeModeView === 'story' && idx < state.cleared) || activeModeView === 'trials';
    const lastWave = ch.waves.at(-1);
    const bossId = lastWave.at(-1).id;
    const bossHero = HERO_DB.find(x => x.id === bossId) || HERO_DB.at(0);

    const card = document.createElement('div');
    card.className = 'mode-banner' + (locked ? ' locked' : '') + (ch.boss ? ' boss' : '');

    const prev = document.createElement('canvas');
    prev.className = 'mode-preview'; prev.width = 58; prev.height = 68;
    safeDrawFighter(prev.getContext('2d'), bossHero, 29, 44, 0.78, true, 0, true);

    const info = document.createElement('div');
    info.className = 'ch-info';
    info.innerHTML = '<h3>' + ch.title + '</h3><p>' + ch.desc + '</p><p style="color:#ffd700;margin-top:3px">+' + ch.coins + '🪙 +' + ch.arrows + '🏹</p>';

    card.append(prev, info);

    if (canRaid) {
      const rBtn = document.createElement('button');
      rBtn.className = 'raid-btn';
      rBtn.textContent = '⚡ РЕЙД';
      rBtn.onclick = () => instantRaid(ch);
      card.appendChild(rBtn);
    }

    const btn = document.createElement('button');
    btn.className = 'play-btn';
    btn.textContent = locked ? '🔒' : 'В БОЙ';
    btn.disabled = locked;
    btn.onclick = () => {
      if (ch.storyPre) playStory(ch.storyPre, () => startBattle(ch, activeModeView !== 'story'));
      else startBattle(ch, activeModeView !== 'story');
    };
    card.appendChild(btn);
    el.appendChild(card);
  });
}
function renderQuests() {
  const el = document.getElementById('quests-list');
  el.innerHTML = '<div class="sec-title"><span>Фонд Спидвагона и Миссии</span></div>';

  const now = Date.now();
  const waitMs = Math.max(0, (state.freeChestTime || 0) - now);
  const minsLeft = Math.ceil(waitMs / 60000);
  const chestCard = document.createElement('div');
  chestCard.className = 'mode-banner boss';
  chestCard.style.borderColor = '#ffd700';
  chestCard.innerHTML = '<div class="ch-info"><h3 style="color:#ffd700">🎁 ПОСЫЛКА ФОНДА СПИДВАГОНА</h3><p>Бесплатные ресурсы каждые 60 минут (+250🪙 +8🏹)</p></div>';
  const cBtn = document.createElement('button');
  cBtn.className = 'play-btn';
  cBtn.disabled = waitMs > 0;
  cBtn.textContent = waitMs > 0 ? (minsLeft + ' мин') : 'ЗАБРАТЬ';
  cBtn.onclick = () => {
    state.coins += 250; state.arrows += 8;
    state.freeChestTime = Date.now() + 3600000;
    playSfx('gacha'); saveGame(); updateTopBar(); renderQuests();
    showModal('ПОСЫЛКА ПОЛУЧЕНА!', '+250 🪙 и +8 🏹 от Фонда Спидвагона!');
  };
  chestCard.appendChild(cBtn);
  el.appendChild(chestCard);

  const qList = Array.of(
    { id: 'q_wins', title: 'Победить в 3 сражениях', cur: state.quests.wins || 0, req: 3, coins: 350, arrows: 12 },
    { id: 'q_packs', title: 'Открыть 1 пак в Гаче', cur: state.quests.packs || 0, req: 1, coins: 300, arrows: 15 },
    { id: 'q_upgs', title: 'Улучшить героя или навык 2 раза', cur: state.quests.upgs || 0, req: 2, coins: 400, arrows: 10 },
    { id: 'q_tower', title: 'Достичь 3-го этажа Башни Реквиема', cur: state.towerFloor || 1, req: 3, coins: 600, arrows: 25 }
  );

  qList.forEach(q => {
    const claimed = state.quests.claimed && state.quests.claimed[q.id];
    const done = q.cur >= q.req;
    const card = document.createElement('div');
    card.className = 'mode-banner';
    card.innerHTML = '<div class="ch-info"><h3>' + q.title + ' (' + Math.min(q.cur, q.req) + '/' + q.req + ')</h3><p style="color:#ffd700">Награда: +' + q.coins + '🪙 +' + q.arrows + '🏹</p></div>';
    const btn = document.createElement('button');
    btn.className = 'play-btn';
    btn.disabled = claimed || !done;
    btn.textContent = claimed ? '✓' : (done ? 'НАГРАДА' : 'В ПУТИ');
    btn.onclick = () => {
      state.coins += q.coins; state.arrows += q.arrows;
      state.quests.claimed[q.id] = true;
      playSfx('gacha'); saveGame(); updateTopBar(); renderQuests();
    };
    card.appendChild(btn);
    el.appendChild(card);
  });
}

function renderHeroes() {
  const synBox = document.getElementById('synergy-box');
  const syn = getSquadSynergy();
  if (syn) {
    synBox.innerHTML = '<div class="synergy-banner"><strong style="color:#ffd700">✨ СИНЕРГИЯ: ' + syn.name + '</strong><span style="color:#00e676;font-weight:800">' + syn.desc + '</span></div>';
  } else {
    synBox.innerHTML = '<div class="synergy-banner" style="opacity:0.75"><span>Собери 3 героев из одной части JoJo для бонуса отряда!</span></div>';
  }

  const slotBar = document.getElementById('squad-slots');
  slotBar.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const id = state.squad.at(i);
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
    const rar = RARITY[h.rarity] || RARITY.COMMON;
    const inSquad = state.squad.includes(h.id);
    const req = hs.unlocked ? hs.stars * 20 : rar.unlockCost;
    const pct = Math.min(100, Math.round((hs.shards / req) * 100));

    const card = document.createElement('div');
    card.className = 'tmnt-card' + (inSquad ? ' in-squad' : '') + (!hs.unlocked ? ' locked' : '');
    card.style.borderColor = inSquad ? '#00e676' : rar.color;

    const pWrap = document.createElement('div');
    pWrap.className = 'tmnt-portrait-wrap';

    if (state.customImgs[h.id]) {
      const img = document.createElement('img');
      img.src = state.customImgs[h.id];
      pWrap.appendChild(img);
    } else {
      const cvs = document.createElement('canvas');
      cvs.width = 110; cvs.height = 105;
      safeDrawFighter(cvs.getContext('2d'), h, 55, 68, 1.25, false, 0, true);
      pWrap.appendChild(cvs);
    }

    const lvlB = document.createElement('div');
    lvlB.className = 'tmnt-lvl-badge';
    lvlB.textContent = 'Ур.' + hs.lvl;

    const clsB = document.createElement('div');
    clsB.className = 'tmnt-cls-badge';
    clsB.style.background = CLASSES[h.cls].color;
    clsB.textContent = CLASSES[h.cls].name.at(0);

    const starsRow = document.createElement('div');
    starsRow.className = 'tmnt-stars-row';
    starsRow.textContent = '★'.repeat(hs.stars) + '☆'.repeat(5 - hs.stars);

    pWrap.append(lvlB, clsB, starsRow);

    const foot = document.createElement('div');
    foot.className = 'tmnt-card-foot';
    foot.innerHTML = '<div class="tmnt-card-name" style="color:' + rar.color + '">' + h.name + '</div>' +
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
  const rar = RARITY[h.rarity] || RARITY.COMMON;
  const st = getHeroStats(h, hs);
  const inSquad = state.squad.includes(id);
  const reqStar = hs.stars * 20;

  document.getElementById('hd-name').textContent = h.name + ' • ' + h.stand;
  document.getElementById('hd-name').style.color = rar.color;
  document.getElementById('hd-meta').innerHTML = rar.label + ' • ' + CLASSES[h.cls].name + '<br><span style="color:#ffd700">' + '★'.repeat(hs.stars) + '☆'.repeat(5 - hs.stars) + '</span> • Ур.' + hs.lvl;

  if (pedestalAnim) cancelAnimationFrame(pedestalAnim);
  const av = document.getElementById('hd-avatar');
  let pTick = 0;
  function animPedestal() {
    if (document.getElementById('hero-detail-modal').style.display !== 'flex') return;
    pTick++;
    const pCtx = av.getContext('2d');
    pCtx.clearRect(0, 0, av.width, av.height);
    pCtx.strokeStyle = rar.color;
    pCtx.lineWidth = 2;
    pCtx.beginPath(); pCtx.ellipse(63, 126, 42, 11, 0, 0, Math.PI * 2); pCtx.stroke();
    safeDrawFighter(pCtx, h, 63, 88, 1.32, false, pTick, true);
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
    const canUnlock = hs.shards >= rar.unlockCost;
    mkBtn('ОТКРЫТЬ (' + hs.shards + '/' + rar.unlockCost + ')', canUnlock ? '#00e676' : '#444', '#000', () => unlockHero(id));
  } else {
    const canStar = hs.stars < 5 && hs.shards >= reqStar;
    mkBtn('УР.+1 (' + (hs.lvl * 180) + '🪙)', '#ffd700', '#000', () => lvlUpHero(id));
    mkBtn(hs.stars >= 5 ? 'MAX 5★' : 'ЗВЕЗДА (' + hs.shards + '/' + reqStar + ')', canStar ? '#e040fb' : '#333', '#fff', () => starUpHero(id));
    mkBtn(inSquad ? 'УБРАТЬ' : 'В ОТРЯД', inSquad ? '#ff5252' : '#00e5ff', '#000', () => toggleSquad(id));
  }
  mkBtn('📷 ФОТО', '#7e57c2', '#fff', () => document.getElementById('photo-picker').click());

  const skBox = document.getElementById('hd-skills');
  skBox.innerHTML = '<div class="skill-item passive"><div><strong style="color:#ffd700">ПАССИВКА: ' + h.passive.name + '</strong><div style="font-size:11px;color:#ddd">' + h.passive.desc + '</div></div><span>' + (hs.stars >= 2 ? 'АКТИВНА' : 'С 2★') + '</span></div>';
  h.skills.forEach((sk, i) => {
    const locked = hs.stars < sk.reqStar;
    const slvl = hs.skillLvls.at(i) || 1;
    const cost = slvl * 130;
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
  const file = e.target.files.item(0);
  if (!file || !activeDetailId) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 140; c.height = 140;
      c.getContext('2d').drawImage(img, 0, 0, 140, 140);
      state.customImgs[activeDetailId] = c.toDataURL('image/jpeg', 0.82);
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
  const rar = RARITY[h.rarity] || RARITY.COMMON;
  if (hs.shards < rar.unlockCost) return;
  hs.shards -= rar.unlockCost; hs.unlocked = true; hs.stars = rar.startStar;
  if (state.squad.length < 4) state.squad.push(id);
  state.quests.upgs = (state.quests.upgs || 0) + 1;
  playSfx('gacha'); saveGame(); openHeroDetail(id);
}
function lvlUpHero(id) {
  const hs = state.heroes[id]; const cost = hs.lvl * 180;
  if (state.coins < cost) return;
  state.coins -= cost; hs.lvl++;
  state.quests.upgs = (state.quests.upgs || 0) + 1;
  playSfx('heal'); saveGame(); updateTopBar(); openHeroDetail(id);
}
function starUpHero(id) {
  const hs = state.heroes[id]; const req = hs.stars * 20;
  if (hs.stars >= 5 || hs.shards < req) return;
  hs.shards -= req; hs.stars++;
  state.quests.upgs = (state.quests.upgs || 0) + 1;
  playSfx('gacha'); saveGame(); openHeroDetail(id);
}
function upgSkill(id, idx) {
  const hs = state.heroes[id]; const cost = (hs.skillLvls.at(idx) || 1) * 130;
  if (state.coins < cost) return;
  state.coins -= cost; hs.skillLvls.splice(idx, 1, (hs.skillLvls.at(idx) || 1) + 1);
  state.quests.upgs = (state.quests.upgs || 0) + 1;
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
  if (!p || cur < p.cost) return showModal('Не хватает ресурсов', 'Пройди главы саги, Башню Реквиема или фарм-испытания.');
  if (p.costType === 'coins') state.coins -= p.cost; else state.arrows -= p.cost;
  state.quests.packs = (state.quests.packs || 0) + 1;

  const legends = HERO_DB.filter(h => h.rarity === 'LEGEND');
  const drops = new Array();
  for (let i = 0; i < p.cardsCount; i++) {
    let pool = HERO_DB;
    if (p.guaranteedLegend && i === p.cardsCount - 1) pool = legends;
    else if (Math.random() < p.minLegendChance) pool = legends;
    const h = pool.at(Math.floor(Math.random() * pool.length));
    const shards = h.rarity === 'LEGEND' ? 5 : (h.rarity === 'EPIC' ? 4 : 3);
    state.heroes[h.id].shards += shards;
    drops.push({ h, shards });
  }
  saveGame(); updateTopBar(); renderGacha();

  const overlay = document.getElementById('gacha-overlay');
  const grid = document.getElementById('loot-grid');
  const animBox = document.getElementById('gacha-anim-stage');
  const closeBtn = document.getElementById('gacha-close-btn');
  grid.innerHTML = ''; grid.style.display = 'none'; closeBtn.style.display = 'none';
  animBox.style.display = 'flex'; overlay.style.display = 'flex';
  playSfx('timestop');

  const gCvs = document.getElementById('gacha-canvas');
  const showResults = () => {
    playSfx('gacha'); animBox.style.display = 'none';
    grid.style.display = 'grid'; closeBtn.style.display = 'block';
    drops.forEach((d, i) => {
      const rar = RARITY[d.h.rarity] || RARITY.COMMON;
      const item = document.createElement('div');
      item.className = 'loot-card ' + rar.cls;
      item.style.animationDelay = (i * 0.08) + 's';
      item.innerHTML = '<div style="font-size:9px;color:' + rar.color + ';font-weight:900">' + rar.label + '</div>' +
        '<div style="font-size:13px;font-weight:900;margin:4px 0">' + d.h.name + '</div>' +
        '<div style="font-size:10px;color:#ccc">' + d.h.stand + '</div>' +
        '<div style="font-size:12px;color:#ffd700;font-weight:bold;margin-top:4px">+' + d.shards + ' осколков</div>';
      grid.appendChild(item);
    });
  };

  if (typeof playGachaCanvasAnim === 'function' && gCvs) {
    playGachaCanvasAnim(gCvs, p.guaranteedLegend, showResults);
  } else {
    setTimeout(showResults, 900);
  }
}
function closeGacha() { document.getElementById('gacha-overlay').style.display = 'none'; }

function startBattle(stage, isTrial) {
  playSfx('click');
  startJoJoMusic();
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('battle-screen').classList.add('active');
  const wrap = document.getElementById('battle-stage-wrap');
  const canvas = document.getElementById('battle-canvas');
  canvas.width = (wrap && wrap.clientWidth) || window.innerWidth;
  canvas.height = (wrap && wrap.clientHeight) || (window.innerHeight - 160);

  let theme = stage.arenaTheme || 'rome';
  if (!stage.arenaTheme) {
    if (stage.id <= 3 || stage.id === 'ar_2') theme = 'cairo';
    else if (stage.id === 4 || stage.id === 101 || stage.id === 102) theme = 'morioh';
  }

  let has3D = false;
  try {
    has3D = typeof init3DEngine === 'function' && init3DEngine();
    if (has3D) build3DArena(theme);
  } catch (e) { has3D = false; }

  battle = {
    stage, isTrial, arenaTheme: theme, has3D, wave: 0, allies: new Array(), enemies: new Array(),
    active: null, targetIdx: 0, fx: new Array(), anims: new Array(), shake: 0, timeInvert: 0, busy: false, aiTimer: 0
  };
  loadWave();
  if (animId) cancelAnimationFrame(animId);
  loopBattle();
}

function loadWave() {
  const w = battle.stage.waves.at(battle.wave);
  const allyIds = state.squad.length ? state.squad : Array.of('kakyoin');
  const syn = getSquadSynergy();
  battle.allies = allyIds.map(id => {
    const h = HERO_DB.find(x => x.id === id);
    const hs = state.heroes[id];
    const st = getHeroStats(h, hs);
    const hp = syn ? Math.round(st.hp * syn.hpMult) : st.hp;
    const atk = syn ? Math.round(st.atk * syn.atkMult) : st.atk;
    const spd = syn ? (st.spd + syn.spdAdd) : st.spd;
    return { side: 'ally', h, hs, hp: hp, maxHp: hp, atk: atk, spd: spd, shield: 0, stun: 0, poison: 0, buff: 0, cd: Array.of(0, 0, 0, 0), gauge: 0, ox: 0, standFx: 0, drawX: 100, drawY: 200 };
  });
  battle.enemies = w.map(e => {
    const h = HERO_DB.find(x => x.id === e.id);
    const st = getHeroStats(h, { lvl: e.lvl, stars: e.stars, skillLvls: Array.of(1, 1, 1, 1) });
    return { side: 'enemy', h, hs: { stars: e.stars }, hp: st.hp, maxHp: st.hp, atk: st.atk, spd: st.spd, shield: 0, stun: 0, poison: 0, buff: 0, cd: Array.of(0, 0, 0, 0), gauge: 0, ox: 0, standFx: 0, drawX: 250, drawY: 200 };
  });
  battle.targetIdx = 0; battle.active = null; battle.busy = false;
  if (battle.has3D && typeof sync3DBattleUnits === 'function') sync3DBattleUnits(battle);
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
  if (!u || u.side !== 'ally' || battle.busy || u.cd.at(skIdx) > 0) return;
  const sk = u.h.skills.at(skIdx);
  if (u.hs.stars < sk.reqStar) return;
  document.getElementById('skill-tooltip').style.display = 'none';
  executeSkill(u, sk, skIdx);
}

function executeSkill(u, sk, skIdx) {
  battle.busy = true;
  u.cd.splice(skIdx, 1, sk.cd);
  u.standFx = 42;
  const foes = (u.side === 'ally' ? battle.enemies : battle.allies).filter(x => x.hp > 0);
  const mates = (u.side === 'ally' ? battle.allies : battle.enemies).filter(x => x.hp > 0);
  if (!foes.length) return;
  const mainTarget = foes.at(Math.min(battle.targetIdx, foes.length - 1)) || foes.at(0);

  const isRanged = Array.of('beam', 'emerald', 'timestop', 'shield', 'heal', 'explosion').includes(sk.fx);
  u.ox = isRanged ? (u.side === 'ally' ? 14 : -14) : (u.side === 'ally' ? 54 : -54);

  battle.anims.push({
    fx: sk.fx || 'punch',
    sx: u.drawX, sy: u.drawY,
    tx: mainTarget.drawX, ty: mainTarget.drawY,
    color: u.h.standColor,
    life: 28, maxLife: 28
  });
    if (battle.has3D && typeof spawn3DSkillEffect === 'function') {
    spawn3DSkillEffect(sk.fx || 'punch', u, mainTarget, u.h.standColor);
  }

  if (sk.fx === 'timestop') { battle.timeInvert = 48; playSfx('timestop'); }
  else if (sk.fx === 'explosion') { battle.shake = 15; playSfx('explosion'); }
  else if (sk.type.includes('heal') || sk.type.includes('shield')) { playSfx('heal'); }
  else { battle.shake = 7; playSfx('punch'); }

  const mult = sk.mult * (1 + ((u.hs.skillLvls && u.hs.skillLvls.at(skIdx) ? u.hs.skillLvls.at(skIdx) : 1) - 1) * 0.12) * (1 + u.buff * 0.35);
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
  }, 450 / battleSpeed);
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
      const stg = battle.stage;
      state.coins += stg.coins; state.arrows += stg.arrows; state.xp += stg.xp;
      state.quests.wins = (state.quests.wins || 0) + 1;
      if (!battle.isTrial && stg.id > state.cleared) state.cleared = stg.id;
      if (stg.isTower) state.towerFloor = (state.towerFloor || 1) + 1;
      playSfx('gacha'); saveGame(); updateTopBar();
      const finishWin = () => showModal('ПОБЕДА!', '+' + stg.coins + ' 🪙  +' + stg.arrows + ' 🏹  +' + stg.xp + ' ✨');
      if (stg.storyPost) playStory(stg.storyPost, finishWin);
      else finishWin();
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
  lbl.textContent = 'Ход: ' + u.h.name + ' (зажми иконку = описание)';

  u.h.skills.forEach((sk, i) => {
    const locked = u.hs.stars < sk.reqStar;
    const cd = u.cd.at(i) || 0;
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
    nm.textContent = locked ? (sk.reqStar + '★') : sk.name.split(' ').at(0);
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
        tip.textContent = sk.name + ' (КД: ' + sk.cd + ' ход.): ' + sk.desc + (locked ? ' • Требуется ' + sk.reqStar + '★' : '');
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
  const touch = e.touches.item(0);
  const tx = touch.clientX - rect.left, ty = touch.clientY - rect.top;
  const alive = battle.enemies.filter(x => x.hp > 0);
  alive.forEach((en, idx) => {
    if (Math.hypot(tx - en.drawX, ty - en.drawY) < 55) battle.targetIdx = idx;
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

  ctx.clearRect(0, 0, w, h);
  ctx.save();
  if (battle.shake > 0.5) ctx.translate((Math.random() - 0.5) * battle.shake, (Math.random() - 0.5) * battle.shake);

  if (battle.has3D && typeof render3DFrame === 'function') {
    render3DFrame(battle, tick, w, h);
    if (battle.timeInvert > 0) {
      ctx.fillStyle = 'rgba(20, 20, 30, 0.45)';
      ctx.fillRect(0, 0, w, h);
    }
  } else {
    drawEpicArena(ctx, w, h, tick, battle.timeInvert, battle.arenaTheme);
  }

  const all = battle.allies.concat(battle.enemies).filter(x => x.hp > 0);
  if (!battle.active && !battle.busy && all.length) {
    all.forEach(u => { u.gauge += (u.spd / 100) * 1.4 * battleSpeed; });
    const ready = all.filter(u => u.gauge >= 100).sort((a, b) => b.gauge - a.gauge).at(0);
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
        const avail = Array.of(0, 1, 2, 3).filter(i => u.hs.stars >= u.h.skills.at(i).reqStar && u.cd.at(i) === 0);
        const pick = avail.at(-1) || 0;
        executeSkill(u, u.h.skills.at(pick), pick);
      }
    }
  }

  const drawGroupHud = (list, isEnemy) => {
    const alive = list.filter(x => x.hp > 0);
    alive.forEach((u, i) => {
      if (!battle.has3D) {
        const y = h * 0.54 + i * 56;
        const stagger = (i % 2 === 0 ? -15 : 15) * (isEnemy ? -1 : 1);
        const x = (isEnemy ? w * 0.74 : w * 0.26) + stagger + u.ox;
        u.drawX = x; u.drawY = y;
        if (u.standFx > 0) u.standFx--;
        safeDrawFighter(ctx, u.h, x, y, 0.88, isEnemy, tick, u.standFx > 0 || battle.active === u);
      } else {
        if (u.standFx > 0) u.standFx--;
      }
      const x = u.drawX, y = u.drawY;
      if (typeof drawStatusBadges === 'function') drawStatusBadges(ctx, u, x, y - 68);
      ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.fillRect(x - 26, y - 56, 52, 6);
      ctx.fillStyle = isEnemy ? '#ff1744' : '#00e676'; ctx.fillRect(x - 26, y - 56, 52 * (u.hp / u.maxHp), 6);
    });
  };
  drawGroupHud(battle.allies, false);
  drawGroupHud(battle.enemies, true);

  battle.anims.forEach((an, idx) => {
    an.life--;
    if (typeof drawSkillAnimation === 'function') drawSkillAnimation(ctx, an);
    if (an.life <= 0) battle.anims.splice(idx, 1);
  });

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
