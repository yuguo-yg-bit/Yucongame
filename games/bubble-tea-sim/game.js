(function () {
  'use strict';
  /* 奶茶店大亨 3D —— 真 WebGL 第一视角深度经营：茶叶→茶底→经典/鲜果→派对桶→联名礼盒产业链 */
  window.__TYCOON = new Tycoon3D({
    id: 'bubble-tea-sim',
    title: '奶茶店大亨 3D',
    seed: 3089,
    world: {
      mode: 'first', ground: '#2b1e2e', playerColor: '#f472b6',
      size: 20, start: [0, 16], startYaw: 0, speed: 5.2, jump: false,
      fogStart: 30, fogEnd: 88
    },
    sim: { days: 12, dayLength: 68, cash: 2400, rent: 160, rep: 50 },
    res: [
      { key: 'tea', name: '茶叶', ico: '🍃', base: 12 },
      { key: 'milk', name: '鲜奶', ico: '🥛', base: 10 },
      { key: 'sugar', name: '果糖', ico: '🍬', base: 6 },
      { key: 'pearl', name: '珍珠', ico: '⚫', base: 9 },
      { key: 'fruit', name: '鲜果', ico: '🍓', base: 15 },
      { key: 'cup', name: '杯材包', ico: '🥤', base: 7 },
      { key: 'base', name: '茶底', ico: '🫖', base: 0, buy: false },
      { key: 'classic', name: '经典奶茶', ico: '🧋', base: 48, sell: true },
      { key: 'fruitea', name: '鲜果茶', ico: '🍹', base: 78, sell: true },
      { key: 'party', name: '派对桶', ico: '🎉', base: 128, sell: true },
      { key: 'giftbox', name: '联名礼盒', ico: '🎁', base: 225, sell: true }
    ],
    startInv: { tea: 8, milk: 7, sugar: 6, pearl: 6, fruit: 5, cup: 8 },
    stations: [
      { key: 'brew', name: '煮茶台', model: 'counter', x: -9, z: -9, color: '#f472b6', s: 1.25, solid: true, in: { tea: 1, sugar: 1 }, out: { base: 2 }, cd: 1.9, equip: 'brew', score: 7 },
      { key: 'mix', name: '调饮吧台', model: 'cashier', x: -2, z: -12, color: '#fde68a', s: 1.25, solid: true, in: { base: 2, milk: 1, cup: 1 }, out: { classic: 2 }, cd: 2.1, equip: 'mix', score: 10 },
      { key: 'fruitbar', name: '鲜果站', model: 'shelf', x: 5, z: -12, color: '#fb7185', s: 1.25, solid: true, in: { base: 2, fruit: 1, cup: 1 }, out: { fruitea: 2 }, cd: 2.4, equip: 'fruitbar', score: 14, reqResearch: 'fresh' },
      { key: 'topping', name: '加料封口机', model: 'machine', x: 11, z: -5, color: '#c084fc', s: 1.25, solid: true, in: { classic: 1, pearl: 2, cup: 1 }, out: { party: 2 }, cd: 2.7, equip: 'topping', score: 18, reqResearch: 'topping' },
      { key: 'brand', name: '联名礼盒台', model: 'portal', x: 1, z: -15, color: '#38bdf8', s: 1.25, solid: true, in: { fruitea: 1, party: 1, pearl: 1 }, out: { giftbox: 2 }, cd: 3.0, equip: 'brand', score: 24, reqResearch: 'collab' }
    ],
    equipList: [
      { key: 'brew', name: '煮茶台', ico: '🫖', cost: 155, max: 4 },
      { key: 'mix', name: '调饮吧台', ico: '🧋', cost: 185, max: 4 },
      { key: 'fruitbar', name: '鲜果站', ico: '🍓', cost: 220, max: 4 },
      { key: 'topping', name: '加料封口机', ico: '⚫', cost: 265, max: 4 },
      { key: 'brand', name: '联名礼盒台', ico: '🎁', cost: 305, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'recipe', name: '秘制茶底', ico: '🫖', cost: 420, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'fresh', name: '鲜果直采', ico: '🍓', cost: 620, desc: '解锁鲜果站，鲜果茶售价 ×1.2', req: 'recipe', price: { fruitea: 1.2 } },
      { key: 'topping', name: '黑糖珍珠工坊', ico: '⚫', cost: 820, desc: '解锁加料封口机，经典奶茶售价 ×1.25', req: 'fresh', price: { classic: 1.25 } },
      { key: 'collab', name: '城市联名权', ico: '🎁', cost: 1050, desc: '解锁联名礼盒台，派对桶售价 ×1.3', req: 'topping', price: { party: 1.3 } },
      { key: 'landmark', name: '茶饮标杆', ico: '🏅', cost: 1380, desc: '全工序产出 +22%', req: 'collab', yield: 0.22 }
    ],
    quota: { base: 250, grow: 64, bonus: 110, boss: 520 },
    maxWorkers: 3, hireCost: 255, workerWage: 42,
    spoilRes: 'giftbox', hazards: 2, hazardColor: '#f472b6',
    decorCount: 16, decorModels: ['chair', 'lamp', 'shelf', 'crate'],
    decorColors: ['#f472b6', '#fde68a', '#fb7185', '#c084fc'],
    bonusModel: 'coin', bonusRes: 'tea',
    phases: [
      { p: 1, day: 1, name: '街角奶茶铺' },
      { p: 2, day: 4, name: '人气茶饮店' },
      { p: 3, day: 8, name: '鲜果茶饮 LAB', research: 'topping' },
      { p: 4, day: 11, name: '城市茶饮标杆', research: 'landmark', desc: '音乐节万杯筹备' }
    ],
    events: [
      { text: '网红探店打卡，经典奶茶溢价 +35%', priceMul: { classic: 1.35 } },
      { text: '夏日高温持续，鲜果行情走高', priceMul: { fruit: 1.2 } },
      { text: '鲜果到港降价，联名礼盒售价 +30%', priceMul: { giftbox: 1.3 } },
      { text: '黑糖珍珠爆火，派对桶溢价 +35%', priceMul: { party: 1.35 } },
      { text: '老客团购预付到账 +¥180', cash: 180 },
      { text: '制冰机通宵运转，全员疲劳 +18', fatigue: 18 }
    ],
    achievements: [
      { key: 'first', name: '第一杯茶', ico: '🧋', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'served', name: '排队名店', ico: '🍹', desc: '累计交付 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 850', ico: '💰', desc: '单日营收 ≥850', test: function (s) { return s.maxDayRev >= 850; } },
      { key: 'tech', name: '配方全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '店员满编', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '人气爆棚', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'landmark', name: '茶饮标杆', ico: '🏅', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '音乐节万杯', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
