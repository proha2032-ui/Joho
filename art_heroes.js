const PIXEL_HERO_BASE = [
  "......HHHHHH......",
  ".....HHHHHHHH.....",
  "....HHHHHHHHHH....",
  "....HSSSSSSSSHH...",
  "....HSSESSSESHH...",
  "....HSSSSSSSSHH...",
  ".....SSSSSSSS.....",
  "......SSSSSS......",
  "....BBBBBBBBBB....",
  "...BBBBCCCCBBBB...",
  "..BBBBBCCCCBBBBB..",
  "..SSBBBCCCCBBBSS..",
  "..SSBBBBBBBBBBSS..",
  "....BBBBBBBBBB....",
  "....LLLL..LLLL....",
  "...LLLL....LLLL...",
  "...LLLL....LLLL...",
  "..FFFF......FFFF.."
];

const HERO_PALETTES = {
  jotaro:    { H: '#140b38', S: '#ffcdb2', E: '#00e5ff', B: '#1a237e', C: '#ffd700', L: '#120836', F: '#0d0d12', hat: 'cap', coat: '#120836' },
  dio:       { H: '#ffea00', S: '#ffcdb2', E: '#ff1744', B: '#fbc02d', C: '#00e676', L: '#f57f17', F: '#ffd700', hat: 'dio', coat: '#d4a017' },
  giorno:    { H: '#ffd700', S: '#ffcdb2', E: '#00e676', B: '#ad1457', C: '#ffcdb2', L: '#ec407a', F: '#1a237e', hat: 'rolls', coat: '#ad1457' },
  josuke:    { H: '#1a1a2e', S: '#ffcdb2', E: '#40c4ff', B: '#311b92', C: '#ffd700', L: '#1a237e', F: '#111111', hat: 'pomp' },
  joseph:    { H: '#5d4037', S: '#ffcdb2', E: '#00e676', B: '#4e342e', C: '#00e676', L: '#3e2723', F: '#1b5e20', hat: 'fedora' },
  kakyoin:   { H: '#d50000', S: '#ffcdb2', E: '#e040fb', B: '#1b5e20', C: '#ffd700', L: '#008e46', F: '#111111', hat: 'nori' },
  polnareff: { H: '#eceff1', S: '#ffcdb2', E: '#40c4ff', B: '#263238', C: '#ffcdb2', L: '#263238', F: '#111111', hat: 'tower' },
  avdol:     { H: '#111111', S: '#6d4c41', E: '#ff6d00', B: '#b71c1c', C: '#ffd700', L: '#eceff1', F: '#5d4037', hat: 'band', coat: '#b71c1c' },
  iggy:      { H: '#212121', S: '#ffffff', E: '#ffd700', B: '#212121', C: '#ffffff', L: '#212121', F: '#212121', dog: true },
  okuyasu:   { H: '#111111', S: '#ffcdb2', E: '#40c4ff', B: '#1a237e', C: '#ffd700', L: '#1a237e', F: '#111111', hat: 'pomp' },
  mista:     { H: '#1565c0', S: '#ffcdb2', E: '#ffd700', B: '#1565c0', C: '#ff1744', L: '#1a237e', F: '#263238', hat: 'beanie' },
  bruno:     { H: '#111111', S: '#ffcdb2', E: '#448aff', B: '#eceff1', C: '#111111', L: '#eceff1', F: '#111111', hat: 'bob', coat: '#eceff1' },
  fugo:      { H: '#eceff1', S: '#ffcdb2', E: '#aa00ff', B: '#b71c1c', C: '#111111', L: '#b71c1c', F: '#111111', hat: 'bob' },
  kira:      { H: '#fdd835', S: '#ffcdb2', E: '#f48fb1', B: '#4a148c', C: '#1a237e', L: '#4a148c', F: '#111111' },
  diavolo:   { H: '#e91e63', S: '#ffcdb2', E: '#00e676', B: '#ffcdb2', C: '#880e4f', L: '#263238', F: '#111111', hat: 'long' },
  pucci:     { H: '#ffffff', S: '#6d4c41', E: '#00e5ff', B: '#311b92', C: '#ffd700', L: '#1a0b38', F: '#111111', coat: '#311b92' },
  valentine: { H: '#ffd700', S: '#ffcdb2', E: '#80d8ff', B: '#ad1457', C: '#ffffff', L: '#f48fb1', F: '#111111', hat: 'curls', coat: '#ad1457' },
  weather:   { H: '#ffffff', S: '#ffcdb2', E: '#4fc3f7', B: '#1565c0', C: '#eceff1', L: '#1565c0', F: '#111111', hat: 'fluffy' },
  gyro:      { H: '#4e342e', S: '#ffcdb2', E: '#76ff03', B: '#311b92', C: '#76ff03', L: '#1a237e', F: '#3e2723', hat: 'cowboy', coat: '#311b92' },
  johnny:    { H: '#29b6f6', S: '#ffcdb2', E: '#ff80ab', B: '#1976d2', C: '#ffffff', L: '#1976d2', F: '#111111', hat: 'beanie' },
  tooru:     { H: '#1c1c1c', S: '#ffcdb2', E: '#ff5252', B: '#37474f', C: '#ff1744', L: '#263238', F: '#111111', hat: 'afro' }
};

