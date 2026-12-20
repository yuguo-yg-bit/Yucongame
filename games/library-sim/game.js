(function () {
  'use strict';
  /* 图书馆大亨 3D —— 图书/书架/借书证/咖啡豆 → 编目图书 → 借阅/自习/沙龙 → 城市书房共建大单 */
  new Tycoon3D({
    id: 'library-sim', title: '图书馆大亨 3D', seed: 3521,
    world: { mode: 'third', ground: '#2a2418', playerColor: '#f4c95d', size: 20, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 2400, rent: 160, rep: 50 },
    res: [
      { key: 'book', name: '图书', ico: '📚', base: 9 },
      { key: 'shelf', name: '书架', ico: '🗄️', base: 10 },
      { key: 'card', name: '借书证', ico: '💳', base: 5 },
      { key: 'coffee', name: '咖啡豆', ico: '☕', base: 8 },
      { key: 'catalog', name: '编目图书', ico: '🏷️', base: 0, buy: false },
      { key: 'borrow', name: '借阅收入', ico: '📖', base: 38, sell: true },
      { key: 'study', name: '自习收入', ico: '🪑', base: 62, sell: true },
      { key: 'salon', name: '沙龙收入', ico: '🎤', base: 95, sell: true }
    ],
    startInv: { book: 10, shelf: 8, card: 10, coffee: 6 },
    stations: [
      { key: 'edit', name: '采编室', model: 'counter', x: -8, z: -7, color: '#f4c95d', s: 1.2, in: { book: 2, card: 1 }, out: { catalog: 2 }, cd: 2.0, equip: 'edit', score: 6 },
      { key: 'borrowdesk', name: '借阅台', model: 'cashier', x: -3, z: -10, color: '#38bdf8', s: 1.2, in: { catalog: 2, shelf: 1 }, out: { borrow: 2 }, cd: 2.2, equip: 'borrowdesk', score: 8 },
      { key: 'studyarea', name: '自习区', model: 'table', x: 3, z: -10, color: '#34d399', s: 1.2, in: { catalog: 2, coffee: 1 }, out: { study: 2 }, cd: 2.4, equip: 'studyarea', score: 11, reqResearch: 'studyroom' },
      { key: 'salon', name: '沙龙厅', model: 'building', x: 8, z: -7, color: '#a78bfa', s: 1.4, in: { borrow: 2, study: 1 }, out: { salon: 2 }, cd: 2.8, equip: 'salon', score: 15, reqResearch: 'brand' }
    ],
    equipList: [
      { key: 'edit', name: '采编室', ico: '📚', cost: 110, max: 4 },
      { key: 'borrowdesk', name: '借阅台', ico: '📖', cost: 145, max: 4 },
      { key: 'studyarea', name: '自习区', ico: '🪑', cost: 190, max: 4 },
      { key: 'salon', name: '沙龙厅', ico: '🎤', cost: 300, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'digit', name: '数字化编目', ico: '💻', cost: 430, desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'studyroom', name: '自习空间', ico: '🪑', cost: 600, desc: '自习收入售价 ×1.25', price: { study: 1.25 }, req: 'digit' },
      { key: 'cafe', name: '咖啡角落', ico: '☕', cost: 600, desc: '借阅收入售价 ×1.2', price: { borrow: 1.2 }, req: 'digit' },
      { key: 'brand', name: '城市书房品牌', ico: '🏛️', cost: 940, desc: '沙龙收入售价 ×1.3', price: { salon: 1.3 }, req: 'studyroom' }
    ],
    quota: { base: 200, grow: 52, bonus: 85, boss: 430 },
    maxWorkers: 3, hireCost: 220, workerWage: 42,
    spoilRes: 'salon', hazards: 2, hazardColor: '#a78bfa',
    decorCount: 16, decorModels: ['shelf', 'table', 'chair', 'lamp'], decorColors: ['#f4c95d', '#94a3b8', '#64748b', '#34d399'],
    bonusModel: 'gem', bonusRes: 'book',
    phases: [
      { p: 1, day: 1, name: '社区旧图书馆' },
      { p: 2, day: 4, name: '数字图书馆', research: 'digit', desc: '数字编目上线' },
      { p: 3, day: 8, name: '城市书房', research: 'studyroom', desc: '自习空间开放' },
      { p: 4, day: 11, name: '文化地标', research: 'brand', desc: '书房品牌挂牌' }
    ],
    events: [
      { text: '读书节，借阅收入 +40%', priceMul: { borrow: 1.4 } },
      { text: '新书涨价，采编成本上浮', priceMul: { borrow: 0.9 } },
      { text: '读者喧哗，疲劳 +20', fatigue: 20 },
      { text: '文化补贴到账 +¥140', cash: 140 },
      { text: '名家讲座，口碑带来客流 +¥120', cash: 120 },
      { text: '考试季，自习收入走俏', priceMul: { study: 1.35 } }
    ],
    achievements: [
      { key: 'first', name: '开张大吉', ico: '📚', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '借阅能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日营收破650', ico: '💰', desc: '单日营收 ≥650', test: function (s) { return s.maxDayRev >= 650; } },
      { key: 'tech', name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'brand', name: '文化地标', ico: '🏛️', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '共建大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
