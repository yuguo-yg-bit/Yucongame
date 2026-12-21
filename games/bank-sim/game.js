(function () {
  'use strict';
  /* 银行大亨 3D —— 存款/票据/风控报告 → 客户档案 → 存款利息 → 贷款利息 → 理财收入 → 投行收入完整资金链 */
  new Tycoon3D({
    id: 'bank-sim', title: '银行大亨 3D', seed: 7219,
    world: { mode: 'third', ground: '#14261f', playerColor: '#4ade80', size: 20, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 3200, rent: 240, rep: 50 },
    res: [
      { key: 'deposit', name: '揽储资金', ico: '💵', base: 14 },
      { key: 'bill', name: '票据', ico: '📄', base: 10 },
      { key: 'report', name: '风控报告', ico: '📊', base: 12 },
      { key: 'file', name: '客户档案', ico: '🗂️', base: 0, buy: false },
      { key: 'depInc', name: '存款利息收入', ico: '🏦', base: 55, sell: true },
      { key: 'loanInc', name: '贷款利息收入', ico: '💰', base: 95, sell: true },
      { key: 'wealthInc', name: '理财收入', ico: '📈', base: 140, sell: true },
      { key: 'ibInc', name: '投行收入', ico: '👑', base: 200, sell: true }
    ],
    startInv: {"deposit": 12, "bill": 6, "report": 5},
    stations: [
      { key: 'counter', name: '柜台', model: 'counter', x: -8, z: -7, color: '#4ade80', s: 1.2, in: {deposit:2}, out: {file:2}, cd: 2.0, equip: 'counter', score: 6 },
      { key: 'dep', name: '储蓄部', model: 'cashier', x: -3, z: -10, color: '#34d399', s: 1.2, in: {file:2,deposit:1}, out: {depInc:2}, cd: 2.2, equip: 'dep', score: 9 },
      { key: 'loan', name: '信贷部', model: 'machine', x: 3, z: -10, color: '#fbbf24', s: 1.2, in: {file:2,bill:1}, out: {loanInc:2}, cd: 2.4, equip: 'loan', score: 11 },
      { key: 'wealth', name: '理财中心', model: 'building', x: 8, z: -7, color: '#a78bfa', s: 1.2, in: {loanInc:2,report:1}, out: {wealthInc:2}, cd: 2.8, equip: 'wealth', score: 15, reqResearch: 'wealth' },
      { key: 'ib', name: '投行部', model: 'building', x: 0, z: -14, color: '#f472b6', s: 1.2, in: {wealthInc:2,bill:2}, out: {ibInc:2}, cd: 3.2, equip: 'ib', score: 19, reqResearch: 'ib' }
    ],
    equipList: [
      { key: 'counter', name: '柜台', ico: '🗂️', cost: 140, max: 4 },
      { key: 'dep', name: '储蓄部', ico: '🏦', cost: 175, max: 4 },
      { key: 'loan', name: '信贷部', ico: '💰', cost: 220, max: 4 },
      { key: 'wealth', name: '理财中心', ico: '📈', cost: 300, max: 4 },
      { key: 'ib', name: '投行部', ico: '👑', cost: 380, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'atm', name: 'ATM 自助机', ico: '🏧', cost: 460, desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'risk', name: '风控模型', ico: '📊', cost: 660, desc: '贷款利息售价 ×1.25', price: { loanInc: 1.25 }, req: 'atm' },
      { key: 'wealth', name: '理财中心', ico: '📈', cost: 880, desc: '理财收入售价 ×1.3', price: { wealthInc: 1.30 }, req: 'risk' },
      { key: 'ib', name: '投资银行部', ico: '👑', cost: 1200, desc: '投行收入售价 ×1.35', price: { ibInc: 1.35 }, req: 'wealth' }
    ],
    quota: { base: 300, grow: 75, bonus: 120, boss: 620 },
    maxWorkers: 3, hireCost: 300, workerWage: 55,
    spoilRes: 'ibInc', hazards: 2, hazardColor: '#f87171',
    decorCount: 16, decorModels: ["building", "counter", "crate", "lamp"], decorColors: ["#4ade80", "#94a3b8", "#64748b", "#f4c95d"],
    bonusModel: 'coin', bonusRes: 'deposit',
    phases: [
      { p: 1, day: 1, name: '街角储蓄所' },
      { p: 2, day: 4, name: '城市分行', research: 'risk', desc: '风控模型上线' },
      { p: 3, day: 8, name: '商业银行', research: 'wealth', desc: '理财中心开业' },
      { p: 4, day: 11, name: '金融集团', research: 'ib', desc: '投行部挂牌' }
    ],
    events: [
      { text: '政策利好，存款利息 +40%', priceMul: { depInc:1.40 } },
      { text: '理财热潮，理财收入溢价', priceMul: { wealthInc:1.35 } },
      { text: '央行降准补贴 +¥170', cash: 170 },
      { text: '监管审计，疲劳 +20', fatigue: 20 },
      { text: 'IPO 热潮，投行收入溢价', priceMul: { ibInc:1.30 } },
      { text: '大客户入驻，存款 +¥130', cash: 130 }
    ],
    achievements: [
      { key: 'first', name: '开张大吉', ico: '🏦', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '经营能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日营收破千', ico: '💰', desc: '单日营收 ≥1000', test: function (s) { return s.maxDayRev >= 1000; } },
      { key: 'tech', name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gg) { return gg.rep >= 90; } },
      { key: 'phase4', name: '金融集团', ico: '🏢', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '终局大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
