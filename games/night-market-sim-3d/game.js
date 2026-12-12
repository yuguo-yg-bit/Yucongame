(function () {
  'use strict';
  /* 夜市大亨 3D · 不夜食街 —— 食材供应链 + 翻台经营 + 网红营销博弈 */
  new Tycoon3D({
    id: 'night-market-sim-3d',
    title: '夜市大亨 3D',
    seed: 3131,
    world: { mode: 'third', ground: '#2a2340', playerColor: '#f4c95d', size: 20, start: [0, 14], camDist: 6.4, fogStart: 30, fogEnd: 90 },
    sim: { days: 12, dayLength: 70, cash: 1600, rent: 110, rep: 50 },

    res: [
      { key: 'produce', name: '食材筐',   ico: '🥬', base: 6 },
      { key: 'meat',    name: '鲜肉',     ico: '🥩', base: 10 },
      { key: 'spice',   name: '秘制调料', ico: '🧂', base: 4 },
      { key: 'skewer',  name: '烤串',     ico: '🍢', base: 0, buy: false },
      { key: 'snack',   name: '风味小吃', ico: '🥟', base: 0, buy: false },
      { key: 'drink',   name: '现调饮品', ico: '🥤', base: 0, buy: false },
      { key: 'combo',   name: '烧烤套餐', ico: '🍱', base: 30, sell: true },
      { key: 'star',    name: '网红小吃', ico: '🌟', base: 68, sell: true }
    ],
    startInv: { produce: 8, meat: 6, spice: 6 },

    stations: [
      { key: 'grill',  name: '烧烤炉',   model: 'oven',    x: -12, z: 14, color: '#b45309', s: 1.25, in: { meat: 1, produce: 1 },  out: { skewer: 2 }, cd: 2.4, equip: 'grill', score: 6 },
      { key: 'snack',  name: '小吃摊',   model: 'table',   x: -6,  z: 16, color: '#a16207', s: 1.2,  in: { produce: 2, spice: 1 }, out: { snack: 2 },  cd: 2.2, equip: 'snackstall', score: 6 },
      { key: 'drinkbar', name: '饮品台', model: 'barrel',  x: 0,   z: 16, color: '#0e7490', s: 1.2,  in: { spice: 1, produce: 1 }, out: { drink: 2 },  cd: 2.0, equip: 'drinkbar', score: 5 },
      { key: 'pack',   name: '套餐台',   model: 'counter', x: 7,   z: 15, color: '#be123c', s: 1.2,  in: { skewer: 2, drink: 1 }, out: { combo: 2 },  cd: 2.5, equip: 'pack', score: 9 },
      { key: 'netceleb', name: '网红档', model: 'machine', x: 13,  z: 13, color: '#7c3aed', s: 1.25, in: { snack: 2, drink: 1 },  out: { star: 2 },   cd: 2.6, equip: 'netceleb', score: 11, reqResearch: 'netceleb' },
      { key: 'stage',  name: '招牌舞台', model: 'sign',    x: 0,   z: -13, color: '#db2777', s: 1.35, in: { combo: 2 },           out: { star: 2 },   cd: 3.0, equip: 'stage', score: 12, reqResearch: 'stage' }
    ],

    equipList: [
      { key: 'grill',      name: '烧烤炉',   ico: '🔥', cost: 120, max: 4 },
      { key: 'snackstall', name: '小吃摊',   ico: '🥟', cost: 110, max: 4 },
      { key: 'drinkbar',   name: '饮品台',   ico: '🥤', cost: 100, max: 4 },
      { key: 'pack',       name: '套餐台',   ico: '🍱', cost: 180, max: 4 },
      { key: 'netceleb',   name: '网红档',   ico: '🌟', cost: 220, max: 4 },
      { key: 'stage',      name: '招牌舞台', ico: '🎤', cost: 260, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'netceleb', name: '网红营销', ico: '📱', cost: 500,  desc: '解锁网红档' },
      { key: 'stage',    name: '招牌舞台', ico: '🎤', cost: 650,  desc: '解锁揽客舞台' },
      { key: 'smart',    name: '智能烤炉', ico: '🤖', cost: 800,  yield: 0.15 },
      { key: 'alliance', name: '夜市联盟', ico: '🏙️', cost: 1200, price: { combo: 1.25, star: 1.25 }, req: 'netceleb' }
    ],

    quota: { base: 180, grow: 55, bonus: 90, boss: 400 },
    maxWorkers: 3, hireCost: 240, workerWage: 35,
    spoilRes: 'combo', hazards: 4, hazardColor: '#f472b6',
    decorCount: 16, decorModels: ['lamp', 'building', 'crate', 'barrel'], decorColors: ['#fde68a', '#3a2f5a', '#8a6236', '#0e7490'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '路边摊' },
      { p: 2, day: 4,  name: '人气夜市' },
      { p: 3, day: 8,  name: '网红街区', research: 'netceleb', desc: '网红档开业' },
      { p: 4, day: 11, name: '不夜城', research: 'alliance', desc: '夜市联盟成立' }
    ],

    events: [
      { text: '美食节开幕！套餐售价走高', priceMul: { combo: 1.3, star: 1.2 } },
      { text: '网红探店直播，小吃全线热卖', priceMul: { star: 1.4, combo: 1.15 } },
      { text: '暴雨突袭，客流减少，疲劳 +18', fatigue: 18 },
      { text: '食材涨价，应急补贴 +¥120', cash: 120 },
      { text: '城管检查，卫生整改支出 −¥110', cash: -110 },
      { text: '隔壁夜市停业，今晚生意火爆', priceMul: { combo: 1.25, star: 1.3 } }
    ],

    achievements: [
      { key: 'first',  name: '开张大吉', ico: '🍢', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '夜市红人', ico: '📤', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破500', ico: '💰', desc: '单日营收 ≥500', test: function (s) { return s.maxDayRev >= 500; } },
      { key: 'tech',   name: '营销全开', ico: '📱', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '帮手满员', ico: '👥', desc: '雇佣 3 名帮手', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '不夜城',   ico: '🌃', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局大单', ico: '🏆', desc: '第 12 晚达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
