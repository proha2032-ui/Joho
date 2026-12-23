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

const GACHA_PACKS = [
  { id: 'coin_pack', title: 'Бронзовая капсула', desc: '3 карточки осколков • Шанс Легенды 10%', costType: 'coins', cost: 400, cardsCount: 3, minLegendChance: 0.10, guaranteedLegend: false },
  { id: 'arrow_pack', title: 'Стрела Реквиема', desc: '4 карточки осколков • Шанс Легенды 28%', costType: 'arrows', cost: 20, cardsCount: 4, minLegendChance: 0.28, guaranteedLegend: false },
  { id: 'mega_pack', title: 'Набор Спидвагона x10', desc: '10 карточек • ГАРАНТИРОВАННЫЙ Легендарный герой!', costType: 'arrows', cost: 85, cardsCount: 10, minLegendChance: 0.35, guaranteedLegend: true }
];

const HERO_DB = [
  {
    id: 'jotaro', name: 'Джотаро', stand: 'Star Platinum', cls: 'PWR', rarity: 'LEGEND',
    color: '#1a237e', standColor: '#b388ff', baseHp: 460, baseAtk: 82, speed: 118, unlockShards: 20,
    passive: { name: 'Несгибаемая воля', desc: '+20% к силе крита и атаке при HP ниже 50%' },
    skills: [
      { name: 'Удар Платины', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'STAR FINGER!', desc: 'Пробивной выпад (155%) + Стан', cd: 3, reqStar: 1, type: 'stun', fx: 'beam', mult: 1.55 },
      { name: 'ORA ORA BARRAGE', desc: 'Шквал ударов по ВСЕМ (105%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'barrage', mult: 1.05 },
      { name: 'STAR PLATINUM: THE WORLD', desc: 'Остановка времени! Урон ВСЕМ (145%) + Стан!', cd: 5, reqStar: 3, type: 'aoe_stun', fx: 'timestop', mult: 1.45 }
    ]
  },
  {
    id: 'kakyoin', name: 'Какёин', stand: 'Hierophant Green', cls: 'TECH', rarity: 'RARE',
    color: '#1b5e20', standColor: '#00e676', baseHp: 380, baseAtk: 74, speed: 114, unlockShards: 10,
    passive: { name: 'Тактический анализ', desc: 'Повышает точность и урон по целям под эффектами' },
    skills: [
      { name: 'Изумрудный луч', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'emerald', mult: 1.0 },
      { name: 'Барьер 20 метров', desc: 'Щит всему отряду на 2 хода', cd: 3, reqStar: 1, type: 'team_shield', fx: 'shield', mult: 0 },
      { name: 'EMERALD SPLASH!', desc: 'Залп изумрудов по ВСЕМ (95%)', cd: 3, reqStar: 2, type: 'aoe', fx: 'emerald', mult: 0.95 },
      { name: 'СЕТЕВАЯ ЛОВУШКА', desc: 'Урон ВСЕМ (120%) + Щит отряду', cd: 4, reqStar: 3, type: 'aoe_shield', fx: 'emerald', mult: 1.2 }
    ]
  },
  {
    id: 'giorno', name: 'Джорно', stand: 'Gold Experience', cls: 'SPIRIT', rarity: 'LEGEND',
    color: '#ad1457', standColor: '#ffd700', baseHp: 440, baseAtk: 76, speed: 112, unlockShards: 20,
    passive: { name: 'Золотая мечта', desc: 'Лечит союзника с самым низким HP в начале своего хода' },
    skills: [
      { name: 'Золотой удар', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.0 },
      { name: 'Дар жизни', desc: 'Мощное лечение всего отряда', cd: 3, reqStar: 1, type: 'team_heal', fx: 'heal', mult: 0 },
      { name: 'MUDA BARRAGE', desc: 'Серия ударов по ВСЕМ (100%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'barrage', mult: 1.0 },
      { name: 'GOLD EXPERIENCE REQUIEM', desc: 'Обнуление! Урон ВСЕМ (135%) + Стан + Хил!', cd: 5, reqStar: 3, type: 'ger_ult', fx: 'timestop', mult: 1.35 }
    ]
  },
  {
    id: 'polnareff', name: 'Польнарефф', stand: 'Silver Chariot', cls: 'AGI', rarity: 'RARE',
    color: '#263238', standColor: '#eceff1', baseHp: 390, baseAtk: 79, speed: 126, unlockShards: 10,
    passive: { name: 'Рыцарская честь', desc: '+15% к скорости и шансу уклонения' },
    skills: [
      { name: 'Укол рапирой', desc: 'Быстрый урон 1 цели (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'slash', mult: 1.05 },
      { name: 'Сброс брони', desc: 'Мощный крит по 1 цели (160%)', cd: 3, reqStar: 1, type: 'single_haste', fx: 'slash', mult: 1.6 },
      { name: 'ВИХРЬ КЛИНКОВ', desc: 'Урон ВСЕМ врагам (95%)', cd: 3, reqStar: 2, type: 'aoe', fx: 'slash', mult: 0.95 },
      { name: 'АСТРАЛЬНЫЙ РАЗРЕЗ', desc: 'Сокрушительный урон ВСЕМ (130%)', cd: 4, reqStar: 3, type: 'aoe', fx: 'slash', mult: 1.3 }
    ]
  },
  {
    id: 'joseph', name: 'Джозеф', stand: 'Hermit Purple', cls: 'TECH', rarity: 'RARE',
    color: '#4e342e', standColor: '#e040fb', baseHp: 410, baseAtk: 72, speed: 110, unlockShards: 10,
    passive: { name: 'Твой следующий ход...', desc: 'Снижает атаку врагов в начале боя' },
    skills: [
      { name: 'Удар Хамоном', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'beam', mult: 1.0 },
      { name: 'Овердрайв Хамона', desc: 'Урон (145%) + Стан цели', cd: 3, reqStar: 1, type: 'stun', fx: 'beam', mult: 1.45 },
      { name: 'Боевой клич', desc: 'Увеличивает атаку отряда (+35%)', cd: 3, reqStar: 2, type: 'team_buff', fx: 'heal', mult: 0 },
      { name: 'SUNLIGHT YELLOW OVERDRIVE', desc: 'Урон ВСЕМ (115%) + Бафф атаки отряду', cd: 4, reqStar: 3, type: 'aoe_buff', fx: 'beam', mult: 1.15 }
    ]
  },
  {
    id: 'josuke', name: 'Джоске', stand: 'Crazy Diamond', cls: 'PWR', rarity: 'EPIC',
    color: '#311b92', standColor: '#ff80ab', baseHp: 445, baseAtk: 78, speed: 115, unlockShards: 15,
    passive: { name: 'Не трогай причёску!', desc: 'Ярость: +35% к атаке при получении урона' },
    skills: [
      { name: 'Удар Алмаза', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Восстановление', desc: 'Лечение всего отряда + снятие яда', cd: 3, reqStar: 1, type: 'team_heal', fx: 'heal', mult: 0 },
      { name: 'DORA BARRAGE!', desc: 'Шквал ударов по ВСЕМ (105%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'barrage', mult: 1.05 },
      { name: 'ЯРОСТЬ БЕЗУМНОГО АЛМАЗА', desc: 'Урон ВСЕМ (130%) + Хил отряда', cd: 5, reqStar: 3, type: 'aoe_heal', fx: 'barrage', mult: 1.3 }
    ]
  },
  {
    id: 'bruno', name: 'Буччеллати', stand: 'Sticky Fingers', cls: 'AGI', rarity: 'EPIC',
    color: '#eceff1', standColor: '#448aff', baseHp: 415, baseAtk: 80, speed: 122, unlockShards: 15,
    passive: { name: 'Лидер Пассионе', desc: '+15% к атаке и скорости всех союзников' },
    skills: [
      { name: 'Удар молнии', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Пространственный карман', desc: 'Урон (150%) + Стан цели', cd: 3, reqStar: 1, type: 'stun', fx: 'slash', mult: 1.5 },
      { name: 'ARI ARI BARRAGE', desc: 'Шквал ударов по ВСЕМ (105%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'barrage', mult: 1.05 },
      { name: 'ARRIVEDERCI!', desc: 'Сокрушительный урон ВСЕМ (140%)', cd: 5, reqStar: 3, type: 'aoe', fx: 'barrage', mult: 1.4 }
    ]
  },
  {
    id: 'fugo', name: 'Фуго', stand: 'Purple Haze', cls: 'TECH', rarity: 'EPIC',
    color: '#b71c1c', standColor: '#aa00ff', baseHp: 385, baseAtk: 83, speed: 117, unlockShards: 15,
    passive: { name: 'Капсулы вируса', desc: 'Все атаки имеют шанс отравить противника' },
    skills: [
      { name: 'Яростный выпад', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Разбитая капсула', desc: 'Урон (130%) + Сильный ЯД (3 хода)', cd: 3, reqStar: 1, type: 'poison', fx: 'poison', mult: 1.3 },
      { name: 'СМЕРТЕЛЬНЫЙ ТУМАН', desc: 'Урон ВСЕМ (90%) + ЯД всем врагам!', cd: 4, reqStar: 2, type: 'aoe_poison', fx: 'poison', mult: 0.9 },
      { name: 'UBASHAAA!', desc: 'Безумный урон ВСЕМ (135%) + ЯД', cd: 5, reqStar: 3, type: 'aoe_poison', fx: 'poison', mult: 1.35 }
    ]
  },
  {
    id: 'kira', name: 'Кира', stand: 'Killer Queen', cls: 'SPIRIT', rarity: 'EPIC',
    color: '#4a148c', standColor: '#f48fb1', baseHp: 425, baseAtk: 81, speed: 113, unlockShards: 15,
    passive: { name: 'Тихая жизнь', desc: 'Повышает крит. урон взрывных навыков на 25%' },
    skills: [
      { name: 'Удар Королевы', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Первая бомба', desc: 'Взрыв 1 цели (175% урона!)', cd: 3, reqStar: 1, type: 'single', fx: 'explosion', mult: 1.75 },
      { name: 'SHEER HEART ATTACK', desc: 'Взрыв по ВСЕМ (105%) + Стан цели', cd: 4, reqStar: 2, type: 'aoe', fx: 'explosion', mult: 1.05 },
      { name: 'BITES THE DUST!', desc: 'Мощнейший взрыв ВСЕМ (140%)', cd: 5, reqStar: 3, type: 'aoe', fx: 'explosion', mult: 1.4 }
    ]
  },
  {
    id: 'diavolo', name: 'Дьяволо', stand: 'King Crimson', cls: 'AGI', rarity: 'LEGEND',
    color: '#880e4f', standColor: '#ff1744', baseHp: 435, baseAtk: 86, speed: 128, unlockShards: 20,
    passive: { name: 'Эпитафия', desc: 'Предвидит атаки: +25% к уклонению и скорости' },
    skills: [
      { name: 'Алый удар', desc: 'Урон 1 цели (110%)', cd: 0, reqStar: 1, type: 'single', fx: 'slash', mult: 1.1 },
      { name: 'Сквозной пробой', desc: 'Крит. удар (180%) + Ускорение себя', cd: 3, reqStar: 1, type: 'single_haste', fx: 'slash', mult: 1.8 },
      { name: 'БАГРОВЫЙ ВИХРЬ', desc: 'Урон ВСЕМ врагам (110%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'slash', mult: 1.1 },
      { name: 'ВЫРЕЗАННОЕ ВРЕМЯ', desc: 'Стирает время! Урон ВСЕМ (150%) + Стан!', cd: 5, reqStar: 3, type: 'aoe_stun', fx: 'timestop', mult: 1.5 }
    ]
  },
  {
    id: 'dio', name: 'ДИО', stand: 'The World', cls: 'PWR', rarity: 'LEGEND',
    color: '#f57f17', standColor: '#ffd700', baseHp: 480, baseAtk: 85, speed: 120, unlockShards: 20,
    passive: { name: 'Вампиризм', desc: 'Восстанавливает 15% HP от нанесённого урона' },
    skills: [
      { name: 'Удар Вампира', desc: 'Урон 1 цели (110%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.1 },
      { name: 'Бросок ножей', desc: 'Урон ВСЕМ врагам (105%)', cd: 3, reqStar: 1, type: 'aoe', fx: 'slash', mult: 1.05 },
      { name: 'MUDA MUDA BARRAGE', desc: 'Шквал ударов по ВСЕМ (115%)', cd: 4, reqStar: 2, type: 'aoe', fx: 'barrage', mult: 1.15 },
      { name: 'ZA WARUDO! ТОКИ О ТОМАРЭ!', desc: 'Остановка времени! Урон ВСЕМ (155%) + Стан!', cd: 5, reqStar: 3, type: 'aoe_stun', fx: 'timestop', mult: 1.55 }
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
  { id: 1, title: 'Глава 1: Тени Колизея', desc: '2 волны • Первая стычка в Риме', xp: 150, coins: 260, arrows: 8, waves: [
    [{ id: 'joseph', lvl: 1, stars: 1 }, { id: 'polnareff', lvl: 1, stars: 1 }],
    [{ id: 'kakyoin', lvl: 1, stars: 1 }, { id: 'josuke', lvl: 2, stars: 1 }]
  ]},
  { id: 2, title: 'Глава 2: Банда Пассионе', desc: '2 волны • Испытание в Неаполе', xp: 260, coins: 420, arrows: 12, waves: [
    [{ id: 'fugo', lvl: 2, stars: 1 }, { id: 'bruno', lvl: 2, stars: 1 }],
    [{ id: 'giorno', lvl: 3, stars: 2 }, { id: 'bruno', lvl: 3, stars: 2 }]
  ]},
  { id: 3, title: 'Глава 3: Тихая жизнь Морио', desc: '2 волны • Охота на Йошикаге Киру', xp: 400, coins: 600, arrows: 18, boss: true, waves: [
    [{ id: 'josuke', lvl: 3, stars: 2 }, { id: 'kakyoin', lvl: 3, stars: 2 }, { id: 'polnareff', lvl: 3, stars: 2 }],
    [{ id: 'fugo', lvl: 4, stars: 2 }, { id: 'kira', lvl: 4, stars: 3 }]
  ]},
  { id: 4, title: 'Глава 4: Трон King Crimson', desc: '3 волны • Поединок с Дьяволо', xp: 620, coins: 850, arrows: 25, boss: true, waves: [
    [{ id: 'bruno', lvl: 4, stars: 2 }, { id: 'fugo', lvl: 4, stars: 2 }],
    [{ id: 'giorno', lvl: 5, stars: 3 }, { id: 'polnareff', lvl: 5, stars: 2 }],
    [{ id: 'kira', lvl: 5, stars: 3 }, { id: 'diavolo', lvl: 5, stars: 3 }]
  ]},
  { id: 5, title: 'Глава 5: ЦАРСТВО THE WORLD', desc: '3 волны • Финальная битва против ДИО', xp: 950, coins: 1300, arrows: 35, boss: true, waves: [
    [{ id: 'kakyoin', lvl: 5, stars: 3 }, { id: 'polnareff', lvl: 5, stars: 3 }, { id: 'joseph', lvl: 5, stars: 3 }],
    [{ id: 'kira', lvl: 6, stars: 3 }, { id: 'diavolo', lvl: 6, stars: 3 }],
    [{ id: 'diavolo', lvl: 6, stars: 3 }, { id: 'giorno', lvl: 6, stars: 4 }, { id: 'dio', lvl: 7, stars: 4 }]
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
  { id: 101, title: 'Фарм: Тренировка Хамона', desc: 'Быстрый бой за золото и стрелы', xp: 120, coins: 350, arrows: 10, waves: [
    [{ id: 'joseph', lvl: 2, stars: 1 }, { id: 'josuke', lvl: 2, stars: 1 }]
  ]},
  { id: 102, title: 'Фарм: Испытание Стрелы', desc: 'Усиленный отряд • Много стрел для Гачи', xp: 240, coins: 550, arrows: 22, waves: [
    [{ id: 'bruno', lvl: 4, stars: 2 }, { id: 'fugo', lvl: 4, stars: 2 }, { id: 'kira', lvl: 4, stars: 2 }]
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
