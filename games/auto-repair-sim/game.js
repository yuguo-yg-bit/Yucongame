(function () {
  'use strict';
  /* 汽车修理厂大亨 3D —— 汽配/机油/车漆/轮胎 → 检修单 → 维修 → 钣喷 → 性能改装产业链 + 车队大单 */
  new Tycoon3D({
    id: 'auto-repair-sim', title: '汽车修理厂大亨 3D', seed: 3221,
    world: { mode: 'third', ground: '#202733', playerColor: '#38bdf8', size: 20, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 2800, rent: 200, rep: 50 },
    res: [
      { key: 'part', name: '汽配', ico: '🔧', base: 12 },
      { key: 'oil', name: '机油', ico: '🛢️', base: 8 },
      { key: 'paint', name: '车漆', ico: '🎨', base: 10 },
      { key: 'tire', name: '轮胎', ico: '🛞', base: 14 },
      { key: 'inspect', name: '检修单', ico: '📋', base: 0, buy: false },
      { key: 'repair', name: '维修收入', ico: '🔧', base: 60, sell: true },
      { key: 'paintjob', name: '钣喷收入', ico: '🎨', base: 85, sell: true },
      { key: 'tuning', name: '性能改装', ico: '🏎️', base: 130, sell: true }
    ],
    startInv: { part: 10, oil: 8, paint: 6, tire: 6 },
    stations: [
      { key: 'diag', name: '检测台', model: 'machine', x: -8, z: -7, color: '#38bdf8', s: 1.2, in: { part: 1, oil: 1 }, out: { inspect: 2 }, cd: 2.0, equip: 'diag', score: 6 },
      { key: 'bay', name: '机修工位', model: 'machine', x: -3, z: -10, color: '#f59e0b', s: 1.2, in: { inspect: 2, part: 2 }, out: { repair: 2 }, cd: 2.2, equip: 'bay', score: 9 },
      { key: 'booth', name: '无尘烤漆房', model: 'oven', x: 3, z: -10, color: '#a78bfa', s: 1.2, in: { inspect: 2, paint: 2 }, out: { paintjob: 2 }, cd: 2.4, equip: 'booth', score: 11, reqResearch: 'booth' },
      { key: 'dyno', name: '性能改装台', model: 'building', x: 8, z: -7, color: '#f472b6', s: 1.4, in: { repair: 2, tire: 2 }, out: { tuning: 2 }, cd: 2.8, equip: 'dyno', score: 15, reqResearch: 'tuning' }
    ],
    equipList: [
      { key: 'diag', name: '诊断仪', ico: '📡', cost: 140, max: 4 },
      { key: 'bay', name: '机修工位', ico: '🔧', cost: 175, max: 4 },
      { key: 'booth', name: '无尘烤漆房', ico: '🎨', cost: 220, max: 4 },
      { key: 'dyno', name: '性能改装台', ico: '🏎️', cost: 320, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'diag', name: '智能诊断仪', ico: '📡', cost: 460, desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'booth', name: '无尘烤漆房', ico: '🎨', cost: 660, desc: '钣喷收入售价 ×1.25', price: { paintjob: 1.25 }, req: 'diag' },
      { key: 'tuning', name: '性能调校', ico: '🏎️', cost: 880, desc: '性能改装售价 ×1.3', price: { tuning: 1.3 }, req: 'booth' },
      { key: '4s', name: '4S 授权中心', ico: '🏢', cost: 1120, desc: '产量大幅提升', yield: 0.2, req: 'tuning' }
    ],
    quota: { base: 240, grow: 60, bonus: 95, boss: 500 },
    maxWorkers: 3, hireCost: 280, workerWage: 50,
    spoilRes: 'tuning', hazards: 2, hazardColor: '#f59e0b',
    decorCount: 16, decorModels: ['car', 'crate', 'barrel', 'lamp'], decorColors: ['#38bdf8', '#94a3b8', '#64748b', '#f4c95d'],
    bonusModel: 'coin', bonusRes: 'part',
    phases: [
      { p: 1, day: 1, name: '街边修理铺' },
      { p: 2, day: 4, name: '规范修理厂', research: 'diag', desc: '智能诊断上线' },
      { p: 3, day: 8, name: '综合服务中心', research: 'booth', desc: '烤漆房投产' },
      { p: 4, day: 11, name: '4S 授权名厂', research: '4s', desc: '4S 中心挂牌' }
    ],
    events: [
      { text: '事故车集中送修，维修收入 +40%', priceMul: { repair: 1.4 } },
      { text: '雨季钣喷业务溢价', priceMul: { paintjob: 1.35 } },
      { text: '配件补贴到账 +¥170', cash: 170 },
      { text: '质检严查，疲劳 +20', fatigue: 20 },
      { text: '改装件涨价，性能改装溢价', priceMul: { tuning: 1.3 } },
      { text: '老客户推荐，口碑带来客流 +¥130', cash: 130 }
    ],
    achievements: [
      { key: 'first', name: '开张大吉', ico: '🔧', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '维修能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日营收破800', ico: '💰', desc: '单日营收 ≥800', test: function (s) { return s.maxDayRev >= 800; } },
      { key: 'tech', name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: '4s', name: '4S 名厂', ico: '🏢', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '车队大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
