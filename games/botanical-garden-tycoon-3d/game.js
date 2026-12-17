(function () {
  'use strict';
  /* 植物园大亨 3D · 城市绿肺地标 —— 售票育苗引种科普文创园艺产业链 + 国际花展终局大单 */
  new Tycoon3D({
    id: 'botanical-garden-tycoon-3d',
    title: '植物园大亨 3D',
    seed: 7202,
    world: { mode: 'third', ground: '#1f4a2a', playerColor: '#a3e635', size: 22, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 94 },
    sim: { days: 12, dayLength: 66, cash: 2400, rent: 195, rep: 50 },

    res: [
      { key: 'visitor', name: '游客',     ico: '🧑‍🤝‍🧑', base: 11 },
      { key: 'seed',    name: '花种',     ico: '🌰', base: 8 },
      { key: 'equip',   name: '温室设备', ico: '🏗️', base: 9 },
      { key: 'rare',    name: '珍稀苗',   ico: '🌿', base: 12 },
      { key: 'guide',   name: '讲解资料', ico: '📖', base: 10 },
      { key: 'craft',   name: '文创原料', ico: '🎁', base: 11 },
      { key: 'ticket',  name: '观光票',   ico: '🎫', base: 0, buy: false },
      { key: 'potted',  name: '盆栽花卉', ico: '🪴', base: 0, buy: false },
      { key: 'rarePlant', name: '珍稀植株', ico: '🌺', base: 0, buy: false },
      { key: 'lecture', name: '科普课堂', ico: '🎓', base: 0, buy: false },
      { key: 'show',    name: '花展门票', ico: '🎟️', base: 50, sell: true },
      { key: 'vip',     name: '贵宾票',   ico: '💎', base: 72, sell: true },
      { key: 'flower',  name: '国际花展', ico: '🌸', base: 112, sell: true }
    ],
    startInv: { visitor: 10, seed: 10, equip: 8, rare: 6, guide: 8, craft: 8 },

    stations: [
      { key: 'gate',    name: '售票亭',   model: 'sign',     x: -9,   z: -6,  color: '#2f6a4a', s: 1.15, in: { visitor: 2 },                   out: { ticket: 2 },              cd: 2.0, equip: 'gate',    score: 6 },
      { key: 'green',   name: '温室培育', model: 'building', x: -5.5, z: -9,  color: '#2b6b4a', s: 1.15, in: { ticket: 1, seed: 2, equip: 1 },  out: { potted: 2 },              cd: 2.2, equip: 'green',   score: 8 },
      { key: 'rareHouse',name:'珍稀植物馆', model: 'mushroom', x: -2, z: -10, color: '#c084fc', s: 1.2, in: { potted: 1, rare: 2 },            out: { rarePlant: 2 },           cd: 2.4, equip: 'rareHouse', score: 9 },
      { key: 'science', name: '科普讲解', model: 'lamp',     x: 2,    z: -10, color: '#f4c95d', s: 1.15, in: { rarePlant: 1, guide: 2 },       out: { lecture: 2 },             cd: 2.4, equip: 'science', score: 10 },
      { key: 'shop',    name: '纪念品店', model: 'cashier',  x: 5.5,  z: -9,  color: '#2f6a4a', s: 1.15, in: { lecture: 1, craft: 2 },         out: { show: 2, vip: 1 },        cd: 2.6, equip: 'shop',    score: 12 },
      { key: 'expo',    name: '国际花展馆', model: 'flag',   x: 0,    z: -3,  color: '#a3e635', s: 1.3, in: { show: 2, vip: 1 },                out: { flower: 2 },              cd: 3.0, equip: 'expo',    score: 16, reqResearch: 'flowerShow' }
    ],

    equipList: [
      { key: 'gate',     name: '售票闸机', ico: '🎫', cost: 120, max: 4 },
      { key: 'green',    name: '智能温室', ico: '🏗️', cost: 140, max: 4 },
      { key: 'rareHouse',name: '珍稀保育', ico: '🌿', cost: 150, max: 4 },
      { key: 'science',  name: '科普设备', ico: '🎓', cost: 170, max: 4 },
      { key: 'shop',     name: '文创货架', ico: '🎁', cost: 190, max: 4 },
      { key: 'expo',     name: '花展场馆', ico: '🌸', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'tissue',   name: '组织培养', ico: '🧬', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'smartGreen',name:'智能温室', ico: '🌡️', cost: 640,  desc: '育苗/引种产量再 +12%', yield: 0.12 },
      { key: 'ar',       name: 'AR 导览',  ico: '📱', cost: 820,  desc: '花展门票售价 ×1.25', price: { show: 1.25 } },
      { key: 'flowerShow',name:'珍稀花展', ico: '🌸', cost: 1180, desc: '解锁花展馆与国际花展大单', price: { flower: 1.3 } }
    ],

    quota: { base: 210, grow: 56, bonus: 95, boss: 460 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'show', hazards: 5, hazardColor: '#a855f7',
    decorCount: 18, decorModels: ['tree', 'pine', 'rock', 'lamp', 'fence'], decorColors: ['#259254', '#a3e635', '#f4c95d'],
    bonusModel: 'coin', bonusRes: 'seed',

    phases: [
      { p: 1, day: 1,  name: '荒废苗圃' },
      { p: 2, day: 4,  name: '城市绿肺', research: 'tissue', desc: '组织培养上线' },
      { p: 3, day: 8,  name: '植物王国', research: 'smartGreen', desc: '智能温室投用' },
      { p: 4, day: 11, name: '国际花展圣地', research: 'flowerShow', desc: '珍稀花展开幕' }
    ],

    events: [
      { text: '春季赏花季！花展门票与贵宾票走俏', priceMul: { show: 1.35, vip: 1.3 } },
      { text: '研学团包场科普课堂，门票热卖', priceMul: { show: 1.4 } },
      { text: '暴雨闭园，员工疲劳 +20', fatigue: 20 },
      { text: '绿化设备补贴到账 +¥150', cash: 150 },
      { text: '花种采购涨价，维护支出 −¥130', cash: -130 },
      { text: '国际花展周，花展大单溢价', priceMul: { flower: 1.4, vip: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '开园营业', ico: '🌿', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'ticket', name: '首位游客', ico: '🎫', desc: '累计产出 20 件', test: function (s) { return s.totalProduced >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'garden', name: '花展圣地', ico: '🌸', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '国际花展大单', ico: '🎉', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
