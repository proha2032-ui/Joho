const SAVE_KEY = 'jojo_legends_12_save';
let state = {
  coins: 650, arrows: 18, xp: 0, plrLvl: 1, plrXp: 0, energy: 60, cups: 0,
  cleared: 0, towerFloor: 1,
  squad: Array.of('kakyoin', 'polnareff', 'joseph', 'avdol'),
  heroes: {}, customImgs: {},
  quests: { wins: 0, packs: 0, upgs: 0, claimed: {} },
  shopPool: new Array(), freeChestTime: 0
};
let activeDetailId = null, autoBattle = false, battleSpeed = 1, battle = null, animId = null, tick = 0, activeModeView = 'hub';
let storyQueue = new Array(), storyCallback = null;

function rollShopPool() {
  const pool = new Array();
  const copy = HERO_DB.slice();
  for (let i = 0; i < 4 && copy.length; i++) {
    const idx = Math.floor(Math.random() * copy.length);
    const h = copy.splice(idx, 1).at(0);
    const isLeg = h.rarity === 'LEGEND';
    pool.push({
      id: h.id,
      shards: isLeg ? 4 : 6,
      cost: isLeg ? 480 : (h.rarity === 'EPIC' ? 320 : 200),
      bought: false
    });
  }
  return pool;
}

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
    coins: 650, arrows: 18, xp: 0, plrLvl: 1, plrXp: 0, energy: 60, cups: 0,
    cleared: 0, towerFloor: 1,
    squad: Array.of('kakyoin', 'polnareff', 'joseph', 'avdol'),
    heroes, customImgs: {},
    quests: { wins: 0, packs: 0, upgs: 0, claimed: {} },
    shopPool: rollShopPool(), freeChestTime: 0
  };
}

function loadSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY)) || JSON.parse(localStorage.getItem('jojo_legends_10_save'));
    state = Object.assign(defaultSave(), raw || {});
    if (!state.customImgs) state.customImgs = {};
    if (!state.quests) state.quests = { wins: 0, packs: 0, upgs: 0, claimed: {} };
    if (!Array.isArray(state.shopPool) || !state.shopPool.length) state.shopPool = rollShopPool();
    if (typeof state.energy !== 'number') state.energy = 60;
    if (typeof state.plrLvl !== 'number') state.plrLvl = 1;
    if (typeof state.plrXp !== 'number') state.plrXp = 0;
    if (typeof state.cups !== 'number') state.cups = 0;
    HERO_DB.forEach(h => {
      if (!state.heroes[h.id]) state.heroes[h.id] = defaultSave().heroes[h.id];
      if (!Array.isArray(state.heroes[h.id].skillLvls)) state.heroes[h.id].skillLvls = Array.of(1, 1, 1, 1);
    });
  } catch (e) { state = defaultSave(); }
}

function saveGame() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
}

function addPlayerXp(amount) {
  state.xp += amount;
  state.plrXp = (state.plrXp || 0) + amount;
  const req = (state.plrLvl || 1) * 200;
  if (state.plrXp >= req) {
    state.plrXp -= req;
    state.plrLvl = (state.plrLvl || 1) + 1;
    state.energy = 60;
  }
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
  const starMult = 1 + (hs.stars - 1) * 0.28;
  const lvlMult = 1 + (hs.lvl - 1) * 0.14;
  const skBonus = 1 + ((hs.skillLvls.at(0) || 1) - 1) * 0.06;
  return {
    hp: Math.round(h.baseHp * starMult * lvlMult),
    atk: Math.round(h.baseAtk * starMult * lvlMult * skBonus),
    spd: h.speed + (hs.stars - 1) * 3
  };
}

function updateTopBar() {
  document.getElementById('res-energy').textContent = state.energy;
  document.getElementById('res-coins').textContent = state.coins;
  document.getElementById('res-arrows').textContent = state.arrows;
  document.getElementById('res-cups').textContent = state.cups || 0;
  document.getElementById('plr-lvl').textContent = state.plrLvl || 1;
  const pct = Math.min(100, Math.round(((state.plrXp || 0) / ((state.plrLvl || 1) * 200)) * 100));
  document.getElementById('plr-xp-fill').style.width = pct + '%';
}
function switchTab(tab, btn) {
  playSfx('click');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + tab).classList.add('active');
  if (tab === 'campaign') { activeModeView = 'hub'; renderCampaign(); }
  if (tab === 'heroes') renderHeroes();
  if (tab === 'shop') renderShop();
  if (tab === 'quests') renderQuests();
  if (tab === 'gacha') renderGacha();
}

