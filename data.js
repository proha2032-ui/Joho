const CLASSES = {
  PWR: { name: 'Сила', color: '#ff5252', beats: 'AGI' },
  AGI: { name: 'Ловкость', color: '#00e676', beats: 'TECH' },
  TECH: { name: 'Техника', color: '#40c4ff', beats: 'SPIRIT' },
  SPIRIT: { name: 'Дух', color: '#e040fb', beats: 'PWR' }
};

const RARITY = {
  COMMON: { label: 'ОБЫЧНЫЙ (1★)', color: '#90caf9', cls: 'rare', startStar: 1, unlockCost: 12 },
  EPIC: { label: 'РЕДКИЙ (2★)', color: '#e040fb', cls: 'epic', startStar: 2, unlockCost: 28 },
  LEGEND: { label: 'ЛЕГЕНДА (3★)', color: '#ffd700', cls: 'legend', startStar: 3, unlockCost: 50 }
};

const GACHA_PACKS = [
  { id: 'coin_pack', title: 'Капсула Пассионе', desc: '3 карточки осколков • Шанс Легенды 8%', costType: 'coins', cost: 650, cardsCount: 3, minLegendChance: 0.08, guaranteedLegend: false },
  { id: 'arrow_pack', title: 'Стрела Стенда', desc: '4 карточки осколков • Шанс Легенды 22%', costType: 'arrows', cost: 35, cardsCount: 4, minLegendChance: 0.22, guaranteedLegend: false },
  { id: 'mega_pack', title: 'Стрела Реквиема x10', desc: '10 карточек • ГАРАНТИЯ Легендарного героя (3★)!', costType: 'arrows', cost: 140, cardsCount: 10, minLegendChance: 0.30, guaranteedLegend: true }
];

