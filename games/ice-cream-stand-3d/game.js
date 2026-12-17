(function () {
  'use strict';
  /* 甜蜜冰淇淋工坊 · 冷饮大亨 —— 熬浆→凝冻→成型→速冻→装饰包装→雪糕甜筒限量款，冷饮生产线 + 天气行情 */
  new Tycoon3D({
    id: 'ice-cream-stand-3d',
    title: '甜蜜冰淇淋工坊 · 冷饮大亨',
    seed: 2823,
    world: { mode: 'third', ground: '#33452f', playerColor: '#f9a8d4', size: 20, start: [0, 14], camDist: 6.2, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 72, cash: 2000, rent: 115, rep: 50 },

    res: [
      { key: 'milk',    name: '鲜奶',   ico: '🥛', base: 5 },
      { key: 'cream',   name: '奶油',   ico: '🧈', base: 6 },
      { key: 'sugar',   name: '砂糖',   ico: '🍬', base: 3 },
      { key: 'fruit',   name: '鲜果',   ico: '🍓', base: 7 },
      { key: 'cone',    name: '脆筒',   ico: '🍦', base: 4 },
      { key: 'box',     name: '包装盒', ico: '📦', base: 3 },
      { key: 'base',    name: '奶浆',   ico: '🥣', base: 0, buy: false },
      { key: 'gelato',  name: '凝冻',   ico: '🍧', base: 0, buy: false },
      { key: 'scoop',   name: '成型球', ico: '🍡', base: 0, buy: false },
      { key: 'frozen',  name: '速冻品', ico: '❄️', base: 0, buy: false },
      { key: 'popsicle',name: '雪糕',   ico: '🍦', base: 44, sell: true },
      { key: 'coneice', name: '脆筒甜筒', ico: '🍦', base: 78, sell: true },
      { key: 'flagship',name: '限量旗舰款', ico: '👑', base: 148, sell: true }
    ],
    startInv: { milk: 4, cream: 4, sugar: 4, fruit: 3, cone: 3, box: 4 },

    stations: [
      { key: 'cook',   name: '熬浆',     model: 'oven',     x: -8, z: -6,  color: '#fbbf24', s: 1.25, in: { milk: 1, cream: 1, sugar: 1 },     out: { base: 3 },   cd: 2.4, equip: 'cook',   score: 6 },
      { key: 'freeze', name: '凝冻',     model: 'machine',  x: -4, z: -9,  color: '#7dd3fc', s: 1.2,  in: { base: 3, fruit: 1 },                out: { gelato: 3 }, cd: 2.4, equip: 'freeze', score: 7 },
      { key: 'shape',  name: '成型',     model: 'counter',  x: 0,  z: -10, color: '#f9a8d4', s: 1.2,  in: { gelato: 3 },                         out: { scoop: 3 },  cd: 2.4, equip: 'shape',  score: 8 },
      { key: 'quick',  name: '速冻',     model: 'ice',      x: 4,  z: -9,  color: '#bae6fd', s: 1.3,  in: { scoop: 3 },                          out: { frozen: 3 }, cd: 2.6, equip: 'quick',  score: 9 },
      { key: 'pack',   name: '装饰包装', model: 'table',    x: 8,  z: -6,  color: '#f472b6', s: 1.2,  in: { frozen: 3, box: 1 },                out: { popsicle: 2 }, cd: 2.8, equip: 'pack', score: 11 },
      { key: 'cone',   name: '脆筒甜筒', model: 'cone',     x: -8, z: -1,  color: '#fb923c', s: 1.3,  in: { frozen: 3, cone: 1, box: 1 },       out: { coneice: 2 }, cd: 3.0, equip: 'pack', score: 14, reqResearch: 'conecraft' },
      { key: 'flag',   name: '限量旗舰', model: 'sign',     x: 0,  z: -2,  color: '#e879f9', s: 1.3,  in: { coneice: 2, fruit: 1, box: 1 },     out: { flagship: 1 }, cd: 3.2, equip: 'pack', score: 17, reqResearch: 'italian' }
    ],

    equipList: [
      { key: 'cook',   name: '熬浆锅',   ico: '🍲', cost: 160, max: 4 },
      { key: 'freeze', name: '凝冻机',   ico: '❄️', cost: 180, max: 4 },
      { key: 'shape',  name: '成型台',   ico: '🍡', cost: 180, max: 4 },
      { key: 'quick',  name: '速冻柜',   ico: '🧊', cost: 210, max: 4 },
      { key: 'pack',   name: '包装线',   ico: '📦', cost: 240, max: 4 },
      { key: 'brand',  name: '网红品牌', ico: '👑', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'italian', name: '意式凝冻', ico: '🍨', cost: 480,  desc: '解锁限量旗舰款' },
      { key: 'conecraft', name: '脆筒工艺', ico: '🍦', cost: 640, desc: '解锁脆筒甜筒' },
      { key: 'coldchain', name: '冷链锁鲜', ico: '🧊', cost: 720, yield: 0.15 },
      { key: 'brand',   name: '网红品牌', ico: '👑', cost: 1100, price: { popsicle: 1.25, coneice: 1.25, flagship: 1.25 }, req: 'italian' }
    ],

    quota: { base: 205, grow: 60, bonus: 95, boss: 460 },
    maxWorkers: 3, hireCost: 250, workerWage: 36,
    spoilRes: 'frozen', hazards: 3, hazardColor: '#fb7185',
    decorCount: 18, decorModels: ['table', 'chair', 'sign', 'counter'], decorColors: ['#f9a8d4', '#fbbf24', '#f472b6', '#a3e635'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '街角小铺' },
      { p: 2, day: 4,  name: '社区甜品店' },
      { p: 3, day: 8,  name: '网红冷饮坊', research: 'conecraft', desc: '脆筒甜筒投产' },
      { p: 4, day: 11, name: '冰淇淋名店', research: 'brand', desc: '网红品牌成立' }
    ],

    events: [
      { text: '热浪来袭！冷饮全线畅销涨价', priceMul: { popsicle: 1.35, coneice: 1.3, flagship: 1.2 } },
      { text: '夏日美食节，限量旗舰款抢手', priceMul: { flagship: 1.4, coneice: 1.25 } },
      { text: '阴雨连绵，客流减少 fatigue +18', fatigue: 18 },
      { text: '团购客户预付 +¥150', cash: 150 },
      { text: '冷柜电费支出 −¥120', cash: -120 },
      { text: '熊孩子闹腾，全店疲劳 +15', fatigue: 15 }
    ],

    achievements: [
      { key: 'first',  name: '首支出炉', ico: '🍦', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '甜销四方', ico: '📤', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日进斗金', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '冷饮全艺', ico: '🍨', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '店员满员', ico: '👷', desc: '雇佣 3 名店员', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '冷饮名店', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局大单', ico: '🏅', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
