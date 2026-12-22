(function () {
  'use strict';
  /* 洗衣店大亨 3D —— 第二视角俯视走动 WebGL 3D 深度经营：真实资源链 + 市场波动 + 质变研发 + 终局大单 */
  new Tycoon3D({
    id: 'laundry-sim', title: '洗衣店大亨 3D', seed: 2713,
    world: { mode: 'third', ground: '#1c2b38', playerColor: '#93c5fd', size: 20, start: [0, 15], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 3000, rent: 215, rep: 50 },
    res: [
      { key: 'detergent', name: '洗衣液', ico: '🧴', base: 8 },
      { key: 'softener', name: '柔顺剂', ico: '🫧', base: 9 },
      { key: 'steam', name: '蒸汽耗材', ico: '♨️', base: 12 },
      { key: 'bag', name: '防尘包装袋', ico: '🎀', base: 6 },
      { key: 'dirty', name: '待洗衣物', ico: '🧺', base: 0, buy: false },
      { key: 'washed', name: '洁净衣物', ico: '💧', base: 0, buy: false },
      { key: 'dry', name: '烘干衣物', ico: '🌬️', base: 78, sell: true },
      { key: 'ironed', name: '熨烫成品', ico: '👔', base: 132, sell: true },
      { key: 'luxury', name: '高定奢护', ico: '👑', base: 215, sell: true },
    ],
    startInv: {"detergent": 12, "softener": 10, "steam": 8, "bag": 12},
    stations: [
      { key: 'recv', name: '收衣台', model: 'crate', x: -8, z: -6, color: '#93c5fd', s: 1.2, solid: true, in: {"detergent": 1}, out: {"dirty": 2}, cd: 2.0, equip: 'recv', score: 6 },
      { key: 'wash', name: '滚筒洗衣机', model: 'machine', x: -3, z: -10, color: '#38bdf8', s: 1.3, solid: true, in: {"dirty": 2, "softener": 1}, out: {"washed": 2}, cd: 2.2, equip: 'wash', score: 9 },
      { key: 'dry', name: '烘干机', model: 'oven', x: 3, z: -10, color: '#fbbf24', s: 1.3, solid: true, in: {"washed": 2, "steam": 1}, out: {"dry": 2}, cd: 2.4, equip: 'dry', score: 13 },
      { key: 'iron', name: '熨烫台', model: 'machine', x: 8, z: -6, color: '#34d399', s: 1.2, solid: true, in: {"dry": 2, "bag": 1}, out: {"ironed": 2}, cd: 2.5, equip: 'iron', score: 16, reqResearch: 'iron' },
      { key: 'lux', name: '奢护专柜', model: 'building', x: 0, z: -14, color: '#c084fc', s: 1.35, solid: true, in: {"ironed": 2, "softener": 2}, out: {"luxury": 2}, cd: 3.0, equip: 'lux', score: 22, reqResearch: 'lux' },
    ],
    equipList: [
      { key: 'recv', name: '收衣台', ico: '⚙️', cost: 140, max: 4 },
      { key: 'wash', name: '滚筒洗衣机', ico: '⚙️', cost: 175, max: 4 },
      { key: 'dry', name: '烘干机', ico: '⚙️', cost: 210, max: 4 },
      { key: 'iron', name: '熨烫台', ico: '⚙️', cost: 245, max: 4 },
      { key: 'lux', name: '奢护专柜', ico: '⚙️', cost: 280, max: 4 },
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'eco', name: '节水洗涤工艺', ico: '💧', cost: 410, desc: '全工序产量 +12%', yield: 0.12 },
      { key: 'iron', name: '蒸汽整烫线', ico: '👔', cost: 630, desc: '解锁熨烫台，成品售价 ×1.22', req: 'eco', price: {"ironed": 1.22} },
      { key: 'dry', name: '低温烘干技术', ico: '🌬️', cost: 850, desc: '烘干衣物售价 ×1.28', req: 'iron', price: {"dry": 1.28} },
      { key: 'lux', name: '奢品护理认证', ico: '👑', cost: 1120, desc: '解锁奢护专柜，售价 ×1.3', req: 'dry', price: {"luxury": 1.3} },
      { key: 'brand', name: '全城洗护名店', ico: '🏅', cost: 1450, desc: '全工序产量 +20%', req: 'lux', yield: 0.2 },
    ],
    quota: { base: 250, grow: 62, bonus: 110, boss: 540 },
    maxWorkers: 3, hireCost: 300, workerWage: 55,
    spoilRes: 'luxury', hazards: 2, hazardColor: '#60a5fa',
    decorCount: 16, decorModels: ["crate", "lamp", "barrel", "character"], decorColors: ["#93c5fd", "#e0f2fe", "#334155", "#f4c95d"],
    bonusModel: 'coin', bonusRes: 'detergent',
    phases: [
      { p: 1, day: 1, name: '社区洗衣店', desc: '收衣→洗涤→烘干起步' },
      { p: 2, day: 4, name: '整烫工坊', research: 'iron', desc: '蒸汽整烫上线' },
      { p: 3, day: 8, name: '洗护名店', research: 'dry', desc: '低温烘干升级' },
      { p: 4, day: 11, name: '奢护中心', research: 'brand', desc: '酒店布草大单筹备' },
    ],
    events: [
      { text: '换季大扫除，烘干衣物 +35%', priceMul: {"dry": 1.35} },
      { text: '洗涤剂团购，耗材成本稳定' },
      { text: '社区会员卡收入 +¥170', cash: 170 },
      { text: '串色事故，返工疲劳 +20', fatigue: 20 },
      { text: '西装季，熨烫成品 +30%', priceMul: {"ironed": 1.3} },
      { text: '老客口碑推荐 +¥145', cash: 145 },
    ],
    achievements: [
      { key: 'first', name: '第一筐衣物', ico: '🧺', desc: '累计产出 12 件', test: function (s, gv) { return (s.totalProduced || 0) >= 12; } },
      { key: 'seller', name: '洗护口碑', ico: '👔', desc: '累计售出 20 单', test: function (s, gv) { return (s.totalSold || 0) >= 20; } },
      { key: 'rich', name: '日营收破900', ico: '💰', desc: '单日营收 ≥900', test: function (s, gv) { return (s.maxDayRev || 0) >= 900; } },
      { key: 'tech', name: '工艺全开', ico: '🔬', desc: '完成全部 5 项研发', test: function (s, gv) { return Object.keys(s.research || {}).length >= 5; } },
      { key: 'staff', name: '洗护满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s, gv) { return (s.workers || 0) >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gv) { return (gv.rep || 0) >= 90; } },
      { key: 'phase4', name: '奢护中心', ico: '🧺', desc: '进入阶段 4', test: function (s, gv) { return (s.phase || 0) >= 4; } },
      { key: 'boss', name: '酒店布草大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s, gv) { return (s.day || 0) >= 12 && (s.today.rev || 0) >= s.quota; } },
    ]
  });
})();
