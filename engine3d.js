let scene3d = null, camera3d = null, renderer3d = null, arenaGroup3d = null, unitsGroup3d = null;
let dirLight3d = null, ambientLight3d = null;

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
  camera3d = new THREE.PerspectiveCamera(42, w / h, 0.1, 120);
  camera3d.position.set(0, 5.4, 11.8);
  camera3d.lookAt(0, 1.3, 0);

  ambientLight3d = new THREE.AmbientLight(0xffffff, 0.65);
  scene3d.add(ambientLight3d);

  dirLight3d = new THREE.DirectionalLight(0xffe082, 1.2);
  dirLight3d.position.set(5, 12, 8);
  dirLight3d.castShadow = true;
  scene3d.add(dirLight3d);

  const rimLight = new THREE.PointLight(0xe040fb, 1.4, 25);
  rimLight.position.set(0, 6, -6);
  scene3d.add(rimLight);

  arenaGroup3d = new THREE.Group();
  unitsGroup3d = new THREE.Group();
  scene3d.add(arenaGroup3d);
  scene3d.add(unitsGroup3d);
  return true;
}

function build3DArena(theme) {
  if (!scene3d || !arenaGroup3d) return;
  while (arenaGroup3d.children.length) arenaGroup3d.remove(arenaGroup3d.children[0]);

  const isCairo = theme === 'cairo';
  const isMorioh = theme === 'morioh';

  const skyColor = isCairo ? 0x240410 : (isMorioh ? 0xffb300 : 0x0b1647);
  const floorColor = isCairo ? 0x3b0d1d : (isMorioh ? 0x4e342e : 0x15286e);
  const accentColor = isCairo ? 0xff5252 : (isMorioh ? 0xffee58 : 0x00e5ff);

  scene3d.background = new THREE.Color(skyColor);
  scene3d.fog = new THREE.FogExp2(skyColor, 0.032);
  dirLight3d.color.setHex(isCairo ? 0xff8a65 : (isMorioh ? 0xfff59d : 0x80d8ff));

  const floorGeo = new THREE.CylinderGeometry(11, 11, 0.6, 36);
  const floorMat = new THREE.MeshStandardMaterial({ color: floorColor, roughness: 0.55, metalness: 0.2 });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.position.y = -0.3;
  floor.receiveShadow = true;
  arenaGroup3d.add(floor);

  const ringGeo = new THREE.RingGeometry(4.2, 4.45, 48);
  const ringMat = new THREE.MeshBasicMaterial({ color: accentColor, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.02;
  arenaGroup3d.add(ring);

  const moonGeo = new THREE.SphereGeometry(2.2, 24, 24);
  const moonMat = new THREE.MeshBasicMaterial({ color: isCairo ? 0xff1744 : (isMorioh ? 0xffffff : 0xe0f7fa) });
  const moon = new THREE.Mesh(moonGeo, moonMat);
  moon.position.set(0, 5.2, -16);
  arenaGroup3d.add(moon);

  if (isCairo) {
    const pyrGeo = new THREE.ConeGeometry(3.5, 4.2, 4);
    const pyrMat = new THREE.MeshToonMaterial({ color: 0x5c1328 });
    const p1 = new THREE.Mesh(pyrGeo, pyrMat); p1.position.set(-5.5, 2.1, -11); p1.rotation.y = 0.4;
    const p2 = new THREE.Mesh(pyrGeo, pyrMat); p2.position.set(6.2, 2.6, -12); p2.scale.set(1.3, 1.3, 1.3);
    arenaGroup3d.add(p1, p2);
  } else if (isMorioh) {
    const bMat = new THREE.MeshToonMaterial({ color: 0x3e2723 });
    [-7, -4.5, 4.5, 7].forEach((bx, idx) => {
      const bh = 3 + (idx % 2) * 1.8;
      const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, bh, 1.8), bMat);
      b.position.set(bx, bh / 2, -9.5);
      arenaGroup3d.add(b);
    });
  } else {
    const colGeo = new THREE.CylinderGeometry(0.35, 0.42, 4.2, 16);
    const colMat = new THREE.MeshToonMaterial({ color: 0x3949ab });
    [-5.8, 5.8].forEach(cx => {
      const col = new THREE.Mesh(colGeo, colMat);
      col.position.set(cx, 2.1, -5.5);
      col.castShadow = true;
      arenaGroup3d.add(col);
    });
  }
}
function create3DFighterMesh(hero, isEnemy) {
  const root = new THREE.Group();
  const mainCol = new THREE.Color(hero.color || '#651fff');
  const standCol = new THREE.Color(hero.standColor || '#e040fb');
  const skinHex = (hero.id === 'pucci' || hero.id === 'avdol') ? 0x6d4c41 : 0xffd5bd;

  const bodyMat = new THREE.MeshToonMaterial({ color: mainCol });
  const skinMat = new THREE.MeshToonMaterial({ color: skinHex });
  const darkMat = new THREE.MeshToonMaterial({ color: 0x14112b });
  const goldMat = new THREE.MeshToonMaterial({ color: 0xffd700 });

  if (hero.id === 'iggy') {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.9), darkMat);
    body.position.y = 0.45; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 16), darkMat);
    head.position.set(0, 0.85, 0.35); head.castShadow = true;
    const earGeo = new THREE.ConeGeometry(0.12, 0.32, 6);
    const e1 = new THREE.Mesh(earGeo, darkMat); e1.position.set(-0.2, 1.22, 0.32);
    const e2 = new THREE.Mesh(earGeo, darkMat); e2.position.set(0.2, 1.22, 0.32);
    root.add(body, head, e1, e2);
  } else {
    const legGeo = new THREE.CylinderGeometry(0.14, 0.12, 0.9, 12);
    const legL = new THREE.Mesh(legGeo, darkMat); legL.position.set(-0.22, 0.45, 0); legL.castShadow = true;
    const legR = new THREE.Mesh(legGeo, darkMat); legR.position.set(0.22, 0.45, 0.08); legR.castShadow = true;

    const torsoGeo = new THREE.CylinderGeometry(0.38, 0.25, 0.92, 14);
    const torso = new THREE.Mesh(torsoGeo, bodyMat);
    torso.position.y = 1.32; torso.castShadow = true;

    const armGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.72, 10);
    const armL = new THREE.Mesh(armGeo, bodyMat); armL.position.set(-0.46, 1.35, 0); armL.rotation.z = 0.25;
    const armR = new THREE.Mesh(armGeo, bodyMat); armR.position.set(0.46, 1.35, 0.2); armR.rotation.x = -0.6; armR.rotation.z = -0.25;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 20), skinMat);
    head.position.set(0, 2.08, 0.04); head.castShadow = true;

    const eyeMat = new THREE.MeshBasicMaterial({ color: standCol });
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeMat); eyeL.position.set(-0.12, 2.1, 0.34);
    const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeMat); eyeR.position.set(0.12, 2.1, 0.34);

    let hairColor = 0x140b38;
    if (['dio', 'giorno', 'kira', 'valentine'].includes(hero.id)) hairColor = 0xffd700;
    else if (hero.id === 'kakyoin') hairColor = 0xd50000;
    else if (['polnareff', 'fugo', 'pucci', 'weather'].includes(hero.id)) hairColor = 0xeceff1;
    else if (hero.id === 'diavolo') hairColor = 0xe91e63;
    else if (hero.id === 'mista') hairColor = 0x1565c0;
    else if (hero.id === 'johnny') hairColor = 0x29b6f6;
    else if (['joseph', 'gyro'].includes(hero.id)) hairColor = 0x5d4037;

    const hairMat = new THREE.MeshToonMaterial({ color: hairColor });
    const hairMesh = new THREE.Mesh(new THREE.SphereGeometry(0.37, 16, 16), hairMat);
    hairMesh.position.set(0, 2.16, -0.02);

    if (hero.id === 'polnareff') {
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.65, 14), hairMat);
      tower.position.set(0, 2.6, 0);
      root.add(tower);
    } else if (hero.id === 'josuke' || hero.id === 'okuyasu') {
      const pomp = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.28, 0.68), hairMat);
      pomp.position.set(0, 2.42, 0.14);
      root.add(pomp);
    } else if (hero.id === 'jotaro') {
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.32), hairMat);
      visor.position.set(0, 2.24, 0.34);
      const badge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.05), goldMat);
      badge.position.set(0, 2.34, 0.36);
      root.add(visor, badge);
    } else if (hero.id === 'giorno') {
      [-0.14, 0, 0.14].forEach(rx => {
        const roll = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.035, 8, 14), goldMat);
        roll.position.set(rx, 2.34, 0.32);
        root.add(roll);
      });
    } else if (hero.id === 'joseph' || hero.id === 'gyro') {
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 20), hairMat);
      brim.position.set(0, 2.32, 0.02);
      root.add(brim);
    }

    if (['jotaro', 'dio', 'giorno', 'bruno', 'gyro', 'valentine', 'pucci', 'avdol'].includes(hero.id)) {
      const cape = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.35, 0.08), bodyMat);
      cape.position.set(0, 1.15, -0.34);
      cape.rotation.x = 0.18;
      root.add(cape);
    }

    root.add(legL, legR, torso, armL, armR, head, eyeL, eyeR, hairMesh);
  }

  const standGroup = new THREE.Group();
  const stMat = new THREE.MeshToonMaterial({ color: standCol, transparent: true, opacity: 0.85 });
  const stTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.28, 1.05, 14), stMat);
  stTorso.position.y = 1.65;
  const stHead = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), stMat);
  stHead.position.y = 2.42;
  const stEyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const sEyeL = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), stEyeMat); sEyeL.position.set(-0.11, 2.44, 0.29);
  const sEyeR = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), stEyeMat); sEyeR.position.set(0.11, 2.44, 0.29);
  const shGeo = new THREE.SphereGeometry(0.22, 12, 12);
  const shL = new THREE.Mesh(shGeo, goldMat); shL.position.set(-0.54, 2.02, 0);
  const shR = new THREE.Mesh(shGeo, goldMat); shR.position.set(0.54, 2.02, 0);

  standGroup.add(stTorso, stHead, sEyeL, sEyeR, shL, shR);
  standGroup.position.set(0, 0.35, -0.85);
  root.add(standGroup);

  const selRing = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.68, 24),
    new THREE.MeshBasicMaterial({ color: isEnemy ? 0xff1744 : 0xffd700, side: THREE.DoubleSide, visible: false })
  );
  selRing.rotation.x = -Math.PI / 2;
  selRing.position.y = 0.03;
  root.add(selRing);

  root.rotation.y = isEnemy ? -Math.PI * 0.42 : Math.PI * 0.42;
  root.userData = { standGroup, selRing, isEnemy };
  return root;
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
