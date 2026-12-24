let scene3d = null, camera3d = null, renderer3d = null, arenaGroup3d = null, unitsGroup3d = null, fxGroup3d = null;
let dirLight3d = null, toonGradTex = null;
let pedRenderer = null, pedScene = null, pedCamera = null, pedModel = null, pedRaf = null, pedRotY = 0.35;
const FACE_TEX_CACHE = {}, TORSO_TEX_CACHE = {};

function getToonGradient() {
  if (toonGradTex) return toonGradTex;
  const data = new Uint8Array([80, 80, 80, 255, 190, 190, 190, 255, 255, 255, 255, 255]);
  toonGradTex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  toonGradTex.needsUpdate = true;
  return toonGradTex;
}

function getHeroFaceTexture(hero) {
  if (FACE_TEX_CACHE[hero.id]) return FACE_TEX_CACHE[hero.id];
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const isDark = (hero.id === 'pucci' || hero.id === 'avdol');
  ctx.fillStyle = isDark ? '#795548' : '#ffd8be';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = isDark ? '#4e342e' : '#c98a6b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(74, 152); ctx.lineTo(92, 168);
  ctx.moveTo(84, 148); ctx.lineTo(100, 164);
  ctx.moveTo(182, 152); ctx.lineTo(164, 168);
  ctx.moveTo(172, 148); ctx.lineTo(156, 164);
  ctx.stroke();

  const drawEye = (cx) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(cx, 122, 22, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#070314'; ctx.lineWidth = 4; ctx.stroke();

    ctx.fillStyle = hero.standColor || '#00e5ff';
    ctx.beginPath(); ctx.arc(cx, 122, 11.5, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#070314';
    ctx.beginPath(); ctx.arc(cx, 122, 5.5, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(cx - 4, 117, 4, 0, Math.PI * 2); ctx.fill();
  };
  drawEye(96);
  drawEye(160);

  ctx.strokeStyle = '#070314'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(72, 98); ctx.lineTo(116, 108);
  ctx.moveTo(184, 98); ctx.lineTo(140, 108);
  ctx.stroke();

  ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(128, 125); ctx.lineTo(132, 148); ctx.lineTo(123, 152); ctx.stroke();

  ctx.strokeStyle = '#8d493a'; ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(110, 174); ctx.quadraticCurveTo(128, 169, 146, 174); ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  FACE_TEX_CACHE[hero.id] = tex;
  return tex;
}

function getHeroTorsoTexture(hero) {
  if (TORSO_TEX_CACHE[hero.id]) return TORSO_TEX_CACHE[hero.id];
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const isDark = (hero.id === 'pucci' || hero.id === 'avdol');
  const skin = isDark ? '#795548' : '#ffd8be';

  ctx.fillStyle = hero.color || '#311b92';
  ctx.fillRect(0, 0, 256, 256);

  if (hero.id === 'dio' || hero.id === 'diavolo') {
    ctx.fillStyle = skin;
    ctx.fillRect(88, 20, 80, 220);
    ctx.strokeStyle = '#b57b5c'; ctx.lineWidth = 4;
    ctx.strokeRect(102, 70, 22, 28); ctx.strokeRect(132, 70, 22, 28);
    ctx.strokeRect(102, 106, 22, 28); ctx.strokeRect(132, 106, 22, 28);
    if (hero.id === 'diavolo') {
      ctx.strokeStyle = '#880e4f'; ctx.lineWidth = 5;
      for (let g = 0; g < 256; g += 26) {
        ctx.beginPath(); ctx.moveTo(0, g); ctx.lineTo(256, g); ctx.moveTo(g, 0); ctx.lineTo(g, 256); ctx.stroke();
      }
    }
  } else if (hero.id === 'bruno') {
    ctx.fillStyle = '#eceff1'; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#111111';
    for (let x = 24; x < 240; x += 48) {
      for (let y = 24; y < 240; y += 48) {
        ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else if (hero.id === 'mista') {
    ctx.fillStyle = '#ff1744';
    ctx.fillRect(0, 40, 256, 22); ctx.fillRect(116, 0, 24, 256);
  } else if (hero.id === 'giorno') {
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.arc(128, 95, 28, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(128, 10); ctx.lineTo(128, 250); ctx.stroke();
    ctx.fillStyle = '#ffd700';
    Array.of(70, 125, 180).forEach(py => { ctx.beginPath(); ctx.arc(128, py, 6, 0, Math.PI * 2); ctx.fill(); });
  }

  const tex = new THREE.CanvasTexture(c);
  TORSO_TEX_CACHE[hero.id] = tex;
  return tex;
}

function makeAnimeMesh(geo, colorHex, opts = {}) {
  const matParams = {
    color: opts.map ? 0xffffff : colorHex,
    map: opts.map || null,
    gradientMap: getToonGradient(),
    transparent: !!opts.transparent,
    opacity: opts.opacity !== undefined ? opts.opacity : 1
  };
  const mat = new THREE.MeshToonMaterial(matParams);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = !opts.noShadow;
  mesh.receiveShadow = true;

  if (!opts.noOutline) {
    const outMat = new THREE.MeshBasicMaterial({
      color: opts.outlineColor || 0x070314,
      side: THREE.BackSide,
      transparent: !!opts.transparent,
      opacity: opts.opacity !== undefined ? opts.opacity * 0.9 : 1
    });
    const outline = new THREE.Mesh(geo, outMat);
    outline.scale.setScalar(opts.outlineScale || 1.055);
    mesh.add(outline);
  }
  return mesh;
}
function init3DEngine() {
  const container = document.getElementById('battle-3d');
  if (!container || typeof THREE === 'undefined') return false;
  if (!renderer3d) {
    renderer3d = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer3d.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer3d.shadowMap.enabled = true;
    renderer3d.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer3d.domElement);
  }
  const w = container.clientWidth || window.innerWidth;
  const h = container.clientHeight || (window.innerHeight - 160);
  renderer3d.setSize(w, h);

  scene3d = new THREE.Scene();
  // Фирменный изометрический ракурс камеры 3/4 как в TMNT Legends
  camera3d = new THREE.PerspectiveCamera(40, w / h, 0.1, 140);
  camera3d.position.set(-2.4, 5.7, 11.6);
  camera3d.lookAt(0.2, 1.35, 0);

  scene3d.add(new THREE.AmbientLight(0xffffff, 0.8));

  dirLight3d = new THREE.DirectionalLight(0xffe082, 1.35);
  dirLight3d.position.set(6, 14, 9);
  dirLight3d.castShadow = true;
  scene3d.add(dirLight3d);

  const rimLight = new THREE.PointLight(0xe040fb, 1.6, 28);
  rimLight.position.set(0, 6.5, -6);
  scene3d.add(rimLight);

  arenaGroup3d = new THREE.Group();
  unitsGroup3d = new THREE.Group();
  fxGroup3d = new THREE.Group();
  scene3d.add(arenaGroup3d, unitsGroup3d, fxGroup3d);
  return true;
}

function build3DArena(theme) {
  if (!scene3d || !arenaGroup3d) return;
  while (arenaGroup3d.children.length) arenaGroup3d.remove(arenaGroup3d.children[0]);

  const isCairo = theme === 'cairo';
  const isMorioh = theme === 'morioh';

  const skyColor = isCairo ? 0x290412 : (isMorioh ? 0xffb300 : 0x0a1547);
  const floorColor = isCairo ? 0x420e21 : (isMorioh ? 0x5d4037 : 0x162b75);
  const accentColor = isCairo ? 0xff5252 : (isMorioh ? 0xffee58 : 0x00e5ff);

  scene3d.background = new THREE.Color(skyColor);
  scene3d.fog = new THREE.FogExp2(skyColor, 0.026);
  dirLight3d.color.setHex(isCairo ? 0xff8a65 : (isMorioh ? 0xfff59d : 0x80d8ff));

  const floor = makeAnimeMesh(new THREE.CylinderGeometry(12, 12.5, 0.7, 40), floorColor, { noOutline: true });
  floor.position.y = -0.35;
  arenaGroup3d.add(floor);

  const trim = makeAnimeMesh(new THREE.TorusGeometry(12, 0.16, 10, 48), 0xffd700, { noOutline: true });
  trim.rotation.x = Math.PI / 2;
  arenaGroup3d.add(trim);

  const ring1 = new THREE.Mesh(
    new THREE.RingGeometry(4.3, 4.55, 48),
    new THREE.MeshBasicMaterial({ color: accentColor, side: THREE.DoubleSide })
  );
  ring1.rotation.x = -Math.PI / 2; ring1.position.y = 0.02;
  arenaGroup3d.add(ring1);

  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(2.7, 24, 24),
    new THREE.MeshBasicMaterial({ color: isCairo ? 0xff1744 : (isMorioh ? 0xffffff : 0xe0f7fa) })
  );
  moon.position.set(1.5, 5.8, -18);
  arenaGroup3d.add(moon);

  if (isCairo) {
    const p1 = makeAnimeMesh(new THREE.ConeGeometry(3.8, 4.6, 4), 0x69142c);
    p1.position.set(-5.8, 2.3, -12); p1.rotation.y = 0.45;
    const p2 = makeAnimeMesh(new THREE.ConeGeometry(4.6, 5.6, 4), 0x520d21);
    p2.position.set(6.5, 2.8, -13); p2.rotation.y = 0.25;
    arenaGroup3d.add(p1, p2);
  } else if (isMorioh) {
    Array.of(-7.5, -4.8, 4.8, 7.5).forEach((bx, idx) => {
      const bh = 3.2 + (idx % 2) * 2.1;
      const b = makeAnimeMesh(new THREE.BoxGeometry(2.1, bh, 2.1), 0x4e342e);
      b.position.set(bx, bh / 2, -10.5);
      arenaGroup3d.add(b);
    });
  } else {
    Array.of(-6.2, 6.2).forEach(cx => {
      const col = makeAnimeMesh(new THREE.CylinderGeometry(0.42, 0.5, 4.8, 16), 0x3949ab);
      col.position.set(cx, 2.4, -5.5);
      const cap = makeAnimeMesh(new THREE.BoxGeometry(1.15, 0.35, 1.15), 0xffd700);
      cap.position.set(cx, 4.9, -5.5);
      arenaGroup3d.add(col, cap);
    });
  }

  for (let m = 0; m < 6; m++) {
    const glyph = makeAnimeMesh(new THREE.BoxGeometry(0.35, 0.35, 0.12), 0xe040fb, { noShadow: true });
    glyph.position.set((m - 2.5) * 2.6, 3.8 + (m % 2), -6.5);
    glyph.userData = { isGlyph: true, phase: m * 1.1 };
    arenaGroup3d.add(glyph);
  }
}

function spawn3DSkillEffect(fxType, srcUnit, dstUnit, colorHex) {
  if (!fxGroup3d || !srcUnit || !dstUnit || !srcUnit.mesh3d || !dstUnit.mesh3d) return;
  const sPos = srcUnit.mesh3d.position.clone().add(new THREE.Vector3(0, 1.5, 0));
  const dPos = dstUnit.mesh3d.position.clone().add(new THREE.Vector3(0, 1.4, 0));
  const col = new THREE.Color(colorHex || '#ffd700');

  if (fxType === 'explosion') {
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 18, 18),
      new THREE.MeshBasicMaterial({ color: 0xff3d00, transparent: true, opacity: 0.92 })
    );
    orb.position.copy(dPos);
    orb.userData = { type: 'explode', life: 26, maxLife: 26 };
    fxGroup3d.add(orb);
  } else if (fxType === 'emerald' || fxType === 'timestop' || fxType === 'beam') {
    const count = fxType === 'beam' ? 1 : 9;
    for (let i = 0; i < count; i++) {
      const geo = fxType === 'beam'
        ? new THREE.CylinderGeometry(0.20, 0.20, sPos.distanceTo(dPos), 12)
        : new THREE.OctahedronGeometry(0.17, 0);
      const proj = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col }));
      if (fxType === 'beam') {
        proj.position.copy(sPos).lerp(dPos, 0.5);
        proj.lookAt(dPos);
        proj.rotateX(Math.PI / 2);
        proj.userData = { type: 'beam', life: 22, maxLife: 22 };
      } else {
        proj.position.copy(sPos).add(new THREE.Vector3((Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.6));
        proj.userData = { type: 'proj', start: proj.position.clone(), end: dPos.clone(), delay: i * 2, life: 24, maxLife: 24 };
      }
      fxGroup3d.add(proj);
    }
  }

  const wave = new THREE.Mesh(
    new THREE.RingGeometry(0.22, 0.48, 24),
    new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 0.95 })
  );
  wave.position.copy(dPos);
  wave.lookAt(camera3d.position);
  wave.userData = { type: 'ring', life: 20, maxLife: 20 };
  fxGroup3d.add(wave);
}
function build3DHumanCharacter(hero) {
  const charRoot = new THREE.Group();
  const mainHex = hero.color || '#651fff';
  const skinHex = (hero.id === 'pucci' || hero.id === 'avdol') ? 0x6d4c41 : 0xffd8be;
  const pantsHex = hero.id === 'dio' ? 0xfbc02d : (hero.id === 'giorno' ? 0xec407a : (hero.id === 'bruno' ? 0xeceff1 : (hero.id === 'kakyoin' ? 0x008e46 : 0x14112b)));

  const buildLeg = (side) => {
    const legGrp = new THREE.Group();
    const thigh = makeAnimeMesh(new THREE.CylinderGeometry(0.15, 0.12, 0.48, 12), pantsHex);
    thigh.position.y = 0.72;
    const shin = makeAnimeMesh(new THREE.CylinderGeometry(0.12, 0.10, 0.48, 12), pantsHex);
    shin.position.set(0, 0.28, side * 0.04);
    const boot = makeAnimeMesh(new THREE.BoxGeometry(0.22, 0.14, 0.36), 0x111116);
    boot.position.set(0, 0.07, 0.08 + side * 0.04);
    legGrp.add(thigh, shin, boot);
    legGrp.position.set(side * 0.22, 0, side * 0.06);
    legGrp.rotation.y = side * -0.15;
    return legGrp;
  };
  charRoot.add(buildLeg(-1), buildLeg(1));

  const pelvis = makeAnimeMesh(new THREE.CylinderGeometry(0.27, 0.24, 0.22, 14), pantsHex);
  pelvis.position.y = 0.98;
  const belt = makeAnimeMesh(new THREE.CylinderGeometry(0.285, 0.285, 0.09, 14), 0xffd700);
  belt.position.y = 1.07;
  const buckle = makeAnimeMesh(new THREE.BoxGeometry(0.14, 0.12, 0.08), 0xffab00);
  buckle.position.set(0, 1.07, 0.28);
  charRoot.add(pelvis, belt, buckle);

  const torsoGrp = new THREE.Group();
  torsoGrp.position.y = 1.12;
  const torsoTex = getHeroTorsoTexture(hero);
  const chest = makeAnimeMesh(new THREE.CylinderGeometry(0.41, 0.26, 0.76, 18), mainHex, { map: torsoTex });
  chest.position.y = 0.38;
  chest.scale.set(1.08, 1, 0.78);
  chest.rotation.y = -Math.PI / 2;
  torsoGrp.add(chest);

  if (hero.id === 'jotaro') {
    const chain = makeAnimeMesh(new THREE.TorusGeometry(0.16, 0.025, 8, 16, Math.PI), 0xffd700);
    chain.position.set(0.08, 0.62, 0.31); chain.rotation.z = Math.PI + 0.3;
    torsoGrp.add(chain);
  } else if (hero.id === 'dio') {
    const heart = makeAnimeMesh(new THREE.SphereGeometry(0.09, 10, 10), 0x00e676);
    heart.position.set(0, 0.56, 0.32);
    torsoGrp.add(heart);
  } else if (hero.id === 'pucci') {
    const crossV = makeAnimeMesh(new THREE.BoxGeometry(0.05, 0.34, 0.05), 0xffd700);
    crossV.position.set(0, 0.46, 0.32);
    const crossH = makeAnimeMesh(new THREE.BoxGeometry(0.22, 0.05, 0.05), 0xffd700);
    crossH.position.set(0, 0.54, 0.32);
    torsoGrp.add(crossV, crossH);
  }

  const buildArm = (side) => {
    const armGrp = new THREE.Group();
    armGrp.position.set(side * 0.46, 0.68, 0);
    const shoulder = makeAnimeMesh(new THREE.SphereGeometry(0.15, 12, 12), mainHex);
    const upper = makeAnimeMesh(new THREE.CylinderGeometry(0.11, 0.095, 0.36, 10), mainHex);
    upper.position.y = -0.18;
    const fore = makeAnimeMesh(new THREE.CylinderGeometry(0.095, 0.08, 0.34, 10), mainHex);
    fore.position.set(0, -0.34, 0.16);
    fore.rotation.x = -1.1;
    const fist = makeAnimeMesh(new THREE.SphereGeometry(0.105, 10, 10), skinHex);
    fist.position.set(0, -0.42, 0.32);
    armGrp.add(shoulder, upper, fore, fist);
    armGrp.rotation.z = side * 0.22;
    armGrp.rotation.x = side === 1 ? -0.45 : -0.15;
    return armGrp;
  };
  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);
  torsoGrp.add(leftArm, rightArm);

  let capeMesh = null;
  if (Array.of('jotaro', 'dio', 'giorno', 'bruno', 'gyro', 'valentine', 'pucci', 'avdol').includes(hero.id)) {
    capeMesh = makeAnimeMesh(new THREE.BoxGeometry(0.82, 1.32, 0.07), mainHex);
    capeMesh.position.set(0, 0.08, -0.34);
    capeMesh.rotation.x = 0.22;
    torsoGrp.add(capeMesh);
  }

  const neck = makeAnimeMesh(new THREE.CylinderGeometry(0.11, 0.13, 0.18, 12), skinHex);
  neck.position.y = 0.82;

  const headGrp = new THREE.Group();
  headGrp.position.y = 1.08;

  const faceTex = getHeroFaceTexture(hero);
  const cranium = makeAnimeMesh(new THREE.SphereGeometry(0.31, 24, 24), skinHex, { map: faceTex });
  cranium.scale.set(0.92, 1.08, 0.96);
  cranium.rotation.y = -Math.PI / 2;
  headGrp.add(cranium);

  torsoGrp.add(neck, headGrp);
  charRoot.add(torsoGrp);
  charRoot.userData = { torsoGrp, headGrp, leftArm, rightArm, capeMesh };
  return charRoot;
}
function attach3DHairAndStand(charRoot, hero) {
  const headGrp = charRoot.userData.headGrp;
  const goldHex = 0xffd700;
  let hairHex = 0x140b38;
  if (Array.of('dio', 'giorno', 'kira', 'valentine').includes(hero.id)) hairHex = 0xffd700;
  else if (hero.id === 'kakyoin') hairHex = 0xd50000;
  else if (Array.of('polnareff', 'fugo', 'pucci', 'weather').includes(hero.id)) hairHex = 0xeceff1;
  else if (hero.id === 'diavolo') hairHex = 0xe91e63;
  else if (hero.id === 'mista') hairHex = 0x1565c0;
  else if (hero.id === 'johnny') hairHex = 0x29b6f6;
  else if (Array.of('joseph', 'gyro').includes(hero.id)) hairHex = 0x5d4037;

  if (headGrp) {
    const cap = makeAnimeMesh(new THREE.SphereGeometry(0.33, 18, 18, 0, Math.PI * 2, 0, Math.PI * 0.58), hairHex);
    cap.position.set(0, 0.04, -0.02);
    cap.rotation.x = -0.18;
    headGrp.add(cap);

    if (hero.id === 'jotaro') {
      const visor = makeAnimeMesh(new THREE.BoxGeometry(0.44, 0.05, 0.28), 0x0b0521);
      visor.position.set(0, 0.14, 0.28); visor.rotation.x = 0.18;
      const b1 = makeAnimeMesh(new THREE.BoxGeometry(0.11, 0.10, 0.04), goldHex); b1.position.set(-0.07, 0.23, 0.30);
      const b2 = makeAnimeMesh(new THREE.BoxGeometry(0.09, 0.09, 0.04), goldHex); b2.position.set(0.06, 0.22, 0.30);
      headGrp.add(visor, b1, b2);
    } else if (hero.id === 'giorno') {
      Array.of(-0.13, 0, 0.13).forEach(rx => {
        const roll = makeAnimeMesh(new THREE.TorusGeometry(0.068, 0.032, 8, 14), goldHex);
        roll.position.set(rx, 0.23, 0.26);
        headGrp.add(roll);
      });
    } else if (hero.id === 'josuke' || hero.id === 'okuyasu') {
      const pomp = makeAnimeMesh(new THREE.BoxGeometry(0.40, 0.24, 0.64), hairHex);
      pomp.position.set(0, 0.32, 0.12);
      headGrp.add(pomp);
    } else if (hero.id === 'polnareff') {
      const tower = makeAnimeMesh(new THREE.CylinderGeometry(0.22, 0.27, 0.68, 14), hairHex);
      tower.position.set(0, 0.52, -0.02);
      headGrp.add(tower);
    } else if (hero.id === 'dio') {
      for (let s = -2; s <= 2; s++) {
        const spike = makeAnimeMesh(new THREE.ConeGeometry(0.11, 0.34, 6), goldHex);
        spike.position.set(s * 0.13, 0.34, -0.02);
        spike.rotation.z = s * -0.35;
        headGrp.add(spike);
      }
      const gem = makeAnimeMesh(new THREE.SphereGeometry(0.045, 8, 8), 0x00e676);
      gem.position.set(0, 0.15, 0.30);
      headGrp.add(gem);
    } else if (hero.id === 'kakyoin') {
      const bang = makeAnimeMesh(new THREE.ConeGeometry(0.10, 0.42, 8), hairHex);
      bang.position.set(0.18, 0.04, 0.24); bang.rotation.x = 0.3; bang.rotation.z = -0.25;
      headGrp.add(bang);
    } else if (hero.id === 'joseph' || hero.id === 'gyro') {
      const brim = makeAnimeMesh(new THREE.CylinderGeometry(0.58, 0.58, 0.045, 20), hairHex);
      brim.position.set(0, 0.22, 0.02);
      const crown = makeAnimeMesh(new THREE.CylinderGeometry(0.31, 0.33, 0.22, 16), hairHex);
      crown.position.set(0, 0.33, 0.02);
      headGrp.add(brim, crown);
    } else if (hero.id === 'weather') {
      const cloud = makeAnimeMesh(new THREE.SphereGeometry(0.45, 16, 16), 0xffffff);
      cloud.position.set(0, 0.26, -0.02);
      headGrp.add(cloud);
    }
  }

  const standRoot = new THREE.Group();
  const stHex = hero.standColor || '#e040fb';
  const stTorso = makeAnimeMesh(new THREE.CylinderGeometry(0.48, 0.27, 1.05, 16), stHex, { transparent: true, opacity: 0.88 });
  stTorso.position.y = 1.65; stTorso.scale.set(1.12, 1, 0.78);

  const stPelvis = makeAnimeMesh(new THREE.CylinderGeometry(0.26, 0.14, 0.55, 12), stHex, { transparent: true, opacity: 0.72 });
  stPelvis.position.y = 0.88;

  const stHead = makeAnimeMesh(new THREE.SphereGeometry(0.30, 18, 18), stHex, { transparent: true, opacity: 0.92 });
  stHead.position.y = 2.42;

  Array.of(-0.10, 0.10).forEach(sx => {
    const se = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    se.position.set(sx, 2.44, 0.27);
    standRoot.add(se);
  });

  Array.of(-0.56, 0.56).forEach(px => {
    const pad = makeAnimeMesh(new THREE.SphereGeometry(0.24, 12, 12), goldHex, { transparent: true, opacity: 0.92 });
    pad.position.set(px, 2.02, 0);
    standRoot.add(pad);
  });

  if (hero.id === 'kira') {
    Array.of(-0.14, 0.14).forEach(ex => {
      const catEar = makeAnimeMesh(new THREE.ConeGeometry(0.09, 0.26, 6), stHex);
      catEar.position.set(ex, 2.75, 0);
      standRoot.add(catEar);
    });
  } else if (hero.id === 'valentine') {
    Array.of(-0.12, 0.12).forEach(ex => {
      const bunnyEar = makeAnimeMesh(new THREE.CylinderGeometry(0.06, 0.07, 0.52, 10), 0x80d8ff);
      bunnyEar.position.set(ex, 2.86, 0);
      standRoot.add(bunnyEar);
    });
  } else if (hero.id === 'polnareff') {
    const rapier = makeAnimeMesh(new THREE.CylinderGeometry(0.02, 0.04, 1.35, 8), 0xffffff);
    rapier.rotation.x = Math.PI / 2; rapier.position.set(0.55, 1.55, 0.85);
    standRoot.add(rapier);
  }

  const barrageGroup = new THREE.Group();
  for (let b = 0; b < 6; b++) {
    const fist = makeAnimeMesh(new THREE.SphereGeometry(0.16, 10, 10), b % 2 === 0 ? stHex : goldHex, { transparent: true, opacity: 0.9 });
    fist.position.set(((b % 3) - 1) * 0.36, 1.5 + Math.floor(b / 3) * 0.42, 0.6 + (b % 2) * 0.35);
    fist.userData = { baseZ: fist.position.z, phase: b * 1.3 };
    barrageGroup.add(fist);
  }
  barrageGroup.visible = false;
  standRoot.add(barrageGroup);

  standRoot.add(stTorso, stPelvis, stHead);
  standRoot.position.set(0, 0.35, -0.85);
  charRoot.add(standRoot);
  charRoot.userData.standRoot = standRoot;
  charRoot.userData.barrageGroup = barrageGroup;
}

