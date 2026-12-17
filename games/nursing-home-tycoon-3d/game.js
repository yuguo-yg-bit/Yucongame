(function () {
  'use strict';
  /* 养老院大亨 3D · 暖心颐养家园 —— 接待建档康复营养文娱护理产业链 + 五星颐养终局大单 */
  new Tycoon3D({
    id: 'nursing-home-tycoon-3d',
    title: '养老院大亨 3D',
    seed: 7101,
    world: { mode: 'third', ground: '#2f4a3a', playerColor: '#86efac', size: 22, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 94 },
    sim: { days: 12, dayLength: 66, cash: 2400, rent: 200, rep: 50 },

    res: [
      { key: 'elder',  name: '入住老人', ico: '🧓', base: 11 },
      { key: 'kit',    name: '体检包',   ico: '🩺', base: 8 },
      { key: 'gear',   name: '康复器材', ico: '🏋️', base: 9 },
      { key: 'food',   name: '营养食材', ico: '🥗', base: 10 },
      { key: 'supply', name: '活动物资', ico: '🎨', base: 12 },
      { key: 'record', name: '入住档案', ico: '📋', base: 0, buy: false },
      { key: 'assess', name: '健康评估', ico: '📊', base: 0, buy: false },
      { key: 'therapy',name: '康复记录', ico: '📈', base: 0, buy: false },
      { key: 'meal',   name: '营养餐',   ico: '🍲', base: 0, buy: false },
      { key: 'package',name: '颐养套餐', ico: '📦', base: 50, sell: true },
      { key: 'vip',    name: '尊享套餐', ico: '💎', base: 72, sell: true },
      { key: 'five',   name: '五星颐养', ico: '🏆', base: 112, sell: true }
    ],
    startInv: { elder: 10, kit: 10, gear: 8, food: 8, supply: 6 },

    stations: [
      { key: 'reception', name: '接待登记', model: 'sign',    x: -9,   z: -6,  color: '#2f6a4a', s: 1.15, in: { elder: 2 },                out: { record: 2 },           cd: 2.0, equip: 'reception', score: 6 },
      { key: 'consult',   name: '健康咨询', model: 'machine', x: -5.5, z: -9,  color: '#427a5c', s: 1.15, in: { record: 1, kit: 2 },         out: { assess: 2 },           cd: 2.2, equip: 'consult',   score: 8 },
      { key: 'rehab',     name: '康复理疗', model: 'bed',     x: -2,   z: -10, color: '#4a6b58', s: 1.15, in: { assess: 1, gear: 2 },        out: { therapy: 2 },          cd: 2.4, equip: 'rehab',     score: 9 },
      { key: 'dining',    name: '营养餐厅', model: 'oven',    x: 2,    z: -10, color: '#5b6f64', s: 1.15, in: { therapy: 1, food: 2 },       out: { meal: 2 },             cd: 2.4, equip: 'dining',    score: 10 },
      { key: 'activity',  name: '文娱活动', model: 'ring',    x: 5.5,  z: -9,  color: '#a3e635', s: 1.2,  in: { meal: 1, supply: 2 },        out: { package: 2, vip: 1 },  cd: 2.6, equip: 'activity',  score: 12 },
      { key: 'suite',     name: '星级颐养套房', model: 'building', x: 0, z: -3, color: '#facc15', s: 1.3, in: { package: 2, vip: 1 },        out: { five: 2 },             cd: 3.0, equip: 'suite',     score: 16, reqResearch: 'medcare' }
    ],

    equipList: [
      { key: 'reception', name: '接待前台', ico: '🖥️', cost: 120, max: 4 },
      { key: 'consult',   name: '体检设备', ico: '🩺', cost: 140, max: 4 },
      { key: 'rehab',     name: '康复器械', ico: '🏋️', cost: 150, max: 4 },
      { key: 'dining',    name: '营养厨房', ico: '🍲', cost: 170, max: 4 },
      { key: 'activity',  name: '活动中心', ico: '🎨', cost: 190, max: 4 },
      { key: 'suite',     name: '颐养套房', ico: '🏆', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'smart',  name: '智慧监护', ico: '📡', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'robot',  name: '康复机器人', ico: '🤖', cost: 640,  desc: '康复/营养产量再 +12%', yield: 0.12 },
      { key: 'nutri',  name: '营养配方', ico: '🥗', cost: 820,  desc: '颐养套餐售价 ×1.25', price: { package: 1.25 } },
      { key: 'medcare',name: '医养结合', ico: '🏥', cost: 1180, desc: '解锁星级套房与五星大单', price: { five: 1.3 } }
    ],

    quota: { base: 215, grow: 56, bonus: 95, boss: 460 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'package', hazards: 5, hazardColor: '#c084fc',
    decorCount: 18, decorModels: ['tree', 'lamp', 'chair', 'fence', 'flag'], decorColors: ['#4a6b58', '#86efac', '#f4c95d'],
    bonusModel: 'coin', bonusRes: 'kit',

    phases: [
      { p: 1, day: 1,  name: '社区敬老院' },
      { p: 2, day: 4,  name: '康复颐养中心', research: 'smart', desc: '智慧监护上线' },
      { p: 3, day: 8,  name: '医养结合社区', research: 'robot', desc: '康复机器人投入' },
      { p: 4, day: 11, name: '五星颐养家园', research: 'medcare', desc: '医养结合挂牌' }
    ],

    events: [
      { text: '家属探视季！颐养套餐与尊享套餐走俏', priceMul: { package: 1.35, vip: 1.3 } },
      { text: '体检团购进院，健康需求旺盛', priceMul: { package: 1.3 } },
      { text: '流感突发，员工疲劳 +20', fatigue: 20 },
      { text: '养老设备补贴到账 +¥150', cash: 150 },
      { text: '营养食材涨价，维护支出 −¥130', cash: -130 },
      { text: '颐养考察团来访，五星套餐溢价', priceMul: { five: 1.4, vip: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '开张营业', ico: '🏡', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'checkin',name: '首位入驻', ico: '🧓', desc: '累计产出 20 件', test: function (s) { return s.totalProduced >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'home',   name: '五星家园', ico: '🏆', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '五星颐养大单', ico: '🎉', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