const HERO_DB = [
  {
    id: 'kakyoin', name: 'Какёин', stand: 'Hierophant Green', cls: 'TECH', rarity: 'COMMON',
    color: '#1b5e20', standColor: '#00e676', baseHp: 380, baseAtk: 74, speed: 114,
    passive: { name: 'Тактический анализ', desc: '+20% урона по врагам под эффектами' },
    skills: [
      { name: 'Изумрудный выстрел', desc: 'Точный луч (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'emerald', mult: 1.0 },
      { name: 'Барьер 20 метров', desc: 'Щит всему отряду на 2 хода', cd: 3, reqStar: 1, type: 'team_shield', fx: 'shield', mult: 0 },
      { name: 'EMERALD SPLASH!', desc: 'Залп изумрудов по ВСЕМ (95%)', cd: 3, reqStar: 2, type: 'aoe', fx: 'emerald', mult: 0.95 },
      { name: 'СЕТЕВАЯ ЛОВУШКА', desc: 'Урон ВСЕМ (120%) + Щит отряду', cd: 4, reqStar: 4, type: 'aoe_shield', fx: 'emerald', mult: 1.2 }
    ]
  },
  {
    id: 'polnareff', name: 'Польнарефф', stand: 'Silver Chariot', cls: 'AGI', rarity: 'COMMON',
    color: '#263238', standColor: '#eceff1', baseHp: 390, baseAtk: 79, speed: 126,
    passive: { name: 'Рыцарская честь', desc: '+15% к скорости и шансу крита' },
    skills: [
      { name: 'Укол рапирой', desc: 'Быстрый урон 1 цели (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'slash', mult: 1.05 },
      { name: 'Сброс брони', desc: 'Крит. выпад (160%) + Ускорение', cd: 3, reqStar: 1, type: 'single_haste', fx: 'slash', mult: 1.6 },
      { name: 'ВИХРЬ КЛИНКОВ', desc: 'Урон ВСЕМ врагам (95%)', cd: 3, reqStar: 2, type: 'aoe', fx: 'slash', mult: 0.95 },
      { name: 'АСТРАЛЬНЫЙ РАЗРЕЗ', desc: 'Мощный урон ВСЕМ (130%)', cd: 4, reqStar: 4, type: 'aoe', fx: 'slash', mult: 1.3 }
    ]
  },
  {
    id: 'joseph', name: 'Джозеф', stand: 'Hermit Purple', cls: 'TECH', rarity: 'COMMON',
    color: '#4e342e', standColor: '#e040fb', baseHp: 410, baseAtk: 72, speed: 110,
    passive: { name: 'Твой следующий ход...', desc: 'Снижает атаку врагов в начале боя' },
    skills: [
      { name: 'Удар Хамоном', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 1, type: 'single', fx: 'beam', mult: 1.0 },
      { name: 'Овердрайв Хамона', desc: 'Урон (145%) + Стан цели', cd: 3, reqStar: 1, type: 'stun', fx: 'beam', mult: 1.45 },
      { name: 'Боевой клич', desc: 'Увеличивает атаку отряда (+35%)', cd: 3, reqStar: 2, type: 'team_buff', fx: 'heal', mult: 0 },
      { name: 'SUNLIGHT OVERDRIVE', desc: 'Урон ВСЕМ (115%) + Бафф атаки', cd: 4, reqStar: 4, type: 'aoe_buff', fx: 'beam', mult: 1.15 }
    ]
  },
  {
    id: 'okuyasu', name: 'Окуясу', stand: 'The Hand', cls: 'PWR', rarity: 'COMMON',
    color: '#1a237e', standColor: '#40c4ff', baseHp: 430, baseAtk: 81, speed: 108,
    passive: { name: 'Простой парень', desc: '+25% к урону одиночных атак' },
    skills: [
      { name: 'Удар Правой Рукой', desc: 'Тяжёлый удар (110%)', cd: 0, reqStar: 1, type: 'single', fx: 'punch', mult: 1.1 },
      { name: 'Стирание пространства', desc: 'Мощный пробой (170%)', cd: 3, reqStar: 1, type: 'single', fx: 'slash', mult: 1.7 },
      { name: 'Рывок телепорта', desc: 'Урон ВСЕМ (95%) + Стан цели', cd: 4, reqStar: 2, type: 'aoe', fx: 'slash', mult: 0.95 },
      { name: 'GAON! РАЗРЫВ', desc: 'Стирает защиту ВСЕМ (130%)', cd: 4, reqStar: 4, type: 'aoe', fx: 'beam', mult: 1.3 }
    ]
  },
    {
    id: 'mista', name: 'Миста', stand: 'Sex Pistols', cls: 'AGI', rarity: 'COMMON',
    color: '#1565c0', standColor: '#ffd700', baseHp: 385, baseAtk: 80, speed: 124,
    passive: { name: 'Счастливая пуля', desc: 'Высокий шанс крита при атаке' },
    skills: [
      { name: 'Выстрел из револьвера', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 1, type: 'single', fx: 'emerald', mult: 1.05 },
      { name: 'Пас №5 и №3', desc: 'Двойной рикошет (160%)', cd: 3, reqStar: 1, type: 'single_haste', fx: 'emerald', mult: 1.6 },
      { name: 'ШКВАЛ ПУЛЬ', desc: 'Урон ВСЕМ врагам (100%)', cd: 3, reqStar: 2, type: 'aoe', fx: 'emerald', mult: 1.0 },
      { name: 'ОБОЙМА РЕКВИЕМА', desc: 'Урон ВСЕМ (125%) + Бафф атаки', cd: 4, reqStar: 4, type: 'aoe_buff', fx: 'emerald', mult: 1.25 }
    ]
  },
  {
    id: 'avdol', name: 'Абдул', stand: "Magician's Red", cls: 'SPIRIT', rarity: 'EPIC',
    color: '#b71c1c', standColor: '#ff6d00', baseHp: 425, baseAtk: 82, speed: 116,
    passive: { name: 'Пламя пророка', desc: 'Усиливает урон огненных атак отряда' },
    skills: [
      { name: 'Огненный коготь', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 2, type: 'single', fx: 'explosion', mult: 1.05 },
      { name: 'Red Bind', desc: 'Огненные путы: Урон (145%) + Стан', cd: 3, reqStar: 2, type: 'stun', fx: 'beam', mult: 1.45 },
      { name: 'CROSSFIRE HURRICANE', desc: 'Огненный вихрь ВСЕМ (110%)', cd: 4, reqStar: 3, type: 'aoe', fx: 'explosion', mult: 1.1 },
      { name: 'SPECIAL HURRICANE', desc: 'Испепеление ВСЕМ (140%)', cd: 5, reqStar: 4, type: 'aoe', fx: 'explosion', mult: 1.4 }
    ]
  },
  {
    id: 'iggy', name: 'Игги', stand: 'The Fool', cls: 'AGI', rarity: 'EPIC',
    color: '#37474f', standColor: '#ffe082', baseHp: 410, baseAtk: 77, speed: 128,
    passive: { name: 'Песчаный двойник', desc: 'Даёт щит в начале боя' },
    skills: [
      { name: 'Песчаный клык', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 2, type: 'single', fx: 'slash', mult: 1.05 },
      { name: 'Песчаный купол', desc: 'Мощный щит всему отряду', cd: 3, reqStar: 2, type: 'team_shield', fx: 'shield', mult: 0 },
      { name: 'ПЕСЧАНАЯ БУРЯ', desc: 'Урон ВСЕМ (100%) + Щит отряду', cd: 4, reqStar: 3, type: 'aoe_shield', fx: 'slash', mult: 1.0 },
      { name: 'ПОЛЁТ ДУРАКА', desc: 'Урон ВСЕМ (130%) + Стан цели', cd: 4, reqStar: 4, type: 'aoe', fx: 'barrage', mult: 1.3 }
    ]
  },
  {
    id: 'josuke', name: 'Джоске', stand: 'Crazy Diamond', cls: 'PWR', rarity: 'EPIC',
    color: '#311b92', standColor: '#ff80ab', baseHp: 445, baseAtk: 78, speed: 115,
    passive: { name: 'Не трогай причёску!', desc: '+35% к атаке при получении урона' },
    skills: [
      { name: 'Удар Алмаза', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 2, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Восстановление', desc: 'Лечение всего отряда', cd: 3, reqStar: 2, type: 'team_heal', fx: 'heal', mult: 0 },
      { name: 'DORA BARRAGE!', desc: 'Шквал ударов по ВСЕМ (105%)', cd: 4, reqStar: 3, type: 'aoe', fx: 'barrage', mult: 1.05 },
      { name: 'ЯРОСТЬ АЛМАЗА', desc: 'Урон ВСЕМ (130%) + Хил отряда', cd: 5, reqStar: 4, type: 'aoe_heal', fx: 'barrage', mult: 1.3 }
    ]
  },
  {
    id: 'bruno', name: 'Буччеллати', stand: 'Sticky Fingers', cls: 'AGI', rarity: 'EPIC',
    color: '#eceff1', standColor: '#448aff', baseHp: 415, baseAtk: 80, speed: 122,
    passive: { name: 'Лидер Пассионе', desc: '+15% к атаке и скорости союзников' },
    skills: [
      { name: 'Удар молнии', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 2, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Пространственный карман', desc: 'Урон (150%) + Стан цели', cd: 3, reqStar: 2, type: 'stun', fx: 'slash', mult: 1.5 },
      { name: 'ARI ARI BARRAGE', desc: 'Шквал ударов по ВСЕМ (105%)', cd: 4, reqStar: 3, type: 'aoe', fx: 'barrage', mult: 1.05 },
      { name: 'ARRIVEDERCI!', desc: 'Сокрушительный урон ВСЕМ (140%)', cd: 5, reqStar: 4, type: 'aoe', fx: 'barrage', mult: 1.4 }
    ]
  },
  {
    id: 'fugo', name: 'Фуго', stand: 'Purple Haze', cls: 'TECH', rarity: 'EPIC',
    color: '#b71c1c', standColor: '#aa00ff', baseHp: 385, baseAtk: 83, speed: 117,
    passive: { name: 'Капсулы вируса', desc: 'Усиливает урон от яда на 30%' },
    skills: [
      { name: 'Яростный выпад', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 2, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Разбитая капсула', desc: 'Урон (130%) + Сильный ЯД (3 хода)', cd: 3, reqStar: 2, type: 'poison', fx: 'poison', mult: 1.3 },
      { name: 'СМЕРТЕЛЬНЫЙ ТУМАН', desc: 'Урон ВСЕМ (90%) + ЯД всем врагам!', cd: 4, reqStar: 3, type: 'aoe_poison', fx: 'poison', mult: 0.9 },
      { name: 'UBASHAAA!', desc: 'Безумный урон ВСЕМ (135%) + ЯД', cd: 5, reqStar: 4, type: 'aoe_poison', fx: 'poison', mult: 1.35 }
    ]
  },
  {
    id: 'kira', name: 'Кира', stand: 'Killer Queen', cls: 'SPIRIT', rarity: 'EPIC',
    color: '#4a148c', standColor: '#f48fb1', baseHp: 425, baseAtk: 81, speed: 113,
    passive: { name: 'Тихая жизнь', desc: '+25% к крит. урону взрывных навыков' },
    skills: [
      { name: 'Удар Королевы', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 2, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Первая бомба', desc: 'Взрыв 1 цели (175% урона!)', cd: 3, reqStar: 2, type: 'single', fx: 'explosion', mult: 1.75 },
      { name: 'SHEER HEART ATTACK', desc: 'Взрыв по ВСЕМ (105%)', cd: 4, reqStar: 3, type: 'aoe', fx: 'explosion', mult: 1.05 },
      { name: 'BITES THE DUST!', desc: 'Мощнейший взрыв ВСЕМ (140%)', cd: 5, reqStar: 4, type: 'aoe', fx: 'explosion', mult: 1.4 }
    ]
  },
  {
    id: 'weather', name: 'Уэзер Репорт', stand: 'Heavy Weather', cls: 'TECH', rarity: 'EPIC',
    color: '#1565c0', standColor: '#b3e5fc', baseHp: 410, baseAtk: 76, speed: 115,
    passive: { name: 'Грозовой фронт', desc: 'Повышает шанс крита и урон стихийных атак' },
    skills: [
      { name: 'Удар ветра', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 2, type: 'single', fx: 'slash', mult: 1.0 },
      { name: 'Разряд молнии', desc: 'Урон (150%) + Стан цели', cd: 3, reqStar: 2, type: 'stun', fx: 'beam', mult: 1.5 },
      { name: 'Кровавый дождь', desc: 'Урон ВСЕМ (95%) + Яд всем', cd: 4, reqStar: 3, type: 'aoe_poison', fx: 'poison', mult: 0.95 },
      { name: 'HEAVY WEATHER', desc: 'Стан ВСЕМ врагам + Урон (115%)', cd: 5, reqStar: 4, type: 'aoe_stun', fx: 'timestop', mult: 1.15 }
    ]
  },
  {
    id: 'gyro', name: 'Джайро', stand: 'Ball Breaker', cls: 'AGI', rarity: 'EPIC',
    color: '#2e7d32', standColor: '#76ff03', baseHp: 415, baseAtk: 77, speed: 124,
    passive: { name: 'Золотое сечение', desc: '+20% к скорости всего отряда' },
    skills: [
      { name: 'Бросок Steel Ball', desc: 'Урон (105%) + ускорение себя', cd: 0, reqStar: 2, type: 'single_haste', fx: 'emerald', mult: 1.05 },
      { name: 'Урок №4: Вращение', desc: 'Урон (150%) + Стан цели', cd: 3, reqStar: 2, type: 'stun', fx: 'beam', mult: 1.5 },
      { name: 'STEEL BALL RUN', desc: 'Залп шарами по ВСЕМ (105%)', cd: 4, reqStar: 3, type: 'aoe', fx: 'emerald', mult: 1.05 },
      { name: 'BALL BREAKER', desc: 'Пробой ВСЕМ (135%) + Бафф атаки', cd: 5, reqStar: 4, type: 'aoe_buff', fx: 'timestop', mult: 1.35 }
    ]
  },
  {
    id: 'jotaro', name: 'Джотаро', stand: 'Star Platinum', cls: 'PWR', rarity: 'LEGEND',
    color: '#1a237e', standColor: '#b388ff', baseHp: 465, baseAtk: 84, speed: 118,
    passive: { name: 'Несгибаемая воля', desc: '+25% к атаке при HP ниже 50%' },
    skills: [
      { name: 'Удар Платины', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 3, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'STAR FINGER!', desc: 'Пробивной луч (155%) + Стан', cd: 3, reqStar: 3, type: 'stun', fx: 'beam', mult: 1.55 },
      { name: 'ORA ORA BARRAGE', desc: 'Шквал ударов по ВСЕМ (105%)', cd: 4, reqStar: 3, type: 'aoe', fx: 'barrage', mult: 1.05 },
      { name: 'STAR PLATINUM: THE WORLD', desc: 'Остановка времени! Урон ВСЕМ (145%) + Стан!', cd: 5, reqStar: 4, type: 'aoe_stun', fx: 'timestop', mult: 1.45 }
    ]
  },
  {
    id: 'giorno', name: 'Джорно', stand: 'Gold Experience', cls: 'SPIRIT', rarity: 'LEGEND',
    color: '#ad1457', standColor: '#ffd700', baseHp: 445, baseAtk: 78, speed: 112,
    passive: { name: 'Золотая мечта', desc: 'Усиливает лечение и защиту отряда' },
    skills: [
      { name: 'Золотой удар', desc: 'Урон 1 цели (100%)', cd: 0, reqStar: 3, type: 'single', fx: 'punch', mult: 1.0 },
      { name: 'Дар жизни', desc: 'Мощное лечение всего отряда', cd: 3, reqStar: 3, type: 'team_heal', fx: 'heal', mult: 0 },
      { name: 'MUDA BARRAGE', desc: 'Серия ударов по ВСЕМ (100%)', cd: 4, reqStar: 3, type: 'aoe', fx: 'barrage', mult: 1.0 },
      { name: 'GOLD EXPERIENCE REQUIEM', desc: 'Обнуление! Урон ВСЕМ (135%) + Стан + Хил!', cd: 5, reqStar: 4, type: 'ger_ult', fx: 'timestop', mult: 1.35 }
    ]
  },
  {
    id: 'diavolo', name: 'Дьяволо', stand: 'King Crimson', cls: 'AGI', rarity: 'LEGEND',
    color: '#880e4f', standColor: '#ff1744', baseHp: 440, baseAtk: 87, speed: 128,
    passive: { name: 'Эпитафия', desc: 'Предвидит атаки: +25% к уклонению и скорости' },
    skills: [
      { name: 'Алый удар', desc: 'Урон 1 цели (110%)', cd: 0, reqStar: 3, type: 'single', fx: 'slash', mult: 1.1 },
      { name: 'Сквозной пробой', desc: 'Крит. удар (180%) + Ускорение', cd: 3, reqStar: 3, type: 'single_haste', fx: 'slash', mult: 1.8 },
      { name: 'БАГРОВЫЙ ВИХРЬ', desc: 'Урон ВСЕМ врагам (110%)', cd: 4, reqStar: 3, type: 'aoe', fx: 'slash', mult: 1.1 },
      { name: 'ВЫРЕЗАННОЕ ВРЕМЯ', desc: 'Стирает время! Урон ВСЕМ (150%) + Стан!', cd: 5, reqStar: 4, type: 'aoe_stun', fx: 'timestop', mult: 1.5 }
    ]
  },
  {
    id: 'dio', name: 'ДИО', stand: 'The World', cls: 'PWR', rarity: 'LEGEND',
    color: '#f57f17', standColor: '#ffd700', baseHp: 485, baseAtk: 86, speed: 120,
    passive: { name: 'Вампиризм', desc: 'Восстанавливает 15% HP от нанесённого урона' },
    skills: [
      { name: 'Удар Вампира', desc: 'Урон 1 цели (110%)', cd: 0, reqStar: 3, type: 'single', fx: 'punch', mult: 1.1 },
      { name: 'Бросок ножей', desc: 'Шквал ножей по ВСЕМ (105%)', cd: 3, reqStar: 3, type: 'aoe', fx: 'slash', mult: 1.05 },
      { name: 'MUDA MUDA BARRAGE', desc: 'Шквал ударов по ВСЕМ (115%)', cd: 4, reqStar: 3, type: 'aoe', fx: 'barrage', mult: 1.15 },
      { name: 'ZA WARUDO! ТОКИ О ТОМАРЭ!', desc: 'Остановка времени! Урон ВСЕМ (155%) + Стан!', cd: 5, reqStar: 4, type: 'aoe_stun', fx: 'timestop', mult: 1.55 }
    ]
  },
  {
    id: 'pucci', name: 'Пуччи', stand: 'Made in Heaven', cls: 'AGI', rarity: 'LEGEND',
    color: '#4a148c', standColor: '#00e5ff', baseHp: 435, baseAtk: 80, speed: 132,
    passive: { name: 'Ускорение времени', desc: '+25% к скорости всего отряда' },
    skills: [
      { name: 'Кара небес', desc: 'Быстрый удар (105%)', cd: 0, reqStar: 3, type: 'single_haste', fx: 'slash', mult: 1.05 },
      { name: 'C-MOON: Гравитация', desc: 'Урон (145%) + Стан цели', cd: 3, reqStar: 3, type: 'stun', fx: 'beam', mult: 1.45 },
      { name: 'MADE IN HEAVEN', desc: 'Урон ВСЕМ (110%) + Ускорение отряда', cd: 4, reqStar: 3, type: 'aoe_buff', fx: 'slash', mult: 1.1 },
      { name: 'СБРОС ВСЕЛЕННОЙ', desc: 'Сокрушительный урон ВСЕМ (145%)', cd: 5, reqStar: 4, type: 'aoe', fx: 'timestop', mult: 1.45 }
    ]
  },
  {
    id: 'valentine', name: 'Валентайн', stand: 'D4C', cls: 'SPIRIT', rarity: 'LEGEND',
    color: '#ad1457', standColor: '#80d8ff', baseHp: 480, baseAtk: 78, speed: 112,
    passive: { name: 'Любовный поезд', desc: 'Отражает часть урона и усиливает щиты' },
    skills: [
      { name: 'Удар президента', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 3, type: 'single', fx: 'punch', mult: 1.05 },
      { name: 'Между измерениями', desc: 'Мощный щит всему отряду', cd: 3, reqStar: 3, type: 'team_shield', fx: 'shield', mult: 0 },
      { name: 'DOJYAAAN!', desc: 'Урон ВСЕМ (100%) + Щит отряду', cd: 4, reqStar: 3, type: 'aoe_shield', fx: 'beam', mult: 1.0 },
      { name: 'LOVE TRAIN', desc: 'Хил отряда + Урон ВСЕМ (125%)', cd: 5, reqStar: 4, type: 'aoe_heal', fx: 'heal', mult: 1.25 }
    ]
  },
  {
    id: 'johnny', name: 'Джонни', stand: 'Tusk Act 4', cls: 'SPIRIT', rarity: 'LEGEND',
    color: '#1976d2', standColor: '#ff80ab', baseHp: 445, baseAtk: 85, speed: 116,
    passive: { name: 'Тёмная решимость', desc: '+25% к атаке за каждого живого союзника' },
    skills: [
      { name: 'Выстрел ногтем', desc: 'Точный выстрел (110%)', cd: 0, reqStar: 3, type: 'single', fx: 'emerald', mult: 1.1 },
      { name: 'Tusk Act 2: Дыра', desc: 'Урон (160%) + Яд на 3 хода', cd: 3, reqStar: 3, type: 'poison', fx: 'beam', mult: 1.6 },
      { name: 'Tusk Act 3: Залп', desc: 'Урон по ВСЕМ врагам (115%)', cd: 4, reqStar: 3, type: 'aoe', fx: 'barrage', mult: 1.15 },
      { name: 'CHUMIMIN! ACT 4', desc: 'Бесконечное вращение ВСЕМ (155%) + Стан!', cd: 5, reqStar: 4, type: 'aoe_stun', fx: 'timestop', mult: 1.55 }
    ]
  },
  {
    id: 'tooru', name: 'Тоору', stand: 'Wonder of U', cls: 'TECH', rarity: 'LEGEND',
    color: '#37474f', standColor: '#ff5252', baseHp: 470, baseAtk: 82, speed: 110,
    passive: { name: 'Поток бедствий', desc: 'Отравляет врагов при атаке' },
    skills: [
      { name: 'Тень преследователя', desc: 'Урон 1 цели (105%)', cd: 0, reqStar: 3, type: 'single', fx: 'slash', mult: 1.05 },
      { name: 'Смертельный дождь', desc: 'Урон ВСЕМ + Яд всем врагам', cd: 3, reqStar: 3, type: 'aoe_poison', fx: 'poison', mult: 0.95 },
      { name: 'Логика бедствия', desc: 'Взрыв у цели (185%) + Стан', cd: 4, reqStar: 3, type: 'stun', fx: 'explosion', mult: 1.85 },
      { name: 'WONDER OF U', desc: 'Катастрофа ВСЕМ (140%) + Щит себе', cd: 5, reqStar: 4, type: 'aoe_shield', fx: 'explosion', mult: 1.4 }
    ]
  }
];

const CHAPTERS = [
  { id: 1, title: 'Глава 1: Звёздная пыль — Вылет из Токио', desc: '2 волны • Встреча с Абдулом и Какёином', xp: 90, coins: 160, arrows: 4,
    storyPre: [
      { hero: 'joseph', name: 'Джозеф Джостар', text: '«Джотаро! Проклятие ДИО пробудилось в теле Холли. У нас есть всего 50 дней, чтобы добраться до Египта!»' },
      { hero: 'avdol', name: 'Мухаммед Абдул', text: '«Моё пламя Magician\'s Red осветит нам путь. Но прислужники ДИО уже здесь!»' }
    ],
    storyPost: [
      { hero: 'kakyoin', name: 'Нориаки Какёин', text: '«Я больше не раб плоти ДИО. Я отправлюсь в Каир вместе с вами, Джотаро.»' }
    ],
    waves: [
      [{ id: 'polnareff', lvl: 1, stars: 1 }, { id: 'kakyoin', lvl: 1, stars: 1 }],
      [{ id: 'iggy', lvl: 2, stars: 2 }, { id: 'avdol', lvl: 2, stars: 2 }]
    ]
  },
  { id: 2, title: 'Глава 2: Пески Египта и Игги', desc: '2 волны • Схватка в пустыне Сахара', xp: 140, coins: 240, arrows: 6,
    storyPre: [
      { hero: 'polnareff', name: 'Жан-Пьер Польнарефф', text: '«Этот пёс Игги только что сожрал мою жвачку и сбежал! Эй, мелкий, живо сюда!»' },
      { hero: 'iggy', name: 'Игги (The Fool)', text: '«Ррр... Не лезь ко мне, человек, иначе попадёшь в песчаную бурю!»' }
    ],
    waves: [
      [{ id: 'okuyasu', lvl: 2, stars: 1 }, { id: 'mista', lvl: 2, stars: 1 }],
      [{ id: 'polnareff', lvl: 3, stars: 2 }, { id: 'iggy', lvl: 3, stars: 2 }]
    ]
  },
  { id: 3, title: 'Глава 3: Особняк ДИО — Остановка времени', desc: '3 волны • Финал Stardust Crusaders', xp: 220, coins: 380, arrows: 10, boss: true,
    storyPre: [
      { hero: 'dio', name: 'ДИО (The World)', text: '«Хо-хо! Вместо того чтобы бежать, ты идёшь прямо ко мне, Джотаро? Посмотрим, насколько быстр твой Star Platinum!»' },
      { hero: 'jotaro', name: 'Джотаро Куджо', text: '«Я не смогу выбить из тебя всю дурь, не подойдя поближе. Yare Yare Daze...»' }
    ],
    storyPost: [
      { hero: 'dio', name: 'ДИО', text: '«Невозможно... Я — ДИО! Я бессмертен...»' },
      { hero: 'jotaro', name: 'Джотаро Куджо', text: '«Причина твоего поражения одна, ДИО. Ты просто меня взбесил.»' }
    ],
    waves: [
      [{ id: 'kakyoin', lvl: 3, stars: 2 }, { id: 'polnareff', lvl: 3, stars: 2 }],
      [{ id: 'avdol', lvl: 4, stars: 2 }, { id: 'iggy', lvl: 4, stars: 2 }],
      [{ id: 'kakyoin', lvl: 4, stars: 2 }, { id: 'dio', lvl: 5, stars: 3 }]
    ]
  },
  { id: 4, title: 'Глава 4: Город Морио — Тихая жизнь', desc: '3 волны • Охота на Йошикаге Киру', xp: 300, coins: 490, arrows: 12, boss: true,
    storyPre: [
      { hero: 'josuke', name: 'Джоске Хигашиката', text: '«Окуясу, смотри в оба! Этот маньяк скрывается среди обычных жителей Морио!»' },
      { hero: 'kira', name: 'Йошикаге Кира', text: '«Меня зовут Йошикаге Кира. Я просто хочу жить спокойно... А вы мешаете моему сну. Killer Queen уже коснулась этой монеты!»' }
    ],
    storyPost: [
      { hero: 'okuyasu', name: 'Окуясу Ниджимура', text: '«Вот так-то! Моя Правая Рука сотрёт любую твою бомбу, Кира!»' }
    ],
    waves: [
      [{ id: 'okuyasu', lvl: 4, stars: 2 }, { id: 'josuke', lvl: 4, stars: 2 }],
      [{ id: 'jotaro', lvl: 5, stars: 3 }, { id: 'okuyasu', lvl: 5, stars: 2 }],
      [{ id: 'josuke', lvl: 5, stars: 3 }, { id: 'kira', lvl: 6, stars: 3 }]
    ]
  },
  { id: 5, title: 'Глава 5: Неаполь — Предательство Босса', desc: '3 волны • Восстание отряда Буччеллати', xp: 390, coins: 620, arrows: 15, boss: true,
    storyPre: [
      { hero: 'bruno', name: 'Бруно Буччеллати', text: '«Я больше не подчиняюсь приказам Босса! Джорно, Миста — мы выясним его личность!»' },
      { hero: 'diavolo', name: 'Дьяволо (King Crimson)', text: '«Никто не смеет стоять на пути к вечной вершине! King Crimson уже вырезал ваше будущее!»' }
    ],
    storyPost: [
      { hero: 'giorno', name: 'Джорно Джованна', text: '«Ты никогда не достигнешь истины, Дьяволо. Такова сила Gold Experience Requiem!»' }
    ],
    waves: [
      [{ id: 'mista', lvl: 5, stars: 2 }, { id: 'fugo', lvl: 5, stars: 2 }],
      [{ id: 'bruno', lvl: 6, stars: 3 }, { id: 'giorno', lvl: 6, stars: 3 }],
      [{ id: 'fugo', lvl: 6, stars: 3 }, { id: 'diavolo', lvl: 7, stars: 4 }]
    ]
  },
  { id: 6, title: 'Глава 6: Мыс Канаверал — Врата Рая', desc: '3 волны • Ускорение времени Энрико Пуччи', xp: 480, coins: 780, arrows: 18, boss: true,
    storyPre: [
      { hero: 'weather', name: 'Уэзер Репорт', text: '«Пуччи... Я вернул свою память, и я остановлю твой безумный план!»' },
      { hero: 'pucci', name: 'Энрико Пуччи', text: '«Гравитация свела нас вместе. Made in Heaven уже достиг бесконечной скорости!»' }
    ],
    waves: [
      [{ id: 'weather', lvl: 6, stars: 3 }, { id: 'jotaro', lvl: 6, stars: 3 }],
      [{ id: 'dio', lvl: 7, stars: 3 }, { id: 'weather', lvl: 7, stars: 3 }],
      [{ id: 'dio', lvl: 7, stars: 4 }, { id: 'pucci', lvl: 8, stars: 4 }]
    ]
  },
  { id: 7, title: 'Глава 7: Гонка Steel Ball Run — Финал', desc: '3 волны • Битва за Святой Труп', xp: 650, coins: 1050, arrows: 24, boss: true,
    storyPre: [
      { hero: 'gyro', name: 'Джайро Цеппели', text: '«Джонни, приготовься! Урок №5: кратчайший путь всегда был окольным!»' },
      { hero: 'valentine', name: 'Фанни Валентайн', text: '«Моё сердце и поступки абсолютно чисты! Всё это — ради величия моей страны! Dojyaaan!»' }
    ],
    storyPost: [
      { hero: 'johnny', name: 'Джонни Джостар', text: '«Спасибо, Джайро... Бесконечное вращение Tusk Act 4 пробило барьер измерений!»' }
    ],
    waves: [
      [{ id: 'gyro', lvl: 7, stars: 3 }, { id: 'johnny', lvl: 7, stars: 3 }],
      [{ id: 'pucci', lvl: 8, stars: 4 }, { id: 'tooru', lvl: 8, stars: 4 }],
      [{ id: 'tooru', lvl: 8, stars: 4 }, { id: 'valentine', lvl: 9, stars: 5 }]
    ]
  }
];

const TRIALS = [
  { id: 101, title: 'Фарм: Тренировка Хамона', desc: 'Добыча монет для прокачки уровней', xp: 70, coins: 180, arrows: 4, waves: [
    [{ id: 'joseph', lvl: 2, stars: 1 }, { id: 'okuyasu', lvl: 2, stars: 1 }]
  ]},
  { id: 102, title: 'Фарм: Охота за Стрелами', desc: 'Добыча Стрел для Гачи', xp: 130, coins: 260, arrows: 9, waves: [
    [{ id: 'mista', lvl: 4, stars: 2 }, { id: 'avdol', lvl: 4, stars: 2 }, { id: 'iggy', lvl: 4, stars: 2 }]
  ]}
];

const ARENA_TEAMS = [
  { id: 'ar_1', title: 'Отряд Пассионе (Ранг: Бронза)', desc: 'Бой 4 на 4 против команды Буччеллати', xp: 160, coins: 250, arrows: 6, waves: [
    [{ id: 'giorno', lvl: 3, stars: 2 }, { id: 'bruno', lvl: 3, stars: 2 }, { id: 'mista', lvl: 3, stars: 2 }, { id: 'fugo', lvl: 3, stars: 2 }]
  ]},
  { id: 'ar_2', title: 'Крестоносцы Каира (Ранг: Серебро)', desc: 'Бой 4 на 4 против отряда Джотаро', xp: 260, coins: 400, arrows: 10, waves: [
    [{ id: 'jotaro', lvl: 5, stars: 3 }, { id: 'kakyoin', lvl: 5, stars: 3 }, { id: 'avdol', lvl: 5, stars: 3 }, { id: 'iggy', lvl: 5, stars: 3 }]
  ]},
  { id: 'ar_3', title: 'Гонщики Steel Ball Run (Ранг: Золото)', desc: 'Бой 4 на 4 против Джайро, Джонни и Валентайна', xp: 420, coins: 650, arrows: 16, boss: true, waves: [
    [{ id: 'gyro', lvl: 6, stars: 3 }, { id: 'johnny', lvl: 6, stars: 3 }, { id: 'valentine', lvl: 6, stars: 4 }, { id: 'weather', lvl: 6, stars: 3 }]
  ]},
  { id: 'ar_4', title: 'Боги Вселенной JoJo (Ранг: Реквием)', desc: 'Битва против ДИО, Дьяволо, Пуччи и Тоору', xp: 750, coins: 1100, arrows: 28, boss: true, waves: [
    [{ id: 'dio', lvl: 8, stars: 4 }, { id: 'diavolo', lvl: 8, stars: 4 }, { id: 'pucci', lvl: 8, stars: 4 }, { id: 'tooru', lvl: 8, stars: 5 }]
  ]}
];
