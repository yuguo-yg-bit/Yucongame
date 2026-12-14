(function () {
  'use strict';
  /* 地铁运营大亨 3D · 城市动脉 —— 票务调度产业链 + 零售关怀 + 线网联运终局大单 */
  new Tycoon3D({
    id: 'subway-tycoon-3d',
    title: '地铁运营大亨 3D',
    seed: 13121,
    world: { mode: 'third', ground: '#4a5560', playerColor: '#a3e635', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 58, cash: 2100, rent: 190, rep: 50 },

    res: [
      { key: 'token',  name: '车票耗材', ico: '🎫', base: 6 },
      { key: 'part',   name: '车辆配件', ico: '🔧', base: 10 },
      { key: 'clean',  name: '清洁用品', ico: '🧹', base: 7 },
      { key: 'goods',  name: '日用百货', ico: '🛍️', base: 9 },
      { key: 'ticket', name: '车票',     ico: '🎟️', base: 0, buy: false },
      { key: 'run',    name: '准点班次', ico: '🚇', base: 0, buy: false },
      { key: 'tidy',   name: '整洁站台', ico: '🧼', base: 0, buy: false },
      { key: 'pass',   name: '安全通行', ico: '✅', base: 0, buy: false },
      { key: 'rev',    name: '票务营收', ico: '💰', base: 32, sell: true },
      { key: 'retail', name: '零售营收', ico: '🏪', base: 40, sell: true },
      { key: 'month',  name: '通勤月票', ico: '📇', base: 85, sell: true }
    ],
    startInv: { token: 8, part: 6, clean: 8, goods: 6 },

    stations: [
      { key: 'ticket',  name: '票务服务', model: 'cashier', x: -8, z: -6,   color: '#2f6a4a', s: 1.15, in: { token: 2 },              out: { ticket: 2 },          cd: 2.0, equip: 'ticket',  score: 6 },
      { key: 'dispatch',name: '列车调度', model: 'machine', x: -4, z: -9,   color: '#427a5c', s: 1.15, in: { part: 1, ticket: 1 },    out: { run: 2 },             cd: 2.4, equip: 'dispatch',score: 9 },
      { key: 'maintain',name: '站台维护', model: 'shelf',   x: 0,  z: -10,  color: '#7a5a3c', s: 1.15, in: { clean: 2 },              out: { tidy: 2 },            cd: 2.2, equip: 'maintain',score: 7 },
      { key: 'security',name: '安检服务', model: 'sign',    x: 4,  z: -9,   color: '#1f6b45', s: 1.15, in: { run: 1, tidy: 1 },       out: { pass: 2 },            cd: 2.4, equip: 'security',score: 10 },
      { key: 'retail',  name: '商业零售', model: 'counter', x: 8,  z: -6,   color: '#2f6a4a', s: 1.15, in: { goods: 1, pass: 1 },     out: { rev: 1, retail: 2 },  cd: 2.2, equip: 'retail',  score: 10 },
      { key: 'care',    name: '乘客关怀', model: 'counter', x: 0,  z: -3,   color: '#3f8a5c', s: 1.2,  in: { pass: 1, retail: 1 },   out: { month: 2 },           cd: 3.0, equip: 'care',    score: 15, reqResearch: 'auto' }
    ],

    equipList: [
      { key: 'ticket',   name: '票务服务', ico: '🎫', cost: 100, max: 4 },
      { key: 'dispatch', name: '列车调度', ico: '🚇', cost: 130, max: 4 },
      { key: 'maintain', name: '站台维护', ico: '🧹', cost: 100, max: 4 },
      { key: 'security', name: '安检服务', ico: '🛡️', cost: 140, max: 4 },
      { key: 'retail',   name: '商业零售', ico: '🏪', cost: 150, max: 4 },
      { key: 'care',     name: '乘客关怀', ico: '💺', cost: 260, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'auto',    name: '自动售检票', ico: '🤖', cost: 520,  desc: '解锁乘客关怀台' },
      { key: 'signal',  name: '信号优化', ico: '📶', cost: 460,  desc: '全工位产量+15%', yield: 0.15 },
      { key: 'retail',  name: '车站商业', ico: '🏬', cost: 640,  desc: '零售营收×1.25', price: { retail: 1.25 } },
      { key: 'network', name: '线网联运', ico: '🗺️', cost: 1200, desc: '通勤月票×1.3，解锁终局大单', price: { month: 1.3, rev: 1.15 }, req: 'auto' }
    ],

    quota: { base: 195, grow: 55, bonus: 88, boss: 420 },
    maxWorkers: 3, hireCost: 210, workerWage: 36,
    spoilRes: 'month', hazards: 5, hazardColor: '#9fb0b6',
    decorCount: 16, decorModels: ['car', 'building', 'sign', 'lamp'], decorColors: ['#e05a5a', '#3a5a78', '#1f6b45', '#f4c95d'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '老旧站点' },
      { p: 2, day: 4,  name: '标准地铁' },
      { p: 3, day: 8,  name: '智慧车站', research: 'auto', desc: '乘客关怀台启用' },
      { p: 4, day: 11, name: '城市动脉', research: 'network', desc: '线网联运贯通' }
    ],

    events: [
      { text: '早高峰客流爆满！票务与零售营收走俏', priceMul: { rev: 1.35, retail: 1.2 } },
      { text: '节假日大促，车站商业热卖', priceMul: { retail: 1.4 } },
      { text: '设备检修，班次延误，疲劳 +18', fatigue: 18 },
      { text: '政府运营补贴到账 +¥120', cash: 120 },
      { text: '电价上涨，运营成本 −¥110', cash: -110 },
      { text: '新线开通，通勤月票一票难求', priceMul: { month: 1.4, rev: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '首日运营', ico: '🚇', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '售票达人', ico: '🎫', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破500', ico: '💎', desc: '单日营收 ≥500', test: function (s) { return s.maxDayRev >= 500; } },
      { key: 'tech',   name: '研发展满', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '团队满员', ico: '👥', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '城市动脉', ico: '🗺️', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '线网大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
