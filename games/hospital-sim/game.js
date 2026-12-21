(function () {
  'use strict';
  /* 医院模拟 3D —— 药品/耗材/试剂/疫苗 → 病历 → 门诊 → 检验 → 住院 → 手术产业链 + 三甲评审大单 */
  new Tycoon3D({
    id: 'hospital-sim', title: '医院模拟 3D', seed: 5117,
    world: { mode: 'third', ground: '#1b2a3a', playerColor: '#38bdf8', size: 20, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 3000, rent: 220, rep: 50 },
    res: [
      { key: 'med', name: '药品', ico: '💊', base: 12 },
      { key: 'supply', name: '耗材', ico: '🧻', base: 8 },
      { key: 'reagent', name: '试剂', ico: '🧪', base: 11 },
      { key: 'vaccine', name: '疫苗', ico: '💉', base: 15 },
      { key: 'record', name: '病历', ico: '📋', base: 0, buy: false },
      { key: 'clinic', name: '门诊收入', ico: '🩺', base: 60, sell: true },
      { key: 'lab', name: '检验收入', ico: '🔬', base: 85, sell: true },
      { key: 'ward', name: '住院收入', ico: '🛏️', base: 120, sell: true },
      { key: 'surgery', name: '手术收入', ico: '💓', base: 170, sell: true }
    ],
    startInv: { med: 10, supply: 8, reagent: 6, vaccine: 4 },
    stations: [
      { key: 'triage', name: '分诊台', model: 'machine', x: -8, z: -7, color: '#38bdf8', s: 1.2, in: { med: 1, supply: 1 }, out: { record: 2 }, cd: 2.0, equip: 'triage', score: 6 },
      { key: 'clinic', name: '门诊室', model: 'building', x: -3, z: -10, color: '#f59e0b', s: 1.2, in: { record: 2, med: 1 }, out: { clinic: 2 }, cd: 2.2, equip: 'clinic', score: 9 },
      { key: 'lab', name: '检验科', model: 'oven', x: 3, z: -10, color: '#a78bfa', s: 1.2, in: { record: 2, reagent: 1 }, out: { lab: 2 }, cd: 2.4, equip: 'lab', score: 11, reqResearch: 'lab' },
      { key: 'ward', name: '住院部', model: 'building', x: 8, z: -7, color: '#34d399', s: 1.4, in: { clinic: 2, supply: 2 }, out: { ward: 2 }, cd: 2.6, equip: 'ward', score: 14, reqResearch: 'ward' },
      { key: 'surgery', name: '手术室', model: 'machine', x: 0, z: -14, color: '#f472b6', s: 1.3, in: { ward: 2, reagent: 2 }, out: { surgery: 2 }, cd: 3.0, equip: 'surgery', score: 18, reqResearch: 'surgery' }
    ],
    equipList: [
      { key: 'triage', name: '分诊台', ico: '📋', cost: 140, max: 4 },
      { key: 'clinic', name: '门诊室', ico: '🩺', cost: 175, max: 4 },
      { key: 'lab', name: '检验科', ico: '🔬', cost: 220, max: 4 },
      { key: 'ward', name: '住院部', ico: '🛏️', cost: 280, max: 4 },
      { key: 'surgery', name: '手术室', ico: '💓', cost: 360, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'triage', name: '智能分诊系统', ico: '📋', cost: 460, desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'lab', name: '检验科', ico: '🔬', cost: 660, desc: '检验收入售价 ×1.25', price: { lab: 1.25 }, req: 'triage' },
      { key: 'ward', name: '住院部', ico: '🛏️', cost: 880, desc: '住院收入售价 ×1.3', price: { ward: 1.3 }, req: 'lab' },
      { key: 'surgery', name: '手术室', ico: '💓', cost: 1120, desc: '手术收入售价 ×1.35', price: { surgery: 1.35 }, req: 'ward' },
      { key: 'jci', name: 'JCI 国际认证', ico: '🏅', cost: 1400, desc: '产量大幅提升', yield: 0.2, req: 'surgery' }
    ],
    quota: { base: 260, grow: 65, bonus: 100, boss: 520 },
    maxWorkers: 3, hireCost: 300, workerWage: 55,
    spoilRes: 'surgery', hazards: 2, hazardColor: '#f87171',
    decorCount: 16, decorModels: ['tree', 'lamp', 'crate', 'character'], decorColors: ['#38bdf8', '#94a3b8', '#64748b', '#f4c95d'],
    bonusModel: 'coin', bonusRes: 'med',
    phases: [
      { p: 1, day: 1, name: '社区诊所' },
      { p: 2, day: 4, name: '综合医院', research: 'lab', desc: '检验科投产' },
      { p: 3, day: 8, name: '区域中心', research: 'ward', desc: '住院部落成' },
      { p: 4, day: 11, name: '三甲名院', research: 'jci', desc: 'JCI 认证挂牌' }
    ],
    events: [
      { text: '流感季爆发，门诊收入 +40%', priceMul: { clinic: 1.4 } },
      { text: '企业体检季，检验收入溢价', priceMul: { lab: 1.35 } },
      { text: '医疗补贴到账 +¥170', cash: 170 },
      { text: '医疗废物事故，疲劳 +20', fatigue: 20 },
      { text: '手术耗材涨价，手术收入溢价', priceMul: { surgery: 1.3 } },
      { text: '口碑推荐，患者涌入 +¥130', cash: 130 }
    ],
    achievements: [
      { key: 'first', name: '开张大吉', ico: '🩺', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '妙手回春', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日营收破900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '研发全开', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '医护满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'fame3', name: '三甲名院', ico: '🏥', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '评审大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
