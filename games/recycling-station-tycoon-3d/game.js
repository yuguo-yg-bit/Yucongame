(function () {
  'use strict';
  /* 回收站大亨 3D · 收货→分拣→破碎→再生→冶炼，环保与再生资源经营 */
  new Tycoon3D({
    id: 'recycling-station-tycoon-3d',
    title: '回收站大亨 3D',
    seed: 6202,
    world: { mode: 'third', ground: '#2f4034', playerColor: '#a3e635', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 2100, rent: 150, rep: 50 },

    res: [
      { key: 'junk',     name: '废旧物资', ico: '♻️', base: 8 },
      { key: 'sorted',   name: '分拣料',   ico: '🗂️', base: 0, buy: false },
      { key: 'crushed',  name: '破碎料',   ico: '⚙️', base: 0, buy: false },
      { key: 'recycle',  name: '再生资源', ico: '📦', base: 34, sell: true },
      { key: 'metal',    name: '再生金属', ico: '🔩', base: 72, sell: true }
    ],
    startInv: { junk: 10 },

    stations: [
      { key: 'weigh',  name: '收货过磅', model: 'counter', x: -8, z: -8,  color: '#2f6a4a', s: 1.25, in: { junk: 1 },    out: { sorted: 2 },   cd: 2.2, equip: 'scale',   score: 7 },
      { key: 'sort',   name: '分类分拣', model: 'bin',     x: -3, z: -10, color: '#a3e635', s: 1.3,  in: { sorted: 2 },  out: { crushed: 2 },  cd: 2.3, equip: 'sorter',  score: 7 },
      { key: 'crush',  name: '破碎处理', model: 'machine', x:  3, z: -9,  color: '#427a5c', s: 1.2,  in: { crushed: 2 }, out: { recycle: 2 },  cd: 2.5, equip: 'crusher', score: 9 },
      { key: 'smelt',  name: '金属冶炼', model: 'oven',    x:  9, z: -6,  color: '#5b6f64', s: 1.25, in: { crushed: 2 }, out: { metal: 1 },    cd: 2.7, equip: 'smelter', score: 12, reqResearch: 'smelt' }
    ],

    equipList: [
      { key: 'scale',   name: '仓储地磅', ico: '⚖️', cost: 160, max: 4 },
      { key: 'sorter',  name: '分拣线',   ico: '🧺', cost: 180, max: 4 },
      { key: 'crusher', name: '破碎机',   ico: '⚙️', cost: 220, max: 4 },
      { key: 'smelter', name: '冶炼炉',   ico: '🔥', cost: 300, max: 3 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'magnet',  name: '磁选技术', ico: '🧲', cost: 470,  desc: '分拣产量提升', yield: 0.12 },
      { key: 'smelt',   name: '金属冶炼', ico: '🔥', cost: 680,  desc: '解锁高价再生金属' },
      { key: 'optical', name: '光学分选', ico: '💡', cost: 820,  desc: '破碎产量再提升', yield: 0.2, req: 'magnet' },
      { key: 'green',   name: '绿色认证', ico: '🌿', cost: 1180, desc: '再生资源与金属售价提升', price: { recycle: 1.24, metal: 1.26 }, req: 'smelt' }
    ],

    quota: { base: 230, grow: 62, bonus: 105, boss: 500 },
    maxWorkers: 3, hireCost: 250, workerWage: 40,
    spoilRes: 'recycle', hazards: 4, hazardColor: '#facc15',
    decorCount: 16, decorModels: ['barrel', 'crate', 'lamp', 'bin'], decorColors: ['#334155', '#8a6236', '#f4c95d', '#2c6e4f'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '社区回收点' },
      { p: 2, day: 4,  name: '规范回收站' },
      { p: 3, day: 8,  name: '再生工厂', research: 'magnet', desc: '磁选线投用' },
      { p: 4, day: 11, name: '循环产业园', research: 'green', desc: '绿色认证' }
    ],

    events: [
      { text: '环保意识高涨，再生资源售价上涨', priceMul: { recycle: 1.3, metal: 1.2 } },
      { text: '政府环保补贴到账 +¥180', cash: 180 },
      { text: '设备故障频发，疲劳 +20', fatigue: 20 },
      { text: '金属价格暴涨，再生金属 +45%', priceMul: { metal: 1.45 } },
      { text: '社区捐赠物资变现 +¥120', cash: 120 },
      { text: '运输成本上涨，运营 −¥130', cash: -130 }
    ],

    achievements: [
      { key: 'first',  name: '首批分拣', ico: '🗂️', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '出货能手', ico: '📦', desc: '累计出货 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '工人满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'green',  name: '循环产业园', ico: '🌿', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '再生帝国', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
