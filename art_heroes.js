const SVG_SPRITE_CACHE = {};
const SVG_NS = ['http:/', '/www.w3.org', '/2000/svg'].join('');

function buildHeroSvgBody(id, pal) {
  if (id === 'iggy') {
    return `
      <ellipse cx="56" cy="108" rx="22" ry="15" fill="#1b1b1b" stroke="#080317" stroke-width="3"/>
      <ellipse cx="64" cy="110" rx="12" ry="10" fill="#ffffff"/>
      <rect x="40" y="116" width="8" height="16" rx="3" fill="#1b1b1b" stroke="#080317" stroke-width="2.5"/>
      <rect x="64" y="116" width="8" height="16" rx="3" fill="#1b1b1b" stroke="#080317" stroke-width="2.5"/>
      <path d="M58 82 L50 58 L66 76 Z" fill="#1b1b1b" stroke="#080317" stroke-width="3" stroke-linejoin="round"/>
      <path d="M72 82 L82 58 L82 78 Z" fill="#1b1b1b" stroke="#080317" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="68" cy="88" r="16" fill="#1b1b1b" stroke="#080317" stroke-width="3"/>
      <ellipse cx="74" cy="92" rx="9" ry="7" fill="#ffffff"/>
      <circle cx="80" cy="89" r="3" fill="#111"/>
      <circle cx="71" cy="84" r="5" fill="#fff" stroke="#080317" stroke-width="2"/>
      <circle cx="72.5" cy="84" r="2.5" fill="#111"/>
      <circle cx="71.5" cy="83" r="1" fill="#fff"/>
    `;
  }

  let cape = '';
  if (['jotaro', 'dio', 'giorno', 'bruno', 'gyro', 'valentine', 'pucci', 'avdol'].includes(id)) {
    cape = `<path d="M46 66 Q24 96 18 134 L48 128 Z" fill="url(#coat_${id})" stroke="#080317" stroke-width="3" stroke-linejoin="round"/>`;
  }

  let torsoDetail = `<path d="M50 64 L60 76 L70 64" fill="none" stroke="#ffd700" stroke-width="2.5"/>`;
  if (id === 'jotaro') {
    torsoDetail = `<path d="M63 66 Q72 72 79 68" fill="none" stroke="#ffd700" stroke-width="4" stroke-linecap="round"/>`;
  } else if (id === 'dio') {
    torsoDetail = `<rect x="51" y="64" width="18" height="22" rx="3" fill="#181818"/><circle cx="71" cy="78" r="4.5" fill="#00e676" stroke="#080317" stroke-width="1.5"/>`;
  } else if (id === 'giorno') {
    torsoDetail = `<ellipse cx="66" cy="77" rx="6" ry="8.5" fill="${pal.skin}" stroke="#080317" stroke-width="2"/><circle cx="51" cy="72" r="4" fill="#1565c0" stroke="#080317" stroke-width="1.5"/>`;
  } else if (id === 'bruno') {
    torsoDetail = `<circle cx="52" cy="72" r="3.5" fill="#111"/><circle cx="66" cy="82" r="3.5" fill="#111"/><circle cx="54" cy="90" r="3.5" fill="#111"/>`;
  } else if (id === 'diavolo') {
    torsoDetail = `<path d="M44 66 L76 66 M45 76 L75 76 M46 86 L74 86 M52 64 L52 96 M68 64 L68 96" stroke="#880e4f" stroke-width="2"/>`;
  } else if (id === 'mista') {
    torsoDetail = `<rect x="44" y="65" width="32" height="6" fill="#ff1744"/><rect x="56" y="64" width="8" height="32" fill="#ff1744"/>`;
  } else if (id === 'pucci') {
    torsoDetail = `<rect x="63" y="67" width="4" height="19" fill="#ffd700"/><rect x="58" y="73" width="14" height="4" fill="#ffd700"/>`;
  } else if (id === 'valentine') {
    torsoDetail = `<rect x="62" y="65" width="9" height="17" fill="#ffffff" stroke="#080317" stroke-width="1.5"/>`;
  } else if (id === 'gyro') {
    torsoDetail = `<circle cx="48" cy="98" r="5.5" fill="#76ff03" stroke="#080317" stroke-width="2"/><circle cx="72" cy="98" r="5.5" fill="#76ff03" stroke="#080317" stroke-width="2"/>`;
  } else if (id === 'avdol') {
    torsoDetail = `<circle cx="64" cy="76" r="5" fill="#ffd700" stroke="#080317" stroke-width="1.5"/>`;
  } else if (id === 'okuyasu') {
    torsoDetail = `<rect x="50" y="67" width="6" height="6" fill="#ffd700" stroke="#080317" stroke-width="1.2"/><rect x="65" y="67" width="6" height="6" fill="#ffd700" stroke="#080317" stroke-width="1.2"/>`;
  }

  return `
    ${cape}
    <path d="M44 98 L57 98 L53 118 L42 136 L34 136 L43 117 Z" fill="${pal.legs}" stroke="#080317" stroke-width="3" stroke-linejoin="round"/>
    <path d="M62 98 L75 98 L79 118 L82 136 L72 136 L68 118 Z" fill="${pal.legs}" stroke="#080317" stroke-width="3" stroke-linejoin="round"/>
    <path d="M32 136 L45 136 L46 131 L34 131 Z" fill="#111" stroke="#080317" stroke-width="2.5"/>
    <path d="M71 136 L86 136 L83 131 L71 131 Z" fill="#111" stroke="#080317" stroke-width="2.5"/>
    <rect x="44" y="94" width="32" height="6" rx="2" fill="#ffd700" stroke="#080317" stroke-width="2.5"/>
    <path d="M40 63 L80 63 L74 95 L46 95 Z" fill="url(#body_${id})" stroke="#080317" stroke-width="3" stroke-linejoin="round"/>
    ${torsoDetail}
    <path d="M39 65 L31 82 L38 86 L44 70 Z" fill="${pal.main}" stroke="#080317" stroke-width="2.5"/>
    <rect x="54" y="54" width="12" height="10" fill="${pal.skin}" stroke="#080317" stroke-width="2.5"/>
    <path d="M54 55 L66 55 L61 60 L54 58 Z" fill="${pal.shade}"/>
  `;
}
function buildHeroSvgHead(id, pal) {
  if (id === 'iggy') return '';

  const faceBase = `
    <ellipse cx="45" cy="42" rx="3.2" ry="5.5" fill="${pal.shade}" stroke="#080317" stroke-width="2.2"/>
    <path d="M46 28 Q60 22 74 30 L75 43 L66 56 L51 52 L45 43 Z" fill="${pal.skin}" stroke="#080317" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M49 44 L53 48 M52 43 L56 47" stroke="${pal.shade}" stroke-width="1.8" stroke-linecap="round"/>
    <ellipse cx="59" cy="39" rx="4.2" ry="3" fill="#ffffff" stroke="#080317" stroke-width="1.8"/>
    <circle cx="60" cy="39" r="2.4" fill="${pal.eye}"/>
    <circle cx="60.4" cy="39" r="1.2" fill="#080317"/>
    <circle cx="59.2" cy="38" r="1" fill="#ffffff"/>
    <ellipse cx="70" cy="39" rx="3.6" ry="3" fill="#ffffff" stroke="#080317" stroke-width="1.8"/>
    <circle cx="70.8" cy="39" r="2.2" fill="${pal.eye}"/>
    <circle cx="71.2" cy="39" r="1.1" fill="#080317"/>
    <circle cx="70" cy="38" r="0.9" fill="#ffffff"/>
    <path d="M53 34 L63 36.5 M66 36.5 L74 34" stroke="#080317" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M65 39 L66.8 44.5 L64.5 45.2" fill="none" stroke="#080317" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M61 49.5 Q65 48.5 69 49.8" fill="none" stroke="#8d493a" stroke-width="2" stroke-linecap="round"/>
  `;

  let hair = '';
  if (id === 'jotaro') {
    hair = `
      <path d="M43 35 L46 19 L76 19 L76 33 L56 33 L48 39 Z" fill="#140b38" stroke="#080317" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M62 31 L84 33 L81 36.5 L61 34.5 Z" fill="#0b0521" stroke="#080317" stroke-width="2.5"/>
      <rect x="57" y="23" width="6.5" height="5.5" fill="#ffd700" stroke="#080317" stroke-width="1.2"/>
      <rect x="65" y="24" width="5" height="4.5" fill="#ffd700" stroke="#080317" stroke-width="1.2"/>
    `;
  } else if (id === 'dio') {
    hair = `
      <path d="M42 40 L40 24 L52 12 L62 19 L75 15 L80 30 L71 29 L61 26 L51 32 Z" fill="#ffea00" stroke="#080317" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="65" cy="30" r="3" fill="#00e676" stroke="#080317" stroke-width="1.4"/>
    `;
  } else if (id === 'giorno') {
    hair = `
      <path d="M44 36 C44 18 76 18 76 35 C68 29 52 29 44 36 Z" fill="#ffd700" stroke="#080317" stroke-width="2.8"/>
      <circle cx="57" cy="27" r="5" fill="#ffd700" stroke="#080317" stroke-width="2.4"/>
      <circle cx="65" cy="27" r="5" fill="#ffd700" stroke="#080317" stroke-width="2.4"/>
      <circle cx="73" cy="28" r="5" fill="#ffd700" stroke="#080317" stroke-width="2.4"/>
    `;
  } else if (id === 'josuke') {
    hair = `
      <rect x="44" y="15" width="42" height="17" rx="7" fill="#1a1a2e" stroke="#080317" stroke-width="2.8"/>
      <path d="M52 20 L78 20" stroke="#5c6bc0" stroke-width="2" stroke-linecap="round"/>
    `;
  } else if (id === 'joseph') {
    hair = `
      <rect x="44" y="17" width="32" height="11" rx="3" fill="#5d4037" stroke="#080317" stroke-width="2.8"/>
      <rect x="45" y="24" width="30" height="3.5" fill="#00e676"/>
      <ellipse cx="62" cy="28.5" rx="24" ry="4.5" fill="#4e342e" stroke="#080317" stroke-width="2.5"/>
    `;
  } else if (id === 'kakyoin') {
    hair = `
      <path d="M44 36 C44 18 76 18 76 35 L66 30 L50 32 Z" fill="#d50000" stroke="#080317" stroke-width="2.8"/>
      <path d="M68 28 Q84 39 78 55 Q72 46 65 34 Z" fill="#d50000" stroke="#080317" stroke-width="2.5" stroke-linejoin="round"/>
    `;
  } else if (id === 'polnareff') {
    hair = `<path d="M47 33 L46 6 L74 6 L73 33 Z" fill="#eceff1" stroke="#080317" stroke-width="2.8" stroke-linejoin="round"/>`;
  } else if (id === 'avdol') {
    hair = `
      <path d="M43 37 C43 17 77 17 77 36 Z" fill="#111" stroke="#080317" stroke-width="2.8"/>
      <rect x="45" y="29" width="30" height="5.5" fill="#ffd700" stroke="#080317" stroke-width="1.8"/>
    `;
  } else if (id === 'okuyasu') {
    hair = `<path d="M47 33 L53 16 L73 20 L72 33 Z" fill="#111" stroke="#080317" stroke-width="2.8" stroke-linejoin="round"/>`;
  } else if (id === 'mista') {
    hair = `
      <path d="M44 35 C44 18 76 18 76 35 Z" fill="#1565c0" stroke="#080317" stroke-width="2.8"/>
      <rect x="46" y="28" width="28" height="4.5" fill="#ff1744" stroke="#080317" stroke-width="1.5"/>
    `;
  }

  return faceBase + hair;
}
function buildHeroSvgExtraHair(id) {
  if (id === 'bruno') {
    return `
      <path d="M43 48 L44 27 Q60 17 76 30 L76 34 L52 34 L50 48 Z" fill="#111" stroke="#080317" stroke-width="2.8" stroke-linejoin="round"/>
      <rect x="55" y="24" width="4" height="4" fill="#ffd700"/><rect x="62" y="24" width="4" height="4" fill="#ffd700"/>
    `;
  }
  if (id === 'fugo') {
    return `<path d="M44 36 C44 18 76 18 76 35 L62 29 L48 33 Z" fill="#eceff1" stroke="#080317" stroke-width="2.8"/>`;
  }
  if (id === 'kira') {
    return `<path d="M44 35 L48 18 L75 20 L75 33 L58 31 Z" fill="#fdd835" stroke="#080317" stroke-width="2.8" stroke-linejoin="round"/>`;
  }
  if (id === 'diavolo') {
    return `<path d="M42 58 L43 26 Q60 16 77 32 L64 30 L50 34 L49 58 Z" fill="#e91e63" stroke="#080317" stroke-width="2.8" stroke-linejoin="round"/>`;
  }
  if (id === 'pucci') {
    return `<path d="M44 35 C44 18 76 18 76 35 L64 31 L50 32 Z" fill="#ffffff" stroke="#080317" stroke-width="2.8"/>`;
  }
  if (id === 'valentine') {
    return `
      <circle cx="51" cy="26" r="8" fill="#ffd700" stroke="#080317" stroke-width="2.5"/>
      <circle cx="61" cy="24" r="8.5" fill="#ffd700" stroke="#080317" stroke-width="2.5"/>
      <circle cx="71" cy="27" r="7.5" fill="#ffd700" stroke="#080317" stroke-width="2.5"/>
    `;
  }
  if (id === 'weather') {
    return `<ellipse cx="59" cy="25" rx="22" ry="15" fill="#ffffff" stroke="#080317" stroke-width="2.8"/>`;
  }
  if (id === 'gyro') {
    return `
      <rect x="47" y="17" width="26" height="11" rx="2" fill="#4e342e" stroke="#080317" stroke-width="2.8"/>
      <ellipse cx="62" cy="28.5" rx="24" ry="4.5" fill="#4e342e" stroke="#080317" stroke-width="2.5"/>
    `;
  }
  if (id === 'johnny') {
    return `<path d="M44 35 C44 18 76 18 76 35 Z" fill="#29b6f6" stroke="#080317" stroke-width="2.8"/>`;
  }
  if (id === 'tooru') {
    return `<circle cx="59" cy="27" r="20" fill="#1c1c1c" stroke="#080317" stroke-width="2.8"/>`;
  }
  return '';
}

