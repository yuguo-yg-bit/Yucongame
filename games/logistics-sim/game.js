(function () {
  'use strict';
  /* 快递物流大亨 3D —— 包裹/燃油/面单/耗材 → 分拣件 → 标准件 → 加急件 → 同城件 → 跨省件配送链 */
  new Tycoon3D({
    id: 'logistics-sim', title: '快递物流大亨 3D', seed: 10553,
    world: { mode: 'third', ground: '#1a2330', playerColor: '#60a5fa', size: 20, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 66, cash: 2800, rent: 200, rep: 50 },
    res: [
      { key: 'parcel', name: '包裹', ico: '📦', base: 5 },
      { key: 'fuel', name: '燃油', ico: '⛽', base: 8 },
      { key: 'label', name: '面单', ico: '🏷️', base: 4 },
      { key: 'supply', name: '耗材', ico: '📎', base: 6 },
      { key: 'sorted', name: '分拣件', ico: '📦', base: 0, buy: false },
      { key: 'standard', name: '标准件收入', ico: '🚚', base: 60, sell: true },
      { key: 'express', name: '加急件收入', ico: '⚡', base: 95, sell: true },
      { key: 'local', name: '同城件收入', ico: '🏙️', base: 135, sell: true },
      { key: 'cross', name: '跨省件收入', ico: '🛫', base: 190, sell: true }
    ],
    startInv: {"parcel": 12, "fuel": 8, "label": 8, "supply": 6},
    stations: [
      { key: 'intake', name: '收货台', model: 'counter', x: -8, z: -7, color: '#60a5fa', s: 1.2, in: {parcel:2,label:1}, out: {sorted:2}, cd: 2.0, equip: 'intake', score: 6 },
      { key: 'sort', name: '分拣线', model: 'machine', x: -3, z: -10, color: '#38bdf8', s: 1.2, in: {sorted:2,supply:1}, out: {standard:2}, cd: 2.2, equip: 'sort', score: 9 },
      { key: 'express', name: '干线运输', model: 'car', x: 3, z: -10, color: '#fbbf24', s: 1.2, in: {standard:2,fuel:2}, out: {express:2}, cd: 2.6, equip: 'express', score: 11 },
      { key: 'local', name: '同城配送', model: 'car', x: 8, z: -7, color: '#a78bfa', s: 1.2, in: {express:2,fuel:1}, out: {local:2}, cd: 2.8, equip: 'local', score: 15, reqResearch: 'local' },
      { key: 'cross', name: '跨省枢纽', model: 'building', x: 0, z: -14, color: '#f472b6', s: 1.2, in: {local:2,supply:2}, out: {cross:2}, cd: 3.2, equip: 'cross', score: 19, reqResearch: 'cross' }
    ],
    equipList: [
      { key: 'intake', name: '收货台', ico: '📦', cost: 140, max: 4 },
      { key: 'sort', name: '分拣线', ico: '⚙️', cost: 175, max: 4 },
      { key: 'express', name: '干线运输', ico: '🚚', cost: 220, max: 4 },
      { key: 'local', name: '同城配送', ico: '🏙️', cost: 300, max: 4 },
      { key: 'cross', name: '跨省枢纽', ico: '🛫', cost: 380, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'auto', name: '自动分拣', ico: '⚙️', cost: 460, desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'express', name: '货车队', ico: '🚚', cost: 660, desc: '加急件售价 ×1.25', price: { express: 1.25 }, req: 'auto' },
      { key: 'local', name: '仓储中心', ico: '🏭', cost: 880, desc: '同城件售价 ×1.3', price: { local: 1.30 }, req: 'express' },
      { key: 'cross', name: '全国网络', ico: '🛫', cost: 1200, desc: '跨省件售价 ×1.35', price: { cross: 1.35 }, req: 'local' }
    ],
    quota: { base: 270, grow: 68, bonus: 105, boss: 560 },
    maxWorkers: 3, hireCost: 300, workerWage: 55,
    spoilRes: 'cross', hazards: 2, hazardColor: '#f87171',
    decorCount: 16, decorModels: ["crate", "barrel", "car", "lamp"], decorColors: ["#60a5fa", "#94a3b8", "#64748b", "#f4c95d"],
    bonusModel: 'coin', bonusRes: 'parcel',
    phases: [
      { p: 1, day: 1, name: '社区小站' },
      { p: 2, day: 4, name: '区域枢纽', research: 'express', desc: '货车队上岗' },
      { p: 3, day: 8, name: '城市分拨', research: 'local', desc: '仓储中心投产' },
      { p: 4, day: 11, name: '全国网络', research: 'cross', desc: '全国网络打通' }
    ],
    events: [
      { text: '电商促销，标准件 +40%', priceMul: { standard:1.40 } },
      { text: '生鲜季，加急件溢价', priceMul: { express:1.35 } },
      { text: '燃油补贴到账 +¥170', cash: 170 },
      { text: '暴雨天气，疲劳 +20', fatigue: 20 },
      { text: '双十一，跨省件溢价', priceMul: { cross:1.30 } },
      { text: '大客户签约，客流 +¥130', cash: 130 }
    ],
    achievements: [
      { key: 'first', name: '开张大吉', ico: '🚚', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '经营能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日营收破千', ico: '💰', desc: '单日营收 ≥1000', test: function (s) { return s.maxDayRev >= 1000; } },
      { key: 'tech', name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gg) { return gg.rep >= 90; } },
      { key: 'phase4', name: '全国网络', ico: '🏢', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '终局大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
