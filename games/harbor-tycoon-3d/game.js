(function () {
  'use strict';
  /* 港口码头大亨 3D · 深水大港 —— 货物流 + 瓶颈管理 + 行情博弈 */
  new Tycoon3D({
    id: 'harbor-tycoon-3d',
    title: '港口码头大亨 3D',
    seed: 5150,
    world: { mode: 'third', ground: '#12333f', playerColor: '#7dd3fc', size: 20, start: [0, 15], camDist: 6.8, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 2000, rent: 150, rep: 50 },

    res: [
      { key: 'slot',    name: '到港舱位', ico: '🚢', base: 10 },
      { key: 'cntr',    name: '集装箱',   ico: '📦', base: 0, buy: false },
      { key: 'stack',   name: '堆存箱',   ico: '🏗️', base: 0, buy: false },
      { key: 'waybill', name: '发运单',   ico: '🚚', base: 30, sell: true },
      { key: 'cold',    name: '冷链箱',   ico: '❄️', base: 72, sell: true }
    ],
    startInv: { slot: 8 },

    stations: [
      { key: 'crane',  name: '岸桥卸货', model: 'crane',   x: -7, z: -8, color: '#0e7490', s: 1.35, in: { slot: 1 },      out: { cntr: 2 },   cd: 2.3, equip: 'crane',  score: 7 },
      { key: 'yard',   name: '堆场堆存', model: 'shelf',   x:  6, z: -8, color: '#b45309', s: 1.3,  in: { cntr: 2 },      out: { stack: 2 },  cd: 2.2, equip: 'yard',   score: 7 },
      { key: 'truck',  name: '装车发运', model: 'car',     x:  8, z:  3, color: '#1d4ed8', s: 1.2,  in: { stack: 2 },     out: { waybill: 2 },cd: 2.5, equip: 'truck',  score: 9 },
      { key: 'coldcar',name: '冷链装车', model: 'car',     x: -8, z:  3, color: '#0891b2', s: 1.2,  in: { stack: 2 },     out: { cold: 1 },   cd: 2.6, equip: 'truck',  score: 10, reqResearch: 'coldchain' }
    ],

    equipList: [
      { key: 'crane', name: '岸桥',   ico: '🏗️', cost: 180, max: 4 },
      { key: 'yard',  name: '堆场',   ico: '📚', cost: 160, max: 4 },
      { key: 'truck', name: '车队',   ico: '🚛', cost: 220, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'coldchain',   name: '冷链物流', ico: '❄️', cost: 500,  desc: '解锁冷链装车(高价)' },
      { key: 'inspect',     name: '智能查验', ico: '🔍', cost: 650,  yield: 0.12 },
      { key: 'auto',        name: '自动化码头', ico: '🤖', cost: 900,  yield: 0.22, req: 'inspect' },
      { key: 'deepberth',   name: '深水泊位', ico: '⚓', cost: 1300, price: { waybill: 1.2, cold: 1.25 }, req: 'coldchain' }
    ],

    quota: { base: 220, grow: 62, bonus: 100, boss: 500 },
    maxWorkers: 3, hireCost: 260, workerWage: 40,
    spoilRes: 'waybill', hazards: 4, hazardColor: '#facc15',
    decorCount: 16, decorModels: ['crate', 'barrel', 'lamp', 'building'], decorColors: ['#8a6236', '#334155', '#f4c95d', '#1e3a5f'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '小码头' },
      { p: 2, day: 4,  name: '内河港' },
      { p: 3, day: 8,  name: '深水港', research: 'coldchain', desc: '冷链航线开通' },
      { p: 4, day: 11, name: '国际枢纽', research: 'deepberth', desc: '深水泊位投用' }
    ],

    events: [
      { text: '外贸旺季！发运运价上涨', priceMul: { waybill: 1.3, cold: 1.25 } },
      { text: '航司返点，现金 +¥180', cash: 180 },
      { text: '台风预警，作业疲劳 +20', fatigue: 20 },
      { text: '生鲜订单激增，冷链箱售价 +45%', priceMul: { cold: 1.45 } },
      { text: '通关绿色通道奖励 +¥120', cash: 120 },
      { text: '油价上涨，运营成本 −¥130', cash: -130 }
    ],

    achievements: [
      { key: 'first',  name: '首柜卸货', ico: '📦', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '发运能手', ico: '🚚', desc: '累计发运 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '车队满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'hub',    name: '国际枢纽', ico: '🌐', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '超级货轮', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
