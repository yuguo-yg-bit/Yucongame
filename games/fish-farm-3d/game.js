(function () {
  'use strict';
  /* 碧波渔场 · 养鱼大亨 —— 投苗养殖→净水分拣→冰鲜晾晒→繁育鱼子酱，生态养殖链 + 水产行情博弈 */
  new Tycoon3D({
    id: 'fish-farm-3d',
    title: '碧波渔场 · 养鱼大亨',
    seed: 2110,
    world: { mode: 'third', ground: '#2f5a52', playerColor: '#7dd3fc', size: 22, start: [0, 14], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 2000, rent: 120, rep: 50 },

    res: [
      { key: 'fry',    name: '鱼苗',     ico: '🐟', base: 6 },
      { key: 'feed',   name: '饲料',     ico: '🌾', base: 4 },
      { key: 'water',  name: '净水剂',   ico: '💧', base: 5 },
      { key: 'ice',    name: '冰盒',     ico: '🧊', base: 8 },
      { key: 'fish',   name: '成鱼',     ico: '🐠', base: 0, buy: false },
      { key: 'clean',  name: '净鱼',     ico: '✨', base: 0, buy: false },
      { key: 'grade',  name: '分拣鱼',   ico: '🔱', base: 0, buy: false },
      { key: 'fresh',  name: '冰鲜鱼',   ico: '🐡', base: 42, sell: true },
      { key: 'dried',  name: '风味鱼干', ico: '🍥', base: 68, sell: true },
      { key: 'caviar', name: '鱼子酱',   ico: '🥄', base: 140, sell: true }
    ],
    startInv: { fry: 8, feed: 8, water: 4, ice: 4 },

    stations: [
      { key: 'rear',  name: '投喂养殖', model: 'water',     x: -8, z: -6,  color: '#2b8fb3', s: 1.3,  in: { fry: 2, feed: 2 },     out: { fish: 3 },    cd: 2.4, equip: 'rear', score: 6 },
      { key: 'purify',name: '水质净化', model: 'barrel',    x: -4, z: -9,  color: '#38bdf8', s: 1.2,  in: { fish: 3, water: 1 },   out: { clean: 3 },   cd: 2.4, equip: 'purify', score: 7 },
      { key: 'sort',  name: '分拣分级', model: 'shelf',     x: 0,  z: -10, color: '#94a3b8', s: 1.25, in: { clean: 3 },            out: { grade: 3 },  cd: 2.2, equip: 'sort', score: 8 },
      { key: 'icepk', name: '冰鲜打包', model: 'chest',     x: 4,  z: -9,  color: '#3b82f6', s: 1.25, in: { grade: 3, ice: 1 },    out: { fresh: 2 },  cd: 2.6, equip: 'icepk', score: 10 },
      { key: 'dry',   name: '晾晒风干', model: 'building',  x: 8,  z: -6,  color: '#e0a458', s: 1.3,  in: { grade: 3 },            out: { dried: 2 },  cd: 2.8, equip: 'icepk', score: 12, reqResearch: 'drying' },
      { key: 'breed', name: '良种繁育', model: 'sign',      x: -8, z: -1,  color: '#b5462f', s: 1.3,  in: { grade: 3, ice: 1 },    out: { caviar: 1 }, cd: 3.2, equip: 'sort', score: 16, reqResearch: 'breeding' }
    ],

    equipList: [
      { key: 'rear',  name: '养殖网箱', ico: '🐟', cost: 170, max: 4 },
      { key: 'purify',name: '净水泵站', ico: '💧', cost: 170, max: 4 },
      { key: 'sort',  name: '分拣台',   ico: '🔱', cost: 190, max: 4 },
      { key: 'icepk', name: '冷链车间', ico: '🧊', cost: 230, max: 4 },
      { key: 'aerator',name:'增氧设备', ico: '🫧', cost: 280, max: 4 },
      { key: 'coldchain',name:'冷链品牌',ico:'❄️', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'drying',    name: '晾晒工艺', ico: '🍥', cost: 500,  desc: '解锁风味鱼干' },
      { key: 'breeding',  name: '良种繁育', ico: '🥄', cost: 680,  desc: '解锁鱼子酱' },
      { key: 'aeration',  name: '增氧技术', ico: '🫧', cost: 780,  yield: 0.15 },
      { key: 'coldchain', name: '冷链体系', ico: '❄️', cost: 1200, price: { fresh: 1.25, dried: 1.25, caviar: 1.25 }, req: 'drying' }
    ],

    quota: { base: 210, grow: 62, bonus: 95, boss: 500 },
    maxWorkers: 3, hireCost: 250, workerWage: 35,
    spoilRes: 'fish', hazards: 3, hazardColor: '#c084fc',
    decorCount: 18, decorModels: ['rock', 'fence', 'lamp', 'barrel'], decorColors: ['#5f6f66', '#8a6236', '#f4c95d', '#3f7f5f'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '家庭鱼塘' },
      { p: 2, day: 4,  name: '生态渔场' },
      { p: 3, day: 8,  name: '水产加工', research: 'drying', desc: '鱼干产线投产' },
      { p: 4, day: 11, name: '渔业集团', research: 'coldchain', desc: '冷链体系建成' }
    ],

    events: [
      { text: '鱼价暴涨！冰鲜鱼收购价飙升', priceMul: { fresh: 1.35, dried: 1.2 } },
      { text: '水产展销会，鱼子酱供不应求', priceMul: { caviar: 1.4, dried: 1.3 } },
      { text: '水体富营养化，渔工疲劳 +20', fatigue: 20 },
      { text: '老商户预付订金 +¥160', cash: 160 },
      { text: '病害防治支出 −¥130', cash: -130 },
      { text: '暴雨搅塘，全池疲劳 +15', fatigue: 15 }
    ],

    achievements: [
      { key: 'first',  name: '首网出鱼', ico: '🐟', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '鲜销四方', ico: '📤', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日进斗金', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '养殖全艺', ico: '🥄', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '渔工满员', ico: '👷', desc: '雇佣 3 名工人', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '渔业集团', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
