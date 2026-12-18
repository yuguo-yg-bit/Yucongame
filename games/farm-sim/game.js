(function () {
  'use strict';
  /* 农场物语 · 四季丰饶谷 —— 育种播种灌溉收割加工品牌产业链 + 丰谷终局大单 */
  new Tycoon3D({
    id: 'farm-sim', title: '农场物语 3D', seed: 3101,
    world: { mode: 'third', ground: '#3a5a2f', playerColor: '#fbbf24', size: 22, start: [0, 16], camDist: 6.6, fogStart: 34, fogEnd: 96 },
    sim: { days: 12, dayLength: 66, cash: 2600, rent: 220, rep: 50 },
    res: [
      { key: 'seed',   name: '作物种子', ico: '🌱', base: 10 },
      { key: 'fert',   name: '有机肥料', ico: '💩', base: 9 },
      { key: 'water',  name: '灌溉水源', ico: '💧', base: 7 },
      { key: 'part',   name: '农机配件', ico: '⚙️', base: 11 },
      { key: 'fuel',   name: '加工燃料', ico: '🔥', base: 12 },
      { key: 'sprout', name: '健壮秧苗', ico: '🌿', base: 0, buy: false },
      { key: 'sapling',name: '青苗',      ico: '🌾', base: 0, buy: false },
      { key: 'ripe',   name: '成熟作物', ico: '🌻', base: 0, buy: false },
      { key: 'grain',  name: '原粮鲜果', ico: '🍅', base: 0, buy: false },
      { key: 'flour',  name: '面粉果酱', ico: '🥫', base: 42, sell: true },
      { key: 'gift',   name: '丰谷礼盒', ico: '🎁', base: 66, sell: true },
      { key: 'gold',   name: '金穗礼盒', ico: '🏆', base: 108, sell: true }
    ],
    startInv: { seed: 10, fert: 8, water: 10, part: 6, fuel: 6 },
    stations: [
      { key: 'breed',   name: '育种床',   model: 'bed',      x: -9,   z: -6,  color: '#4d7c2f', s: 1.15, in: { seed: 2, fert: 1 },        out: { sprout: 2 },           cd: 2.0, equip: 'breed',   score: 6 },
      { key: 'sow',     name: '播种机',   model: 'machine',  x: -5.5, z: -9,  color: '#5f8f3a', s: 1.15, in: { sprout: 1, water: 2 },      out: { sapling: 2 },          cd: 2.2, equip: 'sow',     score: 8 },
      { key: 'irrigate',name: '灌溉区',   model: 'water',    x: -2,   z: -10, color: '#3b9bd6', s: 1.2,  in: { sapling: 1, part: 2 },      out: { ripe: 2 },             cd: 2.4, equip: 'irrig',   score: 9 },
      { key: 'harvest', name: '收割台',   model: 'machine',  x: 2,    z: -10, color: '#c99a2e', s: 1.15, in: { ripe: 2 },                  out: { grain: 2 },            cd: 2.4, equip: 'harvest', score: 10 },
      { key: 'workshop',name: '加工作坊', model: 'oven',     x: 5.5,  z: -9,  color: '#d97706', s: 1.2,  in: { grain: 2, fuel: 1 },        out: { flour: 2, gift: 1 },   cd: 2.6, equip: 'workshop',score: 12 },
      { key: 'barn',    name: '金色谷仓', model: 'building', x: 0,    z: -3,  color: '#facc15', s: 1.3,  in: { flour: 2, gift: 1 },        out: { gold: 2 },             cd: 3.0, equip: 'barn',    score: 16, reqResearch: 'eco' }
    ],
    equipList: [
      { key: 'breed',   name: '育种大棚', ico: '🌱', cost: 120, max: 4 },
      { key: 'sow',     name: '播种农机', ico: '🚜', cost: 140, max: 4 },
      { key: 'irrig',   name: '滴灌系统', ico: '💧', cost: 150, max: 4 },
      { key: 'harvest', name: '联合收割机', ico: '🌾', cost: 170, max: 4 },
      { key: 'workshop',name: '食品加工厂', ico: '🏭', cost: 190, max: 4 },
      { key: 'barn',    name: '金色谷仓', ico: '🏆', cost: 300, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'drip',   name: '滴灌技术', ico: '💧', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'organic',name: '有机肥料', ico: '🍀', cost: 640,  desc: '育种/灌溉产量再 +12%', yield: 0.12, req: 'drip' },
      { key: 'brand',  name: '山谷品牌', ico: '🏷️', cost: 820,  desc: '丰谷礼盒售价 ×1.25', price: { gift: 1.25 }, req: 'organic' },
      { key: 'eco',    name: '生态农业', ico: '🌍', cost: 1180, desc: '解锁金色谷仓与丰谷大单', price: { gold: 1.3 }, req: 'brand' }
    ],
    quota: { base: 230, grow: 58, bonus: 95, boss: 480 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'gift', hazards: 5, hazardColor: '#8b5cf6',
    decorCount: 18, decorModels: ['tree', 'pine', 'fence', 'lamp', 'rock'], decorColors: ['#3a6b2f', '#86efac', '#f4c95d'],
    bonusModel: 'coin', bonusRes: 'seed',
    phases: [
      { p: 1, day: 1,  name: '荒坡薄田' },
      { p: 2, day: 4,  name: '灌溉农场', research: 'drip', desc: '滴灌技术上线' },
      { p: 3, day: 8,  name: '生态庄园', research: 'organic', desc: '有机肥料投入' },
      { p: 4, day: 11, name: '金色丰收谷仓', research: 'eco', desc: '生态农业挂牌' }
    ],
    events: [
      { text: '春耕补贴到账 +¥160', cash: 160 },
      { text: '梅雨季节，灌溉水源紧俏', priceMul: { gold: 1.2 } },
      { text: '丰收节！丰谷礼盒走俏', priceMul: { gift: 1.35, gold: 1.3 } },
      { text: '病虫害突发，疲劳 +20', fatigue: 20 },
      { text: '粮价暴涨，面粉果酱溢价', priceMul: { flour: 1.4 } },
      { text: '收购商来访，金穗礼盒高价', priceMul: { gold: 1.4, gift: 1.15 } }
    ],
    achievements: [
      { key: 'first', name: '开荒', ico: '🌱', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'harvest',name: '首收', ico: '🌾', desc: '累计产出 22 件', test: function (s) { return s.totalProduced >= 22; } },
      { key: 'rich',  name: '单季破600', ico: '💰', desc: '单季营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',  name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',  name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'gold',  name: '金色谷仓', ico: '🏆', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',  name: '四季丰谷大单', ico: '🎉', desc: '第 12 季达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();