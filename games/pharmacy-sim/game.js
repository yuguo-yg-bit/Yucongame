(function () {
  'use strict';
  /* 药店大亨 3D —— 草药/辅料/胶囊壳 → 药粉 → 成品药 → 保健品 → 特药产业链 + 区域连锁终局大单 */
  new Tycoon3D({
    id: 'pharmacy-sim', title: '药店大亨 3D', seed: 3121,
    world: { mode: 'third', ground: '#123028', playerColor: '#fbbf24', size: 20, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 2600, rent: 180, rep: 50 },
    res: [
      { key: 'herb', name: '草药', ico: '🌿', base: 8 },
      { key: 'excip', name: '药用辅料', ico: '⚗️', base: 6 },
      { key: 'caps', name: '胶囊壳', ico: '💊', base: 5 },
      { key: 'powder', name: '药粉', ico: '🧪', base: 0, buy: false },
      { key: 'med', name: '成品药', ico: '💊', base: 26, sell: true },
      { key: 'health', name: '保健品', ico: '🍊', base: 40, sell: true },
      { key: 'special', name: '特药', ico: '💎', base: 68, sell: true }
    ],
    startInv: { herb: 10, excip: 8, caps: 8 },
    stations: [
      { key: 'mix', name: '调剂台', model: 'counter', x: -8, z: -7, color: '#34d399', s: 1.2, in: { herb: 2, excip: 1 }, out: { powder: 2 }, cd: 2.0, equip: 'mix', score: 6 },
      { key: 'press', name: '压片机', model: 'machine', x: -3, z: -10, color: '#38bdf8', s: 1.2, in: { powder: 2, caps: 1 }, out: { med: 2 }, cd: 2.2, equip: 'press', score: 8 },
      { key: 'health', name: '保健品线', model: 'oven', x: 3, z: -10, color: '#fb923c', s: 1.2, in: { powder: 2, herb: 1 }, out: { health: 2 }, cd: 2.4, equip: 'health', score: 10, reqResearch: 'nutrition' },
      { key: 'special', name: '特药配制间', model: 'building', x: 8, z: -7, color: '#a78bfa', s: 1.4, in: { med: 2, health: 1 }, out: { special: 2 }, cd: 2.8, equip: 'special', score: 14, reqResearch: 'chronic' }
    ],
    equipList: [
      { key: 'mix', name: '调剂台', ico: '⚖️', cost: 120, max: 4 },
      { key: 'press', name: '压片机', ico: '⚙️', cost: 150, max: 4 },
      { key: 'health', name: '保健品线', ico: '🍊', cost: 190, max: 4 },
      { key: 'special', name: '特药配制间', ico: '💎', cost: 300, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'gmp', name: '药品 GMP 认证', ico: '📋', cost: 420, desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'nutrition', name: '营养品线', ico: '🍊', cost: 600, desc: '保健品售价 ×1.25', price: { health: 1.25 }, req: 'gmp' },
      { key: 'chronic', name: '慢病管理中心', ico: '🩺', cost: 840, desc: '特药售价 ×1.3', price: { special: 1.3 }, req: 'nutrition' },
      { key: 'chain', name: '区域连锁药房', ico: '🏥', cost: 1080, desc: '产量大幅提升', yield: 0.2, req: 'chronic' }
    ],
    quota: { base: 220, grow: 56, bonus: 90, boss: 460 },
    maxWorkers: 3, hireCost: 250, workerWage: 45,
    spoilRes: 'special', hazards: 2, hazardColor: '#b91c1c',
    decorCount: 16, decorModels: ['shelf', 'table', 'chair', 'lamp'], decorColors: ['#1f7a43', '#94a3b8', '#f4c95d', '#fbbf24'],
    bonusModel: 'gem', bonusRes: 'herb',
    phases: [
      { p: 1, day: 1, name: '社区小药铺' },
      { p: 2, day: 4, name: '规范药房', research: 'gmp', desc: 'GMP 认证通过' },
      { p: 3, day: 8, name: '健康驿站', research: 'nutrition', desc: '营养品线投产' },
      { p: 4, day: 11, name: '区域连锁药房', research: 'chain', desc: '连锁品牌挂牌' }
    ],
    events: [
      { text: '换季降温，成品药价格 +40%', priceMul: { med: 1.4 } },
      { text: '体检季，保健品走俏', priceMul: { health: 1.35 } },
      { text: '医保补贴到账 +¥160', cash: 160 },
      { text: '药品抽检，疲劳 +20', fatigue: 20 },
      { text: '原料涨价，成品药价格走低', priceMul: { med: 0.9 } },
      { text: '社区义诊，口碑带来客流 +¥120', cash: 120 }
    ],
    achievements: [
      { key: 'first', name: '开张大吉', ico: '🌿', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '销售能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日营收破700', ico: '💰', desc: '单日营收 ≥700', test: function (s) { return s.maxDayRev >= 700; } },
      { key: 'tech', name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'chain', name: '连锁药房', ico: '🏥', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '区域代理', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