function drawPixelMatrix(ctx, matrix, palette, pxSize, ox, oy) {
  const rows = matrix.length, cols = matrix[0].length;
  // Чёрный 1-пиксельный контур вокруг спрайта
  ctx.fillStyle = '#070312';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (matrix[r][c] !== '.') {
        ctx.fillRect(ox + (c - 1) * pxSize, oy + r * pxSize, pxSize * 3, pxSize);
        ctx.fillRect(ox + c * pxSize, oy + (r - 1) * pxSize, pxSize, pxSize * 3);
      }
    }
  }
  // Цветные пиксели
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = matrix[r][c];
      if (ch !== '.' && palette[ch]) {
        ctx.fillStyle = palette[ch];
        ctx.fillRect(ox + c * pxSize, oy + r * pxSize, pxSize, pxSize);
      }
    }
  }
}
function drawFullFighter(ctx, hero, x, y, scale, flip = false, tick = 0, showStand = false) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(flip ? -scale : scale, scale);

  const bob = Math.round(Math.sin(tick * 0.12)) * 2;
  const p = 3; // размер одного ретро-пикселя

  // Пиксельная тень под ногами
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.fillRect(-21, 34, 42, 6);
  ctx.fillRect(-15, 32, 30, 10);

  if (typeof drawAnatomicStand === 'function') {
    drawAnatomicStand(ctx, hero, tick, showStand);
  }

  const pal = HERO_PALETTES[hero.id] || HERO_PALETTES.jotaro;
  ctx.translate(0, bob);

  // Пиксельный пёс Игги
  if (pal.dog) {
    const dogGrid = [
      "...HH......HH...",
      "...HHH....HHH...",
      "...HHHHHHHHHH...",
      "...HSSHHHHSSH...",
      "...HSSESSSESH...",
      "....SSSSSSSS....",
      "..BBBBBBBBBBBB..",
      ".BBBBSSSSSSBBBB.",
      ".BBBBSSSSSSBBBB.",
      "..BB..BB..BB..BB"
    ];
    drawPixelMatrix(ctx, dogGrid, pal, p, -24, 4);
    ctx.restore();
    return;
  }

  // Плащи для владельцев
  if (pal.coat) {
    const wave = Math.round(Math.sin(tick * 0.16)) * 3;
    ctx.fillStyle = '#070312';
    ctx.fillRect(-27 + wave, -6, 12, 36);
    ctx.fillStyle = pal.coat;
    ctx.fillRect(-24 + wave, -3, 9, 30);
  }

  // Основное пиксельное тело чиби-бойца
  drawPixelMatrix(ctx, PIXEL_HERO_BASE, pal, p, -27, -24);

  // Уникальные пиксельные шляпы и причёски поверх головы
  ctx.fillStyle = '#070312';
  if (pal.hat === 'cap') {
    ctx.fillRect(6, -15, 18, 6);
    ctx.fillStyle = pal.H; ctx.fillRect(6, -13, 15, 3);
    ctx.fillStyle = '#ffd700'; ctx.fillRect(3, -21, 6, 4);
  } else if (pal.hat === 'rolls') {
    ctx.fillRect(-3, -30, 21, 9);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(0, -27, 4, 4); ctx.fillRect(6, -27, 4, 4); ctx.fillRect(12, -27, 4, 4);
  } else if (pal.hat === 'pomp') {
    ctx.fillRect(-9, -33, 27, 12);
    ctx.fillStyle = pal.H; ctx.fillRect(-6, -30, 21, 9);
  } else if (pal.hat === 'tower') {
    ctx.fillRect(-12, -42, 24, 21);
    ctx.fillStyle = '#eceff1'; ctx.fillRect(-9, -39, 18, 18);
  } else if (pal.hat === 'fedora' || pal.hat === 'cowboy') {
    ctx.fillRect(-24, -21, 48, 6);
    ctx.fillStyle = pal.H; ctx.fillRect(-21, -19, 42, 3);
  } else if (pal.hat === 'fluffy' || pal.hat === 'afro') {
    ctx.fillRect(-21, -33, 42, 18);
    ctx.fillStyle = pal.H; ctx.fillRect(-18, -30, 36, 15);
  } else if (pal.hat === 'curls') {
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(-18, -27, 36, 12);
  } else if (pal.hat === 'band') {
    ctx.fillStyle = '#ffd700'; ctx.fillRect(-15, -18, 30, 3);
  } else if (pal.hat === 'beanie') {
    ctx.fillStyle = pal.C; ctx.fillRect(-15, -18, 30, 3);
  }

  ctx.restore();
}
