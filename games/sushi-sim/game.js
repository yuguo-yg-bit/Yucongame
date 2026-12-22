(function () {
  'use strict';
  /* 寿司料理店大亨 3D —— 第一视角 WebGL 3D 深度经营：真实资源链 + 市场波动 + 质变研发 + 终局大单 */
  new Tycoon3D({
    id: 'sushi-sim', title: '寿司料理店大亨 3D', seed: 2203,
    world: { mode: 'first', ground: '#18262e', playerColor: '#f472b6', size: 20, start: [0, 15], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 3200, rent: 230, rep: 50 },
    res: [
      { key: 'rice', name: '越光米', ico: '🌾', base: 9 },
      { key: 'fish', name: '时令鲜鱼', ico: '🐟', base: 16 },
      { key: 'nori', name: '烤海苔', ico: '🍙', base: 7 },
      { key: 'roe', name: '鲑鱼籽', ico: '🧡', base: 18 },
      { key: 'vinegar', name: '醋饭', ico: '🍚', base: 0, buy: false },
      { key: 'roll', name: '寿司卷', ico: '🍣', base: 0, buy: false },
      { key: 'sashimi', name: '刺身拼盘', ico: '🐠', base: 88, sell: true },
      { key: 'gift', name: '寿司礼盒', ico: '🎁', base: 145, sell: true },
      { key: 'omakase', name: '主厨Omakase', ico: '👑', base: 235, sell: true },
    ],
    startInv: {"rice": 12, "fish": 8, "nori": 10, "roe": 5},
    stations: [
      { key: 'wash', name: '洗米锅', model: 'machine', x: -8, z: -6, color: '#93c5fd', s: 1.2, solid: true, in: {"rice": 1}, out: {"vinegar": 2}, cd: 2.0, equip: 'wash', score: 6 },
      { key: 'rollt', name: '卷帘台', model: 'crate', x: -3, z: -10, color: '#34d399', s: 1.2, solid: true, in: {"vinegar": 2, "nori": 1}, out: {"roll": 2}, cd: 2.2, equip: 'rollt', score: 9 },
      { key: 'sashimi', name: '刺身案板', model: 'machine', x: 3, z: -10, color: '#f87171', s: 1.25, solid: true, in: {"fish": 2, "vinegar": 1}, out: {"sashimi": 2}, cd: 2.4, equip: 'sashimi', score: 13 },
      { key: 'gift', name: '礼盒 assembling', model: 'crate', x: 8, z: -6, color: '#fbbf24', s: 1.2, solid: true, in: {"roll": 2, "roe": 1}, out: {"gift": 2}, cd: 2.6, equip: 'gift', score: 16, reqResearch: 'gift' },
      { key: 'omakase', name: '主厨吧台', model: 'oven', x: 0, z: -14, color: '#c084fc', s: 1.3, solid: true, in: {"sashimi": 2, "roe": 2}, out: {"omakase": 2}, cd: 3.0, equip: 'omakase', score: 22, reqResearch: 'omakase' },
    ],
    equipList: [
      { key: 'wash', name: '洗米锅', ico: '⚙️', cost: 140, max: 4 },
      { key: 'rollt', name: '卷帘台', ico: '⚙️', cost: 175, max: 4 },
      { key: 'sashimi', name: '刺身案板', ico: '⚙️', cost: 210, max: 4 },
      { key: 'gift', name: '礼盒 assembling', ico: '⚙️', cost: 245, max: 4 },
      { key: 'omakase', name: '主厨吧台', ico: '⚙️', cost: 280, max: 4 },
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'aged', name: '赤醋熟成', ico: '🍚', cost: 430, desc: '全工序产量 +12%', yield: 0.12 },
      { key: 'gift', name: '节礼寿司盒', ico: '🎁', cost: 640, desc: '解锁礼盒台，礼盒售价 ×1.2', req: 'aged', price: {"gift": 1.2} },
      { key: 'knife', name: '柳刃刀工', ico: '🔪', cost: 840, desc: '刺身拼盘售价 ×1.28', req: 'gift', price: {"sashimi": 1.28} },
      { key: 'omakase', name: '主厨席位', ico: '👑', cost: 1120, desc: '解锁 Omakase 吧台，售价 ×1.3', req: 'knife', price: {"omakase": 1.3} },
      { key: 'brand', name: '江户前名店', ico: '🏅', cost: 1460, desc: '全工序产量 +20%', req: 'omakase', yield: 0.2 },
    ],
    quota: { base: 270, grow: 66, bonus: 110, boss: 560 },
    maxWorkers: 3, hireCost: 320, workerWage: 58,
    spoilRes: 'omakase', hazards: 2, hazardColor: '#38bdf8',
    decorCount: 16, decorModels: ["crate", "lamp", "barrel", "character"], decorColors: ["#f472b6", "#93c5fd", "#1e3a4a", "#f4c95d"],
    bonusModel: 'coin', bonusRes: 'fish',
    phases: [
      { p: 1, day: 1, name: '临海小铺', desc: '洗米→卷制→刺身起步' },
      { p: 2, day: 4, name: '人气料亭', research: 'gift', desc: '节礼礼盒上线' },
      { p: 3, day: 8, name: '城市名店', research: 'knife', desc: '柳刃刀工出圈' },
      { p: 4, day: 11, name: '一席难求', research: 'brand', desc: '品鉴会筹备' },
    ],
    events: [
      { text: '渔港大丰收，鲜鱼采购价稳中有降' },
      { text: '周末宴请多，刺身拼盘 +32%', priceMul: {"sashimi": 1.32} },
      { text: '老主顾包场 +¥180', cash: 180 },
      { text: '冰柜故障，鱼鲜损耗疲劳 +20', fatigue: 20 },
      { text: '伴手礼季，礼盒售价 +30%', priceMul: {"gift": 1.3} },
      { text: '美食杂志点赞 +¥150', cash: 150 },
    ],
    achievements: [
      { key: 'first', name: '第一贯', ico: '🍣', desc: '累计产出 12 件', test: function (s, gv) { return (s.totalProduced || 0) >= 12; } },
      { key: 'seller', name: '吧台常客', ico: '🐟', desc: '累计售出 20 单', test: function (s, gv) { return (s.totalSold || 0) >= 20; } },
      { key: 'rich', name: '日营收破950', ico: '💰', desc: '单日营收 ≥950', test: function (s, gv) { return (s.maxDayRev || 0) >= 950; } },
      { key: 'tech', name: '全席解锁', ico: '🔬', desc: '完成全部 5 项研发', test: function (s, gv) { return Object.keys(s.research || {}).length >= 5; } },
      { key: 'staff', name: '板前满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s, gv) { return (s.workers || 0) >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gv) { return (gv.rep || 0) >= 90; } },
      { key: 'phase4', name: '一席难求', ico: '🍣', desc: '进入阶段 4', test: function (s, gv) { return (s.phase || 0) >= 4; } },
      { key: 'boss', name: '品鉴大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s, gv) { return (s.day || 0) >= 12 && (s.today.rev || 0) >= s.quota; } },
    ]
  });
})();
