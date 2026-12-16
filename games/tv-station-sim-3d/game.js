(function () {
  'use strict';
  /* 电视台大亨 3D · 收视帝国 —— 采编录制演播招商播出黄金大剧产业链 + 终局大单 */
  new Tycoon3D({
    id: 'tv-station-sim-3d',
    title: '电视台大亨 3D',
    seed: 7105,
    world: { mode: 'third', ground: '#26233a', playerColor: '#f4c95d', size: 22, start: [0, 14], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 62, cash: 2100, rent: 175, rep: 50 },

    res: [
      { key: 'clip',    name: '新闻线索', ico: '📰', base: 11 },
      { key: 'gear',    name: '摄制器材', ico: '🎥', base: 13 },
      { key: 'guest',   name: '嘉宾资源', ico: '🌟', base: 9 },
      { key: 'ad',      name: '广告位',   ico: '📢', base: 12 },
      { key: 'slot',    name: '播出时段', ico: '🕗', base: 8 },
      { key: 'edit',    name: '新闻采编', ico: '📝', base: 0, buy: false },
      { key: 'record',  name: '节目录制', ico: '🎬', base: 0, buy: false },
      { key: 'studio',  name: '演播制作', ico: '🎙️', base: 0, buy: false },
      { key: 'ads',     name: '广告招商', ico: '💼', base: 0, buy: false },
      { key: 'news',    name: '新闻栏目', ico: '📺', base: 50, sell: true },
      { key: 'variety', name: '综艺节目', ico: '🎤', base: 74, sell: true },
      { key: 'drama',   name: '黄金大剧', ico: '🏆', base: 118, sell: true }
    ],
    startInv: { clip: 10, gear: 8, guest: 8, ad: 10, slot: 6 },

    stations: [
      { key: 'edit',    name: '新闻采编', model: 'machine',  x: -8, z: -6,  color: '#0ea5e9', s: 1.15, in: { clip: 2 },             out: { edit: 2 },             cd: 2.0, equip: 'edit',    score: 6 },
      { key: 'record',  name: '节目录制', model: 'counter',  x: -4, z: -9,  color: '#38bdf8', s: 1.15, in: { edit: 1, gear: 2 },    out: { record: 2 },           cd: 2.2, equip: 'record',  score: 8 },
      { key: 'studio',  name: '演播制作', model: 'shelf',    x: 0,  z: -10, color: '#f59e0b', s: 1.15, in: { record: 1, guest: 2 }, out: { studio: 2 },           cd: 2.4, equip: 'studio',  score: 9 },
      { key: 'ads',     name: '广告招商', model: 'cashier',  x: 4,  z: -9,  color: '#a855f7', s: 1.15, in: { studio: 1, ad: 2 },    out: { ads: 2 },              cd: 2.4, equip: 'ads',     score: 10 },
      { key: 'broadcast',name: '节目播出', model: 'sign',    x: 8,  z: -6,  color: '#22d3ee', s: 1.2,  in: { ads: 1, slot: 2 },     out: { news: 2, variety: 1 }, cd: 2.6, equip: 'broadcast',score: 12 },
      { key: 'prime',   name: '黄金档',   model: 'building', x: 0,  z: -2,  color: '#f472b6', s: 1.3,  in: { variety: 2, news: 1 }, out: { drama: 2 },            cd: 3.0, equip: 'prime',   score: 16, reqResearch: 'golden' }
    ],

    equipList: [
      { key: 'edit',      name: '采编工作台', ico: '📝', cost: 120, max: 4 },
      { key: 'record',    name: '录制棚',    ico: '🎥', cost: 140, max: 4 },
      { key: 'studio',    name: '演播室',    ico: '🎙️', cost: 160, max: 4 },
      { key: 'ads',       name: '招商团队',  ico: '💼', cost: 170, max: 4 },
      { key: 'broadcast', name: '播出机房',  ico: '📡', cost: 190, max: 4 },
      { key: 'prime',     name: '黄金剧场',  ico: '🏆', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'digital', name: '数字采编', ico: '💻', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'hd',      name: '高清制播', ico: '📹', cost: 640,  desc: '综艺节目录售价 ×1.25', price: { variety: 1.25 } },
      { key: 'star',    name: '明星战略', ico: '⭐', cost: 820,  desc: '新闻栏目售价 ×1.3', price: { news: 1.3 } },
      { key: 'golden',  name: '黄金大剧', ico: '🏆', cost: 1180, desc: '解锁黄金档与终局大剧', price: { drama: 1.3 } }
    ],

    quota: { base: 225, grow: 59, bonus: 102, boss: 490 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'drama', hazards: 5, hazardColor: '#f87171',
    decorCount: 18, decorModels: ['chair', 'table', 'lamp', 'crate', 'barrel'], decorColors: ['#3f8a5c', '#9a6b40', '#f4c95d', '#8a6236'],
    bonusModel: 'coin', bonusRes: 'clip',

    phases: [
      { p: 1, day: 1,  name: '社区小台' },
      { p: 2, day: 4,  name: '城市电视台', research: 'digital', desc: '数字采编上线' },
      { p: 3, day: 8,  name: '卫星频道', research: 'hd', desc: '高清制播开播' },
      { p: 4, day: 11, name: '收视帝国', research: 'golden', desc: '黄金大剧热播' }
    ],

    events: [
      { text: '黄金时段！新闻与综艺收视飙升', priceMul: { news: 1.35, variety: 1.3 } },
      { text: '爆款综艺冠名，综艺溢价', priceMul: { variety: 1.45 } },
      { text: '设备检修，疲劳 +20', fatigue: 20 },
      { text: '广告招商分成 +¥155', cash: 155 },
      { text: '版权采购支出 −¥135', cash: -135 },
      { text: '年度大剧热播，黄金大剧溢价', priceMul: { drama: 1.4, variety: 1.15 } }
    ],

    achievements: [
      { key: 'first',   name: '开台大吉', ico: '📺', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller',  name: '收视达人', ico: '🏷️', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',    name: '日营收破650', ico: '💰', desc: '单日营收 ≥650', test: function (s) { return s.maxDayRev >= 650; } },
      { key: 'tech',    name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',   name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',    name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire',  name: '收视帝国', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',    name: '黄金大剧', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
