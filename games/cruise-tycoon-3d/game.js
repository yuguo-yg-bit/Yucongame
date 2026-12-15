(function () {
  'use strict';
  /* 邮轮大亨 3D · 海上王国 —— 登船客房餐饮娱乐港口航线产业链 + 尊享环球首航终局大单 */
  new Tycoon3D({
    id: 'cruise-tycoon-3d',
    title: '邮轮大亨 3D',
    seed: 6202,
    world: { mode: 'third', ground: '#1f4e63', playerColor: '#67e8f9', size: 22, start: [0, 14], camDist: 6.6, fogStart: 32, fogEnd: 96 },
    sim: { days: 12, dayLength: 62, cash: 2400, rent: 180, rep: 50 },

    res: [
      { key: 'tourist', name: '游客',     ico: '🧳', base: 12 },
      { key: 'supply',  name: '客房用品', ico: '🛏️', base: 9 },
      { key: 'food',    name: '餐饮食材', ico: '🍽️', base: 10 },
      { key: 'fun',     name: '娱乐物资', ico: '🎪', base: 11 },
      { key: 'fuel',    name: '燃油',     ico: '⛽', base: 8 },
      { key: 'booking', name: '登船登记', ico: '🎫', base: 0, buy: false },
      { key: 'room',    name: '客房服务', ico: '🛏️', base: 0, buy: false },
      { key: 'dining',  name: '美食餐饮', ico: '🍲', base: 0, buy: false },
      { key: 'show',    name: '甲板娱乐', ico: '🎭', base: 0, buy: false },
      { key: 'tour',    name: '港口观光', ico: '🏝️', base: 0, buy: false },
      { key: 'voyage',  name: '航线收益', ico: '🚢', base: 52, sell: true },
      { key: 'vip',     name: '尊享套餐', ico: '💎', base: 74, sell: true },
      { key: 'around',  name: '环球首航', ico: '🌍', base: 112, sell: true }
    ],
    startInv: { tourist: 10, supply: 10, food: 10, fun: 8, fuel: 8 },

    stations: [
      { key: 'checkin', name: '登船接待', model: 'cashier', x: -8, z: -6,  color: '#0e7490', s: 1.15, in: { tourist: 2 },            out: { booking: 2 },             cd: 2.0, equip: 'checkin', score: 6 },
      { key: 'room',    name: '客房服务', model: 'bed',     x: -4, z: -9,  color: '#38bdf8', s: 1.15, in: { booking: 1, supply: 2 },  out: { room: 2 },                cd: 2.2, equip: 'room',    score: 8 },
      { key: 'dining',  name: '餐厅运营', model: 'oven',    x: 0,  z: -10, color: '#f59e0b', s: 1.15, in: { room: 1, food: 2 },      out: { dining: 2 },              cd: 2.4, equip: 'dining',  score: 9 },
      { key: 'deck',    name: '甲板娱乐', model: 'wheel',   x: 4,  z: -9,  color: '#a855f7', s: 1.2,  in: { dining: 1, fun: 2 },     out: { show: 2 },                cd: 2.4, equip: 'deck',    score: 10 },
      { key: 'port',    name: '港口对接', model: 'sign',    x: 8,  z: -6,  color: '#22d3ee', s: 1.2,  in: { show: 1, fuel: 2 },      out: { tour: 2, vip: 1 },        cd: 2.6, equip: 'port',    score: 12 },
      { key: 'globe',   name: '环球航线', model: 'building', x: 0, z: -2,  color: '#f472b6', s: 1.3,  in: { tour: 2, vip: 1 },       out: { around: 2 },              cd: 3.0, equip: 'globe',   score: 16, reqResearch: 'world' }
    ],

    equipList: [
      { key: 'checkin', name: '登船接待', ico: '🎫', cost: 120, max: 4 },
      { key: 'room',    name: '客房服务', ico: '🛏️', cost: 140, max: 4 },
      { key: 'dining',  name: '餐厅运营', ico: '🍲', cost: 150, max: 4 },
      { key: 'deck',    name: '甲板娱乐', ico: '🎭', cost: 170, max: 4 },
      { key: 'port',    name: '港口对接', ico: '🏝️', cost: 190, max: 4 },
      { key: 'globe',   name: '环球航线', ico: '🌍', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'dutyfree', name: '免税商店', ico: '🛍️', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'water',    name: '水上乐园', ico: '🌊', cost: 620,  desc: '尊享套餐产量 +20%', yield: 0.20 },
      { key: 'michelin', name: '米其林餐厅', ico: '⭐', cost: 820, desc: '尊享套餐售价 ×1.25', price: { vip: 1.25 } },
      { key: 'world',    name: '环球航线', ico: '🌍', cost: 1180, desc: '解锁环球航线台与首航大单', price: { around: 1.3 } }
    ],

    quota: { base: 215, grow: 58, bonus: 95, boss: 470 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'around', hazards: 5, hazardColor: '#f87171',
    decorCount: 18, decorModels: ['barrel', 'crate', 'lamp', 'chair', 'flag'], decorColors: ['#0e7490', '#38bdf8', '#f4c95d', '#22d3ee'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '近海渡轮' },
      { p: 2, day: 4,  name: '海滨游轮', research: 'dutyfree', desc: '免税商店开业' },
      { p: 3, day: 8,  name: '度假邮轮', research: 'water', desc: '水上乐园开放' },
      { p: 4, day: 11, name: '远洋邮轮', research: 'world', desc: '环球航线启航' }
    ],

    events: [
      { text: '邮轮旺季！航线与尊享套餐走俏', priceMul: { voyage: 1.35, vip: 1.3 } },
      { text: '名人包船，尊享套餐一票难求', priceMul: { vip: 1.45 } },
      { text: '海上风浪大作，疲劳 +20', fatigue: 20 },
      { text: '燃油补贴到账 +¥150', cash: 150 },
      { text: '港口停泊费上涨 −¥130', cash: -130 },
      { text: '环球旅行热，环球首航溢价', priceMul: { around: 1.4, voyage: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '扬帆起航', ico: '🚢', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '售票达人', ico: '🎫', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发展满', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '船员满员', ico: '👥', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '远洋邮轮', ico: '🌊', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '环球首航', ico: '🌍', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
