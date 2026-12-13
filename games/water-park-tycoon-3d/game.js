(function () {
  'use strict';
  /* 水上乐园大亨 3D · 浪花乐园 —— 乐园服务链 + 通票票价博弈 + 水上设施研发 */
  new Tycoon3D({
    id: 'water-park-tycoon-3d',
    title: '水上乐园大亨 3D',
    seed: 4122,
    world: { mode: 'third', ground: '#1e5266', playerColor: '#67e8f9', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 2600, rent: 230, rep: 50 },

    res: [
      { key: 'clean', name: '净水剂', ico: '💧', base: 8 },
      { key: 'float', name: '浮具',    ico: '🛟', base: 12 },
      { key: 'food',  name: '食材',    ico: '🥪', base: 6 },
      { key: 'parts', name: '配件',    ico: '⚙️', base: 10 },
      { key: 'water', name: '洁净水',  ico: '🌊', base: 0, buy: false },
      { key: 'slide', name: '滑梯票',  ico: '🎟️', base: 0, buy: false },
      { key: 'meal',  name: '餐食',    ico: '🍔', base: 0, buy: false },
      { key: 'pass',  name: '畅玩通票', ico: '🎫', base: 42, sell: true },
      { key: 'night', name: '夜场特惠', ico: '🌙', base: 60, sell: true },
      { key: 'party', name: '派对套餐', ico: '🎉', base: 96, sell: true }
    ],
    startInv: { clean: 8, float: 6, food: 8, parts: 6 },

    stations: [
      { key: 'pool',  name: '泳池净化', model: 'sink',     x: -12, z: 14, color: '#0891b2', s: 1.2,  in: { clean: 1 },          out: { water: 2 }, cd: 2.4, equip: 'pool', score: 6 },
      { key: 'slide', name: '水滑梯',   model: 'slide',    x: -6,  z: 16, color: '#0ea5e9', s: 1.25, in: { float: 1, parts: 1 }, out: { slide: 2 }, cd: 2.2, equip: 'slide', score: 7 },
      { key: 'food',  name: '餐饮摊',   model: 'counter',  x: 0,   z: 16, color: '#b45309', s: 1.2,  in: { food: 2 },           out: { meal: 2 },  cd: 2.0, equip: 'food', score: 6 },
      { key: 'ticket',name: '售票处',   model: 'cashier',  x: 7,   z: 15, color: '#be123c', s: 1.2,  in: { water: 1, slide: 1 },out: { pass: 2 },  cd: 2.6, equip: 'ticket', score: 11 },
      { key: 'night', name: '夜场',     model: 'sign',     x: 13,  z: 13, color: '#7c3aed', s: 1.2,  in: { meal: 1, slide: 1 }, out: { night: 2 }, cd: 2.5, equip: 'night', score: 10 },
      { key: 'party', name: '派对台',   model: 'wheel',    x: 0,   z: -13, color: '#db2777', s: 1.35, in: { slide: 2, meal: 1 }, out: { party: 2 }, cd: 3.0, equip: 'party', score: 13, reqResearch: 'wave' }
    ],

    equipList: [
      { key: 'pool',  name: '泳池净化', ico: '🏊', cost: 110, max: 4 },
      { key: 'slide', name: '水滑梯',   ico: '🛝', cost: 120, max: 4 },
      { key: 'food',  name: '餐饮摊',   ico: '🍔', cost: 100, max: 4 },
      { key: 'ticket',name: '售票处',   ico: '🎫', cost: 180, max: 4 },
      { key: 'night', name: '夜场',    ico: '🌙', cost: 170, max: 4 },
      { key: 'party', name: '派对台',   ico: '🎉', cost: 260, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'wave',   name: '造浪池',   ico: '🌊', cost: 500,  desc: '解锁派对台' },
      { key: 'speed',  name: '高速滑道', ico: '🛝', cost: 460,  desc: '全工位产量+15%', yield: 0.15 },
      { key: 'card',   name: '会员卡',   ico: '💳', cost: 680,  desc: '畅玩通票×1.25', price: { pass: 1.25 } },
      { key: 'resort', name: '度假集团', ico: '🌐', cost: 1200, desc: '夜场×1.3，解锁终局大单', price: { night: 1.3, pass: 1.2 }, req: 'wave' }
    ],

    quota: { base: 240, grow: 68, bonus: 95, boss: 500 },
    maxWorkers: 3, hireCost: 240, workerWage: 42,
    spoilRes: 'pass', hazards: 4, hazardColor: '#c084fc',
    decorCount: 16, decorModels: ['water', 'tree', 'lamp', 'cone'], decorColors: ['#38bdf8', '#1f7a43', '#f4c95d', '#f97316'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '社区泳池' },
      { p: 2, day: 4,  name: '水上乐园' },
      { p: 3, day: 8,  name: '网红水城', research: 'wave', desc: '造浪池开放' },
      { p: 4, day: 11, name: '度假王国', research: 'resort', desc: '度假集团成立' }
    ],

    events: [
      { text: '酷暑热浪来袭！畅玩通票热卖', priceMul: { pass: 1.35, night: 1.2 } },
      { text: '儿童节亲子潮，夜场特惠火爆', priceMul: { night: 1.4, pass: 1.15 } },
      { text: '设备检修，疲劳 +18', fatigue: 18 },
      { text: '净水剂涨价，补贴 +¥120', cash: 120 },
      { text: '水质维护支出 −¥110', cash: -110 },
      { text: '夜场电音节，派对套餐一票难求', priceMul: { party: 1.35, night: 1.25 } }
    ],

    achievements: [
      { key: 'first',  name: '开园大吉', ico: '🌊', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '售票达人', ico: '🎫', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破500', ico: '💰', desc: '单日营收 ≥500', test: function (s) { return s.maxDayRev >= 500; } },
      { key: 'tech',   name: '研发展满', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '救生满员', ico: '👥', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '度假王国', ico: '🏰', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局夜场', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
