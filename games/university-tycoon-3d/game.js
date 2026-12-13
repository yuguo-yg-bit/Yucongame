(function () {
  'use strict';
  /* 大学城大亨 3D · 育人学府 —— 育人产业链 + 学费收益博弈 + 学科研发 */
  new Tycoon3D({
    id: 'university-tycoon-3d',
    title: '大学城大亨 3D',
    seed: 4121,
    world: { mode: 'third', ground: '#2c3a4a', playerColor: '#a3e635', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 2400, rent: 210, rep: 50 },

    res: [
      { key: 'book',  name: '教材',     ico: '📚', base: 7 },
      { key: 'lab',   name: '实验器材', ico: '🔬', base: 16 },
      { key: 'food',  name: '食堂食材', ico: '🥬', base: 6 },
      { key: 'mat',   name: '建材',     ico: '🧱', base: 10 },
      { key: 'lesson',name: '课时',     ico: '📖', base: 0, buy: false },
      { key: 'paper', name: '科研成果', ico: '🧪', base: 0, buy: false },
      { key: 'meal',  name: '食堂供餐', ico: '🍱', base: 0, buy: false },
      { key: 'bill',  name: '学费账单', ico: '💰', base: 40, sell: true },
      { key: 'study', name: '研学项目', ico: '🎓', base: 58, sell: true },
      { key: 'grad',  name: '毕业典礼', ico: '🏆', base: 92, sell: true }
    ],
    startInv: { book: 8, lab: 6, food: 8, mat: 6 },

    stations: [
      { key: 'teach', name: '教学楼',   model: 'building', x: -12, z: 14, color: '#1d4ed8', s: 1.3,  in: { book: 2 },           out: { lesson: 2 }, cd: 2.4, equip: 'teach', score: 7 },
      { key: 'lab',   name: '实验楼',   model: 'machine',  x: -6,  z: 16, color: '#0891b2', s: 1.15, in: { lab: 1, book: 1 },    out: { paper: 2 },  cd: 2.2, equip: 'lab', score: 7 },
      { key: 'canteen',name:'食堂',     model: 'oven',     x: 0,   z: 16, color: '#b45309', s: 1.2,  in: { food: 2 },           out: { meal: 2 },   cd: 2.0, equip: 'canteen', score: 6 },
      { key: 'admin', name: '教务处',   model: 'cashier',  x: 7,   z: 15, color: '#be123c', s: 1.2,  in: { lesson: 1, paper: 1 },out: { bill: 2 },   cd: 2.6, equip: 'admin', score: 11 },
      { key: 'adm',   name: '招生办',   model: 'sign',     x: 13,  z: 13, color: '#7c3aed', s: 1.2,  in: { paper: 1, meal: 1 },  out: { study: 2 },  cd: 2.5, equip: 'adm', score: 10 },
      { key: 'hall',  name: '礼堂',     model: 'building', x: 0,   z: -13, color: '#db2777', s: 1.35, in: { lesson: 2, paper: 1 },out: { grad: 2 },   cd: 3.0, equip: 'hall', score: 13, reqResearch: 'key' }
    ],

    equipList: [
      { key: 'teach',  name: '教学楼', ico: '🏫', cost: 120, max: 4 },
      { key: 'lab',    name: '实验楼', ico: '🔬', cost: 110, max: 4 },
      { key: 'canteen',name: '食堂',   ico: '🍚', cost: 100, max: 4 },
      { key: 'admin',  name: '教务处', ico: '💰', cost: 180, max: 4 },
      { key: 'adm',    name: '招生办', ico: '📣', cost: 170, max: 4 },
      { key: 'hall',   name: '礼堂',   ico: '🏆', cost: 260, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'key',     name: '重点学科', ico: '⭐', cost: 500,  desc: '解锁礼堂毕业典礼线' },
      { key: 'smart',   name: '智慧教室', ico: '💻', cost: 460,  desc: '全工位产量+15%', yield: 0.15 },
      { key: 'industry',name: '产学合作', ico: '🤝', cost: 680,  desc: '学费账单×1.25', price: { bill: 1.25 } },
      { key: 'group',   name: '教育集团', ico: '🌐', cost: 1200, desc: '研学×1.3，解锁终局大单', price: { study: 1.3, bill: 1.2 }, req: 'key' }
    ],

    quota: { base: 220, grow: 60, bonus: 95, boss: 450 },
    maxWorkers: 3, hireCost: 240, workerWage: 38,
    spoilRes: 'bill', hazards: 4, hazardColor: '#b8c8cc',
    decorCount: 16, decorModels: ['tree', 'building', 'lamp', 'sign'], decorColors: ['#1f7a43', '#3a5a78', '#f4c95d', '#a3e635'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '乡村小学' },
      { p: 2, day: 4,  name: '重点中学' },
      { p: 3, day: 8,  name: '知名学府', research: 'key', desc: '礼堂落成' },
      { p: 4, day: 11, name: '双一流大学', research: 'group', desc: '教育集团成立' }
    ],

    events: [
      { text: '招生季开启！学费账单收益走高', priceMul: { bill: 1.35, study: 1.2 } },
      { text: '学科评估冲刺，研学项目受捧', priceMul: { study: 1.4, bill: 1.15 } },
      { text: '校舍检修，疲劳 +18', fatigue: 18 },
      { text: '教材涨价，校友捐赠 +¥120', cash: 120 },
      { text: '实验耗材支出 −¥110', cash: -110 },
      { text: '校友返校日，毕业典礼一票难求', priceMul: { grad: 1.35, bill: 1.2 } }
    ],

    achievements: [
      { key: 'first',  name: '开学大吉', ico: '🏫', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '育人达人', ico: '🎓', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破500', ico: '💰', desc: '单日营收 ≥500', test: function (s) { return s.maxDayRev >= 500; } },
      { key: 'tech',   name: '研发展满', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '教师满员', ico: '👥', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '双一流', ico: '🏆', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局庆典', ico: '🎓', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