function openModeSub(view) {
  playSfx('click');
  activeModeView = view;
  renderCampaign();
}

function getLeagueName(cups) {
  if (cups >= 600) return 'ЛИГА РЕКВИЕМА';
  if (cups >= 300) return 'ЗОЛОТАЯ ЛИГА';
  if (cups >= 120) return 'СЕРЕБРЯНАЯ ЛИГА';
  return 'БРОНЗОВАЯ ЛИГА';
}

function instantRaid(ch) {
  if (state.energy < 6) return showModal('Мало энергии ⚡', 'Для рейда нужно 6⚡. Пополни энергию в Магазине ДНК!');
  state.energy -= 6;
  state.coins += ch.coins;
  state.arrows += ch.arrows;
  addPlayerXp(ch.xp);
  state.quests.wins = (state.quests.wins || 0) + 1;
  playSfx('gacha');
  saveGame(); updateTopBar();
  showModal('⚡ БЫСТРЫЙ РЕЙД!', '+' + ch.coins + ' 🪙  +' + ch.arrows + ' 🏹  +' + ch.xp + ' XP');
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
    id: 900 + floor, isTower: true, floor: floor, arenaTheme: 'rome', energyCost: 0,
    title: 'Башня Реквиема: Этаж ' + floor,
    xp: 90 + floor * 25, coins: 140 + floor * 40, arrows: 3 + Math.floor(floor * 1.1),
    waves: Array.of(enemies)
  };
  startBattle(stage, true);
}
function renderCampaign() {
  const el = document.getElementById('campaign-list');
  el.innerHTML = '';
  const floor = state.towerFloor || 1;
  const league = getLeagueName(state.cups || 0);

  if (activeModeView === 'hub') {
    const t = document.createElement('div');
    t.className = 'sec-title';
    const sp1 = document.createElement('span'); sp1.textContent = 'Выбор режима';
    const sp2 = document.createElement('span'); sp2.textContent = '🏆 ' + league;
    t.append(sp1, sp2);
    el.appendChild(t);

    const modes = Array.of(
      { hero: 'jotaro', title: '🗺️ СЮЖЕТНАЯ КАМПАНИЯ', desc: '7 глав от Каира до Steel Ball Run • ' + state.cleared + '/' + CHAPTERS.length, badge: 'СЮЖЕТ', color: '#ffd700', fn: () => openModeSub('story') },
      { hero: 'dio', title: '🏆 ТУРНИР ЛИГ (4 НА 4)', desc: 'Бои за кубки и повышение лиги • ' + league, badge: 'ТУРНИР', color: '#ff5252', fn: () => openModeSub('arena') },
      { hero: 'giorno', title: '🗼 БАШНЯ РЕКВИЕМА', desc: 'Бесконечные этажи без траты энергии • Этаж ' + floor, badge: 'ЭТАЖ ' + floor, color: '#e040fb', boss: true, fn: () => startTowerFloor() },
      { hero: 'joseph', title: '⚡ ИСПЫТАНИЯ ХАМОНА', desc: 'Добыча монет и Стрел Реквиема', badge: 'ФАРМ', color: '#76ff03', fn: () => openModeSub('trials') }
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
      const h3 = document.createElement('h3'); h3.style.color = m.color; h3.textContent = m.title;
      const p = document.createElement('p'); p.textContent = m.desc;
      info.append(h3, p);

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
  titleSpan.textContent = activeModeView === 'story' ? 'Сюжетная сага' : (activeModeView === 'arena' ? 'Турнир Лиг' : 'Испытания');
  backBar.append(backBtn, titleSpan);
  el.appendChild(backBar);

  const list = activeModeView === 'story' ? CHAPTERS : (activeModeView === 'arena' ? ARENA_TEAMS : TRIALS);
  list.forEach((ch, idx) => {
    const locked = activeModeView === 'story' && idx > state.cleared;
    const canRaid = (activeModeView === 'story' && idx < state.cleared) || activeModeView === 'trials';
    const eCost = activeModeView === 'story' ? 6 : 8;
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
    const h3 = document.createElement('h3'); h3.textContent = ch.title;
    const p1 = document.createElement('p'); p1.textContent = ch.desc;
    const p2 = document.createElement('p'); p2.style.cssText = 'color:#ffd700;margin-top:3px';
    p2.textContent = '+' + ch.coins + '🪙 +' + ch.arrows + '🏹' + (activeModeView === 'arena' ? ' +35🏆' : '');
    info.append(h3, p1, p2);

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
    btn.textContent = locked ? '🔒' : ('В БОЙ (' + eCost + '⚡)');
    btn.disabled = locked;
    btn.onclick = () => {
      if (state.energy < eCost) return showModal('Не хватает энергии ⚡', 'Забери энергию в Миссиях или пополни её в Магазине ДНК!');
      state.energy -= eCost;
      saveGame(); updateTopBar();
      const stageCopy = Object.assign({}, ch, { isArena: activeModeView === 'arena' });
      if (ch.storyPre) playStory(ch.storyPre, () => startBattle(stageCopy, activeModeView !== 'story'));
      else startBattle(stageCopy, activeModeView !== 'story');
    };
    card.appendChild(btn);
    el.appendChild(card);
  });
}
function renderShop() {
  const el = document.getElementById('shop-list');
  el.innerHTML = '';

  const head = document.createElement('div');
  head.className = 'sec-title';
  const hSp = document.createElement('span'); hSp.textContent = 'Лавка ДНК и Энергии';
  const refBtn = document.createElement('button');
  refBtn.className = 'hud-ctrl on';
  refBtn.textContent = '🔄 Обновить (100🪙)';
  refBtn.onclick = () => {
    if (state.coins < 100) return showModal('Нужно 100🪙', 'Недостаточно монет для обновления витрины.');
    state.coins -= 100;
    state.shopPool = rollShopPool();
    playSfx('click'); saveGame(); updateTopBar(); renderShop();
  };
  head.append(hSp, refBtn);
  el.appendChild(head);

  const enCard = document.createElement('div');
  enCard.className = 'mode-banner boss';
  enCard.style.borderColor = '#76ff03';
  const enInfo = document.createElement('div'); enInfo.className = 'ch-info';
  const enH3 = document.createElement('h3'); enH3.style.color = '#76ff03'; enH3.textContent = '⚡ КОФЕ ЭСПРЕССО ПАССИОНЕ';
  const enP = document.createElement('p'); enP.textContent = 'Восстанавливает +40 Энергии для боёв и рейдов';
  enInfo.append(enH3, enP);
  const enBtn = document.createElement('button');
  enBtn.className = 'play-btn';
  enBtn.textContent = '80 🪙';
  enBtn.onclick = () => {
    if (state.coins < 80) return showModal('Нужно 80🪙', 'Недостаточно монет.');
    state.coins -= 80;
    state.energy = Math.min(60, state.energy + 40);
    playSfx('heal'); saveGame(); updateTopBar();
    showModal('ЭНЕРГИЯ ВОССТАНОВЛЕНА!', 'Текущий запас: ' + state.energy + '/60 ⚡');
  };
  enCard.append(enInfo, enBtn);
  el.appendChild(enCard);

  const grid = document.createElement('div');
  grid.className = 'shop-grid';
  state.shopPool.forEach(item => {
    const h = HERO_DB.find(x => x.id === item.id) || HERO_DB.at(0);
    const rar = RARITY[h.rarity] || RARITY.COMMON;
    const card = document.createElement('div');
    card.className = 'shop-card';
    card.style.borderColor = rar.color;

    const cvs = document.createElement('canvas');
    cvs.width = 96; cvs.height = 96;
    safeDrawFighter(cvs.getContext('2d'), h, 48, 62, 1.12, false, 0, true);

    const title = document.createElement('div');
    title.style.cssText = 'font-weight:900;font-size:12px;color:' + rar.color;
    title.textContent = h.name;

    const sub = document.createElement('div');
    sub.style.cssText = 'font-size:11px;color:#ffd700;margin:4px 0 8px;font-weight:900';
    sub.textContent = '+' + item.shards + ' осколков ДНК';

    const btn = document.createElement('button');
    btn.className = 'pull-btn';
    btn.style.cssText = 'background:linear-gradient(180deg,#ffe082,#ff8f00);color:#000';
    btn.disabled = item.bought;
    btn.textContent = item.bought ? 'КУПЛЕНО ✓' : (item.cost + ' 🪙');
    btn.onclick = () => {
      if (item.bought || state.coins < item.cost) return showModal('Не хватает монет', 'Пройди испытания или Башню Реквиема.');
      state.coins -= item.cost;
      state.heroes[h.id].shards += item.shards;
      item.bought = true;
      playSfx('gacha'); saveGame(); updateTopBar(); renderShop();
    };

    card.append(cvs, title, sub, btn);
    grid.appendChild(card);
  });
  el.appendChild(grid);
}

function renderQuests() {
  const el = document.getElementById('quests-list');
  el.innerHTML = '';
  const head = document.createElement('div'); head.className = 'sec-title';
  const sp = document.createElement('span'); sp.textContent = 'Фонд Спидвагона и Миссии';
  head.appendChild(sp); el.appendChild(head);

  const now = Date.now();
  const waitMs = Math.max(0, (state.freeChestTime || 0) - now);
  const minsLeft = Math.ceil(waitMs / 60000);
  const chestCard = document.createElement('div');
  chestCard.className = 'mode-banner boss';
  chestCard.style.borderColor = '#ffd700';
  const cInfo = document.createElement('div'); cInfo.className = 'ch-info';
  const cH3 = document.createElement('h3'); cH3.style.color = '#ffd700'; cH3.textContent = '🎁 ПОСЫЛКА ФОНДА СПИДВАГОНА';
  const cP = document.createElement('p'); cP.textContent = 'Бесплатно каждые 60 мин (+300🪙 +10🏹 +30⚡)';
  cInfo.append(cH3, cP);
  const cBtn = document.createElement('button');
  cBtn.className = 'play-btn';
  cBtn.disabled = waitMs > 0;
  cBtn.textContent = waitMs > 0 ? (minsLeft + ' мин') : 'ЗАБРАТЬ';
  cBtn.onclick = () => {
    state.coins += 300; state.arrows += 10; state.energy = Math.min(60, state.energy + 30);
    state.freeChestTime = Date.now() + 3600000;
    playSfx('gacha'); saveGame(); updateTopBar(); renderQuests();
    showModal('ПОСЫЛКА ПОЛУЧЕНА!', '+300 🪙  +10 🏹  +30 ⚡ от Фонда Спидвагона!');
  };
  chestCard.append(cInfo, cBtn);
  el.appendChild(chestCard);

  const qList = Array.of(
    { id: 'q_wins', title: 'Победить в 3 сражениях', cur: state.quests.wins || 0, req: 3, coins: 350, arrows: 12 },
    { id: 'q_packs', title: 'Открыть 1 капсулу в Гаче', cur: state.quests.packs || 0, req: 1, coins: 300, arrows: 15 },
    { id: 'q_upgs', title: 'Улучшить героя или навык 2 раза', cur: state.quests.upgs || 0, req: 2, coins: 400, arrows: 10 },
    { id: 'q_tower', title: 'Достичь 3-го этажа Башни Реквиема', cur: state.towerFloor || 1, req: 3, coins: 600, arrows: 25 }
  );

  qList.forEach(q => {
    const claimed = state.quests.claimed && state.quests.claimed[q.id];
    const done = q.cur >= q.req;
    const card = document.createElement('div');
    card.className = 'mode-banner';
    const qInfo = document.createElement('div'); qInfo.className = 'ch-info';
    const qH3 = document.createElement('h3'); qH3.textContent = q.title + ' (' + Math.min(q.cur, q.req) + '/' + q.req + ')';
    const qP = document.createElement('p'); qP.style.color = '#ffd700'; qP.textContent = 'Награда: +' + q.coins + '🪙 +' + q.arrows + '🏹';
    qInfo.append(qH3, qP);
    const btn = document.createElement('button');
    btn.className = 'play-btn';
    btn.disabled = claimed || !done;
    btn.textContent = claimed ? '✓' : (done ? 'НАГРАДА' : 'В ПУТИ');
    btn.onclick = () => {
      state.coins += q.coins; state.arrows += q.arrows;
      state.quests.claimed[q.id] = true;
      playSfx('gacha'); saveGame(); updateTopBar(); renderQuests();
    };
    card.append(qInfo, btn);
    el.appendChild(card);
  });
}
function getRankBadge(stars) {
  if (stars >= 5) return { name: 'ПЛАТИНА', col: '#00e5ff' };
  if (stars >= 3) return { name: 'ЗОЛОТО', col: '#ffd700' };
  if (stars === 2) return { name: 'СЕРЕБРО', col: '#eceff1' };
  return { name: 'БРОНЗА', col: '#ff8a65' };
}

function renderHeroes() {
  const synBox = document.getElementById('synergy-box');
  synBox.innerHTML = '';
  const syn = getSquadSynergy();
  const ban = document.createElement('div'); ban.className = 'synergy-banner';
  if (syn) {
    const st = document.createElement('strong'); st.style.color = '#ffd700'; st.textContent = '✨ СИНЕРГИЯ: ' + syn.name;
    const sp = document.createElement('span'); sp.style.cssText = 'color:#76ff03;font-weight:900'; sp.textContent = syn.desc;
    ban.append(st, sp);
  } else {
    ban.style.opacity = '0.8';
    const sp = document.createElement('span'); sp.textContent = 'Собери 3 героев из одной части JoJo для бонуса отряда!';
    ban.appendChild(sp);
  }
  synBox.appendChild(ban);

  const slotBar = document.getElementById('squad-slots');
  slotBar.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const id = state.squad.at(i);
    const h = HERO_DB.find(x => x.id === id);
    const div = document.createElement('div');
    div.className = 'squad-slot';
    if (h) {
      div.style.borderColor = RARITY[h.rarity].color;
      const st = document.createElement('strong'); st.style.cssText = 'color:' + RARITY[h.rarity].color + ';font-size:11px'; st.textContent = h.name;
      const sp = document.createElement('span'); sp.style.cssText = 'font-size:9px;color:#ccc'; sp.textContent = h.stand;
      div.append(st, sp);
    } else {
      const sp = document.createElement('span'); sp.style.color = '#777'; sp.textContent = 'Слот ' + (i + 1);
      div.appendChild(sp);
    }
    div.onclick = () => { if (id) openHeroDetail(id); };
    slotBar.appendChild(div);
  }

  const grid = document.getElementById('hero-grid');
  grid.innerHTML = '';
  HERO_DB.forEach(h => {
    const hs = state.heroes[h.id];
    const rar = RARITY[h.rarity] || RARITY.COMMON;
    const rank = getRankBadge(hs.stars);
    const inSquad = state.squad.includes(h.id);
    const req = hs.unlocked ? hs.stars * 20 : rar.unlockCost;
    const pct = Math.min(100, Math.round((hs.shards / req) * 100));

    const card = document.createElement('div');
    card.className = 'tmnt-card' + (inSquad ? ' in-squad' : '') + (!hs.unlocked ? ' locked' : '');
    card.style.borderColor = inSquad ? '#76ff03' : rank.col;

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

    const lvlB = document.createElement('div'); lvlB.className = 'tmnt-lvl-badge'; lvlB.textContent = 'Ур.' + hs.lvl;
    const clsB = document.createElement('div'); clsB.className = 'tmnt-cls-badge'; clsB.style.background = CLASSES[h.cls].color; clsB.textContent = CLASSES[h.cls].name.at(0);
    const starsRow = document.createElement('div'); starsRow.className = 'tmnt-stars-row'; starsRow.textContent = '★'.repeat(hs.stars) + '☆'.repeat(5 - hs.stars);
    pWrap.append(lvlB, clsB, starsRow);

    const foot = document.createElement('div'); foot.className = 'tmnt-card-foot';
    const nm = document.createElement('div'); nm.className = 'tmnt-card-name'; nm.style.color = rar.color; nm.textContent = h.name;
    const sBar = document.createElement('div'); sBar.className = 'shard-bar';
    const sFill = document.createElement('div'); sFill.className = 'shard-fill'; sFill.style.width = pct + '%';
    const sTxt = document.createElement('div'); sTxt.className = 'shard-txt'; sTxt.textContent = hs.shards + '/' + req;
    sBar.append(sFill, sTxt);
    foot.append(nm, sBar);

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
  const rank = getRankBadge(hs.stars);
  const st = getHeroStats(h, hs);
  const inSquad = state.squad.includes(id);
  const reqStar = hs.stars * 20;

  document.getElementById('hd-name').textContent = h.name + ' • ' + h.stand;
  document.getElementById('hd-name').style.color = rar.color;
  const meta = document.getElementById('hd-meta');
  meta.textContent = rank.name + ' • ' + CLASSES[h.cls].name + ' • ' + '★'.repeat(hs.stars) + ' Ур.' + hs.lvl + ' (Крути 3D-модель ↔)';
  meta.style.color = rank.col;

  if (typeof open3DPedestal === 'function') open3DPedestal(h);

  const statsBox = document.getElementById('hd-stats');
  statsBox.innerHTML = '';
  Array.of(Array.of('HP', st.hp), Array.of('АТАКА', st.atk), Array.of('СКОРОСТЬ', st.spd)).forEach(pair => {
    const sb = document.createElement('div'); sb.className = 'stat-box';
    const s1 = document.createElement('span'); s1.textContent = pair.at(0);
    const s2 = document.createElement('strong'); s2.textContent = pair.at(1);
    sb.append(s1, s2); statsBox.appendChild(sb);
  });

  const actBox = document.getElementById('hd-actions');
  actBox.innerHTML = '';
  const mkBtn = (txt, bg, color, fn) => {
    const b = document.createElement('button');
    b.className = 'upg-btn'; b.textContent = txt; b.style.background = bg; b.style.color = color;
    b.onclick = fn; actBox.appendChild(b);
  };

  if (!hs.unlocked) {
    const canUnlock = hs.shards >= rar.unlockCost;
    mkBtn('ОТКРЫТЬ (' + hs.shards + '/' + rar.unlockCost + ')', canUnlock ? '#76ff03' : '#444', '#000', () => unlockHero(id));
  } else {
    const canStar = hs.stars < 5 && hs.shards >= reqStar;
    mkBtn('УР.+1 (' + (hs.lvl * 180) + '🪙)', '#ffd700', '#000', () => lvlUpHero(id));
    mkBtn(hs.stars >= 5 ? 'MAX 5★' : 'ЭВОЛЮЦИЯ (' + hs.shards + '/' + reqStar + ')', canStar ? '#e040fb' : '#333', '#fff', () => starUpHero(id));
    mkBtn(inSquad ? 'УБРАТЬ' : 'В ОТРЯД', inSquad ? '#ff5252' : '#00e5ff', '#000', () => toggleSquad(id));
  }
  mkBtn('📷 СВОЁ ФОТО', '#7e57c2', '#fff', () => document.getElementById('photo-picker').click());

  const skBox = document.getElementById('hd-skills');
  skBox.innerHTML = '';
  const pItem = document.createElement('div'); pItem.className = 'skill-item passive';
  const pDiv = document.createElement('div'); pDiv.style.flex = '1';
  const pTitle = document.createElement('strong'); pTitle.style.color = '#ffd700'; pTitle.textContent = 'ПАССИВКА: ' + h.passive.name;
  const pDesc = document.createElement('div'); pDesc.style.cssText = 'font-size:11px;color:#ddd'; pDesc.textContent = h.passive.desc;
  pDiv.append(pTitle, pDesc);
  const pStat = document.createElement('span'); pStat.style.cssText = 'font-weight:900;color:#76ff03'; pStat.textContent = hs.stars >= 2 ? 'АКТИВНА' : 'С 2★';
  pItem.append(pDiv, pStat);
  skBox.appendChild(pItem);

  h.skills.forEach((sk, i) => {
    const locked = hs.stars < sk.reqStar;
    const slvl = hs.skillLvls.at(i) || 1;
    const cost = slvl * 130;
    const item = document.createElement('div');
    item.className = 'skill-item' + (locked ? ' locked-sk' : '');

    const iconCvs = document.createElement('canvas');
    iconCvs.width = 40; iconCvs.height = 40;
    iconCvs.style.cssText = 'border-radius:8px;flex-shrink:0';
    if (typeof drawSkillArtIcon === 'function') drawSkillArtIcon(iconCvs, sk, h.standColor);

    const txtDiv = document.createElement('div');
    txtDiv.style.flex = '1';
    const sTitle = document.createElement('strong'); sTitle.textContent = sk.name + ' (Ур.' + slvl + ')';
    const sDesc = document.createElement('div'); sDesc.style.cssText = 'font-size:10px;color:#ccc'; sDesc.textContent = sk.desc + ' • КД ' + sk.cd;
    txtDiv.append(sTitle, sDesc);

    item.append(iconCvs, txtDiv);
    if (locked) {
      const sp = document.createElement('span');
      sp.style.cssText = 'font-size:10px;color:#ff8a80;font-weight:900';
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
  if (typeof close3DPedestal === 'function') close3DPedestal();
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
  el.innerHTML = '';
  const head = document.createElement('div'); head.className = 'sec-title';
  const sp = document.createElement('span'); sp.textContent = 'Капсулы Реквиема и Стрелы';
  head.appendChild(sp); el.appendChild(head);

  GACHA_PACKS.forEach(p => {
    const icon = p.costType === 'coins' ? '🪙' : '🏹';
    const card = document.createElement('div');
    card.className = 'pack-showcase' + (p.guaranteedLegend ? ' legendary' : '');

    const art = document.createElement('canvas');
    art.className = 'pack-art'; art.width = 74; art.height = 94;
    if (typeof drawBoosterPackArt === 'function') drawBoosterPackArt(art, p);

    const body = document.createElement('div');
    body.className = 'pack-body';
    const h3 = document.createElement('h3'); h3.textContent = p.title;
    const desc = document.createElement('p'); desc.textContent = p.desc;

    const btn = document.createElement('button');
    btn.className = 'pull-btn';
    btn.style.cssText = 'background:linear-gradient(180deg,#ffe082,#ff8f00);color:#000';
    btn.textContent = 'ОТКРЫТЬ КАПСУЛУ (' + p.cost + icon + ')';
    btn.onclick = () => openPack(p.id);

    body.append(h3, desc, btn);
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
    drops.forEach(d => {
      const rar = RARITY[d.h.rarity] || RARITY.COMMON;
      const item = document.createElement('div');
      item.className = 'loot-card';
      item.style.borderColor = rar.color;
      const d1 = document.createElement('div'); d1.style.cssText = 'font-size:9px;color:' + rar.color + ';font-weight:900'; d1.textContent = rar.label;
      const d2 = document.createElement('div'); d2.style.cssText = 'font-size:13px;font-weight:900;margin:4px 0'; d2.textContent = d.h.name;
      const d3 = document.createElement('div'); d3.style.cssText = 'font-size:10px;color:#ccc'; d3.textContent = d.h.stand;
      const d4 = document.createElement('div'); d4.style.cssText = 'font-size:12px;color:#ffd700;font-weight:bold;margin-top:4px'; d4.textContent = '+' + d.shards + ' осколков';
      item.append(d1, d2, d3, d4);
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
function spawnFx(x, y, color, txt, tag) { battle.fx.push({ x, y, color, txt, tag: tag || 'ORA!', life: 38 }); }

function useSkill(skIdx) {
  const u = battle.active;
  if (!u || u.side !== 'ally' || battle.busy || u.cd.at(skIdx) > 0) return;
  const sk = u.h.skills.at(skIdx);
  if (u.hs.stars < sk.reqStar) return;
  document.getElementById('skill-tooltip').style.display = 'none';
  executeSkill(u, sk, skIdx);
}

function getHeroShout(heroId, isSuper) {
  if (isSuper) return 'SUPER!';
  if (heroId === 'dio' || heroId === 'giorno') return 'MUDA!';
  if (heroId === 'josuke') return 'DORA!';
  if (heroId === 'kira') return 'BOOM!';
  if (heroId === 'polnareff') return 'HORA!';
  if (heroId === 'gyro' || heroId === 'johnny') return 'SPIN!';
  return 'ORA!';
}

function executeSkill(u, sk, skIdx) {
  battle.busy = true;
  u.cd.splice(skIdx, 1, sk.cd);
  u.standFx = 44;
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
    const isSuper = CLASSES[u.h.cls].beats === t.h.cls;
    if (isSuper) dmg = Math.round(dmg * 1.25);
    const absorbed = Math.min(t.shield, dmg);
    t.shield -= absorbed;
    t.hp = Math.max(0, t.hp - (dmg - absorbed));
    if (u.h.id === 'dio') u.hp = Math.min(u.maxHp, u.hp + Math.round(dmg * 0.15));
    spawnFx(t.drawX, t.drawY - 22, u.h.standColor, '-' + dmg, getHeroShout(u.h.id, isSuper));
  };

  if (sk.type === 'single' || sk.type === 'single_haste') hit(mainTarget, mult);
  else if (sk.type === 'stun') { hit(mainTarget, mult); mainTarget.stun = 1; }
  else if (sk.type === 'aoe' || sk.type === 'aoe_heal' || sk.type === 'aoe_shield' || sk.type === 'aoe_buff') foes.forEach(f => hit(f, mult));
  else if (sk.type === 'aoe_stun' || sk.type === 'ger_ult') foes.forEach(f => { hit(f, mult); f.stun = 1; });
  else if (sk.type === 'poison') { hit(mainTarget, mult); mainTarget.poison = 3; }
  else if (sk.type === 'aoe_poison') foes.forEach(f => { hit(f, mult); f.poison = 3; });

  if (sk.type.includes('heal')) mates.forEach(m => { const hAmt = Math.round(u.maxHp * 0.25); m.hp = Math.min(m.maxHp, m.hp + hAmt); spawnFx(m.drawX, m.drawY - 28, '#76ff03', '+' + hAmt, 'HEAL'); });
  if (sk.type.includes('shield')) mates.forEach(m => { m.shield += Math.round(u.maxHp * 0.22); });
  if (sk.type.includes('buff')) mates.forEach(m => { m.buff = Math.min(2, m.buff + 1); });

  setTimeout(() => {
    if (!battle) return;
    u.ox = 0; battle.active = null; battle.busy = false; battle.aiTimer = 0;
    checkBattleState();
  }, 460 / battleSpeed);
}
function checkBattleState() {
  const aliveEnemies = battle.enemies.filter(e => e.hp > 0);
  const aliveAllies = battle.allies.filter(a => a.hp > 0);
  if (!aliveAllies.length) {
    stopJoJoMusic(); cancelAnimationFrame(animId);
    showModal('ПОРАЖЕНИЕ', 'Прокачай героев в Лавке ДНК, открой капсулы или усиль навыки.');
    return;
  }
  if (!aliveEnemies.length) {
    if (battle.wave + 1 < battle.stage.waves.length) {
      battle.wave++; loadWave();
    } else {
      stopJoJoMusic(); cancelAnimationFrame(animId);
      const stg = battle.stage;
      state.coins += stg.coins; state.arrows += stg.arrows;
      addPlayerXp(stg.xp);
      state.quests.wins = (state.quests.wins || 0) + 1;
      if (!battle.isTrial && stg.id > state.cleared) state.cleared = stg.id;
      if (stg.isTower) state.towerFloor = (state.towerFloor || 1) + 1;
      let cupBonus = '';
      if (stg.isArena) { state.cups = (state.cups || 0) + 35; cupBonus = '  +35 🏆'; }
      playSfx('gacha'); saveGame(); updateTopBar();
      const finishWin = () => showModal('ПОБЕДА!', '+' + stg.coins + ' 🪙  +' + stg.arrows + ' 🏹  +' + stg.xp + ' XP' + cupBonus);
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
    cvs.width = 40; cvs.height = 40;
    cvs.style.cssText = 'border-radius:8px;display:block;margin:0 auto';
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
      if (ready.poison > 0) { const pd = Math.round(ready.maxHp * 0.08); ready.hp = Math.max(1, ready.hp - pd); ready.poison--; spawnFx(ready.drawX, ready.drawY - 30, '#aa00ff', '-' + pd, 'POISON'); }
      if (ready.stun > 0) { ready.stun--; spawnFx(ready.drawX, ready.drawY - 42, '#ffd700', 'СТАН', 'STUN'); }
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
      ctx.fillStyle = '#000000'; ctx.fillRect(x - 28, y - 58, 56, 8);
      ctx.fillStyle = isEnemy ? '#ff1744' : '#76ff03'; ctx.fillRect(x - 26, y - 56, 52 * (u.hp / u.maxHp), 4);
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
