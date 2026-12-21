(function () {
  'use strict';
  /* 餐厅经营 3D —— 面粉/蔬菜/肉类/香料 → 备菜 → 面食 → 热炒 → 招牌 → 宴席，完整 6 节点产业链 */
  new Tycoon3D({
    id: 'restaurant-sim', title: '餐厅经营 3D', seed: 6113,
    world: { mode: 'third', ground: '#2a1f14', playerColor: '#fb923c', size: 20, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 2400, rent: 200, rep: 50 },
    res: [
      { key: 'flour', name: '面粉', ico: '🌾', base: 3 },
      { key: 'veg', name: '蔬菜', ico: '🥬', base: 4 },
      { key: 'meat', name: '肉类', ico: '🥩', base: 8 },
      { key: 'spice', name: '香料', ico: '🧂', base: 6 },
      { key: 'prep', name: '备菜', ico: '🥣', base: 0, buy: false },
      { key: 'noodle', name: '面食收入', ico: '🍜', base: 70, sell: true },
      { key: 'stirfry', name: '热炒收入', ico: '🍲', base: 100, sell: true },
      { key: 'signature', name: '招牌菜收入', ico: '🥘', base: 150, sell: true },
      { key: 'feast', name: '宴席收入', ico: '🍱', base: 220, sell: true }
    ],
    startInv: {"flour": 10, "veg": 10, "meat": 6, "spice": 5},
    stations: [
      { key: 'prep', name: '备菜台', model: 'table', x: -8, z: -7, color: '#fb923c', s: 1.2, in: {flour:1,veg:1}, out: {prep:2}, cd: 2.0, equip: 'prep', score: 6 },
      { key: 'noodle', name: '面食灶', model: 'oven', x: -3, z: -10, color: '#f59e0b', s: 1.2, in: {prep:2,flour:1}, out: {noodle:2}, cd: 2.2, equip: 'noodle', score: 9 },
      { key: 'stirfry', name: '热炒锅', model: 'machine', x: 3, z: -10, color: '#f472b6', s: 1.2, in: {prep:2,meat:1}, out: {stirfry:2}, cd: 2.4, equip: 'stirfry', score: 11 },
      { key: 'signature', name: '招牌灶', model: 'oven', x: 8, z: -7, color: '#a78bfa', s: 1.2, in: {stirfry:2,spice:2}, out: {signature:2}, cd: 2.8, equip: 'signature', score: 15, reqResearch: 'signature' },
      { key: 'feast', name: '宴席厅', model: 'building', x: 0, z: -14, color: '#fbbf24', s: 1.2, in: {signature:2,meat:2,veg:1}, out: {feast:2}, cd: 3.2, equip: 'feast', score: 19, reqResearch: 'feast' }
    ],
    equipList: [
      { key: 'prep', name: '备菜台', ico: '🥣', cost: 140, max: 4 },
      { key: 'noodle', name: '面食灶', ico: '🍜', cost: 175, max: 4 },
      { key: 'stirfry', name: '热炒锅', ico: '🍲', cost: 220, max: 4 },
      { key: 'signature', name: '招牌灶', ico: '🥘', cost: 300, max: 4 },
      { key: 'feast', name: '宴席厅', ico: '🍱', cost: 380, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'prep', name: '中央厨房', ico: '🥣', cost: 460, desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'signature', name: '招牌菜谱', ico: '🥘', cost: 660, desc: '招牌菜售价 ×1.25', price: { signature: 1.25 }, req: 'prep' },
      { key: 'feast', name: '宴席厅', ico: '🍱', cost: 880, desc: '宴席收入售价 ×1.3', price: { feast: 1.30 }, req: 'signature' },
      { key: 'michelin', name: '米其林指南', ico: '⭐', cost: 1200, desc: '产量大幅提升', yield: 0.20, req: 'feast' }
    ],
    quota: { base: 280, grow: 70, bonus: 110, boss: 560 },
    maxWorkers: 3, hireCost: 300, workerWage: 55,
    spoilRes: 'feast', hazards: 2, hazardColor: '#f87171',
    decorCount: 16, decorModels: ["table", "chair", "crate", "lamp"], decorColors: ["#fb923c", "#f59e0b", "#8a6236", "#f4c95d"],
    bonusModel: 'coin', bonusRes: 'flour',
    phases: [
      { p: 1, day: 1, name: '街边小馆' },
      { p: 2, day: 4, name: '人气餐馆', research: 'signature', desc: '招牌菜上线' },
      { p: 3, day: 8, name: '星级酒楼', research: 'feast', desc: '宴席厅投产' },
      { p: 4, day: 11, name: '米其林传奇', research: 'michelin', desc: '米其林挂牌' }
    ],
    events: [
      { text: '节假日客流，面食收入 +40%', priceMul: { noodle:1.40 } },
      { text: '美食节，招牌菜溢价', priceMul: { signature:1.35 } },
      { text: '餐饮补贴到账 +¥170', cash: 170 },
      { text: '卫生检查，疲劳 +20', fatigue: 20 },
      { text: '团购大单，宴席收入溢价', priceMul: { feast:1.30 } },
      { text: '老客推荐，客流 +¥130', cash: 130 }
    ],
    achievements: [
      { key: 'first', name: '开张大吉', ico: '🍳', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '经营能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日营收破千', ico: '💰', desc: '单日营收 ≥1000', test: function (s) { return s.maxDayRev >= 1000; } },
      { key: 'tech', name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gg) { return gg.rep >= 90; } },
      { key: 'phase4', name: '美食名店', ico: '🏢', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '终局大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
