(function () {
  'use strict';
  /* 矿业大亨 3D · 深岩矿业 —— 矿物流 + 矿脉枯竭 + 金价博弈 */
  new Tycoon3D({
    id: 'mining-sim-3d',
    title: '矿业大亨 3D',
    seed: 6731,
    world: { mode: 'third', ground: '#2b241c', playerColor: '#fbbf24', size: 20, start: [0, 15], camDist: 6.6, fogStart: 30, fogEnd: 90 },
    sim: { days: 12, dayLength: 70, cash: 1600, rent: 110, rep: 50 },

    res: [
      { key: 'powder', name: '炸药', ico: '💣', base: 9 },
      { key: 'fuel',   name: '燃料', ico: '🛢️', base: 7 },
      { key: 'ore',    name: '原矿',  ico: '🪨', base: 0, buy: false },
      { key: 'conc',   name: '精矿',  ico: '⛏️', base: 0, buy: false },
      { key: 'ingot',  name: '金属锭', ico: '🧱', base: 24, sell: true },
      { key: 'pure',   name: '高纯锭', ico: '💎', base: 66, sell: true }
    ],
    startInv: { powder: 8, fuel: 6 },

    stations: [
      { key: 'drill',  name: '钻机采矿', model: 'machine', x: -7, z: -8, color: '#a16207', s: 1.3, in: { powder: 1 },            out: { ore: 3 },    cd: 2.3, equip: 'drill',  score: 7 },
      { key: 'cart',   name: '矿车运输', model: 'car',     x:  7, z: -8, color: '#78350f', s: 1.25,in: { ore: 3 },              out: { conc: 3 },   cd: 2.2, equip: 'cart',   score: 7 },
      { key: 'smelt',  name: '熔炉冶炼', model: 'oven',    x:  8, z:  3, color: '#b91c1c', s: 1.35,in: { conc: 3, fuel: 1 },    out: { ingot: 2 },  cd: 2.6, equip: 'smelt',  score: 9 },
      { key: 'refine', name: '精炼车间', model: 'machine', x: -8, z:  3, color: '#7c3aed', s: 1.25,in: { ingot: 2 },           out: { pure: 1 },   cd: 2.5, equip: 'smelt',  score: 10, reqResearch: 'refining' }
    ],

    equipList: [
      { key: 'drill', name: '钻机', ico: '🕳️', cost: 150, max: 4 },
      { key: 'cart',  name: '矿车', ico: '🚃', cost: 140, max: 4 },
      { key: 'smelt', name: '熔炉', ico: '🔥', cost: 210, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'refining',  name: '精炼工艺', ico: '💎', cost: 500,  desc: '解锁精炼车间(高纯锭)' },
      { key: 'survey',    name: '地质勘探', ico: '🧭', cost: 620,  yield: 0.12 },
      { key: 'deepmine',  name: '深井开采', ico: '⛏️', cost: 880,  yield: 0.22, req: 'survey' },
      { key: 'smelting',  name: '先进冶炼', ico: '🏭', cost: 1250, price: { ingot: 1.2, pure: 1.25 }, req: 'refining' }
    ],

    quota: { base: 200, grow: 58, bonus: 90, boss: 450 },
    maxWorkers: 3, hireCost: 220, workerWage: 35,
    spoilRes: 'ingot', hazards: 4, hazardColor: '#94a3b8',
    decorCount: 18, decorModels: ['rock', 'crate', 'lamp', 'barrel'], decorColors: ['#5f6f66', '#8a6236', '#f4c95d', '#3f3f46'],
    bonusModel: 'gem', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '露天矿' },
      { p: 2, day: 4,  name: '浅层矿' },
      { p: 3, day: 8,  name: '深井矿', research: 'refining', desc: '精炼车间投产' },
      { p: 4, day: 11, name: '矿业巨头', research: 'smelting', desc: '先进冶炼线投用' }
    ],

    events: [
      { text: '金属价格上涨！锭售价走高', priceMul: { ingot: 1.3, pure: 1.25 } },
      { text: '发现富矿脉，现金 +¥140', cash: 140 },
      { text: '塌方预警，全员疲劳 +20', fatigue: 20 },
      { text: '高纯锭军工订单，售价 +45%', priceMul: { pure: 1.45 } },
      { text: '安全生产达标奖励 +¥100', cash: 100 },
      { text: '设备检修支出 −¥120', cash: -120 }
    ],

    achievements: [
      { key: 'first',  name: '首镐开采', ico: '⛏️', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '出货能手', ico: '📤', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破550', ico: '💰', desc: '单日营收 ≥550', test: function (s) { return s.maxDayRev >= 550; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '矿工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'giant',  name: '矿业巨头', ico: '🏔️', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '巨型矿脉', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
