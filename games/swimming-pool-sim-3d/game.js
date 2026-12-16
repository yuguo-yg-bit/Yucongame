(function () {
  'use strict';
  /* 游泳馆大亨 3D · 水上游乐园 —— 售票净池救生餐饮滑梯造浪产业链 + 造浪池终局大单 */
  new Tycoon3D({
    id: 'swimming-pool-sim-3d',
    title: '游泳馆大亨 3D',
    seed: 3121,
    world: { mode: 'third', ground: '#1a4a5a', playerColor: '#7dd3fc', size: 22, start: [0, 14], camDist: 6.4, fogStart: 32, fogEnd: 94 },
    sim: { days: 12, dayLength: 62, cash: 2200, rent: 170, rep: 50 },

    res: [
      { key: 'visitor',  name: '游客',     ico: '🧑‍🤝‍🧑', base: 11 },
      { key: 'chem',     name: '净水剂',   ico: '🧪', base: 8 },
      { key: 'gear',     name: '泳具',     ico: '🛟', base: 9 },
      { key: 'snack',    name: '小食',     ico: '🍔', base: 10 },
      { key: 'show',     name: '演出物资', ico: '🎪', base: 12 },
      { key: 'ticket',   name: '门票',     ico: '🎫', base: 0, buy: false },
      { key: 'clean',    name: '净池',     ico: '💧', base: 0, buy: false },
      { key: 'safe',     name: '安全巡泳', ico: '🦺', base: 0, buy: false },
      { key: 'food',     name: '餐饮',     ico: '🍹', base: 0, buy: false },
      { key: 'play',     name: '游玩套票', ico: '🎟️', base: 50, sell: true },
      { key: 'vip',      name: '贵宾套票', ico: '💎', base: 72, sell: true },
      { key: 'party',    name: '水上派对', ico: '🌊', base: 112, sell: true }
    ],
    startInv: { visitor: 10, chem: 10, gear: 8, snack: 8, show: 6 },

    stations: [
      { key: 'gate',    name: '售票台',   model: 'cashier', x: -8, z: -6,  color: '#0284c7', s: 1.15, in: { visitor: 2 },           out: { ticket: 2 },          cd: 2.0, equip: 'gate',   score: 6 },
      { key: 'filter',  name: '净池间',   model: 'sink',    x: -4, z: -9,  color: '#38bdf8', s: 1.15, in: { ticket: 1, chem: 2 },    out: { clean: 2 },           cd: 2.2, equip: 'filter', score: 8 },
      { key: 'patrol',  name: '救生台',   model: 'sign',    x: 0,  z: -10, color: '#f59e0b', s: 1.15, in: { clean: 1, gear: 2 },     out: { safe: 2 },            cd: 2.4, equip: 'patrol', score: 9 },
      { key: 'shop',    name: '小卖部',   model: 'counter', x: 4,  z: -9,  color: '#a855f7', s: 1.15, in: { safe: 1, snack: 2 },     out: { food: 2 },            cd: 2.4, equip: 'shop',   score: 10 },
      { key: 'slide',   name: '水滑梯',   model: 'slide',   x: 8,  z: -6,  color: '#22d3ee', s: 1.2,  in: { food: 1, show: 2 },      out: { play: 2, vip: 1 },    cd: 2.6, equip: 'slide',  score: 12 },
      { key: 'wave',    name: '造浪池',   model: 'water',   x: 0,  z: -2,  color: '#0ea5e9', s: 1.3,  in: { play: 2, vip: 1 },       out: { party: 2 },           cd: 3.0, equip: 'wave',   score: 16, reqResearch: 'wavemachine' }
    ],

    equipList: [
      { key: 'gate',   name: '售票闸机', ico: '🎫', cost: 120, max: 4 },
      { key: 'filter', name: '净水系统', ico: '💧', cost: 140, max: 4 },
      { key: 'patrol', name: '救生望台', ico: '🦺', cost: 150, max: 4 },
      { key: 'shop',   name: '小卖货架', ico: '🍹', cost: 170, max: 4 },
      { key: 'slide',  name: '水滑梯',   ico: '🎢', cost: 190, max: 4 },
      { key: 'wave',   name: '造浪机',   ico: '🌊', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'solar',   name: '太阳能净水', ico: '☀️', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'viproom', name: '贵宾专区',   ico: '👑', cost: 640,  desc: '贵宾套票售价 ×1.25', price: { vip: 1.25 } },
      { key: 'night',   name: '夜场灯光',   ico: '🌃', cost: 820,  desc: '游玩套票售价 ×1.3', price: { play: 1.3 } },
      { key: 'wavemachine', name: '造浪机', ico: '🌊', cost: 1180, desc: '解锁造浪池与派对大单', price: { party: 1.3 } }
    ],

    quota: { base: 210, grow: 56, bonus: 95, boss: 460 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'party', hazards: 5, hazardColor: '#f87171',
    decorCount: 18, decorModels: ['flag', 'chair', 'barrel', 'lamp', 'fence'], decorColors: ['#0284c7', '#38bdf8', '#f4c95d', '#22d3ee'],
    bonusModel: 'coin', bonusRes: 'chem',

    phases: [
      { p: 1, day: 1,  name: '社区泳池' },
      { p: 2, day: 4,  name: '水上乐园', research: 'solar', desc: '太阳能净水上线' },
      { p: 3, day: 8,  name: '度假水城', research: 'viproom', desc: '贵宾专区开放' },
      { p: 4, day: 11, name: '造浪王国', research: 'wavemachine', desc: '造浪机轰鸣启航' }
    ],

    events: [
      { text: '夏日旺季！游玩与贵宾套票走俏', priceMul: { play: 1.35, vip: 1.3 } },
      { text: '学生团建包场，游玩套票热卖', priceMul: { play: 1.4 } },
      { text: '暴雨闭馆，疲劳 +20', fatigue: 20 },
      { text: '设备节能补贴到账 +¥150', cash: 150 },
      { text: '水质维护支出 −¥130', cash: -130 },
      { text: '水上派对季，派对溢价', priceMul: { party: 1.4, play: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '开张营业', ico: '🏊', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '售票达人', ico: '🎫', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'park',   name: '造浪王国', ico: '🌊', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '水上派对', ico: '🎉', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
