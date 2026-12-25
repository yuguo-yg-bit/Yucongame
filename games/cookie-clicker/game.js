(function () {
  'use strict';
  /* 烘焙工坊帝国 3D —— 真 WebGL 第一视角深度经营：面粉→面团→曲奇/蛋糕胚→奶油挞→帝国礼盒产业链 */
  window.__TYCOON = new Tycoon3D({
    id: 'cookie-clicker',
    title: '烘焙工坊帝国 3D',
    seed: 9182,
    world: {
      mode: 'first', ground: '#2e2118', playerColor: '#fbbf24',
      size: 20, start: [0, 16], startYaw: 0, speed: 5.2, jump: false,
      fogStart: 30, fogEnd: 88
    },
    sim: { days: 12, dayLength: 70, cash: 2400, rent: 160, rep: 50 },
    res: [
      { key: 'flour', name: '面粉', ico: '🌾', base: 9 },
      { key: 'butter', name: '黄油', ico: '🧈', base: 15 },
      { key: 'sugar', name: '细糖', ico: '🍬', base: 7 },
      { key: 'egg', name: '鲜蛋', ico: '🥚', base: 11 },
      { key: 'cream', name: '淡奶油', ico: '🥛', base: 17 },
      { key: 'cocoa', name: '可可粉', ico: '🍫', base: 19 },
      { key: 'dough', name: '面团', ico: '🍘', base: 0, buy: false },
      { key: 'cake', name: '蛋糕胚', ico: '🎂', base: 0, buy: false },
      { key: 'cookie', name: '手工曲奇', ico: '🍪', base: 45, sell: true },
      { key: 'tart', name: '奶油挞', ico: '🧁', base: 92, sell: true },
      { key: 'giftbox', name: '帝国礼盒', ico: '🎁', base: 260, sell: true }
    ],
    startInv: { flour: 10, butter: 7, sugar: 8, egg: 6, cream: 4, cocoa: 3 },
    stations: [
      { key: 'knead', name: '和面台', model: 'counter', x: -9, z: -9, color: '#fbbf24', s: 1.25, solid: true, in: { flour: 2, butter: 1, egg: 1 }, out: { dough: 2 }, cd: 1.9, equip: 'knead', score: 7 },
      { key: 'cookie', name: '曲奇烤线', model: 'oven', x: -2, z: -12, color: '#f59e0b', s: 1.25, solid: true, in: { dough: 1, sugar: 1, butter: 1 }, out: { cookie: 2 }, cd: 2.1, equip: 'cookie', score: 10 },
      { key: 'cake', name: '石窑蛋糕炉', model: 'machine', x: 5, z: -12, color: '#fb923c', s: 1.25, solid: true, in: { dough: 2, sugar: 1, egg: 1 }, out: { cake: 2 }, cd: 2.4, equip: 'cake', score: 13 },
      { key: 'decor', name: '裱花工坊', model: 'shelf', x: 11, z: -5, color: '#f472b6', s: 1.25, solid: true, in: { cake: 2, cream: 1 }, out: { tart: 2 }, cd: 2.6, equip: 'decor', score: 17, reqResearch: 'cream' },
      { key: 'gift', name: '帝国礼盒台', model: 'portal', x: 1, z: -15, color: '#c084fc', s: 1.25, solid: true, in: { tart: 1, cookie: 2, cocoa: 1 }, out: { giftbox: 2 }, cd: 3.0, equip: 'gift', score: 24, reqResearch: 'brand' }
    ],
    equipList: [
      { key: 'knead', name: '和面台', ico: '🍘', cost: 155, max: 4 },
      { key: 'cookie', name: '曲奇烤线', ico: '🍪', cost: 185, max: 4 },
      { key: 'cake', name: '石窑蛋糕炉', ico: '🎂', cost: 225, max: 4 },
      { key: 'decor', name: '裱花工坊', ico: '🧁', cost: 265, max: 4 },
      { key: 'gift', name: '帝国礼盒台', ico: '🎁', cost: 310, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'sour', name: '老面发酵', ico: '🍘', cost: 430, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'cream', name: '动物奶油工艺', ico: '🧁', cost: 630, desc: '解锁裱花工坊，奶油挞售价 ×1.2', req: 'sour', price: { tart: 1.2 } },
      { key: 'brand', name: '城市甜品品牌', ico: '🎁', cost: 840, desc: '解锁帝国礼盒台，手工曲奇售价 ×1.25', req: 'cream', price: { cookie: 1.25 } },
      { key: 'festival', name: '甜品节参展权', ico: '🎪', cost: 1060, desc: '帝国礼盒售价 ×1.3', req: 'brand', price: { giftbox: 1.3 } },
      { key: 'empire', name: '烘焙帝国认证', ico: '🏅', cost: 1400, desc: '全工序产出 +22%', req: 'festival', yield: 0.22 }
    ],
    quota: { base: 250, grow: 64, bonus: 110, boss: 520 },
    maxWorkers: 3, hireCost: 260, workerWage: 42,
    spoilRes: 'giftbox', hazards: 2, hazardColor: '#fbbf24',
    decorCount: 16, decorModels: ['shelf', 'chair', 'lamp', 'crate'],
    decorColors: ['#fbbf24', '#f59e0b', '#f472b6', '#c084fc'],
    bonusModel: 'coin', bonusRes: 'flour',
    phases: [
      { p: 1, day: 1, name: '老街烘焙坊' },
      { p: 2, day: 4, name: '人气手作工坊' },
      { p: 3, day: 8, name: '甜品品牌店', research: 'brand' },
      { p: 4, day: 11, name: '城市烘焙帝国', research: 'empire', desc: '甜品节供餐筹备' }
    ],
    events: [
      { text: '美食博主探店，手工曲奇溢价 +35%', priceMul: { cookie: 1.35 } },
      { text: '牧场黄油减产，黄油行情走高', priceMul: { butter: 1.2 } },
      { text: '周末亲子烘焙热，奶油挞售价 +30%', priceMul: { tart: 1.3 } },
      { text: '情人节礼盒爆单，帝国礼盒溢价 +35%', priceMul: { giftbox: 1.35 } },
      { text: '老街商户联名预付到账 +¥180', cash: 180 },
      { text: '烤炉通宵预热，全员疲劳 +18', fatigue: 18 }
    ],
    achievements: [
      { key: 'first', name: '第一炉香', ico: '🍪', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'served', name: '橱窗常满', ico: '🧁', desc: '累计交付 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 850', ico: '💰', desc: '单日营收 ≥850', test: function (s) { return s.maxDayRev >= 850; } },
      { key: 'tech', name: '配方全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '烘焙师满编', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '全城飘香', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'landmark', name: '烘焙帝国', ico: '🏅', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '甜品节供餐', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
