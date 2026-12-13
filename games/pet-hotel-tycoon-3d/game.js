(function () {
  'use strict';
  /* 宠物寄养酒店大亨 3D · 登记→餐食→洗护→陪玩→结账，寄养经营 */
  new Tycoon3D({
    id: 'pet-hotel-tycoon-3d',
    title: '宠物寄养酒店大亨 3D',
    seed: 9317,
    world: { mode: 'third', ground: '#2e4a3a', playerColor: '#fbbf24', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 2400, rent: 160, rep: 50 },
    res: [
      { key: 'book',  name: '入住登记', ico: '📋', base: 0, buy: false },
      { key: 'meal',  name: '宠物餐食', ico: '🍖', base: 0, buy: false },
      { key: 'groom', name: '洗护美容', ico: '🛁', base: 0, buy: false },
      { key: 'play',  name: '陪玩互动', ico: '🎾', base: 0, buy: false },
      { key: 'fee',   name: '寄养费用', ico: '💴', base: 34, sell: true }
    ],
    startInv: { book: 8 },
    stations: [
      { key: 'checkin',  name: '前台接待', model: 'cashier', x: -9, z: -8,  color: '#22c55e', s: 1.25, out: { book: 3 },                 cd: 2.0, equip: 'counter', score: 6 },
      { key: 'kitchen',  name: '宠物厨房', model: 'oven',    x: -3, z: -10, color: '#f97316', s: 1.3,  in: { book: 3 }, out: { meal: 3 },  cd: 2.3, equip: 'kitchen', score: 8 },
      { key: 'spa',      name: '洗护美容', model: 'sink',    x:  3, z: -9,  color: '#38bdf8', s: 1.3,  in: { meal: 3 }, out: { groom: 3 }, cd: 2.5, equip: 'spa',     score: 10 },
      { key: 'park',     name: '陪玩乐园', model: 'slide',   x:  9, z: -6,  color: '#a3e635', s: 1.3,  in: { groom: 3 }, out: { play: 3 }, cd: 2.6, equip: 'park',    score: 12 },
      { key: 'checkout', name: '结账前台', model: 'cashier', x:  9, z:  2,  color: '#facc15', s: 1.2,  in: { play: 2 }, out: { fee: 2 },   cd: 2.4, equip: 'desk',    score: 14 }
    ],
    equipList: [
      { key: 'counter', name: '接待柜台',   ico: '🛎️', cost: 150, max: 4 },
      { key: 'kitchen', name: '宠物厨房',   ico: '🍳', cost: 180, max: 4 },
      { key: 'spa',     name: '洗护美容池', ico: '🛁', cost: 220, max: 4 },
      { key: 'park',    name: '陪玩乐园',   ico: '🎾', cost: 250, max: 3 },
      { key: 'desk',    name: '结账收银台', ico: '💴', cost: 280, max: 3 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'menu',    name: '营养餐单',   ico: '🥗', cost: 440,  desc: '餐食产量提升', yield: 0.12 },
      { key: 'spaTech', name: '洗护黑科技', ico: '🧴', cost: 660,  desc: '洗护产量提升', yield: 0.18, req: 'menu' },
      { key: 'club',    name: '萌宠俱乐部', ico: '🐾', cost: 840,  desc: '陪玩产量提升', yield: 0.2, req: 'spaTech' },
      { key: 'brand',   name: '寄养品牌',   ico: '⭐', cost: 1140, desc: '寄养费用提升', price: { fee: 1.26 }, req: 'club' }
    ],
    quota: { base: 250, grow: 66, bonus: 110, boss: 540 },
    maxWorkers: 3, hireCost: 260, workerWage: 42,
    spoilRes: 'fee', hazards: 4, hazardColor: '#fb7185',
    decorCount: 16, decorModels: ['crate', 'bed', 'bin', 'chair'], decorColors: ['#166534', '#22c55e', '#f4c95d', '#fbbf24'],
    bonusModel: 'coin', bonusRes: null,
    phases: [
      { p: 1, day: 1,  name: '小寄养点' },
      { p: 2, day: 4,  name: '萌宠旅馆' },
      { p: 3, day: 8,  name: '宠物会所', research: 'club', desc: '萌宠俱乐部' },
      { p: 4, day: 11, name: '度假酒店', research: 'brand', desc: '品牌寄养店' }
    ],
    events: [
      { text: '节假日寄养高峰，寄养费用上涨', priceMul: { fee: 1.3 } },
      { text: '老客户推荐带来赞助 +¥180', cash: 180 },
      { text: '宠物扎堆，员工疲劳 +20', fatigue: 20 },
      { text: '萌宠短视频爆火，寄养费 +45%', priceMul: { fee: 1.45 } },
      { text: '长期寄养套餐收入 +¥120', cash: 120 },
      { text: '设施升级支出 −¥130', cash: -130 }
    ],
    achievements: [
      { key: 'first',  name: '开门迎客', ico: '📋', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '销售能手', ico: '💴', desc: '累计出货 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'brand',  name: '度假酒店', ico: '🏆', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '寄养帝国', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