const SVG_PALETTES = {
  jotaro:    { main: '#1a237e', dark: '#0c1042', coat: '#140b38', legs: '#120836', skin: '#ffd8be', shade: '#d99e7e', eye: '#00e5ff' },
  dio:       { main: '#fbc02d', dark: '#f57f17', coat: '#d4a017', legs: '#fbc02d', skin: '#ffd8be', shade: '#d99e7e', eye: '#ff1744' },
  giorno:    { main: '#ad1457', dark: '#6a0936', coat: '#880e4f', legs: '#ec407a', skin: '#ffd8be', shade: '#d99e7e', eye: '#00e676' },
  josuke:    { main: '#311b92', dark: '#170b4d', coat: '#311b92', legs: '#1a237e', skin: '#ffd8be', shade: '#d99e7e', eye: '#40c4ff' },
  joseph:    { main: '#4e342e', dark: '#291a17', coat: '#4e342e', legs: '#3e2723', skin: '#ffd8be', shade: '#d99e7e', eye: '#00e676' },
  kakyoin:   { main: '#1b5e20', dark: '#0b2e0e', coat: '#1b5e20', legs: '#008e46', skin: '#ffd8be', shade: '#d99e7e', eye: '#e040fb' },
  polnareff: { main: '#263238', dark: '#101619', coat: '#263238', legs: '#263238', skin: '#ffd8be', shade: '#d99e7e', eye: '#40c4ff' },
  avdol:     { main: '#b71c1c', dark: '#5e0b0b', coat: '#9c1414', legs: '#eceff1', skin: '#795548', shade: '#4e342e', eye: '#ff6d00' },
  iggy:      { main: '#1b1b1b', dark: '#000000', coat: '#1b1b1b', legs: '#1b1b1b', skin: '#ffffff', shade: '#cccccc', eye: '#ffd700' },
  okuyasu:   { main: '#1a237e', dark: '#0c1042', coat: '#1a237e', legs: '#1a237e', skin: '#ffd8be', shade: '#d99e7e', eye: '#40c4ff' },
  mista:     { main: '#1565c0', dark: '#0b3566', coat: '#1565c0', legs: '#1a237e', skin: '#ffd8be', shade: '#d99e7e', eye: '#ffd700' },
  bruno:     { main: '#eceff1', dark: '#b0bec5', coat: '#eceff1', legs: '#eceff1', skin: '#ffd8be', shade: '#d99e7e', eye: '#448aff' },
  fugo:      { main: '#b71c1c', dark: '#630c0c', coat: '#b71c1c', legs: '#b71c1c', skin: '#ffd8be', shade: '#d99e7e', eye: '#aa00ff' },
  kira:      { main: '#4a148c', dark: '#240847', coat: '#4a148c', legs: '#4a148c', skin: '#ffd8be', shade: '#d99e7e', eye: '#f48fb1' },
  diavolo:   { main: '#ffd8be', dark: '#d99e7e', coat: '#880e4f', legs: '#263238', skin: '#ffd8be', shade: '#d99e7e', eye: '#00e676' },
  pucci:     { main: '#311b92', dark: '#170b4d', coat: '#261475', legs: '#1a0b38', skin: '#795548', shade: '#4e342e', eye: '#00e5ff' },
  valentine: { main: '#ad1457', dark: '#5e092e', coat: '#880e4f', legs: '#f48fb1', skin: '#ffd8be', shade: '#d99e7e', eye: '#80d8ff' },
  weather:   { main: '#1565c0', dark: '#0a3566', coat: '#1565c0', legs: '#1565c0', skin: '#ffd8be', shade: '#d99e7e', eye: '#4fc3f7' },
  gyro:      { main: '#311b92', dark: '#170b4d', coat: '#281578', legs: '#1a237e', skin: '#ffd8be', shade: '#d99e7e', eye: '#76ff03' },
  johnny:    { main: '#1976d2', dark: '#0d3f73', coat: '#1976d2', legs: '#1976d2', skin: '#ffd8be', shade: '#d99e7e', eye: '#ff80ab' },
  tooru:     { main: '#37474f', dark: '#1a2226', coat: '#37474f', legs: '#263238', skin: '#ffd8be', shade: '#d99e7e', eye: '#ff5252' }
};
function getHeroSvgImage(hero, onReady) {
  if (SVG_SPRITE_CACHE[hero.id]) return SVG_SPRITE_CACHE[hero.id];
  const pal = SVG_PALETTES[hero.id] || SVG_PALETTES.jotaro;
  const frontArm = hero.id === 'iggy' ? '' : `
    <path d="M55 68 L64 82 L82 78 L80 86 L60 90 L49 72 Z" fill="${pal.main}" stroke="#080317" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="84" cy="81" r="5.5" fill="${pal.skin}" stroke="#080317" stroke-width="2.5"/>
    ${hero.id === 'mista' ? '<rect x="84" y="75" width="16" height="6" rx="2" fill="#eceff1" stroke="#080317" stroke-width="2"/>' : ''}
  `;

  const svgStr = `
    <svg xmlns="${SVG_NS}" width="120" height="150" viewBox="0 0 120 150">
      <defs>
        <linearGradient id="body_${hero.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${pal.main}"/>
          <stop offset="100%" stop-color="${pal.dark}"/>
        </linearGradient>
        <linearGradient id="coat_${hero.id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${pal.coat}"/>
          <stop offset="100%" stop-color="#080317"/>
        </linearGradient>
      </defs>
      ${buildHeroSvgBody(hero.id, pal)}
      ${buildHeroSvgHead(hero.id, pal)}
      ${buildHeroSvgExtraHair(hero.id)}
      ${frontArm}
    </svg>
  `.trim();

  const img = new Image();
  img.onload = () => { if (onReady) onReady(); };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
  SVG_SPRITE_CACHE[hero.id] = img;
  return img;
}

function drawFullFighter(ctx, hero, x, y, scale, flip = false, tick = 0, showStand = false) {
  const renderNow = () => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -scale : scale, scale);

    const breathe = Math.sin(tick * 0.08) * 1.8;

    const shadow = ctx.createRadialGradient(0, 38, 2, 0, 38, 30);
    shadow.addColorStop(0, 'rgba(0,0,0,0.85)');
    shadow.addColorStop(1, 'transparent');
    ctx.fillStyle = shadow;
    ctx.beginPath(); ctx.ellipse(0, 38, 30, 8, 0, 0, Math.PI * 2); ctx.fill();

    if (typeof drawAnatomicStand === 'function') {
      drawAnatomicStand(ctx, hero, tick, showStand);
    }

    const img = getHeroSvgImage(hero, () => {
      if (tick === 0 && ctx.canvas) {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        renderNow();
      }
    });

    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, -44, -64 + breathe, 88, 110);
    }

    ctx.restore();
  };

  renderNow();
}
