(function () {
  'use strict';
  /* 校园经营大师 3D —— 教材/粉笔/课桌/校服/营养餐 → 在读生 → 受教生 → 毕业生 → 校友捐赠/升学成绩/名校录取产业链 */
  new Tycoon3D({
    id: 'school-sim', title: '校园经营大师 3D', seed: 5117,
    world: { mode: 'third', ground: '#233a30', playerColor: '#f472b6', size: 22, start: [0, 16], camDist: 6.6, fogStart: 34, fogEnd: 96 },
    sim: { days: 12, dayLength: 66, cash: 2500, rent: 190, rep: 50 },
    res: [
      { key: 'book',   name: '教材课本', ico: '📚', base: 8 },
      { key: 'chalk',  name: '粉笔教具', ico: '🖍️', base: 6 },
      { key: 'desk',   name: '课桌椅',    ico: '🪑', base: 11 },
      { key: 'uniform',name: '校服',      ico: '👕', base: 7 },
      { key: 'food',   name: '营养餐',    ico: '🥗', base: 7 },
      { key: 'enroll', name: '在读学生',  ico: '🧒', base: 0, buy: false },
      { key: 'taught', name: '受教学生',  ico: '🎓', base: 0, buy: false },
      { key: 'grad',   name: '毕业生',    ico: '🎓', base: 0, buy: false },
      { key: 'alumni', name: '校友捐赠',  ico: '💌', base: 50, sell: true },
      { key: 'score',  name: '升学成绩',  ico: '📜', base: 74, sell: true },
      { key: 'elite',  name: '名校录取',  ico: '🏅', base: 116, sell: true }
    ],
    startInv: { book: 12, chalk: 10, desk: 8, uniform: 10, food: 10 },
    stations: [
      { key: 'admit',  name: '招生办',   model: 'counter',   x: -9,  z: -6,  color: '#34d399', s: 1.2, in: { book: 2, uniform: 1 },   out: { enroll: 2 },  cd: 2.0, equip: 'admit',  score: 6 },
      { key: 'classr', name: '教室',     model: 'building',  x: -5,  z: -10, color: '#60a5fa', s: 1.2, in: { enroll: 2, chalk: 2 },   out: { taught: 2 },  cd: 2.2, equip: 'classr', score: 8 },
      { key: 'lab',    name: '实验室',   model: 'machine',   x: -1,  z: -11, color: '#a78bfa', s: 1.2, in: { taught: 2, desk: 1 },    out: { grad: 2 },    cd: 2.2, equip: 'lab',    score: 9 },
      { key: 'alumni', name: '校友会',   model: 'cashier',   x: 3,   z: -11, color: '#fbbf24', s: 1.2, in: { grad: 2 },              out: { alumni: 2 }, cd: 2.4, equip: 'alumni', score: 11 },
      { key: 'exam',   name: '升学考场', model: 'table',     x: 7,   z: -9,  color: '#f472b6', s: 1.2, in: { grad: 2, book: 1 },     out: { score: 2 },   cd: 2.6, equip: 'exam',   score: 13, reqResearch: 'examSys' },
      { key: 'elite',  name: '名校榜',   model: 'building',  x: 9,   z: -4,  color: '#fbbf24', s: 1.4, in: { score: 2, food: 2 },    out: { elite: 2 },   cd: 3.0, equip: 'elite',  score: 16, reqResearch: 'ivy' }
    ],
    equipList: [
      { key: 'admit',  name: '招生处',   ico: '📋', cost: 120, max: 4 },
      { key: 'classr', name: '多媒体教室', ico: '🏫', cost: 145, max: 4 },
      { key: 'lab',    name: '实验设备', ico: '🔬', cost: 160, max: 4 },
      { key: 'alumni', name: '校友联络', ico: '📞', cost: 175, max: 4 },
      { key: 'exam',   name: '考场教室', ico: '✍️', cost: 205, max: 4 },
      { key: 'elite',  name: '名校讲堂', ico: '🏆', cost: 295, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'method',  name: '启发教学', ico: '💡', cost: 440,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'examSys', name: '升学体系', ico: '📝', cost: 620,  desc: '升学成绩售价 ×1.25', price: { score: 1.25 }, req: 'method' },
      { key: 'quality', name: '素质教育', ico: '🎨', cost: 800,  desc: '产量再 +12%', yield: 0.12, req: 'examSys' },
      { key: 'ivy',     name: '常青藤计划', ico: '🌳', cost: 1060, desc: '名校录取售价 ×1.3', price: { elite: 1.3 }, req: 'quality' }
    ],
    quota: { base: 235, grow: 60, bonus: 95, boss: 490 },
    maxWorkers: 3, hireCost: 250, workerWage: 42,
    spoilRes: 'elite', hazards: 2, hazardColor: '#a78bfa',
    decorCount: 18, decorModels: ['tree', 'pine', 'fence', 'lamp'], decorColors: ['#3a6b2f', '#86efac', '#f4c95d', '#94a3b8'],
    bonusModel: 'gem', bonusRes: 'book',
    phases: [
      { p: 1, day: 1,  name: '乡村小学' },
      { p: 2, day: 4,  name: '镇中心校', research: 'method', desc: '启发教学上线' },
      { p: 3, day: 8,  name: '市重点', research: 'examSys', desc: '升学体系建立' },
      { p: 4, day: 11, name: '百年名校', research: 'ivy', desc: '常青藤计划挂牌' }
    ],
    events: [
      { text: '招生季，校友捐赠热情高涨', priceMul: { alumni: 1.4 } },
      { text: '教育局拨款 +¥160', cash: 160 },
      { text: '流行病停课，疲劳 +20', fatigue: 20 },
      { text: '教研评估，升学成绩溢价', priceMul: { score: 1.4 } },
      { text: '校友回访捐赠 +¥140', cash: 140 },
      { text: '校舍维修支出 −¥110', cash: -110 }
    ],
    achievements: [
      { key: 'first',  name: '开校大吉', ico: '🏫', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '育人能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '单期破650', ico: '💰', desc: '单期营收 ≥650', test: function (s) { return s.maxDayRev >= 650; } },
      { key: 'tech',   name: '教研全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '名师满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'fame2',  name: '百年名校', ico: '🌳', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '名校帝国', ico: '👑', desc: '第 12 学期达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
