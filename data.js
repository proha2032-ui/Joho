const CLASSES = {
  PWR: { name: 'Сила', color: '#ff5252', beats: 'AGI' },
  AGI: { name: 'Ловкость', color: '#00e676', beats: 'TECH' },
  TECH: { name: 'Техника', color: '#40c4ff', beats: 'SPIRIT' },
  SPIRIT: { name: 'Дух', color: '#e040fb', beats: 'PWR' }
};

const RARITY = {
  RARE: { label: 'РЕДКИЙ', color: '#00e5ff', cls: 'rare' },
  EPIC: { label: 'ЭПИЧЕСКИЙ', color: '#e040fb', cls: 'epic' },
  LEGEND: { label: 'ЛЕГЕНДАРНЫЙ', color: '#ffd700', cls: 'legend' }
};

const HERO_DB = [
  {
    id: 'jotaro', name: 'Джотаро', stand: 'Star Platinum', cls: 'PWR', rarity: 'LEGEND',
    color: '#1a237e', standColor: '#b388ff', baseHp: 480, baseAtk: 82, speed: 118, unlockShards: 20,
    passive: { name: 'Несокрушимый дух', desc: '+20% к атаке и шанс контратаки' },
    skills: [
      { name: 'Удар с размаху', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.0 },
      { name: 'Star Finger', desc: 'Пробивающий выпад (155%) + Стан', cd: 3, reqStar: 1, type: 'stun', fx: 'beam', mult: 1.55 },
      { name: 'ORA ORA ШКВАЛ', desc: 'Урон по ВСЕМ врагам (115%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'barrage', mult: 1.15 },
      { name: 'STAR PLATINUM: THE WORLD', desc: 'Остановка времени: урон ВСЕМ (145%) + Стан', cd: 5, reqStar: 3, type: 'aoe_stun', fx: 'timestop', mult: 1.45 }
    ]
  },
  {
    id: 'kakyoin', name: 'Какёин', stand: 'Hierophant Green', cls: 'TECH', rarity: 'RARE',
    color: '#1b5e20', standColor: '#00e676', baseHp: 390, baseAtk: 74, speed: 114, unlockShards: 10,
    passive: { name: 'Тактик группы', desc: '+15% к скорости всего отряда' },
    skills: [
      { name: 'Изумрудный выстрел', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'emerald', mult: 1.0 },
      { name: 'Барьер 20 метров', desc: 'Накладывает щит на весь отряд', cd: 3, reqStar: 1, type: 'team_shield', fx: 'shield', mult: 0 },
      { name: 'EMERALD SPLASH', desc: 'Массовый залп по ВСЕМ (110%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'emerald', mult: 1.1 },
      { name: 'Сеть Иерофанта', desc: 'Урон ВСЕМ (125%) + Стан', cd: 5, reqStar: 3, type: 'aoe_stun', fx: 'emerald', mult: 1.25 }
    ]
  },
  {
    id: 'joseph', name: 'Джозеф', stand: 'Hermit Purple', cls: 'AGI', rarity: 'RARE',
    color: '#6d4c41', standColor: '#ea80fc', baseHp: 410, baseAtk: 72, speed: 122, unlockShards: 10,
    passive: { name: 'Твой следующий ход...', desc: '+25% к шансу уклонения и крита' },
    skills: [
      { name: 'Лоза Хамона', desc: 'Урон (100%) + ускорение себя', cd: 0, reqStar: 1, type: 'single_haste', fx: 'slash', mult: 1.0 },
      { name: 'Overdrive Хамона', desc: 'Урон (150%) + Стан цели', cd: 3, reqStar: 1, type: 'stun', fx: 'beam', mult: 1.5 },
      { name: 'Хитрость Джостара', desc: 'Усиливает атаку всего отряда', cd: 4, reqStar: 2, type: 'team_buff', fx: 'heal', mult: 0 },
      { name: 'Спираль Солнца', desc: 'Урон ВСЕМ врагам (130%)', cd: 5, reqStar: 3, type: 'aoe', fx: 'beam', mult: 1.3 }
    ]
  },
  {
    id: 'polnareff', name: 'Польнарефф', stand: 'Silver Chariot', cls: 'AGI', rarity: 'RARE',
    color: '#212121', standColor: '#eceff1', baseHp: 385, baseAtk: 78, speed: 128, unlockShards: 10,
    passive: { name: 'Сброс брони', desc: 'Самый быстрый старт в начале боя' },
    skills: [
      { name: 'Выпад рапирой', desc: 'Быстрый удар (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'slash', mult: 1.05 },
      { name: 'Выстрел клинком', desc: 'Критический урон 1 цели (165%)', cd: 3, reqStar: 1, type: 'single', fx: 'beam', mult: 1.65 },
      { name: 'Иллюзия клонов', desc: 'Урон по ВСЕМ врагам (105%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'slash', mult: 1.05 },
      { name: 'SILVER CHARIOT REQUIEM', desc: 'Шквал клинков ВСЕМ (135%)', cd: 5, reqStar: 3, type: 'aoe', fx: 'barrage', mult: 1.35 }
    ]
  },
  {
    id: 'josuke', name: 'Джоске', stand: 'Crazy Diamond', cls: 'PWR', rarity: 'EPIC',
    color: '#283593', standColor: '#ff80ab', baseHp: 460, baseAtk: 76, speed: 112, unlockShards: 15,
    passive: { name: 'Золотое сердце Морио', desc: 'Лечит самого раненого союзника каждый ход' },
    skills: [
      { name: 'Кулак Даймонда', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.0 },
      { name: 'Исцеление', desc: 'Восстанавливает HP всему отряду', cd: 3, reqStar: 1, type: 'team_heal', fx: 'heal', mult: 0 },
      { name: 'DORARARA!', desc: 'Серия ударов по ВСЕМ (115%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'barrage', mult: 1.15 },
      { name: 'Ярость за причёску', desc: 'Мощный удар ВСЕМ (140%) + Бафф атаки', cd: 5, reqStar: 3, type: 'aoe_buff', fx: 'barrage', mult: 1.4 }
    ]
  },
  {
    id: 'bruno', name: 'Буччеллати', stand: 'Sticky Fingers', cls: 'AGI', rarity: 'EPIC',
    color: '#eceff1', standColor: '#40c4ff', baseHp: 425, baseAtk: 77, speed: 120, unlockShards: 15,
    passive: { name: 'Решимость лидера', desc: '+15% к атаке и скорости отряда' },
    skills: [
      { name: 'Удар застёжкой', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Разрыв пространства', desc: 'Урон (150%) + Стан цели', cd: 3, reqStar: 1, type: 'stun', fx: 'slash', mult: 1.5 },
      { name: 'ARI ARI ARI!', desc: 'Массовый шквал по ВСЕМ (115%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'barrage', mult: 1.15 },
      { name: 'Arrivederci', desc: 'Сокрушительный урон ВСЕМ (135%)', cd: 5, reqStar: 3, type: 'aoe', fx: 'slash', mult: 1.35 }
    ]
  },
  {
    id: 'fugo', name: 'Фуго', stand: 'Purple Haze', cls: 'TECH', rarity: 'EPIC',
    color: '#c62828', standColor: '#aa00ff', baseHp: 380, baseAtk: 83, speed: 116, unlockShards: 15,
    passive: { name: 'Смертельный вирус', desc: 'Отравленные враги получают больше урона' },
    skills: [
      { name: 'Ядовитый выпад', desc: 'Урон (95%) + Яд на 3 хода', cd: 0, reqStar: 1, type: 'poison', fx: 'poison', mult: 0.95 },
      { name: 'Капсула вируса', desc: 'Отравляет ВСЮ команду врага', cd: 3, reqStar: 1, type: 'aoe_poison', fx: 'poison', mult: 0.85 },
      { name: 'Ярость берсерка', desc: 'Урон 1 цели (175%)', cd: 4, reqStar: 2, type: 'single', fx: 'barrage', mult: 1.75 },
      { name: 'UBASHAAA!', desc: 'Урон ВСЕМ (125%) + Сильный яд', cd: 5, reqStar: 3, type: 'aoe_poison', fx: 'explosion', mult: 1.25 }
    ]
  },
  {
    id: 'giorno', name: 'Джорно', stand: 'Gold Experience', cls: 'SPIRIT', rarity: 'LEGEND',
    color: '#ad1457', standColor: '#ffd700', baseHp: 455, baseAtk: 79, speed: 117, unlockShards: 20,
    passive: { name: 'Дар жизни', desc: 'Лечит весь отряд каждый ход' },
    skills: [
      { name: 'Удар жизни', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.0 },
      { name: 'Исцеление отряда', desc: 'Мощный хил + Щит всему отряду', cd: 3, reqStar: 1, type: 'team_heal', fx: 'heal', mult: 0 },
      { name: 'MUDA MUDA ШКВАЛ', desc: 'Урон ВСЕМ (115%) + Хил отряда', cd: 4, reqStar: 2, type: 'aoe_heal', fx: 'barrage', mult: 1.15 },
      { name: 'GOLD EXPERIENCE REQUIEM', desc: 'Обнуление: урон ВСЕМ (140%) + Стан', cd: 5, reqStar: 3, type: 'ger_ult', fx: 'timestop', mult: 1.4 }
    ]
  },
  {
    id: 'kira', name: 'Кира Йошикаге', stand: 'Killer Queen', cls: 'TECH', rarity: 'LEGEND',
    color: '#4a148c', standColor: '#f48fb1', baseHp: 440, baseAtk: 85, speed: 113, unlockShards: 20,
    passive: { name: 'Тихая жизнь', desc: '+25% к урону взрывных навыков' },
    skills: [
      { name: 'Удар кота', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.0 },
      { name: 'Первая бомба', desc: 'Мощный взрыв по 1 цели (180%)', cd: 3, reqStar: 1, type: 'single', fx: 'explosion', mult: 1.8 },
      { name: 'Sheer Heart Attack', desc: 'Взрыв по ВСЕМ врагам (120%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'explosion', mult: 1.2 },
      { name: 'BITES THE DUST', desc: 'Мега-взрыв ВСЕМ (145%) + Стан', cd: 5, reqStar: 3, type: 'aoe_stun', fx: 'explosion', mult: 1.45 }
    ]
  },
  {
    id: 'diavolo', name: 'Дьяволо', stand: 'King Crimson', cls: 'PWR', rarity: 'LEGEND',
    color: '#880e4f', standColor: '#ff1744', baseHp: 465, baseAtk: 86, speed: 121, unlockShards: 20,
    passive: { name: 'Эпитафия', desc: 'Предвидит атаки и повышает крит' },
    skills: [
      { name: 'Багровый удар', desc: 'Урон 1 цели (110%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.1 },
      { name: 'Стирание времени', desc: 'Критический пробой 1 цели (185%)', cd: 3, reqStar: 1, type: 'single', fx: 'slash', mult: 1.85 },
      { name: 'Гнев Императора', desc: 'Урон по ВСЕМ врагам (120%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'barrage', mult: 1.2 },
      { name: 'KING CRIMSON!', desc: 'Вырезает время: урон ВСЕМ (145%) + Стан', cd: 5, reqStar: 3, type: 'aoe_stun', fx: 'timestop', mult: 1.45 }
    ]
  },
  {
    id: 'dio', name: 'ДИО', stand: 'The World', cls: 'SPIRIT', rarity: 'LEGEND',
    color: '#f57f17', standColor: '#ffd700', baseHp: 500, baseAtk: 85, speed: 119, unlockShards: 20,
    passive: { name: 'Вампиризм', desc: 'Восстанавливает HP от нанесённого урона' },
    skills: [
      { name: 'Удар вампира', desc: 'Урон (105%) + Вампиризм', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Бросок ножей', desc: 'Залп ножами по ВСЕМ (110%)', cd: 3, reqStar: 1, type: 'aoe', fx: 'slash', mult: 1.1 },
      { name: 'ZA WARUDO!', desc: 'Остановка времени: Стан ВСЕМ + Урон (125%)', cd: 4, reqStar: 2, type: 'aoe_stun', fx: 'timestop', mult: 1.25 },
      { name: 'ROADA ROLLA DA!', desc: 'Сокрушительный урон ВСЕМ (155%)', cd: 5, reqStar: 3, type: 'aoe', fx: 'explosion', mult: 1.55 }
    ]
  },
  {
    id: 'pucci', name: 'Пуччи', stand: 'Made in Heaven', cls: 'AGI', rarity: 'LEGEND',
    color: '#4a148c', standColor: '#00e5ff', baseHp: 430, baseAtk: 79, speed: 132, unlockShards: 20,
    passive: { name: 'Ускорение времени', desc: '+25% к скорости всего отряда каждый ход' },
    skills: [
      { name: 'Кара небес', desc: 'Быстрый удар (105%)', cd: 0, reqStar: 1, type: 'single_haste', fx: 'slash', mult: 1.05 },
      { name: 'C-MOON: Гравитация', desc: 'Урон (145%) + Стан цели', cd: 3, reqStar: 1, type: 'stun', fx: 'beam', mult: 1.45 },
      { name: 'MADE IN HEAVEN', desc: 'Урон ВСЕМ (110%) + Ускорение отряда', cd: 4, reqStar: 2, type: 'aoe_buff', fx: 'slash', mult: 1.1 },
      { name: 'СБРОС ВСЕЛЕННОЙ', desc: 'Сокрушительный урон ВСЕМ (145%)', cd: 5, reqStar: 3, type: 'aoe', fx: 'timestop', mult: 1.45 }
    ]
  },
  {
    id: 'valentine', name: 'Валентайн', stand: 'D4C', cls: 'SPIRIT', rarity: 'LEGEND',
    color: '#ad1457', standColor: '#80d8ff', baseHp: 475, baseAtk: 77, speed: 112, unlockShards: 20,
    passive: { name: 'Любовный поезд', desc: 'Отражает часть урона и даёт щит в начале боя' },
    skills: [
      { name: 'Удар президента', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Между измерениями', desc: 'Мощный щит всему отряду', cd: 3, reqStar: 1, type: 'team_shield', fx: 'shield', mult: 0 },
      { name: 'DOJYAAAN!', desc: 'Урон ВСЕМ (100%) + Щит отряду', cd: 4, reqStar: 2, type: 'aoe_shield', fx: 'beam', mult: 1.0 },
      { name: 'LOVE TRAIN', desc: 'Хил отряда + Урон ВСЕМ (125%)', cd: 5, reqStar: 3, type: 'aoe_heal', fx: 'heal', mult: 1.25 }
    ]
  },
  {
    id: 'weather', name: 'Уэзер Репорт', stand: 'Heavy Weather', cls: 'TECH', rarity: 'EPIC',
    color: '#1565c0', standColor: '#b3e5fc', baseHp: 410, baseAtk: 76, speed: 115, unlockShards: 15,
    passive: { name: 'Грозовой фронт', desc: 'Повышает шанс крита и урон стихийных атак' },
    skills: [
      { name: 'Удар ветра', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'slash', mult: 1.0 },
      { name: 'Разряд молнии', desc: 'Урон (150%) + Стан цели', cd: 3, reqStar: 1, type: 'stun', fx: 'beam', mult: 1.5 },
      { name: 'Кровавый дождь', desc: 'Урон ВСЕМ (95%) + Яд всем', cd: 4, reqStar: 2, type: 'aoe_poison', fx: 'poison', mult: 0.95 },
      { name: 'HEAVY WEATHER', desc: 'Стан ВСЕМ врагам + Урон (115%)', cd: 5, reqStar: 3, type: 'aoe_stun', fx: 'timestop', mult: 1.15 }
    ]
  },
  {
    id: 'gyro', name: 'Джайро', stand: 'Ball Breaker', cls: 'AGI', rarity: 'EPIC',
    color: '#2e7d32', standColor: '#76ff03', baseHp: 415, baseAtk: 77, speed: 124, unlockShards: 15,
    passive: { name: 'Золотое сечение', desc: '+20% к шансу крита и скорости всего отряда' },
    skills: [
      { name: 'Бросок Steel Ball', desc: 'Урон (105%) + ускорение себя', cd: 0, reqStar: 1, type: 'single_haste', fx: 'emerald', mult: 1.05 },
      { name: 'Урок №4: Вращение', desc: 'Урон (150%) + Стан цели', cd: 3, reqStar: 1, type: 'stun', fx: 'beam', mult: 1.5 },
      { name: 'STEEL BALL RUN', desc: 'Залп шарами по ВСЕМ (105%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'emerald', mult: 1.05 },
      { name: 'BALL BREAKER', desc: 'Сокрушительный пробой ВСЕМ (135%)', cd: 5, reqStar: 3, type: 'aoe_buff', fx: 'timestop', mult: 1.35 }
    ]
  },
  {
    id: 'johnny', name: 'Джонни', stand: 'Tusk Act 4', cls: 'SPIRIT', rarity: 'LEGEND',
    color: '#1976d2', standColor: '#ff80ab', baseHp: 440, baseAtk: 84, speed: 116, unlockShards: 20,
    passive: { name: 'Тёмная решимость', desc: '+25% к атаке за каждого живого союзника' },
    skills: [
      { name: 'Выстрел ногтем', desc: 'Точный выстрел (110%)', cd: 0, reqStar: 1, type: 'single', fx: 'emerald', mult: 1.1 },
      { name: 'Tusk Act 2: Дыра', desc: 'Урон (160%) + Яд на 3 хода', cd: 3, reqStar: 1, type: 'poison', fx: 'beam', mult: 1.6 },
      { name: 'Tusk Act 3: Залп', desc: 'Урон по ВСЕМ врагам (115%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'barrage', mult: 1.15 },
      { name: 'CHUMIMIN! ACT 4', desc: 'Бесконечное вращение ВСЕМ (155%) + Стан!', cd: 5, reqStar: 3, type: 'aoe_stun', fx: 'timestop', mult: 1.55 }
    ]
  },
  {
    id: 'tooru', name: 'Тоору', stand: 'Wonder of U', cls: 'TECH', rarity: 'LEGEND',
    color: '#37474f', standColor: '#ff5252', baseHp: 465, baseAtk: 81, speed: 110, unlockShards: 20,
    passive: { name: 'Поток бедствий', desc: 'В начале хода отравляет случайного врага' },
    skills: [
      { name: 'Тень преследователя', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'slash', mult: 1.05 },
      { name: 'Смертельный дождь', desc: 'Урон ВСЕМ + Яд всем врагам', cd: 3, reqStar: 1, type: 'aoe_poison', fx: 'poison', mult: 0.95 },
      { name: 'Логика бедствия', desc: 'Взрыв у цели (185%) + Стан', cd: 4, reqStar: 2, type: 'stun', fx: 'explosion', mult: 1.85 },
      { name: 'WONDER OF U', desc: 'Катастрофа ВСЕМ (140%) + Щит себе', cd: 5, reqStar: 3, type: 'aoe_shield', fx: 'explosion', mult: 1.4 }
    ]
  }
];

const CHAPTERS = [
  { id: 1, title: 'Глава 1: Улицы Неаполя', desc: '2 волны • Разминка в Колизее', xp: 150, coins: 250, arrows: 8, waves: [
    [{ id: 'kakyoin', lvl: 1, stars: 1 }, { id: 'joseph', lvl: 1, stars: 1 }],
    [{ id: 'polnareff', lvl: 2, stars: 1 }, { id: 'bruno', lvl: 2, stars: 1 }]
  ]},
  { id: 2, title: 'Глава 2: Тень Морио', desc: '2 волны • Столкновение с Джоске и Кирой', xp: 260, coins: 400, arrows: 12, waves: [
    [{ id: 'josuke', lvl: 2, stars: 1 }, { id: 'kakyoin', lvl: 2, stars: 2 }],
    [{ id: 'josuke', lvl: 3, stars: 2 }, { id: 'kira', lvl: 3, stars: 2 }]
  ]},
  { id: 3, title: 'Глава 3: Банда Пассионе', desc: '2 волны • Вирус Фуго и Золотой Ветер', xp: 400, coins: 600, arrows: 18, waves: [
    [{ id: 'fugo', lvl: 3, stars: 2 }, { id: 'bruno', lvl: 3, stars: 2 }],
    [{ id: 'fugo', lvl: 4, stars: 2 }, { id: 'bruno', lvl: 4, stars: 2 }, { id: 'giorno', lvl: 4, stars: 3 }]
  ]},
  { id: 4, title: 'Глава 4: Император Времени', desc: '3 волны • Засада в руинах Рима', xp: 620, coins: 850, arrows: 25, boss: true, waves: [
    [{ id: 'polnareff', lvl: 4, stars: 2 }, { id: 'fugo', lvl: 4, stars: 2 }],
    [{ id: 'kira', lvl: 5, stars: 3 }, { id: 'bruno', lvl: 5, stars: 3 }],
    [{ id: 'kira', lvl: 5, stars: 3 }, { id: 'diavolo', lvl: 6, stars: 3 }]
  ]},
  { id: 5, title: 'Глава 5: Каир — ZA WARUDO', desc: '3 волны • Финальная схватка с ДИО', xp: 900, coins: 1250, arrows: 35, boss: true, waves: [
    [{ id: 'kakyoin', lvl: 5, stars: 3 }, { id: 'polnareff', lvl: 5, stars: 3 }, { id: 'joseph', lvl: 5, stars: 3 }],
    [{ id: 'diavolo', lvl: 6, stars: 3 }, { id: 'kira', lvl: 6, stars: 3 }],
    [{ id: 'diavolo', lvl: 6, stars: 3 }, { id: 'jotaro', lvl: 6, stars: 3 }, { id: 'dio', lvl: 7, stars: 4 }]
  ]},
  { id: 6, title: 'Глава 6: Мыс Канаверал — Ускорение', desc: '3 волны • Против Энрико Пуччи', xp: 1200, coins: 1600, arrows: 45, boss: true, waves: [
    [{ id: 'weather', lvl: 6, stars: 3 }, { id: 'polnareff', lvl: 6, stars: 3 }, { id: 'bruno', lvl: 6, stars: 3 }],
    [{ id: 'diavolo', lvl: 7, stars: 3 }, { id: 'kira', lvl: 7, stars: 3 }, { id: 'giorno', lvl: 7, stars: 3 }],
    [{ id: 'dio', lvl: 7, stars: 4 }, { id: 'weather', lvl: 7, stars: 3 }, { id: 'pucci', lvl: 8, stars: 4 }]
  ]},
  { id: 7, title: 'Глава 7: ФИНАЛ — ЛЮБОВНЫЙ ПОЕЗД', desc: '3 волны • Битва за Святой Труп', xp: 1600, coins: 2200, arrows: 60, boss: true, waves: [
    [{ id: 'josuke', lvl: 7, stars: 3 }, { id: 'jotaro', lvl: 7, stars: 4 }, { id: 'giorno', lvl: 7, stars: 4 }],
    [{ id: 'pucci', lvl: 8, stars: 4 }, { id: 'diavolo', lvl: 8, stars: 4 }, { id: 'dio', lvl: 8, stars: 4 }],
    [{ id: 'pucci', lvl: 8, stars: 4 }, { id: 'dio', lvl: 8, stars: 4 }, { id: 'giorno', lvl: 8, stars: 4 }, { id: 'valentine', lvl: 9, stars: 5 }]
  ]}
];

const TRIALS = [
  { id: 101, title: 'Испытание Хамона (Монеты)', desc: 'Быстрый фарм золота для прокачки', xp: 100, coins: 500, arrows: 5, waves: [
    [{ id: 'joseph', lvl: 2, stars: 2 }, { id: 'josuke', lvl: 2, stars: 2 }]
  ]},
  { id: 102, title: 'Охота за Стрелой (Гача)', desc: 'Фарм Стрел Реквиема', xp: 140, coins: 200, arrows: 18, waves: [
    [{ id: 'giorno', lvl: 3, stars: 2 }, { id: 'bruno', lvl: 3, stars: 2 }]
  ]}
];

const ARENA_TEAMS = [
  { id: 'ar_1', title: 'Отряд Пассионе (Ранг: Бронза)', desc: 'Бой 4 на 4 против банды Буччеллати', xp: 280, coins: 420, arrows: 12, waves: [
    [{ id: 'giorno', lvl: 3, stars: 2 }, { id: 'bruno', lvl: 3, stars: 2 }, { id: 'fugo', lvl: 3, stars: 2 }, { id: 'polnareff', lvl: 3, stars: 2 }]
  ]},
  { id: 'ar_2', title: 'Крестоносцы Звёздной Пыли (Ранг: Серебро)', desc: 'Бой 4 на 4 против команды Джотаро', xp: 450, coins: 650, arrows: 20, waves: [
    [{ id: 'jotaro', lvl: 5, stars: 3 }, { id: 'kakyoin', lvl: 5, stars: 3 }, { id: 'joseph', lvl: 5, stars: 3 }, { id: 'polnareff', lvl: 5, stars: 3 }]
  ]},
  { id: 'ar_3', title: 'Гонщики Steel Ball Run (Ранг: Золото)', desc: 'Бой 4 на 4 против Джайро, Джонни и Валентайна', xp: 750, coins: 1100, arrows: 32, boss: true, waves: [
    [{ id: 'gyro', lvl: 6, stars: 3 }, { id: 'johnny', lvl: 6, stars: 3 }, { id: 'valentine', lvl: 6, stars: 4 }, { id: 'weather', lvl: 6, stars: 3 }]
  ]},
  { id: 'ar_4', title: 'Боги Вселенной JoJo (Ранг: Реквием)', desc: 'Смертельная битва против ДИО, Дьяволо, Пуччи и Тоору', xp: 1300, coins: 1900, arrows: 55, boss: true, waves: [
    [{ id: 'dio', lvl: 8, stars: 4 }, { id: 'diavolo', lvl: 8, stars: 4 }, { id: 'pucci', lvl: 8, stars: 4 }, { id: 'tooru', lvl: 8, stars: 5 }]
  ]}
];

const GACHA_PACKS = [
  { id: 'coin_pack', title: 'Капсула Стенда (x5)', desc: '5 наборов осколков случайных бойцов за монеты', costType: 'coins', cost: 400, cardsCount: 5, minLegendChance: 0.14 },
  { id: 'arrow_pack', title: 'Стрела Реквиема (x5)', desc: 'Повышенный шанс на Легендарных бойцов!', costType: 'arrows', cost: 25, cardsCount: 5, minLegendChance: 0.35 },
  { id: 'mega_pack', title: 'МЕГА-ПАК СУДЬБЫ (x10)', desc: '10 наборов + ГАРАНТИРОВАННЫЙ ЛЕГЕНДАРНЫЙ БОЕЦ!', costType: 'arrows', cost: 45, cardsCount: 10, minLegendChance: 0.35, guaranteedLegend: true }
];
