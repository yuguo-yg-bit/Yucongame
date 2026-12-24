(function () {
  'use strict';
  /* 滑雪场大亨 3D —— 真 WebGL 第二视角深度经营：造雪→缆车售票→雪具→山间餐厅→滑雪学校产业链 */
  window.__TYCOON = new Tycoon3D({
    id: 'ski-resort-sim',
    title: '滑雪场大亨 3D',
    seed: 3308,
    world: {
      mode: 'third', ground: '#cfdbe8', playerColor: '#ef4444',
      size: 20, start: [0, 16], startYaw: 0, speed: 5.4, camDist: 6.6, camHeight: 3.8,
      fogStart: 30, fogEnd: 90
    },
    sim: { days: 12, dayLength: 70, cash: 2200, rent: 145, rep: 50 },
    res: [
      { key: 'snow', name: '造雪水电', ico: '⚡', base: 10 },
      { key: 'gear', name: '雪具备件', ico: '🎿', base: 13 },
      { key: 'food', name: '餐饮食材', ico: '🥘', base: 9 },
      { key: 'slope', name: '平整雪道', ico: '🏔️', base: 0, buy: false },
      { key: 'ticket', name: '雪票', ico: '🎫', base: 50, sell: true },
      { key: 'rental', name: '雪具租赁', ico: '⛷️', base: 92, sell: true },
      { key: 'meal', name: '山间热餐', ico: '🍲', base: 132, sell: true },
      { key: 'lesson', name: '教练课程', ico: '🏂', base: 216, sell: true }
    ],
    startInv: { snow: 10, gear: 7, food: 6 },
    stations: [
      { key: 'slope', name: '压雪造雪站', model: 'machine', x: -9, z: -10, color: '#38bdf8', s: 1.25, solid: true, in: { snow: 1 }, out: { slope: 2 }, cd: 2.0, equip: 'snow', score: 7 },
      { key: 'ticket', name: '售票缆车站', model: 'counter', x: -2, z: -12, color: '#ef4444', s: 1.25, solid: true, in: { slope: 2 }, out: { ticket: 2 }, cd: 2.2, equip: 'lift', score: 9 },
      { key: 'rental', name: '雪具租赁大厅', model: 'shelf', x: 5, z: -12, color: '#f59e0b', s: 1.25, solid: true, in: { gear: 1, ticket: 1 }, out: { rental: 2 }, cd: 2.4, equip: 'rental', score: 12 },
      { key: 'meal', name: '山间餐厅', model: 'oven', x: 11, z: -6, color: '#f97316', s: 1.25, solid: true, in: { food: 2, slope: 1 }, out: { meal: 2 }, cd: 2.8, equip: 'dining', score: 17, reqResearch: 'dining' },
      { key: 'lesson', name: '滑雪学校', model: 'table', x: 1, z: -15, color: '#a78bfa', s: 1.25, solid: true, in: { rental: 2, ticket: 2 }, out: { lesson: 2 }, cd: 3.0, equip: 'school', score: 23, reqResearch: 'school' }
    ],
    equipList: [
      { key: 'snow', name: '造雪机组', ico: '❄️', cost: 170, max: 4 },
      { key: 'lift', name: '缆车索道', ico: '🚡', cost: 200, max: 4 },
      { key: 'rental', name: '雪具大厅', ico: '🎿', cost: 235, max: 4 },
      { key: 'dining', name: '山间餐厅', ico: '🍲', cost: 270, max: 4 },
      { key: 'school', name: '滑雪学校', ico: '🏂', cost: 310, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'snowsys', name: '智能造雪系统', ico: '❄️', cost: 420, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'dining', name: '山间餐厅执照', ico: '🍲', cost: 610, desc: '解锁山间餐厅，山间热餐售价 ×1.2', req: 'snowsys', price: { meal: 1.2 } },
      { key: 'school', name: '滑雪学校认证', ico: '🏂', cost: 830, desc: '解锁滑雪学校，雪具租赁售价 ×1.25', req: 'dining', price: { rental: 1.25 } },
      { key: 'night', name: '夜场灯光雪道', ico: '🌙', cost: 1050, desc: '雪票售价 ×1.3', req: 'school', price: { ticket: 1.3 } },
      { key: 'resort', name: '国际滑雪度假区', ico: '🏅', cost: 1420, desc: '全工序产出 +22%', req: 'night', yield: 0.22 }
    ],
    quota: { base: 245, grow: 62, bonus: 108, boss: 510 },
    maxWorkers: 3, hireCost: 250, workerWage: 42,
    spoilRes: 'meal', hazards: 2, hazardColor: '#93c5fd',
    decorCount: 16, decorModels: ['pine', 'rock', 'lamp', 'sign'],
    decorColors: ['#2f6b4f', '#94a3b8', '#f8fafc', '#0ea5e9'],
    bonusModel: 'gem', bonusRes: 'snow',
    phases: [
      { p: 1, day: 1, name: '山脚老缆车站' },
      { p: 2, day: 4, name: '城郊滑雪场' },
      { p: 3, day: 8, name: '高山滑雪度假村', research: 'school' },
      { p: 4, day: 11, name: '国际滑雪度假区', research: 'resort', desc: '滑雪节大单筹备' }
    ],
    events: [
      { text: '暴雪周末客流涌来，雪票溢价 +35%', priceMul: { ticket: 1.35 } },
      { text: '造雪用电峰谷调价，造雪水电成本上涨', priceMul: { snow: 1.2 } },
      { text: '滑雪协会团建订单到账 +¥170', cash: 170 },
      { text: '索道年度检修，全员疲劳 +18', fatigue: 18 },
      { text: '粉雪教学季，教练课程售价 +30%', priceMul: { lesson: 1.3 } },
      { text: '美食节目探店，山间热餐售价 +35%', priceMul: { meal: 1.35 } }
    ],
    achievements: [
      { key: 'first', name: '首道压雪', ico: '🏔️', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '雪场管家', ico: '💰', desc: '累计交付 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 800', ico: '🤑', desc: '单日营收 ≥800', test: function (s) { return s.maxDayRev >= 800; } },
      { key: 'tech', name: '设施全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '团队满编', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '雪场口碑', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'resort', name: '国际度假区', ico: '🏅', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '滑雪节', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
