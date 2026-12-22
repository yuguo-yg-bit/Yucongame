(function () {
  'use strict';
  /* 牙科诊所大亨 3D —— 第一视角 WebGL 3D 深度经营：真实资源链 + 市场波动 + 质变研发 + 终局大单 */
  new Tycoon3D({
    id: 'dental-clinic-sim', title: '牙科诊所大亨 3D', seed: 2307,
    world: { mode: 'first', ground: '#162c38', playerColor: '#38bdf8', size: 20, start: [0, 15], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 3400, rent: 240, rep: 50 },
    res: [
      { key: 'glove', name: '医用手套', ico: '🧤', base: 7 },
      { key: 'anesth', name: '局麻药剂', ico: '💉', base: 13 },
      { key: 'resin', name: '复合树脂', ico: '🧪', base: 15 },
      { key: 'implant', name: '种植体', ico: '🔩', base: 26 },
      { key: 'chart', name: '初诊档案', ico: '📋', base: 0, buy: false },
      { key: 'clean', name: '洁牙护理', ico: '🦷', base: 0, buy: false },
      { key: 'filling', name: '补牙修复', ico: '😬', base: 92, sell: true },
      { key: 'ortho', name: '正畸方案', ico: '🦷', base: 155, sell: true },
      { key: 'implant_s', name: '种植牙', ico: '👑', base: 250, sell: true },
    ],
    startInv: {"glove": 14, "anesth": 8, "resin": 7, "implant": 4},
    stations: [
      { key: 'front', name: '前台建档', model: 'machine', x: -8, z: -6, color: '#38bdf8', s: 1.2, solid: true, in: {"glove": 1}, out: {"chart": 2}, cd: 2.0, equip: 'front', score: 6 },
      { key: 'clean', name: '洁牙台', model: 'crate', x: -3, z: -10, color: '#67e8f9', s: 1.2, solid: true, in: {"chart": 2, "glove": 1}, out: {"clean": 2}, cd: 2.2, equip: 'clean', score: 9 },
      { key: 'fill', name: '补牙诊疗椅', model: 'machine', x: 3, z: -10, color: '#34d399', s: 1.25, solid: true, in: {"clean": 2, "resin": 1}, out: {"filling": 2}, cd: 2.4, equip: 'fill', score: 13 },
      { key: 'ortho', name: '正畸设计台', model: 'crate', x: 8, z: -6, color: '#fbbf24', s: 1.2, solid: true, in: {"filling": 2, "anesth": 1}, out: {"ortho": 2}, cd: 2.6, equip: 'ortho', score: 17, reqResearch: 'ortho' },
      { key: 'surg', name: '种植手术室', model: 'oven', x: 0, z: -14, color: '#c084fc', s: 1.3, solid: true, in: {"ortho": 2, "implant": 2}, out: {"implant_s": 2}, cd: 3.0, equip: 'surg', score: 23, reqResearch: 'implant_r' },
    ],
    equipList: [
      { key: 'front', name: '前台建档', ico: '⚙️', cost: 140, max: 4 },
      { key: 'clean', name: '洁牙台', ico: '⚙️', cost: 175, max: 4 },
      { key: 'fill', name: '补牙诊疗椅', ico: '⚙️', cost: 210, max: 4 },
      { key: 'ortho', name: '正畸设计台', ico: '⚙️', cost: 245, max: 4 },
      { key: 'surg', name: '种植手术室', ico: '⚙️', cost: 280, max: 4 },
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'digital', name: '数字化建档', ico: '📋', cost: 440, desc: '全工序产量 +12%', yield: 0.12 },
      { key: 'ortho', name: '隐形正畸中心', ico: '🦷', cost: 650, desc: '解锁正畸设计台，方案售价 ×1.22', req: 'digital', price: {"ortho": 1.22} },
      { key: 'laser', name: '激光洁牙', ico: '✨', cost: 860, desc: '洁牙护理售价 ×1.25', req: 'ortho', price: {"clean": 1.25} },
      { key: 'implant_r', name: '种植中心资质', ico: '🔩', cost: 1140, desc: '解锁种植手术室，种植牙售价 ×1.3', req: 'laser', price: {"implant_s": 1.3} },
      { key: 'jci', name: 'JCI 口腔认证', ico: '🏅', cost: 1480, desc: '全工序产量 +20%', req: 'implant_r', yield: 0.2 },
    ],
    quota: { base: 280, grow: 68, bonus: 115, boss: 580 },
    maxWorkers: 3, hireCost: 330, workerWage: 60,
    spoilRes: 'implant_s', hazards: 2, hazardColor: '#f87171',
    decorCount: 16, decorModels: ["crate", "lamp", "barrel", "character"], decorColors: ["#38bdf8", "#e0f2fe", "#334155", "#67e8f9"],
    bonusModel: 'coin', bonusRes: 'glove',
    phases: [
      { p: 1, day: 1, name: '社区牙科', desc: '建档→洁牙→补牙起步' },
      { p: 2, day: 4, name: '口腔门诊', research: 'ortho', desc: '正畸中心开设' },
      { p: 3, day: 8, name: '区域名院', research: 'laser', desc: '激光诊疗升级' },
      { p: 4, day: 11, name: '三甲口腔', research: 'jci', desc: 'JCI 认证挂牌' },
    ],
    events: [
      { text: '儿童涂氟季，洁牙需求暴涨 +35%', priceMul: {"clean": 1.35} },
      { text: '集采落地，树脂采购成本稳定' },
      { text: '社区义诊补贴 +¥170', cash: 170 },
      { text: '消毒不规范，口碑受损疲劳 +18', fatigue: 18 },
      { text: '隐形正畸热，方案溢价 +30%', priceMul: {"ortho": 1.3} },
      { text: '患者转介绍 +¥160', cash: 160 },
    ],
    achievements: [
      { key: 'first', name: '初诊开张', ico: '📋', desc: '累计产出 12 件', test: function (s, gv) { return (s.totalProduced || 0) >= 12; } },
      { key: 'seller', name: '妙手牙医', ico: '🦷', desc: '累计售出 20 单', test: function (s, gv) { return (s.totalSold || 0) >= 20; } },
      { key: 'rich', name: '日营收破980', ico: '💰', desc: '单日营收 ≥980', test: function (s, gv) { return (s.maxDayRev || 0) >= 980; } },
      { key: 'tech', name: '资质全开', ico: '🔬', desc: '完成全部 5 项研发', test: function (s, gv) { return Object.keys(s.research || {}).length >= 5; } },
      { key: 'staff', name: '医护满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s, gv) { return (s.workers || 0) >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gv) { return (gv.rep || 0) >= 90; } },
      { key: 'phase4', name: '三甲口腔', ico: '🏥', desc: '进入阶段 4', test: function (s, gv) { return (s.phase || 0) >= 4; } },
      { key: 'boss', name: '企业福利大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s, gv) { return (s.day || 0) >= 12 && (s.today.rev || 0) >= s.quota; } },
    ]
  });
})();
