(function () {
  'use strict';
  /* 电影院大亨 · 光影之城 —— 洽谈排片检票放映卖品总部产业链 + 首映终局大单 */
  new Tycoon3D({
    id: 'cinema-sim', title: '电影院大亨 3D', seed: 3505,
    world: { mode: 'third', ground: '#2a2540', playerColor: '#c084fc', size: 22, start: [0, 16], camDist: 6.6, fogStart: 34, fogEnd: 96 },
    sim: { days: 30, dayLength: 66, cash: 2800, rent: 230, rep: 50 },
    res: [
      { key: 'license', name: '片源合同', ico: '📄', base: 10 },
      { key: 'film',    name: '胶卷耗材', ico: '🎞️', base: 9 },
      { key: 'snack',   name: '卖品原料', ico: '🍿', base: 7 },
      { key: 'clean',   name: '清洁物料', ico: '🧹', base: 11 },
      { key: 'ad',      name: '宣发物料', ico: '📢', base: 12 },
      { key: 'copy',    name: '新片拷贝', ico: '💿', base: 0, buy: false },
      { key: 'schedule',name: '排片表',   ico: '📅', base: 0, buy: false },
      { key: 'audience',name: '入场观众', ico: '👥', base: 0, buy: false },
      { key: 'praise',  name: '观影口碑', ico: '⭐', base: 0, buy: false },
      { key: 'combo',   name: '爆米花套餐', ico: '🍿', base: 44, sell: true },
      { key: 'vipcard', name: '会员卡',   ico: '💳', base: 68, sell: true },
      { key: 'premiere',name: '世纪首映', ico: '🏆', base: 114, sell: true }
    ],
    startInv: { license: 10, film: 8, snack: 10, clean: 6, ad: 6 },
    stations: [
      { key: 'buy',   name: '洽谈室',   model: 'sign',     x: -9,   z: -6,  color: '#4a3a7a', s: 1.15, in: { license: 2, film: 1 },         out: { copy: 2 },               cd: 2.0, equip: 'buy',    score: 6 },
      { key: 'sched', name: '排片室',   model: 'table',    x: -5.5, z: -9,  color: '#5a4a8a', s: 1.15, in: { copy: 1, ad: 2 },              out: { schedule: 2 },           cd: 2.2, equip: 'sched',  score: 8 },
      { key: 'check', name: '检票口',   model: 'cashier',  x: -2,   z: -10, color: '#6a5a9a', s: 1.2,  in: { schedule: 1, clean: 2 },       out: { audience: 2 },           cd: 2.4, equip: 'check',  score: 9 },
      { key: 'screen',name: '放映厅',   model: 'machine',  x: 2,    z: -10, color: '#a855f7', s: 1.2,  in: { audience: 2, film: 1 },        out: { praise: 2 },             cd: 2.4, equip: 'screen', score: 10 },
      { key: 'concession',name:'卖品部', model: 'oven',    x: 5.5,  z: -9,  color: '#f472b6', s: 1.2,  in: { praise: 2, snack: 1 },         out: { combo: 2, vipcard: 1 },  cd: 2.6, equip: 'concess',score: 12 },
      { key: 'premiere',name:'首映厅',  model: 'building', x: 0,    z: -3,  color: '#facc15', s: 1.3,  in: { combo: 2, vipcard: 1, praise: 1 }, out: { premiere: 2 },       cd: 3.0, equip: 'premiere',score:16, reqResearch: 'immersive' }
    ],
    equipList: [
      { key: 'buy',   name: '片源洽谈部', ico: '📄', cost: 130, max: 4 },
      { key: 'sched', name: '智能排片室', ico: '📅', cost: 150, max: 4 },
      { key: 'check', name: '自助检票口', ico: '🎟️', cost: 160, max: 4 },
      { key: 'screen',name: '数字放映厅', ico: '🎬', cost: 180, max: 4 },
      { key: 'concess',name: '卖品吧台', ico: '🍿', cost: 200, max: 4 },
      { key: 'premiere',name: '巨幕首映厅', ico: '🏆', cost: 320, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'digital', name: '数字放映', ico: '💿', cost: 480,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'member',  name: '会员体系', ico: '💳', cost: 660,  desc: '放映/卖品产量再 +12%', yield: 0.12, req: 'digital' },
      { key: 'snackbar',name: '品牌卖品', ico: '🍿', cost: 840,  desc: '爆米花套餐售价 ×1.25', price: { combo: 1.25 }, req: 'member' },
      { key: 'immersive',name:'沉浸放映', ico: '🎥', cost: 1200, desc: '解锁首映厅与首映大单', price: { premiere: 1.3 }, req: 'snackbar' }
    ],
    quota: { base: 255, grow: 53, bonus: 108, boss: 520 },
    maxWorkers: 3, hireCost: 270, workerWage: 46,
    spoilRes: 'vipcard', hazards: 5, hazardColor: '#c084fc',
    decorCount: 18, decorModels: ['chair', 'lamp', 'bin', 'crate', 'flag'], decorColors: ['#4a3a7a', '#c084fc', '#f4c95d'],
    bonusModel: 'coin', bonusRes: 'license',
    phases: [
      { p: 1, day: 1,  name: '街角老影院' },
      { p: 2, day: 8,  name: '数字影院', research: 'digital', desc: '数字放映上线' },
      { p: 3, day: 16, name: '精品影城', research: 'member', desc: '会员体系建成' },
      { p: 4, day: 24, name: '光影之城', research: 'immersive', desc: '沉浸放映挂牌' }
    ],
    events: [
      { text: '大片档期！爆米花套餐走俏', priceMul: { combo: 1.3 } },
      { text: '胶片涨价，维护支出 −¥130', cash: -130 },
      { text: '会员日，会员卡溢价', priceMul: { vipcard: 1.35 } },
      { text: '文化补贴到账 +¥160', cash: 160 },
      { text: '撤档风波，疲劳 +20', fatigue: 20 },
      { text: '媒体探店，世纪首映高价', priceMul: { premiere: 1.4, combo: 1.15 } }
    ],
    achievements: [
      { key: 'first', name: '开业', ico: '🎬', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'show',  name: '首映', ico: '🎟️', desc: '累计产出 22 件', test: function (s) { return s.totalProduced >= 22; } },
      { key: 'rich',  name: '单日破650', ico: '💰', desc: '单日营收 ≥650', test: function (s) { return s.maxDayRev >= 650; } },
      { key: 'tech',  name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',  name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',  name: '光影名城', ico: '🌆', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',  name: '世纪首映大单', ico: '🎉', desc: '第 30 天达成终局配额', test: function (s) { return s.day >= 30 && s.today.rev >= s.quota; } }
    ]
  });
})();