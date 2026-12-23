const SAVE_KEY = 'jojo_legends_10_save';
let state = {
  coins: 450, arrows: 15, xp: 0, cleared: 0, towerFloor: 1,
  squad: ['kakyoin', 'polnareff', 'joseph', 'avdol'],
  heroes: {}, customImgs: {},
  quests: { wins: 0, packs: 0, upgs: 0, claimed: {} },
  freeChestTime: 0
};
let activeDetailId = null, autoBattle = false, battleSpeed = 1, battle = null, animId = null, tick = 0, pedestalAnim = null, activeModeView = 'hub';
let storyQueue = Array(0), storyCallback = null;

function defaultSave() {
  const heroes = {};
  HERO_DB.forEach(h => {
    const rar = RARITY[h.rarity] || RARITY.COMMON;
    const starter = ['kakyoin', 'polnareff', 'joseph', 'avdol'].includes(h.id);
    heroes[h.id] = {
      unlocked: starter,
      shards: starter ? 0 : (h.id === 'okuyasu' ? 6 : 2),
      lvl: 1, stars: rar.startStar, skillLvls: Array(4).fill(1)
    };
  });
  return {
    coins: 450, arrows: 15, xp: 0, cleared: 0, towerFloor: 1,
    squad: ['kakyoin', 'polnareff', 'joseph', 'avdol'],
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
      if (!Array.isArray(state.heroes[h.id].skillLvls)) state.heroes[h.id].skillLvls = Array(4).fill(1);
    });
  } catch (e) { state = defaultSave(); }
}

function saveGame() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
}

