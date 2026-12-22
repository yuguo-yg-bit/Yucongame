(function () {
  'use strict';
  /* 理发店大亨 3D —— 第二视角俯视走动 WebGL 3D 深度经营：真实资源链 + 市场波动 + 质变研发 + 终局大单 */
  new Tycoon3D({
    id: 'barbershop-sim', title: '理发店大亨 3D', seed: 2609,
    world: { mode: 'third', ground: '#2a1f24', playerColor: '#fb7185', size: 20, start: [0, 15], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 3000, rent: 215, rep: 50 },
    res: [
      { key: 'shampoo', name: '洗发水', ico: '🧴', base: 8 },
      { key: 'blade', name: '理发刀片', ico: '🪒', base: 10 },
      { key: 'dye', name: '染发剂', ico: '🎨', base: 16 },
      { key: 'wax', name: '造型发蜡', ico: '🪮', base: 11 },
      { key: 'cleanhair', name: '洁净发丝', ico: '💇', base: 0, buy: false },
      { key: 'cut', name: '基础发型', ico: '✂️', base: 0, buy: false },
      { key: 'dyed', name: '染护造型', ico: '🌈', base: 85, sell: true },
      { key: 'pompadour', name: '复古油头', ico: '🕺', base: 142, sell: true },
      { key: 'vip', name: 'VIP形象设计', ico: '👑', base: 225, sell: true },
    ],
    startInv: {"shampoo": 12, "blade": 10, "dye": 7, "wax": 8},
    stations: [
      { key: 'wash', name: '洗头台', model: 'machine', x: -8, z: -6, color: '#38bdf8', s: 1.2, solid: true, in: {"shampoo": 1}, out: {"cleanhair": 2}, cd: 2.0, equip: 'wash', score: 6 },
      { key: 'cut', name: '剪发椅', model: 'crate', x: -3, z: -10, color: '#fb7185', s: 1.25, solid: true, in: {"cleanhair": 2, "blade": 1}, out: {"cut": 2}, cd: 2.2, equip: 'cut', score: 9 },
      { key: 'dye', name: '染发区', model: 'machine', x: 3, z: -10, color: '#c084fc', s: 1.2, solid: true, in: {"cut": 2, "dye": 1}, out: {"dyed": 2}, cd: 2.4, equip: 'dye', score: 13 },
      { key: 'pompadour', name: '油头造型台', model: 'crate', x: 8, z: -6, color: '#fbbf24', s: 1.2, solid: true, in: {"cut": 2, "wax": 1}, out: {"pompadour": 2}, cd: 2.5, equip: 'pompadour', score: 17, reqResearch: 'pompadour' },
      { key: 'vip', name: 'VIP 包间', model: 'building', x: 0, z: -14, color: '#f472b6', s: 1.35, solid: true, in: {"pompadour": 2, "dye": 2}, out: {"vip": 2}, cd: 3.0, equip: 'vip', score: 23, reqResearch: 'vip' },
    ],
    equipList: [
      { key: 'wash', name: '洗头台', ico: '⚙️', cost: 140, max: 4 },
      { key: 'cut', name: '剪发椅', ico: '⚙️', cost: 175, max: 4 },
      { key: 'dye', name: '染发区', ico: '⚙️', cost: 210, max: 4 },
      { key: 'pompadour', name: '油头造型台', ico: '⚙️', cost: 245, max: 4 },
      { key: 'vip', name: 'VIP 包间', ico: '⚙️', cost: 280, max: 4 },
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'care', name: '头皮护理体系', ico: '🧴', cost: 420, desc: '全工序产量 +12%', yield: 0.12 },
      { key: 'pompadour', name: '复古油头专研', ico: '🕺', cost: 640, desc: '解锁油头造型台，售价 ×1.22', req: 'care', price: {"pompadour": 1.22} },
      { key: 'dye', name: '植物染护配方', ico: '🌈', cost: 860, desc: '染护造型售价 ×1.28', req: 'pompadour', price: {"dyed": 1.28} },
      { key: 'vip', name: 'VIP 形象顾问', ico: '👑', cost: 1120, desc: '解锁 VIP 包间，售价 ×1.3', req: 'dye', price: {"vip": 1.3} },
      { key: 'brand', name: '全城造型标杆', ico: '🏅', cost: 1450, desc: '全工序产量 +20%', req: 'vip', yield: 0.2 },
    ],
    quota: { base: 250, grow: 62, bonus: 110, boss: 540 },
    maxWorkers: 3, hireCost: 300, workerWage: 55,
    spoilRes: 'vip', hazards: 2, hazardColor: '#fb7185',
    decorCount: 16, decorModels: ["lamp", "crate", "barrel", "character"], decorColors: ["#fb7185", "#f4c95d", "#3f1d2b", "#38bdf8"],
    bonusModel: 'coin', bonusRes: 'shampoo',
    phases: [
      { p: 1, day: 1, name: '街角理发店', desc: '洗头→剪发→染护起步' },
      { p: 2, day: 4, name: '造型小馆', research: 'pompadour', desc: '油头专线开业' },
      { p: 3, day: 8, name: '人气造型屋', research: 'dye', desc: '植物染护出圈' },
      { p: 4, day: 11, name: '全城造型标杆', research: 'brand', desc: '伴郎团大单筹备' },
    ],
    events: [
      { text: '婚礼季临近，油头造型 +35%', priceMul: {"pompadour": 1.35} },
      { text: '洗护用品促销，成本稳定' },
      { text: '会员充值到账 +¥170', cash: 170 },
      { text: '剪发失误投诉，疲劳 +18', fatigue: 18 },
      { text: '换季染发潮，染护 +30%', priceMul: {"dyed": 1.3} },
      { text: '网红打卡带来客流 +¥145', cash: 145 },
    ],
    achievements: [
      { key: 'first', name: '第一单', ico: '💇', desc: '累计产出 12 件', test: function (s, gv) { return (s.totalProduced || 0) >= 12; } },
      { key: 'seller', name: '手艺口碑', ico: '💈', desc: '累计售出 20 单', test: function (s, gv) { return (s.totalSold || 0) >= 20; } },
      { key: 'rich', name: '日营收破900', ico: '💰', desc: '单日营收 ≥900', test: function (s, gv) { return (s.maxDayRev || 0) >= 900; } },
      { key: 'tech', name: '造型全开', ico: '🔬', desc: '完成全部 5 项研发', test: function (s, gv) { return Object.keys(s.research || {}).length >= 5; } },
      { key: 'staff', name: '发型师满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s, gv) { return (s.workers || 0) >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gv) { return (gv.rep || 0) >= 90; } },
      { key: 'phase4', name: '造型标杆', ico: '💈', desc: '进入阶段 4', test: function (s, gv) { return (s.phase || 0) >= 4; } },
      { key: 'boss', name: '伴郎团大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s, gv) { return (s.day || 0) >= 12 && (s.today.rev || 0) >= s.quota; } },
    ]
  });
})();
