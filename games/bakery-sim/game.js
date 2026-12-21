(function () {
  'use strict';
  /* 烘焙坊物语 3D —— 面粉/糖/黄油/奶油 → 面团 → 吐司 → 甜甜圈 → 可颂 → 蛋糕完整烘焙链 */
  new Tycoon3D({
    id: 'bakery-sim', title: '烘焙坊物语 3D', seed: 8317,
    world: { mode: 'third', ground: '#2b2016', playerColor: '#fbbf24', size: 20, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 66, cash: 2200, rent: 180, rep: 50 },
    res: [
      { key: 'flour', name: '面粉', ico: '🌾', base: 3 },
      { key: 'sugar', name: '糖', ico: '🍬', base: 4 },
      { key: 'butter', name: '黄油', ico: '🧈', base: 7 },
      { key: 'cream', name: '奶油', ico: '🥛', base: 9 },
      { key: 'dough', name: '面团', ico: '🫓', base: 0, buy: false },
      { key: 'toast', name: '吐司收入', ico: '🍞', base: 65, sell: true },
      { key: 'donut', name: '甜甜圈收入', ico: '🍩', base: 95, sell: true },
      { key: 'croissant', name: '可颂收入', ico: '🥐', base: 140, sell: true },
      { key: 'cake', name: '蛋糕收入', ico: '🎂', base: 200, sell: true }
    ],
    startInv: {"flour": 10, "sugar": 10, "butter": 6, "cream": 4},
    stations: [
      { key: 'dough', name: '和面台', model: 'table', x: -8, z: -7, color: '#fbbf24', s: 1.2, in: {flour:1,sugar:1}, out: {dough:2}, cd: 2.0, equip: 'dough', score: 6 },
      { key: 'toast', name: '烤箱', model: 'oven', x: -3, z: -10, color: '#f59e0b', s: 1.2, in: {dough:2,butter:1}, out: {toast:2}, cd: 2.2, equip: 'toast', score: 9 },
      { key: 'donut', name: '甜甜圈机', model: 'machine', x: 3, z: -10, color: '#f472b6', s: 1.2, in: {dough:2,sugar:2}, out: {donut:2}, cd: 2.4, equip: 'donut', score: 11 },
      { key: 'croissant', name: '可颂炉', model: 'oven', x: 8, z: -7, color: '#a78bfa', s: 1.2, in: {toast:2,butter:2}, out: {croissant:2}, cd: 2.8, equip: 'croissant', score: 15, reqResearch: 'croissant' },
      { key: 'cake', name: '蛋糕房', model: 'building', x: 0, z: -14, color: '#fb7185', s: 1.2, in: {croissant:2,cream:2}, out: {cake:2}, cd: 3.2, equip: 'cake', score: 19, reqResearch: 'cake' }
    ],
    equipList: [
      { key: 'dough', name: '和面台', ico: '🫓', cost: 140, max: 4 },
      { key: 'toast', name: '烤箱', ico: '🍞', cost: 175, max: 4 },
      { key: 'donut', name: '甜甜圈机', ico: '🍩', cost: 220, max: 4 },
      { key: 'croissant', name: '可颂炉', ico: '🥐', cost: 300, max: 4 },
      { key: 'cake', name: '蛋糕房', ico: '🎂', cost: 380, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'proof', name: '恒温发酵', ico: '🫓', cost: 460, desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'croissant', name: '可颂工艺', ico: '🥐', cost: 660, desc: '可颂收入售价 ×1.25', price: { croissant: 1.25 }, req: 'proof' },
      { key: 'cake', name: '蛋糕工艺', ico: '🎂', cost: 880, desc: '蛋糕收入售价 ×1.3', price: { cake: 1.30 }, req: 'croissant' },
      { key: 'chain', name: '中央工厂', ico: '🏭', cost: 1200, desc: '产量大幅提升', yield: 0.20, req: 'cake' }
    ],
    quota: { base: 250, grow: 62, bonus: 100, boss: 520 },
    maxWorkers: 3, hireCost: 300, workerWage: 55,
    spoilRes: 'cake', hazards: 2, hazardColor: '#f87171',
    decorCount: 16, decorModels: ["table", "chair", "barrel", "lamp"], decorColors: ["#fbbf24", "#f59e0b", "#8a6236", "#f4c95d"],
    bonusModel: 'coin', bonusRes: 'flour',
    phases: [
      { p: 1, day: 1, name: '街角小店' },
      { p: 2, day: 4, name: '人气烘焙', research: 'croissant', desc: '可颂线投产' },
      { p: 3, day: 8, name: '城市名店', research: 'cake', desc: '蛋糕房开业' },
      { p: 4, day: 11, name: '全城标杆', research: 'chain', desc: '中央工厂投产' }
    ],
    events: [
      { text: '早餐季，吐司收入 +40%', priceMul: { toast:1.40 } },
      { text: '甜品节，可颂溢价', priceMul: { croissant:1.35 } },
      { text: '面粉补贴到账 +¥170', cash: 170 },
      { text: '卫生检查，疲劳 +20', fatigue: 20 },
      { text: '烘焙节，蛋糕溢价', priceMul: { cake:1.30 } },
      { text: '网红推荐，口碑客流 +¥130', cash: 130 }
    ],
    achievements: [
      { key: 'first', name: '开张大吉', ico: '🥐', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '经营能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日营收破千', ico: '💰', desc: '单日营收 ≥1000', test: function (s) { return s.maxDayRev >= 1000; } },
      { key: 'tech', name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gg) { return gg.rep >= 90; } },
      { key: 'phase4', name: '全城标杆', ico: '🏢', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '终局大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
