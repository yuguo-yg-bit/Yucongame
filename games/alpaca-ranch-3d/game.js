(function () {
  'use strict';
  /* 云绒牧场 · 羊驼大亨 —— 种草放牧→剃毛清洗→纺线织造→臻品奢侈品，畜牧纺织链 + 绒毛行情博弈 */
  new Tycoon3D({
    id: 'alpaca-ranch-3d',
    title: '云绒牧场 · 羊驼大亨',
    seed: 4111,
    world: { mode: 'third', ground: '#476b45', playerColor: '#fde68a', size: 22, start: [0, 14], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 2000, rent: 125, rep: 50 },

    res: [
      { key: 'grassseed', name: '牧草种', ico: '🌱', base: 5 },
      { key: 'feed',  name: '精饲料', ico: '🌾', base: 4 },
      { key: 'cleaner',name: '清洗剂', ico: '🧴', base: 6 },
      { key: 'box',   name: '锦盒',     ico: '🎁', base: 7 },
      { key: 'grass', name: '牧草',     ico: '🌿', base: 0, buy: false },
      { key: 'wool',  name: '原毛',     ico: '🧶', base: 0, buy: false },
      { key: 'cleanwool',name:'净毛',   ico: '☁️', base: 0, buy: false },
      { key: 'yarn',  name: '毛线',     ico: '🧵', base: 0, buy: false },
      { key: 'blanket',name: '毛毯',    ico: '🛏️', base: 44, sell: true },
      { key: 'cashmere',name:'羊绒披肩', ico: '🧣', base: 76, sell: true },
      { key: 'luxury',name: '云绒奢侈品', ico: '👑', base: 148, sell: true }
    ],
    startInv: { grassseed: 8, feed: 8, cleaner: 4, box: 4 },

    stations: [
      { key: 'plant', name: '种植牧草', model: 'tree',      x: -8, z: -6,  color: '#4a8a4a', s: 1.3,  in: { grassseed: 1, feed: 1 }, out: { grass: 3 },   cd: 2.4, equip: 'plant', score: 6 },
      { key: 'shear', name: '放牧剃毛', model: 'fence',     x: -4, z: -9,  color: '#e7d8a8', s: 1.2,  in: { grass: 3 },              out: { wool: 3 },    cd: 2.6, equip: 'shear', score: 7 },
      { key: 'wash',  name: '清洗梳理', model: 'barrel',    x: 0,  z: -10, color: '#7dd3fc', s: 1.25, in: { wool: 3, cleaner: 1 },   out: { cleanwool: 3 },cd: 2.4, equip: 'wash', score: 8 },
      { key: 'spin',  name: '纺成毛线', model: 'machine',   x: 4,  z: -9,  color: '#c084fc', s: 1.2,  in: { cleanwool: 3 },         out: { yarn: 3 },    cd: 2.4, equip: 'spin', score: 8 },
      { key: 'weave', name: '编织毛毯', model: 'chest',     x: 8,  z: -6,  color: '#3b82f6', s: 1.25, in: { yarn: 3, box: 1 },      out: { blanket: 2 }, cd: 2.6, equip: 'weave', score: 10 },
      { key: 'fine',  name: '细毛纺织', model: 'building',  x: -8, z: -1,  color: '#b5462f', s: 1.3,  in: { yarn: 3 },             out: { cashmere: 2 },cd: 3.0, equip: 'spin', score: 13, reqResearch: 'finewool' },
      { key: 'lux',   name: '织造臻品', model: 'sign',      x: 0,  z: -2,  color: '#6b4f8a', s: 1.3,  in: { cashmere: 2, box: 1 },  out: { luxury: 1 },  cd: 3.2, equip: 'weave', score: 16, reqResearch: 'weaving' }
    ],

    equipList: [
      { key: 'plant', name: '牧草田',   ico: '🌱', cost: 160, max: 4 },
      { key: 'shear', name: '剪毛棚',   ico: '✂️', cost: 180, max: 4 },
      { key: 'wash',  name: '清洗坊',   ico: '🧴', cost: 170, max: 4 },
      { key: 'spin',  name: '纺纱机',   ico: '🧵', cost: 200, max: 4 },
      { key: 'weave', name: '织造车间', ico: '🛏️', cost: 230, max: 4 },
      { key: 'brand', name: '云绒品牌', ico: '👑', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'finewool', name: '细毛纺', ico: '🧣', cost: 500,  desc: '解锁羊绒披肩' },
      { key: 'weaving',  name: '织造工艺', ico: '🧵', cost: 680, desc: '解锁云绒奢侈品' },
      { key: 'grass',    name: '优良草种', ico: '🌿', cost: 780, yield: 0.15 },
      { key: 'brand',    name: '云绒品牌', ico: '👑', cost: 1200, price: { blanket: 1.25, cashmere: 1.25, luxury: 1.25 }, req: 'finewool' }
    ],

    quota: { base: 215, grow: 63, bonus: 95, boss: 500 },
    maxWorkers: 3, hireCost: 250, workerWage: 35,
    spoilRes: 'wool', hazards: 3, hazardColor: '#9aa5b1',
    decorCount: 18, decorModels: ['fence', 'tree', 'lamp', 'crate'], decorColors: ['#8a6236', '#2f7a43', '#f4c95d', '#a67c46'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '山坡荒牧' },
      { p: 2, day: 4,  name: '云绒牧场' },
      { p: 3, day: 8,  name: '纺织工坊', research: 'finewool', desc: '羊绒披肩投产' },
      { p: 4, day: 11, name: '羊绒名庄', research: 'brand', desc: '云绒品牌成立' }
    ],

    events: [
      { text: '剪毛季！羊绒收购价大涨', priceMul: { cashmere: 1.35, luxury: 1.2 } },
      { text: '绒毛展销会，云绒臻品抢手', priceMul: { luxury: 1.4, cashmere: 1.3 } },
      { text: '暴雨冲毁牧草，牧工疲劳 +20', fatigue: 20 },
      { text: '收购商预付 +¥160', cash: 160 },
      { text: '疫病防治支出 −¥130', cash: -130 },
      { text: '牧羊犬走失，全牧疲劳 +15', fatigue: 15 }
    ],

    achievements: [
      { key: 'first',  name: '首茬剪毛', ico: '🧶', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '绒销四方', ico: '📤', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日进斗金', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '纺织全艺', ico: '👑', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '牧工满员', ico: '👷', desc: '雇佣 3 名牧工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '羊绒名庄', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
