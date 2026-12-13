(function () {
  'use strict';
  /* 驾校大亨 3D · 招生→理论→练车→路考→发证，教学品质与通关率经营 */
  new Tycoon3D({
    id: 'driving-school-tycoon-3d',
    title: '驾校大亨 3D',
    seed: 6201,
    world: { mode: 'third', ground: '#2c4a3a', playerColor: '#facc15', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 2200, rent: 160, rep: 50 },

    res: [
      { key: 'lead',    name: '生源线索', ico: '📋', base: 10 },
      { key: 'signup',  name: '报名学员', ico: '🧾', base: 0, buy: false },
      { key: 'theory',  name: '理论合格', ico: '📖', base: 0, buy: false },
      { key: 'skill',   name: '路训课时', ico: '🚗', base: 0, buy: false },
      { key: 'license', name: '结业驾照', ico: '🪪', base: 46, sell: true },
      { key: 'vipcard', name: 'VIP速成证', ico: '🎖️', base: 88, sell: true }
    ],
    startInv: { lead: 10 },

    stations: [
      { key: 'enroll', name: '招生报名', model: 'sign',    x: -8, z: -8, color: '#1d4ed8', s: 1.25, in: { lead: 1 },    out: { signup: 2 },   cd: 2.2, equip: 'desk',  score: 7 },
      { key: 'class',  name: '理论教学', model: 'shelf',   x: -3, z: -10, color: '#7a5a3c', s: 1.2,  in: { signup: 2 },  out: { theory: 2 },   cd: 2.3, equip: 'class', score: 7 },
      { key: 'train',  name: '教练路训', model: 'car',     x:  3, z: -9,  color: '#e05a5a', s: 1.15, in: { theory: 2 },  out: { skill: 2 },    cd: 2.5, equip: 'fleet', score: 9 },
      { key: 'exam',   name: '科目考试', model: 'wheel',   x:  9, z: -6,  color: '#a3e635', s: 1.2,  in: { skill: 2 },   out: { license: 2 },  cd: 2.6, equip: 'exam',  score: 11 },
      { key: 'vip',    name: 'VIP速成班', model: 'car',    x:  0, z: -2,  color: '#f4c95d', s: 1.1,  in: { skill: 2 },   out: { vipcard: 1 },  cd: 2.8, equip: 'exam',  score: 14, reqResearch: 'vip' }
    ],

    equipList: [
      { key: 'desk',  name: '报名前台', ico: '🪑', cost: 170, max: 4 },
      { key: 'class', name: '理论教室', ico: '📚', cost: 180, max: 4 },
      { key: 'fleet', name: '教练车队', ico: '🚗', cost: 230, max: 4 },
      { key: 'exam',  name: '考试中心', ico: '🏁', cost: 300, max: 3 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'eclass',    name: '网络课堂', ico: '💻', cost: 480,  desc: '理论教学产量提升', yield: 0.12 },
      { key: 'simulator', name: '驾驶模拟器', ico: '🎮', cost: 620, desc: '路训产量再提升', yield: 0.16, req: 'eclass' },
      { key: 'vip',       name: 'VIP速成班', ico: '🎖️', cost: 760,  desc: '解锁高价VIP速成证' },
      { key: 'brand',     name: '金牌驾校', ico: '🏅', cost: 1200, desc: '驾照与VIP售价提升', price: { license: 1.22, vipcard: 1.28 }, req: 'vip' }
    ],

    quota: { base: 240, grow: 64, bonus: 110, boss: 520 },
    maxWorkers: 3, hireCost: 260, workerWage: 42,
    spoilRes: 'license', hazards: 4, hazardColor: '#facc15',
    decorCount: 16, decorModels: ['cone', 'fence', 'sign', 'tree'], decorColors: ['#ff8c42', '#557361', '#1d4ed8', '#1f7a43'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '街头小驾校' },
      { p: 2, day: 4,  name: '正规驾校' },
      { p: 3, day: 8,  name: '考试中心', research: 'simulator', desc: '模拟器投用' },
      { p: 4, day: 11, name: '金牌驾培集团', research: 'brand', desc: '品牌升级' }
    ],

    events: [
      { text: '驾考旺季！报名激增，驾照售价上涨', priceMul: { license: 1.3, vipcard: 1.2 } },
      { text: '政府补贴，现金 +¥180', cash: 180 },
      { text: '极端天气停训，疲劳 +20', fatigue: 20 },
      { text: 'VIP速成需求火爆，速成证售价 +45%', priceMul: { vipcard: 1.45 } },
      { text: '优秀学员奖学金到账 +¥120', cash: 120 },
      { text: '油价上涨，运营成本 −¥130', cash: -130 }
    ],

    achievements: [
      { key: 'first',  name: '首批学员', ico: '🧾', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '发证能手', ico: '🪪', desc: '累计发证 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '教练满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'brand',  name: '金牌驾校', ico: '🏅', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '满员毕业季', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
