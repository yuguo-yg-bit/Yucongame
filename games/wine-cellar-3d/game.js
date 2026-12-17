(function () {
  'use strict';
  /* 葡萄美酒庄 · 红酒大亨 —— 育苗采摘→压榨→发酵→陈酿→调配装瓶→珍藏名酒，酿造链 + 年份行情博弈 */
  new Tycoon3D({
    id: 'wine-cellar-3d',
    title: '葡萄美酒庄 · 红酒大亨',
    seed: 4057,
    world: { mode: 'third', ground: '#3b2b33', playerColor: '#f472b6', size: 19, start: [0, 14], camDist: 6.2, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 72, cash: 2000, rent: 120, rep: 50 },

    res: [
      { key: 'grapeseed', name: '葡萄苗', ico: '🍇', base: 5 },
      { key: 'fert',      name: '有机肥', ico: '🌱', base: 4 },
      { key: 'barrel',    name: '橡木桶', ico: '🛢️', base: 7 },
      { key: 'bottle',    name: '玻璃瓶', ico: '🍾', base: 6 },
      { key: 'cork',      name: '软木塞', ico: '🔖', base: 3 },
      { key: 'grape',     name: '葡萄',   ico: '🍇', base: 0, buy: false },
      { key: 'juice',     name: '葡萄汁', ico: '🧃', base: 0, buy: false },
      { key: 'wine',      name: '原酒',   ico: '🍷', base: 0, buy: false },
      { key: 'aged',      name: '陈酿酒', ico: '🥃', base: 0, buy: false },
      { key: 'tablewine', name: '佐餐酒', ico: '🍷', base: 46, sell: true },
      { key: 'reserve',   name: '珍藏酒', ico: '🏆', base: 82, sell: true },
      { key: 'grand',     name: '列级名酒', ico: '👑', base: 155, sell: true }
    ],
    startInv: { grapeseed: 4, fert: 4, barrel: 2, bottle: 4, cork: 4 },

    stations: [
      { key: 'grow',    name: '育苗采摘', model: 'tree',      x: -8, z: -6,  color: '#5b8c3a', s: 1.3,  in: { grapeseed: 1, fert: 1 },          out: { grape: 3 },   cd: 2.4, equip: 'vine',    score: 6 },
      { key: 'press',   name: '压榨',     model: 'machine',   x: -4, z: -9,  color: '#9a6b3f', s: 1.2,  in: { grape: 3 },                         out: { juice: 3 },   cd: 2.4, equip: 'press',   score: 7 },
      { key: 'ferment', name: '发酵',     model: 'barrel',    x: 0,  z: -10, color: '#7c4a2e', s: 1.25, in: { juice: 3 },                         out: { wine: 3 },    cd: 2.6, equip: 'ferment', score: 8 },
      { key: 'age',     name: '橡木桶陈酿', model: 'building', x: 4, z: -9,  color: '#8a5a36', s: 1.3,  in: { wine: 3, barrel: 1 },              out: { aged: 3 },    cd: 2.6, equip: 'age',     score: 9 },
      { key: 'blend',   name: '调配装瓶', model: 'sink',      x: 8,  z: -6,  color: '#a855f7', s: 1.2,  in: { aged: 3, bottle: 2, cork: 1 },     out: { tablewine: 2 }, cd: 2.8, equip: 'blend', score: 11 },
      { key: 'reserve', name: '珍藏调配', model: 'chest',     x: -8, z: -1,  color: '#c084fc', s: 1.3,  in: { aged: 3, bottle: 1, cork: 1 },     out: { reserve: 2 }, cd: 3.0, equip: 'blend', score: 14, reqResearch: 'finewine' },
      { key: 'grand',   name: '列级名酒', model: 'sign',      x: 0,  z: -2,  color: '#e879f9', s: 1.3,  in: { reserve: 2, bottle: 1, cork: 1 },   out: { grand: 1 },   cd: 3.2, equip: 'blend', score: 17, reqResearch: 'oak' }
    ],

    equipList: [
      { key: 'vine',    name: '葡萄园',   ico: '🍇', cost: 160, max: 4 },
      { key: 'press',   name: '压榨机',   ico: '⚙️', cost: 180, max: 4 },
      { key: 'ferment', name: '发酵罐',   ico: '🛢️', cost: 190, max: 4 },
      { key: 'age',     name: '橡木酒窖', ico: '🏚️', cost: 210, max: 4 },
      { key: 'blend',   name: '调配台',   ico: '🍷', cost: 240, max: 4 },
      { key: 'brand',   name: '酒庄品牌', ico: '👑', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'finewine', name: '控温发酵', ico: '🌡️', cost: 480,  desc: '解锁珍藏酒' },
      { key: 'oak',      name: '法国橡木桶', ico: '🛢️', cost: 650, desc: '解锁列级名酒', req: 'finewine' },
      { key: 'soil',     name: '优选土壤', ico: '🌱', cost: 720,  yield: 0.15 },
      { key: 'brand',    name: '酒庄品牌', ico: '👑', cost: 1100, price: { tablewine: 1.25, reserve: 1.25, grand: 1.25 }, req: 'finewine' }
    ],

    quota: { base: 210, grow: 62, bonus: 95, boss: 480 },
    maxWorkers: 3, hireCost: 250, workerWage: 38,
    spoilRes: 'aged', hazards: 3, hazardColor: '#831843',
    decorCount: 18, decorModels: ['barrel', 'tree', 'lamp', 'crate'], decorColors: ['#7a5a3c', '#2f7a43', '#f4c95d', '#a67c46'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '荒坡小窖' },
      { p: 2, day: 4,  name: '葡萄园酒庄' },
      { p: 3, day: 8,  name: '橡木桶酒堡', research: 'finewine', desc: '珍藏酒投产' },
      { p: 4, day: 11, name: '列级名庄', research: 'brand', desc: '酒庄品牌成立' }
    ],

    events: [
      { text: '采收节！葡萄酒收购价大涨', priceMul: { tablewine: 1.3, reserve: 1.2 } },
      { text: '葡萄酒展销会，列级名酒抢手', priceMul: { grand: 1.4, reserve: 1.3 } },
      { text: '早霜冻害，葡萄减产 fatigue +20', fatigue: 20 },
      { text: '老酒商预付订金 +¥160', cash: 160 },
      { text: '酒窖维护支出 −¥130', cash: -130 },
      { text: '醉汉闹事，全窖疲劳 +15', fatigue: 15 }
    ],

    achievements: [
      { key: 'first',  name: '首酿出窖', ico: '🍷', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '酒销四方', ico: '📤', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日进斗金', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '酿造全艺', ico: '🏆', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '酿酒师满员', ico: '👷', desc: '雇佣 3 名酿酒师', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '列级名庄', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局大单', ico: '🏅', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
