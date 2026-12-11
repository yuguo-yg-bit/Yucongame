(function () {
  'use strict';
  /* 巧克力工厂大亨 3D · 可可帝国 —— 真实生产链 + 行情博弈 + 成长解锁 */
  new Tycoon3D({
    id: 'chocolate-factory-3d',
    title: '巧克力工厂大亨 3D',
    seed: 4242,
    world: { mode: 'third', ground: '#3b2b22', playerColor: '#ffd9a8', size: 20, start: [0, 15], camDist: 6.6, fogStart: 30, fogEnd: 90 },
    sim: { days: 12, dayLength: 70, cash: 1500, rent: 120, rep: 50 },

    // 资源：原料(买) → 中间品 → 成品(卖)
    res: [
      { key: 'cocoa', name: '可可豆', ico: '🫘', base: 8 },
      { key: 'sugar', name: '糖',     ico: '🍬', base: 4 },
      { key: 'milk',  name: '牛奶',   ico: '🥛', base: 6 },
      { key: 'nibs',  name: '可可碎', ico: '🟤', base: 0, buy: false },
      { key: 'paste', name: '可可浆', ico: '🍥', base: 0, buy: false },
      { key: 'bar',   name: '巧克力块', ico: '🍫', base: 26, sell: true },
      { key: 'gift',  name: '礼盒巧克力', ico: '🎁', base: 68, sell: true }
    ],
    startInv: { cocoa: 6, sugar: 4, milk: 3 },

    // 工位 = 生产链节点（走过去按 E 加工）
    stations: [
      { key: 'roast',  name: '烘焙炉',   model: 'oven',    x: -7, z: -7, color: '#a16207', s: 1.25, in: { cocoa: 2 },             out: { nibs: 2 },  cd: 2.4, equip: 'roast',  score: 6 },
      { key: 'grind',  name: '研磨机',   model: 'machine', x:  0, z: -9, color: '#78716c', s: 1.3,  in: { nibs: 2, sugar: 1 },    out: { paste: 2 }, cd: 2.2, equip: 'grind',  score: 7 },
      { key: 'refine', name: '精炼机',   model: 'machine', x:  7, z: -7, color: '#b45309', s: 1.3,  in: { paste: 2, milk: 1 },    out: { bar: 2 },   cd: 2.6, equip: 'refine', score: 9 },
      { key: 'pack',   name: '包装台',   model: 'counter', x: -8, z:  2, color: '#be123c', s: 1.2,  in: { bar: 2 },              out: { gift: 1 },  cd: 2.2, equip: 'pack',   score: 8, reqResearch: 'giftbox' }
    ],

    equipList: [
      { key: 'roast',  name: '烘焙炉',  ico: '🔥', cost: 120, max: 4 },
      { key: 'grind',  name: '研磨机',  ico: '⚙️', cost: 160, max: 4 },
      { key: 'refine', name: '精炼机',  ico: '🥣', cost: 220, max: 4 },
      { key: 'pack',   name: '包装台',  ico: '🎀', cost: 180, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'giftbox',    name: '礼盒工艺', ico: '🎁', cost: 500,  desc: '解锁包装工位' },
      { key: 'conching',   name: '精研工艺', ico: '✨', cost: 700,  yield: 0.15 },
      { key: 'branding',   name: '品牌营销', ico: '📣', cost: 900,  price: { bar: 1.25, gift: 1.25 }, req: 'conching' },
      { key: 'automation', name: '自动化产线', ico: '🤖', cost: 1300, yield: 0.25, req: 'branding' }
    ],

    quota: { base: 180, grow: 55, bonus: 90, boss: 400 },
    maxWorkers: 3, hireCost: 240, workerWage: 35,
    spoilRes: 'bar', hazards: 3, hazardColor: '#cbd5e1',
    decorCount: 18, decorModels: ['tree', 'barrel', 'lamp', 'crate'], decorColors: ['#1f7a43', '#8a6236', '#f4c95d', '#a16207'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '手工作坊' },
      { p: 2, day: 4,  name: '标准车间' },
      { p: 3, day: 8,  name: '精品工坊', research: 'giftbox', desc: '礼盒产线投产' },
      { p: 4, day: 11, name: '可可帝国', research: 'automation', desc: '全自动化生产' }
    ],

    events: [
      { text: '节日订单暴增！今日巧克力售价走高', priceMul: { bar: 1.3, gift: 1.3 } },
      { text: '供应商让利促销，现金 +¥150', cash: 150 },
      { text: '锅炉过热，全员疲劳 +20', fatigue: 20 },
      { text: '网红探店直播，礼盒热卖售价 +40%', priceMul: { gift: 1.4 } },
      { text: '质检抽检通过，品牌现金奖励 +¥100', cash: 100 },
      { text: '设备小故障，维修支出 −¥120', cash: -120 }
    ],

    achievements: [
      { key: 'first',  name: '首批生产', ico: '🍫', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '出货达人', ico: '📤', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破500', ico: '💰', desc: '单日营收 ≥500', test: function (s) { return s.maxDayRev >= 500; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '可可帝国', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
