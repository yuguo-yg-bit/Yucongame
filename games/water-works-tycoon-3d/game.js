(function () {
  'use strict';
  /* 自来水厂大亨 3D —— 真 WebGL 第二视角俯视走动深度经营：原水+混凝剂→沉淀水→过滤净水→市政/瓶装/工业纯水 */
  window.__TYCOON = new Tycoon3D({
    id: 'water-works-tycoon-3d',
    title: '自来水厂大亨 3D',
    seed: 7701,
    world: {
      mode: 'third', ground: '#22343f', playerColor: '#7dd3fc',
      size: 20, start: [0, 16], camDist: 6.4, camHeight: 3.6,
      fogStart: 30, fogEnd: 94
    },
    sim: { days: 12, dayLength: 70, cash: 2400, rent: 160, rep: 50 },
    res: [
      { key: 'raw', name: '原水', ico: '🌊', base: 9 },
      { key: 'coag', name: '混凝剂', ico: '🧪', base: 8 },
      { key: 'cart', name: '滤芯', ico: '🧽', base: 12 },
      { key: 'power', name: '电力', ico: '⚡', base: 7 },
      { key: 'bottle', name: '瓶坯', ico: '🧴', base: 6 },
      { key: 'settled', name: '沉淀水', ico: '🫙', base: 0, buy: false },
      { key: 'filtered', name: '过滤净水', ico: '💧', base: 46, sell: true },
      { key: 'supply', name: '市政供水', ico: '🚰', base: 88, sell: true },
      { key: 'bottled', name: '瓶装饮用水', ico: '🍶', base: 136, sell: true },
      { key: 'pure', name: '工业纯水', ico: '🏭', base: 250, sell: true }
    ],
    startInv: { raw: 8, coag: 6, cart: 8, power: 6, bottle: 6 },
    stations: [
      { key: 'intake', name: '取水预处理', model: 'sink', x: -9, z: -9, color: '#2b7a9a', s: 1.25, solid: true, in: { raw: 2, coag: 1 }, out: { settled: 2 }, cd: 1.9, equip: 'intake', score: 7 },
      { key: 'filter', name: '砂滤净化', model: 'machine', x: -2, z: -12, color: '#38bdf8', s: 1.25, solid: true, in: { settled: 1, cart: 1 }, out: { filtered: 2 }, cd: 2.1, equip: 'filter', score: 10 },
      { key: 'chlor', name: '消毒加压', model: 'oven', x: 5, z: -12, color: '#14b8a6', s: 1.25, solid: true, in: { filtered: 1, power: 1 }, out: { supply: 2 }, cd: 2.4, equip: 'chlor', score: 13, reqResearch: 'chlorine' },
      { key: 'bottling', name: '瓶装水线', model: 'counter', x: 11, z: -5, color: '#22d3ee', s: 1.3, solid: true, in: { filtered: 1, bottle: 1 }, out: { bottled: 2 }, cd: 2.6, equip: 'bottling', score: 16, reqResearch: 'bottling' },
      { key: 'industry', name: '工业纯水站', model: 'portal', x: 1, z: -15, color: '#818cf8', s: 1.25, solid: true, in: { supply: 2, cart: 1 }, out: { pure: 2 }, cd: 3.0, equip: 'industry', score: 24, reqResearch: 'industrial' }
    ],
    equipList: [
      { key: 'intake', name: '取水泵机组', ico: '⚙️', cost: 160, max: 4 },
      { key: 'filter', name: '砂滤池', ico: '🧽', cost: 185, max: 4 },
      { key: 'chlor', name: '消毒加药间', ico: '🧪', cost: 225, max: 4 },
      { key: 'bottling', name: '瓶装水线', ico: '🍶', cost: 265, max: 4 },
      { key: 'industry', name: '工业纯水站', ico: '🏭', cost: 310, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'smartpump', name: '智慧泵房', ico: '📡', cost: 420, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'chlorine', name: '加氯消毒', ico: '🧪', cost: 600, desc: '解锁消毒加压，过滤净水售价 ×1.2', req: 'smartpump', price: { filtered: 1.2 } },
      { key: 'bottling', name: '瓶装水线', ico: '🍶', cost: 800, desc: '解锁瓶装水线，市政供水售价 ×1.25', req: 'chlorine', price: { supply: 1.25 } },
      { key: 'industrial', name: '工业纯水协议', ico: '🏭', cost: 1020, desc: '解锁工业纯水站，瓶装饮用水售价 ×1.3', req: 'bottling', price: { bottled: 1.3 } },
      { key: 'cert', name: '国家水质认证', ico: '🏅', cost: 1360, desc: '全工序产出 +22%', req: 'industrial', yield: 0.22 }
    ],
    quota: { base: 260, grow: 66, bonus: 115, boss: 540 },
    maxWorkers: 3, hireCost: 270, workerWage: 44,
    spoilRes: 'pure', hazards: 2, hazardColor: '#38bdf8',
    decorCount: 16, decorModels: ['barrel', 'crate', 'lamp', 'bin'],
    decorColors: ['#3a6b7a', '#4a90a4', '#38bdf8', '#2b7a5a'],
    bonusModel: 'coin', bonusRes: 'filtered',
    phases: [
      { p: 1, day: 1, name: '社区水站' },
      { p: 2, day: 4, name: '规范水厂' },
      { p: 3, day: 8, name: '深度处理厂', research: 'bottling', desc: '瓶装水线投产' },
      { p: 4, day: 11, name: '城市供水枢纽', research: 'cert', desc: '国家水质认证' }
    ],
    events: [
      { text: '夏季用水高峰，市政供水售价 +35%', priceMul: { supply: 1.35 } },
      { text: '政府水务补贴到账 +¥180', cash: 180 },
      { text: '原水浊度飙升，全员疲劳 +18', fatigue: 18 },
      { text: '瓶装水团购爆单，瓶装饮用水溢价 +40%', priceMul: { bottled: 1.4 } },
      { text: '工业园区签约预付款 +¥120', cash: 120 },
      { text: '管网抢修支出 −¥130', cash: -130 }
    ],
    achievements: [
      { key: 'first', name: '第一滴净水', ico: '💧', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '供水能手', ico: '🚰', desc: '累计出货 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '技术全开', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '班组满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '水质标杆', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'brand', name: '城市供水枢纽', ico: '🏭', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '总枢纽验收', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
