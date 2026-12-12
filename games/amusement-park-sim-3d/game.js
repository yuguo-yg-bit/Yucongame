(function () {
  'use strict';
  /* 游乐园大亨 3D · 欢乐帝国 —— 游客流 + 二次消费 + 节假日行情博弈 */
  new Tycoon3D({
    id: 'amusement-park-sim-3d',
    title: '游乐园大亨 3D',
    seed: 5151,
    world: { mode: 'third', ground: '#274532', playerColor: '#f4c95d', size: 22, start: [0, 12], camDist: 6.2, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 1700, rent: 100, rep: 50 },

    res: [
      { key: 'guest',    name: '游客团',   ico: '🎟️', base: 8 },
      { key: 'supply',   name: '运营物资', ico: '🧰', base: 5 },
      { key: 'fun',      name: '欢乐值',   ico: '🎡', base: 0, buy: false },
      { key: 'meal',     name: '园内餐饮', ico: '🍔', base: 26, sell: true },
      { key: 'souvenir', name: '纪念品',   ico: '🧸', base: 40, sell: true },
      { key: 'vip',      name: '尊享套票', ico: '👑', base: 80, sell: true }
    ],
    startInv: { guest: 10, supply: 8 },

    stations: [
      { key: 'wheel', name: '摩天轮',   model: 'wheel',    x: -9, z: 5,   color: '#a3e635', s: 1.3,  in: { guest: 2 },         out: { fun: 2 },      cd: 2.6, equip: 'wheel', score: 7 },
      { key: 'slide', name: '极速滑梯', model: 'slide',    x: 9,  z: 5,   color: '#e07a5f', s: 1.3,  in: { guest: 2 },         out: { fun: 2 },      cd: 2.2, equip: 'slide', score: 7 },
      { key: 'food',  name: '美食广场', model: 'counter',  x: 0,  z: -4,  color: '#2f6a4a', s: 1.2,  in: { guest: 1, supply: 1 }, out: { meal: 2 },  cd: 2.4, equip: 'food', score: 8 },
      { key: 'shop',  name: '纪念品店', model: 'shelf',    x: -9, z: -11, color: '#3b82f6', s: 1.25, in: { fun: 2, supply: 1 }, out: { souvenir: 2 }, cd: 2.6, equip: 'shop', score: 10 },
      { key: 'vip',   name: '尊享通道', model: 'sign',     x: 8,  z: 13.5, color: '#be123c', s: 1.3, in: { fun: 2, guest: 1 }, out: { vip: 1 },     cd: 3.0, equip: 'vip', score: 13, reqResearch: 'vipclub' },
      { key: 'parade', name: '巡游表演', model: 'flag',    x: 8,  z: -11, color: '#f4c95d', s: 1.35, in: { fun: 2 },          out: { souvenir: 2 }, cd: 2.8, equip: 'parade', score: 11, reqResearch: 'parade' }
    ],

    equipList: [
      { key: 'wheel',  name: '摩天轮',   ico: '🎡', cost: 180, max: 4 },
      { key: 'slide',  name: '极速滑梯', ico: '🛝', cost: 150, max: 4 },
      { key: 'food',   name: '美食广场', ico: '🍔', cost: 140, max: 4 },
      { key: 'shop',   name: '纪念品店', ico: '🧸', cost: 200, max: 4 },
      { key: 'vip',    name: '尊享通道', ico: '👑', cost: 260, max: 4 },
      { key: 'parade', name: '巡游表演', ico: '🎏', cost: 240, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'vipclub', name: '尊享会员', ico: '👑', cost: 500,  desc: '解锁尊享套票' },
      { key: 'parade',  name: '巡游演艺', ico: '🎏', cost: 650,  desc: '解锁巡游表演' },
      { key: 'dispatch', name: '智能调度', ico: '🤖', cost: 800,  yield: 0.15 },
      { key: 'chain',   name: '连锁品牌', ico: '🏢', cost: 1200, price: { meal: 1.25, souvenir: 1.25, vip: 1.25 }, req: 'vipclub' }
    ],

    quota: { base: 190, grow: 58, bonus: 95, boss: 450 },
    maxWorkers: 3, hireCost: 220, workerWage: 30,
    spoilRes: 'souvenir', hazards: 4, hazardColor: '#a3e635',
    decorCount: 16, decorModels: ['tree', 'lamp', 'balloon', 'fence'], decorColors: ['#1f7a43', '#f4c95d', '#db2777', '#c69a5c'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '小游园' },
      { p: 2, day: 4,  name: '社区乐园' },
      { p: 3, day: 8,  name: '主题公园', research: 'vipclub', desc: '尊享会员体系上线' },
      { p: 4, day: 11, name: '欢乐帝国', research: 'chain', desc: '连锁品牌成型' }
    ],

    events: [
      { text: '节假日客流爆满！园内消费走高', priceMul: { meal: 1.3, souvenir: 1.3, vip: 1.2 } },
      { text: '网红打卡刷屏，纪念品热卖', priceMul: { souvenir: 1.45 } },
      { text: '暴雨闭园半天，员工疲劳 +18', fatigue: 18 },
      { text: '文旅补贴到账 +¥140', cash: 140 },
      { text: '设施年检支出 −¥120', cash: -120 },
      { text: '隔壁游乐场停业，今日客流翻倍', priceMul: { meal: 1.25, souvenir: 1.25, vip: 1.3 } }
    ],

    achievements: [
      { key: 'first',  name: '开园大吉', ico: '🎡', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '人气乐园', ico: '📤', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破550', ico: '💰', desc: '单日营收 ≥550', test: function (s) { return s.maxDayRev >= 550; } },
      { key: 'tech',   name: '娱乐全开', ico: '🤖', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '欢乐帝国', ico: '🏰', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '黄金周大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
