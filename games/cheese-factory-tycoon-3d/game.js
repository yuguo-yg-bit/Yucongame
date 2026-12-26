(function () {
  'use strict';
  /* 奶酪工厂大亨 3D —— 真 WebGL 第二视角俯视走动深度经营：鲜牛乳→凝乳→鲜奶酪→熟成/烟熏→DOP 奶酪礼盒 */
  window.__TYCOON = new Tycoon3D({
    id: 'cheese-factory-tycoon-3d',
    title: '奶酪工厂大亨 3D',
    seed: 44209,
    world: {
      mode: 'third', ground: '#2f3a27', playerColor: '#fde68a',
      size: 20, start: [0, 16], camDist: 6.4, camHeight: 3.6,
      fogStart: 30, fogEnd: 94
    },
    sim: { days: 12, dayLength: 70, cash: 2500, rent: 170, rep: 50 },
    res: [
      { key: 'milk', name: '鲜牛乳', ico: '🥛', base: 8 },
      { key: 'salt', name: '海盐', ico: '🧂', base: 6 },
      { key: 'culture', name: '发酵菌', ico: '🧪', base: 9 },
      { key: 'smoke', name: '橡木熏材', ico: '🪵', base: 12 },
      { key: 'pack', name: '礼盒包材', ico: '🎀', base: 7 },
      { key: 'curd', name: '凝乳', ico: '🧫', base: 0, buy: false },
      { key: 'cheese', name: '鲜奶酪', ico: '🧀', base: 50, sell: true },
      { key: 'aged', name: '熟成奶酪', ico: '🧀', base: 104, sell: true },
      { key: 'smoked', name: '烟熏奶酪', ico: '🍢', base: 160, sell: true },
      { key: 'gift', name: '奶酪礼盒', ico: '🎁', base: 272, sell: true }
    ],
    startInv: { milk: 10, salt: 8, culture: 8, smoke: 6, pack: 5 },
    stations: [
      { key: 'pasteur', name: '收奶凝乳', model: 'barrel', x: -9, z: -9, color: '#f59e0b', s: 1.25, solid: true, in: { milk: 2, salt: 1 }, out: { curd: 2 }, cd: 1.9, equip: 'tank', score: 7 },
      { key: 'press', name: '发酵压榨', model: 'machine', x: -2, z: -12, color: '#fbbf24', s: 1.25, solid: true, in: { curd: 1, culture: 1 }, out: { cheese: 2 }, cd: 2.1, equip: 'press', score: 10 },
      { key: 'cellar', name: '熟成窖', model: 'shelf', x: 5, z: -12, color: '#d97706', s: 1.25, solid: true, in: { cheese: 1, salt: 1 }, out: { aged: 2 }, cd: 2.4, equip: 'cellar', score: 13, reqResearch: 'cellar' },
      { key: 'smokehouse', name: '烟熏工坊', model: 'oven', x: 11, z: -5, color: '#a16207', s: 1.3, solid: true, in: { aged: 1, smoke: 1 }, out: { smoked: 2 }, cd: 2.6, equip: 'smoke', score: 16, reqResearch: 'smoke' },
      { key: 'gift', name: '礼盒总装', model: 'counter', x: 1, z: -15, color: '#fde68a', s: 1.25, solid: true, in: { cheese: 1, aged: 1, pack: 1 }, out: { gift: 2 }, cd: 3.0, equip: 'gift', score: 24, reqResearch: 'brand' }
    ],
    equipList: [
      { key: 'tank', name: '杀菌罐', ico: '🥛', cost: 160, max: 4 },
      { key: 'press', name: '压榨机', ico: '🧀', cost: 185, max: 4 },
      { key: 'cellar', name: '熟成窖', ico: '🪵', cost: 225, max: 4 },
      { key: 'smoke', name: '烟熏炉', ico: '🔥', cost: 265, max: 4 },
      { key: 'gift', name: '礼盒线', ico: '🎁', cost: 310, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'coldchain', name: '冷链奶源', ico: '🚚', cost: 430, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'cellar', name: '熟成窖', ico: '🪵', cost: 620, desc: '解锁熟成窖，鲜奶酪售价 ×1.2', req: 'coldchain', price: { cheese: 1.2 } },
      { key: 'smoke', name: '果木烟熏', ico: '🔥', cost: 820, desc: '解锁烟熏工坊，熟成奶酪售价 ×1.25', req: 'cellar', price: { aged: 1.25 } },
      { key: 'brand', name: '品牌礼盒', ico: '🎁', cost: 1040, desc: '解锁礼盒总装，烟熏奶酪售价 ×1.3', req: 'smoke', price: { smoked: 1.3 } },
      { key: 'dop', name: '原产地认证', ico: '🏅', cost: 1380, desc: '全工序产出 +22%', req: 'brand', yield: 0.22 }
    ],
    quota: { base: 260, grow: 66, bonus: 115, boss: 540 },
    maxWorkers: 3, hireCost: 270, workerWage: 44,
    spoilRes: 'gift', hazards: 2, hazardColor: '#fbbf24',
    decorCount: 16, decorModels: ['barrel', 'crate', 'tree', 'lamp'],
    decorColors: ['#ca8a04', '#65a30d', '#fde68a', '#b45309'],
    bonusModel: 'coin', bonusRes: 'cheese',
    phases: [
      { p: 1, day: 1, name: '家庭小作坊' },
      { p: 2, day: 4, name: '社区奶酪坊' },
      { p: 3, day: 8, name: '城市乳品厂', research: 'smoke', desc: '果木烟熏投产' },
      { p: 4, day: 11, name: '原产地认证品牌', research: 'dop', desc: 'DOP 认证落地' }
    ],
    events: [
      { text: '奶源节开幕，鲜奶酪售价 +35%', priceMul: { cheese: 1.35 } },
      { text: '牧场补贴到账 +¥180', cash: 180 },
      { text: '发酵菌温控异常，全员疲劳 +18', fatigue: 18 },
      { text: '美食节订单，烟熏奶酪溢价 +40%', priceMul: { smoked: 1.4 } },
      { text: '酒店采购团下单 +¥120', cash: 120 },
      { text: '冷库检修支出 −¥130', cash: -130 }
    ],
    achievements: [
      { key: 'first', name: '第一桶凝乳', ico: '🧫', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '奶酪行家', ico: '🧀', desc: '累计出货 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '工艺全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '工坊满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'brand', name: 'DOP 品牌', ico: '🏅', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: 'DOP 大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
