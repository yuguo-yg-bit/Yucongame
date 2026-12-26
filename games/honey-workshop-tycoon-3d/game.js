(function () {
  'use strict';
  /* 蜂蜜工坊大亨 3D —— 真 WebGL 第二视角俯视走动深度经营：蜂群+花田→原蜜→罐装/蜂巢蜜/蜂蜡香薰→有机礼盒 */
  window.__TYCOON = new Tycoon3D({
    id: 'honey-workshop-tycoon-3d',
    title: '蜂蜜工坊大亨 3D',
    seed: 9701,
    world: {
      mode: 'third', ground: '#3f3516', playerColor: '#f4c95d',
      size: 20, start: [0, 16], camDist: 6.4, camHeight: 3.6,
      fogStart: 30, fogEnd: 94
    },
    sim: { days: 12, dayLength: 70, cash: 2600, rent: 175, rep: 50 },
    res: [
      { key: 'swarm', name: '蜂群', ico: '🐝', base: 16 },
      { key: 'bloom', name: '蜜源花田', ico: '🌼', base: 7 },
      { key: 'jar', name: '蜜罐', ico: '🫙', base: 6 },
      { key: 'wax', name: '蜂蜡', ico: '🕯️', base: 9 },
      { key: 'box', name: '礼盒包材', ico: '🎀', base: 12 },
      { key: 'honey', name: '原蜜', ico: '🍯', base: 0, buy: false },
      { key: 'jarhoney', name: '罐装蜂蜜', ico: '🫙', base: 46, sell: true },
      { key: 'comb', name: '蜂巢蜜', ico: '🍯', base: 84, sell: true },
      { key: 'candle', name: '蜂蜡香薰', ico: '🕯️', base: 132, sell: true },
      { key: 'gift', name: '蜂蜜礼盒', ico: '🎁', base: 244, sell: true }
    ],
    startInv: { swarm: 6, bloom: 10, jar: 8, wax: 6, box: 4 },
    stations: [
      { key: 'hive', name: '蜂箱采蜜', model: 'barrel', x: -9, z: -9, color: '#f59e0b', s: 1.25, solid: true, in: { swarm: 1, bloom: 2 }, out: { honey: 2 }, cd: 1.9, equip: 'hive', score: 7 },
      { key: 'fill', name: '灌装车间', model: 'sink', x: -2, z: -12, color: '#fbbf24', s: 1.25, solid: true, in: { honey: 1, jar: 1 }, out: { jarhoney: 2 }, cd: 2.1, equip: 'fill', score: 10 },
      { key: 'comb', name: '蜂巢工坊', model: 'counter', x: 5, z: -12, color: '#d97706', s: 1.25, solid: true, in: { honey: 2 }, out: { comb: 2 }, cd: 2.4, equip: 'comb', score: 13, reqResearch: 'combtech' },
      { key: 'wax', name: '蜂蜡工坊', model: 'oven', x: 11, z: -5, color: '#f472b6', s: 1.3, solid: true, in: { honey: 1, wax: 1 }, out: { candle: 2 }, cd: 2.6, equip: 'wax', score: 16, reqResearch: 'waxrefine' },
      { key: 'gift', name: '礼盒总装', model: 'shelf', x: 1, z: -15, color: '#fde047', s: 1.25, solid: true, in: { comb: 1, candle: 1, box: 1 }, out: { gift: 2 }, cd: 3.0, equip: 'gift', score: 24, reqResearch: 'organic' }
    ],
    equipList: [
      { key: 'hive', name: '蜂箱组', ico: '🐝', cost: 160, max: 4 },
      { key: 'fill', name: '灌装线', ico: '🫙', cost: 185, max: 4 },
      { key: 'comb', name: '蜂巢工坊', ico: '🍯', cost: 225, max: 4 },
      { key: 'wax', name: '蜂蜡工坊', ico: '🕯️', cost: 265, max: 4 },
      { key: 'gift', name: '礼盒线', ico: '🎁', cost: 310, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'eco', name: '生态花田', ico: '🌼', cost: 430, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'combtech', name: '蜂巢蜜工艺', ico: '🍯', cost: 620, desc: '解锁蜂巢工坊，罐装蜂蜜售价 ×1.2', req: 'eco', price: { jarhoney: 1.2 } },
      { key: 'waxrefine', name: '蜂蜡精炼', ico: '🕯️', cost: 820, desc: '解锁蜂蜡工坊，蜂巢蜜售价 ×1.25', req: 'combtech', price: { comb: 1.25 } },
      { key: 'organic', name: '有机认证', ico: '🌿', cost: 1040, desc: '解锁礼盒总装，蜂蜡香薰售价 ×1.3', req: 'waxrefine', price: { candle: 1.3 } },
      { key: 'gold', name: '国际金奖', ico: '🏅', cost: 1380, desc: '全工序产出 +22%', req: 'organic', yield: 0.22 }
    ],
    quota: { base: 260, grow: 66, bonus: 115, boss: 540 },
    maxWorkers: 3, hireCost: 270, workerWage: 44,
    spoilRes: 'gift', hazards: 2, hazardColor: '#f4c95d',
    decorCount: 16, decorModels: ['tree', 'mushroom', 'crate', 'lamp'],
    decorColors: ['#ca8a04', '#d97706', '#65a30d', '#facc15'],
    bonusModel: 'coin', bonusRes: 'honey',
    phases: [
      { p: 1, day: 1, name: '家庭小蜂场' },
      { p: 2, day: 4, name: '社区蜂蜜坊' },
      { p: 3, day: 8, name: '城市蜜业', research: 'waxrefine', desc: '蜂蜡精炼投产' },
      { p: 4, day: 11, name: '有机蜜品牌', research: 'gold', desc: '国际金奖认证' }
    ],
    events: [
      { text: '油菜花期到来，蜂蜜礼盒溢价 +35%', priceMul: { gift: 1.35 } },
      { text: '农业生态补贴到账 +¥180', cash: 180 },
      { text: '蜂群骚动，全员疲劳 +18', fatigue: 18 },
      { text: '网红蜂蜜爆火，罐装蜂蜜售价 +45%', priceMul: { jarhoney: 1.45 } },
      { text: '企业团购订单追加 +¥120', cash: 120 },
      { text: '蜂箱检修支出 −¥130', cash: -130 }
    ],
    achievements: [
      { key: 'first', name: '第一桶蜜', ico: '🍯', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '甜蜜生意', ico: '🫙', desc: '累计出货 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '工艺全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '蜂场满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '五星蜂场', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'brand', name: '有机蜜品牌', ico: '🌿', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '年度礼盒', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