function create3DFighterMesh(hero, isEnemy) {
  const root = new THREE.Group();

  if (hero.id === 'iggy') {
    const body = makeAnimeMesh(new THREE.BoxGeometry(0.68, 0.48, 0.88), 0x1b1b1b);
    body.position.y = 0.44;
    const belly = makeAnimeMesh(new THREE.BoxGeometry(0.52, 0.36, 0.55), 0xffffff, { noOutline: true });
    belly.position.set(0, 0.40, 0.14);
    const head = makeAnimeMesh(new THREE.SphereGeometry(0.36, 16, 16), 0x1b1b1b);
    head.position.set(0, 0.86, 0.36);
    const e1 = makeAnimeMesh(new THREE.ConeGeometry(0.11, 0.34, 6), 0x1b1b1b); e1.position.set(-0.20, 1.24, 0.32);
    const e2 = makeAnimeMesh(new THREE.ConeGeometry(0.11, 0.34, 6), 0x1b1b1b); e2.position.set(0.20, 1.24, 0.32);
    root.add(body, belly, head, e1, e2);
    attach3DHairAndStand(root, hero);
  } else {
    const human = build3DHumanCharacter(hero);
    root.add(human);
    root.userData = Object.assign(root.userData, human.userData);
    attach3DHairAndStand(root, hero);
  }

  // Пьедестал под ногами как в TMNT Legends + 3D-кристалл прицела над головой
  const pod = makeAnimeMesh(new THREE.CylinderGeometry(0.66, 0.76, 0.12, 24), isEnemy ? 0x4a0e22 : 0x1b337a, { noOutline: true });
  pod.position.y = 0.06;
  const selRing = new THREE.Mesh(
    new THREE.RingGeometry(0.68, 0.84, 28),
    new THREE.MeshBasicMaterial({ color: isEnemy ? 0xff1744 : 0xffd700, side: THREE.DoubleSide, visible: false })
  );
  selRing.rotation.x = -Math.PI / 2;
  selRing.position.y = 0.13;

  const targetCrystal = makeAnimeMesh(new THREE.OctahedronGeometry(0.18, 0), isEnemy ? 0xff1744 : 0xffd700);
  targetCrystal.position.set(0, 3.25, 0);
  targetCrystal.visible = false;

  root.add(pod, selRing, targetCrystal);
  root.rotation.y = isEnemy ? -Math.PI * 0.42 : Math.PI * 0.42;
  root.userData.selRing = selRing;
  root.userData.targetCrystal = targetCrystal;
  root.userData.isEnemy = isEnemy;
  return root;
}
function sync3DBattleUnits(battle) {
  if (!unitsGroup3d || !battle) return;
  while (unitsGroup3d.children.length) unitsGroup3d.remove(unitsGroup3d.children[0]);

  const placeTeam = (list, isEnemy) => {
    list.forEach((u, i) => {
      const mesh = create3DFighterMesh(u.h, isEnemy);
      const zPos = (i - (list.length - 1) / 2) * 2.25;
      const xPos = isEnemy ? 3.2 : -3.2;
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

  if (arenaGroup3d) {
    arenaGroup3d.children.forEach(c => {
      if (c.userData && c.userData.isGlyph) {
        c.position.y = 4.0 + Math.sin(tick * 0.05 + c.userData.phase) * 0.45;
        c.rotation.y = tick * 0.03 + c.userData.phase;
      }
    });
  }

  if (fxGroup3d) {
    for (let i = fxGroup3d.children.length - 1; i >= 0; i--) {
      const fx = fxGroup3d.children.at(i);
      const d = fx.userData;
      if (d.delay && d.delay > 0) { d.delay--; fx.visible = false; continue; }
      fx.visible = true;
      d.life--;
      const p = 1 - (d.life / d.maxLife);
      if (d.type === 'proj') {
        fx.position.lerpVectors(d.start, d.end, p);
        fx.rotation.x += 0.3; fx.rotation.y += 0.3;
      } else if (d.type === 'explode') {
        fx.scale.setScalar(1 + p * 4.5);
        fx.material.opacity = 1 - p;
      } else if (d.type === 'ring') {
        fx.scale.setScalar(1 + p * 3.8);
        fx.material.opacity = 1 - p;
      } else if (d.type === 'beam') {
        fx.scale.set(1 - p * 0.6, 1, 1 - p * 0.6);
      }
      if (d.life <= 0) fxGroup3d.remove(fx);
    }
  }

  let targetCamX = -2.4 + Math.sin(tick * 0.012) * 0.45;
  let targetCamZ = 11.6;
  let targetLookX = 0.2;
  if (battle.busy && battle.active && battle.active.mesh3d) {
    targetCamX = battle.active.mesh3d.position.x * 0.35 - 1.2;
    targetCamZ = 10.0;
    targetLookX = battle.active.mesh3d.position.x * 0.25;
  }
  camera3d.position.x += (targetCamX - camera3d.position.x) * 0.1;
  camera3d.position.z += (targetCamZ - camera3d.position.z) * 0.1;
  camera3d.lookAt(targetLookX, 1.35, 0);

  const updateGroup3d = (list, isEnemy) => {
    const alive = list.filter(x => x.hp > 0);
    list.forEach((u, idx) => {
      if (!u.mesh3d) return;
      if (u.hp <= 0) { u.mesh3d.visible = false; return; }
      u.mesh3d.visible = true;

      const lunge = (u.ox || 0) * 0.052;
      u.mesh3d.position.x = u.baseX3d + lunge;

      const ud = u.mesh3d.userData;
      if (ud.torsoGrp) {
        ud.torsoGrp.position.y = 1.12 + Math.sin(tick * 0.09 + idx) * 0.035;
        ud.torsoGrp.rotation.y = u.standFx > 0 ? 0.35 : Math.sin(tick * 0.05 + idx) * 0.06;
      }
      if (ud.rightArm) {
        ud.rightArm.rotation.x = u.standFx > 0 ? -1.45 : -0.45 + Math.sin(tick * 0.1 + idx) * 0.08;
      }
      if (ud.capeMesh) {
        ud.capeMesh.rotation.x = 0.24 + Math.sin(tick * 0.14 + idx) * 0.1;
      }

      const st = ud.standRoot;
      const bar = ud.barrageGroup;
      if (st) {
        const activeStand = u.standFx > 0 || battle.active === u;
        st.position.z = activeStand ? 1.05 : -0.88;
        st.position.y = 0.38 + Math.sin(tick * 0.15 + idx) * 0.14;
        st.scale.setScalar(activeStand ? 1.25 : 0.94);
        if (bar) {
          bar.visible = u.standFx > 0;
          if (bar.visible) {
            bar.children.forEach(f => {
              f.position.z = f.userData.baseZ + ((tick * 0.35 + f.userData.phase) % 1.1);
            });
          }
        }
      }

      const ring = ud.selRing;
      const crystal = ud.targetCrystal;
      const isTarget = isEnemy && alive.at(Math.min(battle.targetIdx, alive.length - 1)) === u;
      if (ring) {
        ring.visible = isTarget || battle.active === u;
        ring.material.color.setHex(battle.active === u ? 0xffd700 : 0xff1744);
      }
      if (crystal) {
        crystal.visible = isTarget || battle.active === u;
        crystal.rotation.y = tick * 0.08;
        crystal.position.y = 3.25 + Math.sin(tick * 0.15) * 0.12;
      }

      const headVec = new THREE.Vector3(u.mesh3d.position.x, 2.95, u.mesh3d.position.z);
      headVec.project(camera3d);
      u.drawX = (headVec.x * 0.5 + 0.5) * canvasW;
      u.drawY = (-headVec.y * 0.5 + 0.5) * canvasH + 45;
    });
  };

  updateGroup3d(battle.allies, false);
  updateGroup3d(battle.enemies, true);

  renderer3d.render(scene3d, camera3d);
}

// ИНТЕРАКТИВНЫЙ 3D-ПЬЕДЕСТАЛ ОСМОТРА В МЕНЮ ГЕРОЕВ (КРУТИТЬ ПАЛЬЦЕМ НА 360°)
function open3DPedestal(hero) {
  const wrap = document.getElementById('pedestal-3d-wrap');
  if (!wrap || typeof THREE === 'undefined') return false;
  close3DPedestal();

  pedRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  pedRenderer.setSize(136, 156);
  pedRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  wrap.innerHTML = '';
  wrap.appendChild(pedRenderer.domElement);

  pedScene = new THREE.Scene();
  pedCamera = new THREE.PerspectiveCamera(38, 136 / 156, 0.1, 30);
  pedCamera.position.set(0, 2.2, 5.4);
  pedCamera.lookAt(0, 1.45, 0);

  pedScene.add(new THREE.AmbientLight(0xffffff, 0.85));
  const dLight = new THREE.DirectionalLight(0xffe082, 1.3);
  dLight.position.set(3, 7, 5);
  pedScene.add(dLight);

  pedModel = create3DFighterMesh(hero, false);
  pedRotY = 0.35;
  pedModel.rotation.y = pedRotY;
  pedScene.add(pedModel);

  let lastX = 0, dragging = false;
  pedRenderer.domElement.addEventListener('touchstart', e => {
    dragging = true;
    lastX = e.touches.item(0).clientX;
  });
  pedRenderer.domElement.addEventListener('touchmove', e => {
    if (!dragging) return;
    const cx = e.touches.item(0).clientX;
    pedRotY += (cx - lastX) * 0.03;
    lastX = cx;
  });
  pedRenderer.domElement.addEventListener('touchend', () => { dragging = false; });

  let pTick = 0;
  function stepPedestal() {
    if (!pedRenderer || !pedScene || !pedCamera || !pedModel) return;
    pTick++;
    if (!dragging) pedRotY += 0.015;
    pedModel.rotation.y = pedRotY;
    const st = pedModel.userData.standRoot;
    if (st) st.position.y = 0.38 + Math.sin(pTick * 0.1) * 0.12;
    pedRenderer.render(pedScene, pedCamera);
    pedRaf = requestAnimationFrame(stepPedestal);
  }
  stepPedestal();
  return true;
}

function close3DPedestal() {
  if (pedRaf) { cancelAnimationFrame(pedRaf); pedRaf = null; }
  if (pedRenderer) { pedRenderer.dispose(); pedRenderer = null; }
  pedScene = null; pedCamera = null; pedModel = null;
}
