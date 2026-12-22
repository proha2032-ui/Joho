const CLASSES = {
  STR: { name: 'СИЛА', color: '#ff5252', beats: 'AGI' },
  AGI: { name: 'ЛОВКОСТЬ', color: '#00e676', beats: 'TECH' },
  TECH: { name: 'ТЕХНИКА', color: '#448aff', beats: 'SPIRIT' },
  SPIRIT: { name: 'ДУХ', color: '#e040fb', beats: 'STR' }
};

const RARITY = {
  RARE: { label: 'РЕДКИЙ', cls: 'rare', color: '#00e5ff' },
  EPIC: { label: 'ЭПИЧЕСКИЙ', cls: 'epic', color: '#e040fb' },
  LEGEND: { label: 'ЛЕГЕНДАРНЫЙ', cls: 'legend', color: '#ffd700' }
};

// У каждого героя 4 активных скилла (3-й открывается на 2★, 4-й на 3★) + Пассивка (открывается на 2★)
const HERO_DB = [
  {
    id: 'jotaro', name: 'Джотаро', stand: 'Star Platinum', cls: 'STR', rarity: 'LEGEND',
    color: '#311b92', standColor: '#d500f9', baseHp: 460, baseAtk: 74, speed: 108, unlockShards: 10,
    passive: { name: 'Несгибаемая воля', desc: '+20% к силе крита и +10% к защите отряда' },
    skills: [
      { name: 'Удар Платины', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.0 },
      { name: 'Star Finger', desc: 'Пробитие + Стан (125%)', cd: 3, reqStar: 1, type: 'stun', fx: 'beam', mult: 1.25 },
      { name: 'ORA ORA BARRAGE', desc: 'Шквал по ВСЕМ (95%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'barrage', mult: 0.95 },
      { name: 'STAR PLATINUM: THE WORLD', desc: 'Урон ВСЕМ (120%) + Стан всем!', cd: 5, reqStar: 3, type: 'aoe_stun', fx: 'timestop', mult: 1.2 }
    ]
  },
  {
    id: 'kakyoin', name: 'Какёин', stand: 'Hierophant Green', cls: 'TECH', rarity: 'RARE',
    color: '#00a152', standColor: '#00e676', baseHp: 370, baseAtk: 68, speed: 114, unlockShards: 10,
    passive: { name: 'Тактический анализ', desc: '+15% к скорости заполнения шкалы хода отряда' },
    skills: [
      { name: 'Изумрудный выстрел', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'emerald', mult: 1.0 },
      { name: 'Барьер 20 метров', desc: 'Щит всей команде на 2 хода', cd: 3, reqStar: 1, type: 'team_shield', fx: 'shield', mult: 0 },
      { name: 'EMERALD SPLASH', desc: 'Массовый залп по ВСЕМ (100%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'emerald', mult: 1.0 },
      { name: 'Нити Иерофанта', desc: 'Урон (145%) + Стан и Снятие баффов', cd: 4, reqStar: 3, type: 'stun', fx: 'beam', mult: 1.45 }
    ]
  },
  {
    id: 'joseph', name: 'Джозеф', stand: 'Hermit Purple', cls: 'AGI', rarity: 'RARE',
    color: '#6d4c41', standColor: '#ea80fc', baseHp: 400, baseAtk: 64, speed: 122, unlockShards: 10,
    passive: { name: 'Следующая фраза...', desc: 'В начале волны даёт отряду бафф атаки' },
    skills: [
      { name: 'Удар Хамоном', desc: 'Урон (95%) + ускорение себя', cd: 0, reqStar: 1, type: 'single_haste', fx: 'hamon', mult: 0.95 },
      { name: 'Предсказание', desc: 'Бафф атаки всей команде', cd: 3, reqStar: 1, type: 'team_buff', fx: 'buff', mult: 0 },
      { name: 'OVERDRIVE VINES', desc: 'Захват (150%) + Стан цели', cd: 4, reqStar: 2, type: 'stun', fx: 'hamon', mult: 1.5 },
      { name: 'Солнечный Хамон', desc: 'Урон ВСЕМ (90%) + Хил отряда', cd: 5, reqStar: 3, type: 'aoe_heal', fx: 'heal', mult: 0.9 }
    ]
  },
  {
    id: 'giorno', name: 'Джорно', stand: 'Gold Experience', cls: 'SPIRIT', rarity: 'LEGEND',
    color: '#ec407a', standColor: '#ffd700', baseHp: 420, baseAtk: 68, speed: 112, unlockShards: 20,
    passive: { name: 'Золотая мечта', desc: 'Каждый ход лечит самого раненого союзника' },
    skills: [
      { name: 'Золотой удар', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.0 },
      { name: 'Дар Жизни', desc: 'Мощное лечение всей команды', cd: 3, reqStar: 1, type: 'team_heal', fx: 'heal', mult: 1.4 },
      { name: 'MUDA BARRAGE', desc: 'Урон ВСЕМ (95%) + Хил отряда', cd: 4, reqStar: 2, type: 'aoe_heal', fx: 'barrage', mult: 0.95 },
      { name: 'GER: ВОЗВРАТ К НУЛЮ', desc: 'Стан ВСЕМ врагам + Щит отряду!', cd: 5, reqStar: 3, type: 'ger_ult', fx: 'timestop', mult: 1.1 }
    ]
  },
  {
    id: 'josuke', name: 'Джоске', stand: 'Crazy Diamond', cls: 'STR', rarity: 'EPIC',
    color: '#283593', standColor: '#ff80ab', baseHp: 450, baseAtk: 73, speed: 110, unlockShards: 15,
    passive: { name: 'Защита друзей', desc: '+15% к здоровью всего отряда в бою' },
    skills: [
      { name: 'Удар Алмаза', desc: 'Мощный хук (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Восстановление', desc: 'Лечит отряд + Щит себе', cd: 3, reqStar: 1, type: 'josuke_heal', fx: 'heal', mult: 1.2 },
      { name: 'DORA RUSH!', desc: 'Шквал по 1 цели (175%)', cd: 4, reqStar: 2, type: 'single', fx: 'barrage', mult: 1.75 },
      { name: 'Несокрушимый Алмаз', desc: 'Урон ВСЕМ (100%) + Щит отряду', cd: 5, reqStar: 3, type: 'aoe_shield', fx: 'shield', mult: 1.0 }
    ]
  },
  {
    id: 'polnareff', name: 'Польнарефф', stand: 'Silver Chariot', cls: 'AGI', rarity: 'RARE',
    color: '#37474f', standColor: '#eceff1', baseHp: 385, baseAtk: 75, speed: 126, unlockShards: 10,
    passive: { name: 'Рыцарская честь', desc: '+25% к шансу критического удара' },
    skills: [
      { name: 'Выпад рапирой', desc: 'Быстрый укол (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'slash', mult: 1.05 },
      { name: 'Сброс брони', desc: 'Ускорение + Бафф атаки себе', cd: 3, reqStar: 1, type: 'self_haste_buff', fx: 'buff', mult: 0 },
      { name: 'MILLION SPITS', desc: 'Серия по ВСЕМ (100%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'slash', mult: 1.0 },
      { name: 'Выстрел клинком', desc: 'Смертельный удар 1 цели (190%)', cd: 5, reqStar: 3, type: 'single', fx: 'beam', mult: 1.9 }
    ]
  },
  {
    id: 'bruno', name: 'Бруно', stand: 'Sticky Fingers', cls: 'AGI', rarity: 'EPIC',
    color: '#1565c0', standColor: '#00e5ff', baseHp: 410, baseAtk: 70, speed: 120, unlockShards: 15,
    passive: { name: 'Лидер Passione', desc: '+15% к атаке всех союзников' },
    skills: [
      { name: 'Удар застёжкой', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'slash', mult: 1.0 },
      { name: 'Пространство молнии', desc: 'Щит + Ускорение себе', cd: 3, reqStar: 1, type: 'self_shield', fx: 'shield', mult: 0 },
      { name: 'ARI ARI ARI!', desc: 'Серия по 1 цели (170%)', cd: 4, reqStar: 2, type: 'single', fx: 'barrage', mult: 1.7 },
      { name: 'Разрыв пространства', desc: 'Урон ВСЕМ (95%) + Стан цели', cd: 5, reqStar: 3, type: 'aoe_stun', fx: 'slash', mult: 0.95 }
    ]
  },
  {
    id: 'fugo', name: 'Фуго', stand: 'Purple Haze', cls: 'STR', rarity: 'EPIC',
    color: '#c62828', standColor: '#aa00ff', baseHp: 375, baseAtk: 78, speed: 116, unlockShards: 15,
    passive: { name: 'Вспышка ярости', desc: 'Увеличивает урон по отравленным врагам на 30%' },
    skills: [
      { name: 'Яростный выпад', desc: 'Сильный удар (110%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.1 },
      { name: 'Капсула вируса', desc: 'Урон + Яд на 3 хода', cd: 3, reqStar: 1, type: 'poison', fx: 'poison', mult: 1.1 },
      { name: 'KILLER VIRUS', desc: 'Урон ВСЕМ + Яд всем', cd: 4, reqStar: 2, type: 'aoe_poison', fx: 'poison', mult: 0.9 },
      { name: 'Смертельная доза', desc: 'Взрыв вируса по 1 цели (185%)', cd: 5, reqStar: 3, type: 'single', fx: 'explosion', mult: 1.85 }
    ]
  },
  {
    id: 'kira', name: 'Кира', stand: 'Killer Queen', cls: 'TECH', rarity: 'EPIC',
    color: '#6a1b9a', standColor: '#f48fb1', baseHp: 415, baseAtk: 76, speed: 106, unlockShards: 15,
    passive: { name: 'Спокойная жизнь', desc: 'В начале хода накладывает на себя регенерацию' },
    skills: [
      { name: 'Кошачий удар', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.0 },
      { name: 'Первая Бомба', desc: 'Взрыв 1 цели (180%)', cd: 3, reqStar: 1, type: 'single', fx: 'explosion', mult: 1.8 },
      { name: 'SHEER HEART ATTACK', desc: 'Взрыв по ВСЕМ (110%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'explosion', mult: 1.1 },
      { name: 'BITES THE DUST', desc: 'Огромный взрыв ВСЕМ (135%) + Хил', cd: 5, reqStar: 3, type: 'aoe_heal', fx: 'explosion', mult: 1.35 }
    ]
  },
  {
    id: 'diavolo', name: 'Дьяволо', stand: 'King Crimson', cls: 'TECH', rarity: 'LEGEND',
    color: '#880e4f', standColor: '#ff1744', baseHp: 445, baseAtk: 82, speed: 118, unlockShards: 20,
    passive: { name: 'Император времени', desc: '+20% к скорости и уклонению от критов' },
    skills: [
      { name: 'Багровый кулак', desc: 'Пробивающий удар (110%)', cd: 0, reqStar: 1, type: 'single', fx: 'slash', mult: 1.1 },
      { name: 'Эпитафия', desc: 'Щит себе + Бафф атаки', cd: 3, reqStar: 1, type: 'self_shield_buff', fx: 'shield', mult: 0 },
      { name: 'TIME ERASE!', desc: 'Урон (185%) + Стан цели', cd: 4, reqStar: 2, type: 'stun', fx: 'timestop', mult: 1.85 },
      { name: 'Багровый приговор', desc: 'Урон ВСЕМ (125%) + Бафф атаки', cd: 5, reqStar: 3, type: 'aoe_buff', fx: 'slash', mult: 1.25 }
    ]
  },
  {
    id: 'dio', name: 'ДИО', stand: 'The World', cls: 'SPIRIT', rarity: 'LEGEND',
    color: '#fbc02d', standColor: '#ffea00', baseHp: 485, baseAtk: 82, speed: 115, unlockShards: 20,
    passive: { name: 'Бессмертный вампир', desc: 'Восстанавливает 15% HP от нанесённого урона' },
    skills: [
      { name: 'Удар Владыки', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Бросок ножей', desc: 'Залп ножей по ВСЕМ (90%)', cd: 3, reqStar: 1, type: 'aoe', fx: 'emerald', mult: 0.9 },
      { name: 'ZA WARUDO!', desc: 'Урон ВСЕМ (115%) + Стан!', cd: 5, reqStar: 2, type: 'aoe_stun', fx: 'timestop', mult: 1.15 },
      { name: 'ROAD ROLLER DA!', desc: 'Сокрушительный удар ВСЕМ (150%)', cd: 5, reqStar: 3, type: 'aoe', fx: 'explosion', mult: 1.5 }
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
const GACHA_PACKS = [
  {
    id: 'pack_bronze', title: 'Капсула Пассионе (Базовая)', costType: 'coins', cost: 400,
    desc: '4 карточки: Осколки редких и эпических стендов + Опыт',
    cardsCount: 4, minLegendChance: 0.08
  },
  {
    id: 'pack_arrow', title: 'Набор Стрелы Реквиема (Элитный)', costType: 'arrows', cost: 15,
    desc: '4 карточки с повышенным шансом на Легендарных героев (Джотаро, Джорно, Дьяволо, ДИО)!',
    cardsCount: 4, minLegendChance: 0.35
  },
  {
    id: 'pack_ten', title: 'Мега-Пак x10 (Гарант Легенды)', costType: 'arrows', cost: 120,
    desc: '10 карточек сразу + ГАРАНТИРОВАННЫЕ осколки Легендарного бойца!',
    cardsCount: 10, minLegendChance: 0.45, guaranteedLegend: true
  }
];

const CHAPTERS = [
  { id: 1, title: 'Глава 1: Ночной Колизей Рима', desc: '2 волны • Приспешники тёмного лорда', xp: 150, coins: 250, arrows: 8, waves: [
    [{ id: 'fugo', lvl: 1, stars: 1 }, { id: 'bruno', lvl: 1, stars: 1 }],
    [{ id: 'polnareff', lvl: 1, stars: 1 }, { id: 'kakyoin', lvl: 2, stars: 1 }]
  ]},
  { id: 2, title: 'Глава 2: Руины Империи', desc: '2 волны • Команда Буччеллати', xp: 260, coins: 400, arrows: 12, waves: [
    [{ id: 'bruno', lvl: 2, stars: 1 }, { id: 'fugo', lvl: 2, stars: 1 }],
    [{ id: 'giorno', lvl: 2, stars: 2 }, { id: 'bruno', lvl: 3, stars: 1 }, { id: 'polnareff', lvl: 3, stars: 2 }]
  ]},
  { id: 3, title: 'Глава 3: Взрывная ловушка', desc: '2 волны • Охота на Киру Йошикаге', xp: 380, coins: 550, arrows: 16, boss: true, waves: [
    [{ id: 'josuke', lvl: 3, stars: 2 }, { id: 'joseph', lvl: 3, stars: 2 }],
    [{ id: 'josuke', lvl: 3, stars: 2 }, { id: 'kakyoin', lvl: 3, stars: 2 }, { id: 'kira', lvl: 4, stars: 2 }]
  ]},
  { id: 4, title: 'Глава 4: Трон Короля Багрового', desc: '3 волны • Элита Дьяволо', xp: 550, coins: 750, arrows: 22, waves: [
    [{ id: 'polnareff', lvl: 4, stars: 2 }, { id: 'bruno', lvl: 4, stars: 2 }],
    [{ id: 'fugo', lvl: 4, stars: 2 }, { id: 'giorno', lvl: 4, stars: 2 }, { id: 'kira', lvl: 4, stars: 2 }],
    [{ id: 'diavolo', lvl: 5, stars: 3 }, { id: 'giorno', lvl: 5, stars: 2 }, { id: 'polnareff', lvl: 5, stars: 2 }]
  ]},
  { id: 5, title: 'Глава 5: ФИНАЛ — ВЛАДЫКА ВРЕМЕНИ', desc: '3 волны • Решающий бой 4 на 4 против ДИО', xp: 900, coins: 1200, arrows: 35, boss: true, waves: [
    [{ id: 'kakyoin', lvl: 5, stars: 2 }, { id: 'polnareff', lvl: 5, stars: 2 }, { id: 'josuke', lvl: 5, stars: 2 }],
    [{ id: 'kira', lvl: 5, stars: 3 }, { id: 'fugo', lvl: 5, stars: 3 }, { id: 'diavolo', lvl: 5, stars: 3 }],
    [{ id: 'diavolo', lvl: 6, stars: 3 }, { id: 'kira', lvl: 6, stars: 3 }, { id: 'giorno', lvl: 6, stars: 3 }, { id: 'dio', lvl: 7, stars: 4 }]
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
  { id: 't_xp', title: 'Тренировка Хамона (Опыт и Монеты)', desc: '2 волны для прокачки уровней и навыков', xp: 300, coins: 450, arrows: 4, waves: [
    [{ id: 'joseph', lvl: 2, stars: 1 }, { id: 'kakyoin', lvl: 2, stars: 1 }],
    [{ id: 'jotaro', lvl: 2, stars: 1 }, { id: 'josuke', lvl: 2, stars: 1 }, { id: 'polnareff', lvl: 2, stars: 1 }]
  ]},
  { id: 't_arrow', title: 'Испытание Стрелы (Фарм Гачи)', desc: '2 волны для открытия новых капсул с героями', xp: 150, coins: 300, arrows: 18, waves: [
    [{ id: 'giorno', lvl: 3, stars: 2 }, { id: 'bruno', lvl: 3, stars: 2 }],
    [{ id: 'kira', lvl: 3, stars: 2 }, { id: 'diavolo', lvl: 3, stars: 2 }, { id: 'fugo', lvl: 3, stars: 2 }]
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
