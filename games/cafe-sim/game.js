(function () {
  'use strict';
  /* 咖啡馆物语 3D —— 咖啡豆/鲜奶/糖浆/面粉 → 咖啡粉 → 浓缩液 → 拿铁 → 咖啡/甜点/招牌套餐产业链 */
  new Tycoon3D({
    id: 'cafe-sim', title: '咖啡馆物语 3D', seed: 6233,
    world: { mode: 'third', ground: '#3a2a20', playerColor: '#fde68a', size: 22, start: [0, 16], camDist: 6.6, fogStart: 34, fogEnd: 96 },
    sim: { days: 12, dayLength: 64, cash: 2400, rent: 175, rep: 50 },
    res: [
      { key: 'bean',   name: '咖啡豆',  ico: '☕', base: 9 },
      { key: 'milk',   name: '鲜奶',    ico: '🥛', base: 6 },
      { key: 'syrup',  name: '糖浆',    ico: '🍯', base: 5 },
      { key: 'flour',  name: '面粉',    ico: '🌾', base: 7 },
      { key: 'powder', name: '咖啡粉',  ico: '🟤', base: 0, buy: false },
      { key: 'esp',    name: '浓缩液',  ico: '⚫', base: 0, buy: false },
      { key: 'latte',  name: '拿铁',    ico: '🥤', base: 0, buy: false },
      { key: 'coffee', name: '现磨咖啡', ico: '☕', base: 38, sell: true },
      { key: 'dessert',name: '甜点',    ico: '🍰', base: 46, sell: true },
      { key: 'special',name: '招牌套餐', ico: '🎁', base: 80, sell: true }
    ],
    startInv: { bean: 12, milk: 12, syrup: 10, flour: 10 },
    stations: [
      { key: 'grind',  name: '磨豆机',     model: 'machine',  x: -9,  z: -6,  color: '#a16207', s: 1.2, in: { bean: 2 },                  out: { powder: 2 },  cd: 2.0, equip: 'grind',  score: 6 },
      { key: 'espresso',name:'意式咖啡机', model: 'oven',     x: -5,  z: -10, color: '#b45309', s: 1.2, in: { powder: 2, milk: 1 },       out: { esp: 2 },     cd: 2.2, equip: 'espresso', score: 8 },
      { key: 'foam',   name: '奶泡吧台',   model: 'sink',     x: -1,  z: -11, color: '#93c5fd', s: 1.2, in: { esp: 2, milk: 1, syrup: 1 }, out: { latte: 2 },   cd: 2.2, equip: 'foam',   score: 9 },
      { key: 'serve',  name: '出餐台',     model: 'counter',  x: 3,   z: -11, color: '#34d399', s: 1.2, in: { latte: 2 },                out: { coffee: 2 },  cd: 2.4, equip: 'serve',  score: 11 },
      { key: 'bake',   name: '烘焙炉',     model: 'oven',     x: 7,   z: -9,  color: '#f59e0b', s: 1.2, in: { flour: 2, syrup: 1 },      out: { dessert: 2 }, cd: 2.6, equip: 'bake',   score: 13, reqResearch: 'dessert' },
      { key: 'sig',    name: '招牌台',     model: 'cashier',  x: 9,   z: -4,  color: '#fbbf24', s: 1.4, in: { coffee: 2, dessert: 1 },   out: { special: 2 }, cd: 3.0, equip: 'sig',    score: 16, reqResearch: 'secret' }
    ],
    equipList: [
      { key: 'grind',   name: '电动磨豆机', ico: '⚙️', cost: 120, max: 4 },
      { key: 'espresso',name: '双头咖啡机', ico: '🎛️', cost: 145, max: 4 },
      { key: 'foam',    name: '蒸汽奶泡棒', ico: '💨', cost: 155, max: 4 },
      { key: 'serve',   name: '出餐吧台',   ico: '🧾', cost: 175, max: 4 },
      { key: 'bake',    name: '多层烘焙炉', ico: '🔥', cost: 205, max: 4 },
      { key: 'sig',     name: '招牌工作台', ico: '🏆', cost: 295, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'roast',   name: '意式烘焙', ico: '🔥', cost: 420,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'dessert', name: '甜品烘焙', ico: '🍰', cost: 600,  desc: '甜点售价 ×1.25', price: { dessert: 1.25 }, req: 'roast' },
      { key: 'latteArt',name: '拉花技艺', ico: '🎨', cost: 780,  desc: '产量再 +12%', yield: 0.12, req: 'dessert' },
      { key: 'secret',  name: '秘制配方', ico: '🤫', cost: 980,  desc: '招牌套餐售价 ×1.3', price: { special: 1.3 }, req: 'latteArt' }
    ],
    quota: { base: 230, grow: 58, bonus: 92, boss: 470 },
    maxWorkers: 3, hireCost: 240, workerWage: 40,
    spoilRes: 'special', hazards: 2, hazardColor: '#fb923c',
    decorCount: 18, decorModels: ['lamp', 'tree', 'table', 'barrel'], decorColors: ['#f4c95d', '#2f8f5f', '#8a5a3c', '#a16207'],
    bonusModel: 'coin', bonusRes: 'bean',
    phases: [
      { p: 1, day: 1,  name: '街角小店' },
      { p: 2, day: 4,  name: '社区咖啡馆', research: 'roast', desc: '意式烘焙上线' },
      { p: 3, day: 8,  name: '人气名店', research: 'dessert', desc: '甜品线上市' },
      { p: 4, day: 11, name: '城市咖啡标杆', research: 'secret', desc: '秘制招牌面世' }
    ],
    events: [
      { text: '咖啡节，拿铁咖啡溢价', priceMul: { coffee: 1.4 } },
      { text: '游客高峰，营收补贴 +¥150', cash: 150 },
      { text: '豆价暴涨，疲劳 +18', fatigue: 18 },
      { text: '甜品热销，甜点售价走高', priceMul: { dessert: 1.4 } },
      { text: '老客捧场 +¥130', cash: 130 },
      { text: '设备检修支出 −¥110', cash: -110 }
    ],
    achievements: [
      { key: 'first',  name: '开张大吉', ico: '☕', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '人气咖啡师', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '单日破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '配方全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '店员满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'fame2',  name: '城市标杆', ico: '🌟', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '咖啡帝国', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
