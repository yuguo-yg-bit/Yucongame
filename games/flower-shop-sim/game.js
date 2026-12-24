(function () {
  'use strict';
  /* 花店大亨 3D —— 真 WebGL 第二视角深度经营：醒花→扎束→礼盒→花艺课→婚礼花艺产业链 */
  window.__TYCOON = new Tycoon3D({
    id: 'flower-shop-sim',
    title: '花店大亨 3D',
    seed: 8451,
    world: {
      mode: 'third', ground: '#243329', playerColor: '#f472b6',
      size: 20, start: [0, 16], startYaw: 0, speed: 5.4, camDist: 6.4, camHeight: 3.6,
      fogStart: 30, fogEnd: 88
    },
    sim: { days: 12, dayLength: 70, cash: 1900, rent: 125, rep: 50 },
    res: [
      { key: 'rose', name: '玫瑰', ico: '🌹', base: 9 },
      { key: 'lily', name: '百合', ico: '🌼', base: 12 },
      { key: 'wrap', name: '包装纸', ico: '📦', base: 6 },
      { key: 'leaf', name: '配叶', ico: '🌿', base: 7 },
      { key: 'bloom', name: '新鲜花材', ico: '💮', base: 0, buy: false },
      { key: 'bouquet', name: '鲜花花束', ico: '💐', base: 54, sell: true },
      { key: 'giftbox', name: '鲜花礼盒', ico: '🎁', base: 116, sell: true },
      { key: 'class', name: '花艺课程', ico: '🎀', base: 186, sell: true },
      { key: 'arch', name: '婚礼花艺', ico: '💒', base: 268, sell: true }
    ],
    startInv: { rose: 10, lily: 6, wrap: 8, leaf: 8 },
    stations: [
      { key: 'wake', name: '醒花调理台', model: 'table', x: -9, z: -9, color: '#34d399', s: 1.25, solid: true, in: { rose: 1, leaf: 1 }, out: { bloom: 2 }, cd: 1.9, equip: 'wake', score: 6 },
      { key: 'bouquet', name: '扎花束台', model: 'counter', x: -2, z: -12, color: '#f472b6', s: 1.25, solid: true, in: { bloom: 2, wrap: 1 }, out: { bouquet: 2 }, cd: 2.2, equip: 'bouquet', score: 9 },
      { key: 'gift', name: '礼盒包装台', model: 'shelf', x: 5, z: -12, color: '#f59e0b', s: 1.25, solid: true, in: { bouquet: 2, wrap: 1, lily: 1 }, out: { giftbox: 2 }, cd: 2.4, equip: 'gift', score: 13 },
      { key: 'class', name: '花艺教室', model: 'chair', x: 11, z: -6, color: '#c084fc', s: 1.25, solid: true, in: { bouquet: 2, giftbox: 1 }, out: { class: 2 }, cd: 2.8, equip: 'class', score: 18, reqResearch: 'class' },
      { key: 'wedding', name: '婚礼花艺台', model: 'ring', x: 1, z: -15, color: '#fb7185', s: 1.15, solid: true, in: { giftbox: 2, lily: 2, leaf: 2 }, out: { arch: 2 }, cd: 3.0, equip: 'arch', score: 25, reqResearch: 'wedding' }
    ],
    equipList: [
      { key: 'wake', name: '醒花调理台', ico: '💧', cost: 140, max: 4 },
      { key: 'bouquet', name: '扎花束台', ico: '💐', cost: 170, max: 4 },
      { key: 'gift', name: '礼盒包装台', ico: '🎁', cost: 205, max: 4 },
      { key: 'class', name: '花艺教室', ico: '🎀', cost: 240, max: 4 },
      { key: 'arch', name: '婚礼花艺台', ico: '💒', cost: 275, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'member', name: '会员储值体系', ico: '💳', cost: 380, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'class', name: '花艺课堂开课', ico: '🎀', cost: 560, desc: '解锁花艺教室，鲜花礼盒售价 ×1.2', req: 'member', price: { giftbox: 1.2 } },
      { key: 'wedding', name: '婚礼花艺定制', ico: '💒', cost: 800, desc: '解锁婚礼花艺台，花艺课程售价 ×1.25', req: 'class', price: { class: 1.25 } },
      { key: 'cold', name: '冷链保鲜系统', ico: '❄️', cost: 1020, desc: '鲜花花束售价 ×1.3', req: 'wedding', price: { bouquet: 1.3 } },
      { key: 'brand', name: '城市花艺品牌', ico: '🏅', cost: 1360, desc: '全工序产出 +22%', req: 'cold', yield: 0.22 }
    ],
    quota: { base: 220, grow: 58, bonus: 100, boss: 480 },
    maxWorkers: 3, hireCost: 230, workerWage: 38,
    spoilRes: 'giftbox', hazards: 2, hazardColor: '#fb7185',
    decorCount: 16, decorModels: ['tree', 'crate', 'barrel', 'lamp'],
    decorColors: ['#34d399', '#f472b6', '#fbbf24', '#a78bfa'],
    bonusModel: 'coin', bonusRes: 'rose',
    phases: [
      { p: 1, day: 1, name: '街角小花店' },
      { p: 2, day: 4, name: '社区花艺工作室' },
      { p: 3, day: 8, name: '婚礼花艺定制馆', research: 'wedding' },
      { p: 4, day: 11, name: '城市花艺品牌', research: 'brand', desc: '情人节大单筹备' }
    ],
    events: [
      { text: '情人节将至，鲜花花束售价 +40%', priceMul: { bouquet: 1.4 } },
      { text: '母亲节订单潮，鲜花礼盒售价 +35%', priceMul: { giftbox: 1.35 } },
      { text: '花市大集到货，玫瑰进价下调', priceMul: { rose: 0.85 } },
      { text: '暴雨天冷链中断，全员疲劳 +18', fatigue: 18 },
      { text: '老顾客团购到账 +¥160', cash: 160 },
      { text: '婚礼旺季，婚礼花艺售价 +35%', priceMul: { arch: 1.35 } }
    ],
    achievements: [
      { key: 'first', name: '第一束花', ico: '💐', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '街角花匠', ico: '💰', desc: '累计交付 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 750', ico: '🤑', desc: '单日营收 ≥750', test: function (s) { return s.maxDayRev >= 750; } },
      { key: 'tech', name: '花艺全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '花艺团队', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑花店', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'brand', name: '城市品牌', ico: '🏅', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '情人节大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