function getSquadSynergy() {
  const sq = state.squad || [];
  const countIn = ids => sq.filter(id => ids.includes(id)).length;
  if (countIn(['jotaro', 'kakyoin', 'polnareff', 'joseph', 'avdol', 'iggy']) >= 3) {
    return { name: 'Крестоносцы Звёздной Пыли', desc: '+15% HP и Атаки отряду', hpMult: 1.15, atkMult: 1.15, spdAdd: 4 };
  }
  if (countIn(['giorno', 'bruno', 'mista', 'fugo', 'polnareff']) >= 3) {
    return { name: 'Банда Пассионе', desc: '+18% Атаки и +8 Скорости', hpMult: 1.08, atkMult: 1.18, spdAdd: 8 };
  }
  if (countIn(['josuke', 'okuyasu', 'jotaro', 'joseph']) >= 3) {
    return { name: 'Защитники Морио', desc: '+18% HP и +12% Атаки', hpMult: 1.18, atkMult: 1.12, spdAdd: 4 };
  }
  if (countIn(['dio', 'kira', 'diavolo', 'pucci', 'valentine', 'tooru']) >= 3) {
    return { name: 'Злодеи Вселенной', desc: '+22% Атаки всем врагам мира', hpMult: 1.1, atkMult: 1.22, spdAdd: 5 };
  }
  if (countIn(['gyro', 'johnny', 'valentine']) >= 2) {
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
  const hObj = HERO_DB.find(x => x.id === line.hero) || HERO_DB[0];
  document.getElementById('story-speaker').textContent = line.name;
  document.getElementById('story-text').textContent = line.text;
  const pCvs = document.getElementById('story-portrait');
  const pCtx = pCvs.getContext('2d');
  pCtx.clearRect(0, 0, pCvs.width, pCvs.height);
  drawFullFighter(pCtx, hObj, 38, 60, 0.98, false, 0, true);
}

function getHeroStats(h, hs) {
  const starMult = 1 + (hs.stars - 1) * 0.26;
  const lvlMult = 1 + (hs.lvl - 1) * 0.13;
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
function sync3DBattleUnits(battle) {
  if (!unitsGroup3d || !battle) return;
  while (unitsGroup3d.children.length) unitsGroup3d.remove(unitsGroup3d.children[0]);

  const placeTeam = (list, isEnemy) => {
    list.forEach((u, i) => {
      const mesh = create3DFighterMesh(u.h, isEnemy);
      const zPos = (i - (list.length - 1) / 2) * 2.15;
      const xPos = isEnemy ? 3.1 : -3.1;
      mesh.position.set(xPos, 0, zPos);
      u.mesh3d = mesh;
      u.baseX3d = xPos;
      u.baseZ3d = zPos;
      unitsGroup3d.add(mesh);
    });
  };
  placeTeam(battle.allies, false);
  placeTeam(battle.enemies, true);
}

function render3DFrame(battle, tick, canvasW, canvasH) {
  if (!renderer3d || !scene3d || !camera3d || !battle) return;
  const container = document.getElementById('battle-3d');
  if (container && (renderer3d.domElement.width !== canvasW || renderer3d.domElement.height !== canvasH)) {
    renderer3d.setSize(canvasW, canvasH);
    camera3d.aspect = canvasW / canvasH;
    camera3d.updateProjectionMatrix();
  }

  camera3d.position.x = Math.sin(tick * 0.012) * 0.45;
  camera3d.lookAt(0, 1.35, 0);

  const updateGroup3d = (list, isEnemy) => {
    const alive = list.filter(x => x.hp > 0);
    list.forEach(u => {
      if (!u.mesh3d) return;
      if (u.hp <= 0) { u.mesh3d.visible = false; return; }
      u.mesh3d.visible = true;

      const lunge = (u.ox || 0) * 0.045;
      u.mesh3d.position.x = u.baseX3d + lunge;
      u.mesh3d.position.y = Math.abs(Math.sin(tick * 0.08)) * 0.06;

      const st = u.mesh3d.userData.standGroup;
      if (st) {
        const activeStand = u.standFx > 0 || battle.active === u;
        st.position.z = activeStand ? 0.95 : -0.85;
        st.position.y = 0.4 + Math.sin(tick * 0.15) * 0.14;
        st.scale.setScalar(activeStand ? 1.22 : 0.95);
      }

      const ring = u.mesh3d.userData.selRing;
      if (ring) {
        const isTarget = isEnemy && alive[Math.min(battle.targetIdx, alive.length - 1)] === u;
        ring.visible = isTarget || battle.active === u;
        ring.material.color.setHex(battle.active === u ? 0xffd700 : 0xff1744);
      }

      const headVec = new THREE.Vector3(u.mesh3d.position.x, 2.75, u.mesh3d.position.z);
      headVec.project(camera3d);
      u.drawX = (headVec.x * 0.5 + 0.5) * canvasW;
      u.drawY = (-headVec.y * 0.5 + 0.5) * canvasH + 45;
    });
  };

  updateGroup3d(battle.allies, false);
  updateGroup3d(battle.enemies, true);

  renderer3d.render(scene3d, camera3d);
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
    const slvl = hs.skillLvls[i] || 1;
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
function sync3DBattleUnits(battle) {
  if (!unitsGroup3d || !battle) return;
  while (unitsGroup3d.children.length) unitsGroup3d.remove(unitsGroup3d.children[0]);

  const placeTeam = (list, isEnemy) => {
    list.forEach((u, i) => {
      const mesh = create3DFighterMesh(u.h, isEnemy);
      const zPos = (i - (list.length - 1) / 2) * 2.15;
      const xPos = isEnemy ? 3.1 : -3.1;
      mesh.position.set(xPos, 0, zPos);
      u.mesh3d = mesh;
      u.baseX3d = xPos;
      u.baseZ3d = zPos;
      unitsGroup3d.add(mesh);
    });
  };
  placeTeam(battle.allies, false);
  placeTeam(battle.enemies, true);
}

function render3DFrame(battle, tick, canvasW, canvasH) {
  if (!renderer3d || !scene3d || !camera3d || !battle) return;
  const container = document.getElementById('battle-3d');
  if (container && (renderer3d.domElement.width !== canvasW || renderer3d.domElement.height !== canvasH)) {
    renderer3d.setSize(canvasW, canvasH);
    camera3d.aspect = canvasW / canvasH;
    camera3d.updateProjectionMatrix();
  }

  camera3d.position.x = Math.sin(tick * 0.012) * 0.45;
  camera3d.lookAt(0, 1.35, 0);

  const updateGroup3d = (list, isEnemy) => {
    const alive = list.filter(x => x.hp > 0);
    list.forEach(u => {
      if (!u.mesh3d) return;
      if (u.hp <= 0) { u.mesh3d.visible = false; return; }
      u.mesh3d.visible = true;

      const lunge = (u.ox || 0) * 0.045;
      u.mesh3d.position.x = u.baseX3d + lunge;
      u.mesh3d.position.y = Math.abs(Math.sin(tick * 0.08)) * 0.06;

      const st = u.mesh3d.userData.standGroup;
      if (st) {
        const activeStand = u.standFx > 0 || battle.active === u;
        st.position.z = activeStand ? 0.95 : -0.85;
        st.position.y = 0.4 + Math.sin(tick * 0.15) * 0.14;
        st.scale.setScalar(activeStand ? 1.22 : 0.95);
      }

      const ring = u.mesh3d.userData.selRing;
      if (ring) {
        const isTarget = isEnemy && alive[Math.min(battle.targetIdx, alive.length - 1)] === u;
        ring.visible = isTarget || battle.active === u;
        ring.material.color.setHex(battle.active === u ? 0xffd700 : 0xff1744);
      }

      const headVec = new THREE.Vector3(u.mesh3d.position.x, 2.75, u.mesh3d.position.z);
      headVec.project(camera3d);
      u.drawX = (headVec.x * 0.5 + 0.5) * canvasW;
      u.drawY = (-headVec.y * 0.5 + 0.5) * canvasH + 45;
    });
  };

  updateGroup3d(battle.allies, false);
  updateGroup3d(battle.enemies, true);

  renderer3d.render(scene3d, camera3d);
}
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

  const has3D = typeof init3DEngine === 'function' && init3DEngine();
  if (has3D) build3DArena(theme);

  battle = {
    stage, isTrial, arenaTheme: theme, has3D, wave: 0, allies: Array(0), enemies: Array(0),
    active: null, targetIdx: 0, fx: Array(0), anims: Array(0), shake: 0, timeInvert: 0, busy: false, aiTimer: 0
  };
  loadWave();
  if (animId) cancelAnimationFrame(animId);
  loopBattle();
}

function loadWave() {
  const w = battle.stage.waves[battle.wave];
  const allyIds = state.squad.length ? state.squad : ['kakyoin'];
  const syn = getSquadSynergy();
  battle.allies = allyIds.map(id => {
    const h = HERO_DB.find(x => x.id === id);
    const hs = state.heroes[id];
    const st = getHeroStats(h, hs);
    const hp = syn ? Math.round(st.hp * syn.hpMult) : st.hp;
    const atk = syn ? Math.round(st.atk * syn.atkMult) : st.atk;
    const spd = syn ? (st.spd + syn.spdAdd) : st.spd;
    return { side: 'ally', h, hs, hp: hp, maxHp: hp, atk: atk, spd: spd, shield: 0, stun: 0, poison: 0, buff: 0, cd: Array(4).fill(0), gauge: 0, ox: 0, standFx: 0, drawX: 100, drawY: 200 };
  });
  battle.enemies = w.map(e => {
    const h = HERO_DB.find(x => x.id === e.id);
    const st = getHeroStats(h, { lvl: e.lvl, stars: e.stars, skillLvls: Array(4).fill(1) });
    return { side: 'enemy', h, hs: { stars: e.stars }, hp: st.hp, maxHp: st.hp, atk: st.atk, spd: st.spd, shield: 0, stun: 0, poison: 0, buff: 0, cd: Array(4).fill(0), gauge: 0, ox: 0, standFx: 0, drawX: 250, drawY: 200 };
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
  if (!u || u.side !== 'ally' || battle.busy || u.cd[skIdx] > 0) return;
  const sk = u.h.skills[skIdx];
  if (u.hs.stars < sk.reqStar) return;
  document.getElementById('skill-tooltip').style.display = 'none';
  executeSkill(u, sk, skIdx);
}

function executeSkill(u, sk, skIdx) {
  battle.busy = true;
  u.cd[skIdx] = sk.cd;
  u.standFx = 42;
  const foes = (u.side === 'ally' ? battle.enemies : battle.allies).filter(x => x.hp > 0);
  const mates = (u.side === 'ally' ? battle.allies : battle.enemies).filter(x => x.hp > 0);
  if (!foes.length) return;
  const mainTarget = foes[Math.min(battle.targetIdx, foes.length - 1)] || foes[0];

  const isRanged = ['beam', 'emerald', 'timestop', 'shield', 'heal', 'explosion'].includes(sk.fx);
  u.ox = isRanged ? (u.side === 'ally' ? 14 : -14) : (u.side === 'ally' ? 54 : -54);

  battle.anims.push({
    fx: sk.fx || 'punch',
    sx: u.drawX, sy: u.drawY,
    tx: mainTarget.drawX, ty: mainTarget.drawY,
    color: u.h.standColor,
    life: 28, maxLife: 28
  });

  if (sk.fx === 'timestop') { battle.timeInvert = 48; playSfx('timestop'); }
  else if (sk.fx === 'explosion') { battle.shake = 15; playSfx('explosion'); }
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

  const drawGroupHud = (list, isEnemy) => {
    const alive = list.filter(x => x.hp > 0);
    alive.forEach((u, i) => {
      if (!battle.has3D) {
        const y = h * 0.54 + i * 56;
        const stagger = (i % 2 === 0 ? -15 : 15) * (isEnemy ? -1 : 1);
        const x = (isEnemy ? w * 0.74 : w * 0.26) + stagger + u.ox;
        u.drawX = x; u.drawY = y;
        if (u.standFx > 0) u.standFx--;
        drawFullFighter(ctx, u.h, x, y, 0.88, isEnemy, tick, u.standFx > 0 || battle.active === u);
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
