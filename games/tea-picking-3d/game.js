(function () {
  'use strict';
  /* 云雾茶庄 · 制茶大亨 —— 种苗施肥→萎凋杀青→揉捻烘焙→发酵陈化，制茶工艺链 + 春茶行情博弈 */
  new Tycoon3D({
    id: 'tea-picking-3d',
    title: '云雾茶庄 · 制茶大亨',
    seed: 3317,
    world: { mode: 'third', ground: '#38533a', playerColor: '#a3e635', size: 22, start: [0, 14], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 2000, rent: 130, rep: 50 },

    res: [
      { key: 'seed',    name: '茶苗',     ico: '🌱', base: 6 },
      { key: 'fert',    name: '有机肥',   ico: '💩', base: 5 },
      { key: 'wood',    name: '柴火',     ico: '🪵', base: 4 },
      { key: 'jar',     name: '陶罐',     ico: '🏺', base: 8 },
      { key: 'leaf',    name: '鲜叶',     ico: '🍃', base: 0, buy: false },
      { key: 'withered',name: '萎凋叶',   ico: '🌿', base: 0, buy: false },
      { key: 'fixed',   name: '杀青叶',   ico: '🔥', base: 0, buy: false },
      { key: 'rolled',  name: '揉捻叶',   ico: '🌀', base: 0, buy: false },
      { key: 'green',   name: '绿茶',     ico: '🍵', base: 48, sell: true },
      { key: 'black',   name: '红茶',     ico: '🫖', base: 72, sell: true },
      { key: 'puer',    name: '陈年普洱', ico: '🍂', base: 135, sell: true }
    ],
    startInv: { seed: 6, fert: 6, wood: 4, jar: 4 },

    stations: [
      { key: 'plant', name: '播种施肥', model: 'tree',      x: -8, z: -6,  color: '#4a8a4a', s: 1.3,  in: { seed: 1, fert: 1 },    out: { leaf: 3 },     cd: 2.4, equip: 'plant', score: 6 },
      { key: 'wither',name: '摊晾萎凋', model: 'shelf',     x: -4, z: -9,  color: '#c9b458', s: 1.2,  in: { leaf: 3 },              out: { withered: 3 }, cd: 2.2, equip: 'wither', score: 7 },
      { key: 'kill',  name: '铁锅杀青', model: 'machine',   x: 0,  z: -10, color: '#e06a3a', s: 1.25, in: { withered: 3, wood: 1 }, out: { fixed: 3 },    cd: 2.6, equip: 'kill', score: 8 },
      { key: 'roll',  name: '揉捻塑形', model: 'barrel',    x: 4,  z: -9,  color: '#8a6a3a', s: 1.2,  in: { fixed: 3 },             out: { rolled: 3 },  cd: 2.2, equip: 'roll', score: 8 },
      { key: 'roast', name: '烘焙装罐', model: 'chest',     x: 8,  z: -6,  color: '#3b82f6', s: 1.25, in: { rolled: 3, jar: 1 },    out: { green: 2 },   cd: 2.6, equip: 'roast', score: 10 },
      { key: 'ferm',  name: '发酵渥堆', model: 'building',  x: -8, z: -1,  color: '#b5462f', s: 1.3,  in: { rolled: 3, jar: 1 },    out: { black: 2 },   cd: 2.8, equip: 'roast', score: 12, reqResearch: 'ferment' },
      { key: 'age',   name: '陈化压饼', model: 'sign',      x: 0,  z: -2,  color: '#6b4f8a', s: 1.3,  in: { green: 2 },             out: { puer: 1 },    cd: 3.2, equip: 'roll', score: 15, reqResearch: 'aging' }
    ],

    equipList: [
      { key: 'plant', name: '育苗棚',   ico: '🌱', cost: 170, max: 4 },
      { key: 'wither',name: '萎凋架',   ico: '🌿', cost: 160, max: 4 },
      { key: 'kill',  name: '杀青锅',   ico: '🔥', cost: 200, max: 4 },
      { key: 'roll',  name: '揉捻机',   ico: '🌀', cost: 190, max: 4 },
      { key: 'roast', name: '焙火炉',   ico: '🍵', cost: 220, max: 4 },
      { key: 'brand', name: '茶庄品牌', ico: '🏮', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'ferment', name: '发酵工艺', ico: '🫖', cost: 500,  desc: '解锁红茶变现' },
      { key: 'aging',   name: '陈化窖藏', ico: '🍂', cost: 650,  desc: '解锁陈年普洱' },
      { key: 'drip',    name: '滴灌技术', ico: '💧', cost: 780,  yield: 0.15 },
      { key: 'brand',   name: '云雾品牌', ico: '🏮', cost: 1200, price: { green: 1.25, black: 1.25, puer: 1.25 }, req: 'ferment' }
    ],

    quota: { base: 220, grow: 65, bonus: 100, boss: 520 },
    maxWorkers: 3, hireCost: 250, workerWage: 35,
    spoilRes: 'leaf', hazards: 3, hazardColor: '#7d8f93',
    decorCount: 18, decorModels: ['tree', 'fence', 'lamp', 'crate'], decorColors: ['#2f7a43', '#8a6236', '#f4c95d', '#3f7f5f'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '山间茶寮' },
      { p: 2, day: 4,  name: '成形茶园' },
      { p: 3, day: 8,  name: '制茶工坊', research: 'ferment', desc: '发酵红茶上市' },
      { p: 4, day: 11, name: '云雾茶庄', research: 'brand', desc: '品牌茶庄成立' }
    ],

    events: [
      { text: '春茶上市！绿茶收购价大涨', priceMul: { green: 1.35, black: 1.2 } },
      { text: '名茶评比夺魁，红茶普洱热卖', priceMul: { black: 1.4, puer: 1.3 } },
      { text: '倒春寒来袭，茶工疲劳 +20', fatigue: 20 },
      { text: '老茶商提前预付 +¥160', cash: 160 },
      { text: '虫害防治支出 −¥130', cash: -130 },
      { text: '伏旱无雨，全园疲劳 +15', fatigue: 15 }
    ],

    achievements: [
      { key: 'first',  name: '新茶初制', ico: '🍃', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '茶香四溢', ico: '📤', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日进斗金', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '制茶全艺', ico: '🏮', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '茶工满员', ico: '👷', desc: '雇佣 3 名茶工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '云雾茶庄', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
