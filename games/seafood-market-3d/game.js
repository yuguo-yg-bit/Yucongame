(function () {
  'use strict';
  /* 潮汐海鲜码头 · 水产大亨 —— 收购→分拣→清洗→加工→冷链→包装→鱼干罐头刺身，水产加工链 + 鲜度行情 */
  new Tycoon3D({
    id: 'seafood-market-3d',
    title: '潮汐海鲜码头 · 水产大亨',
    seed: 3749,
    world: { mode: 'third', ground: '#204352', playerColor: '#67e8f9', size: 20, start: [0, 14], camDist: 6.2, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 72, cash: 2000, rent: 122, rep: 50 },

    res: [
      { key: 'fish',    name: '鲜鱼',   ico: '🐟', base: 6 },
      { key: 'ice',     name: '冰块',   ico: '🧊', base: 4 },
      { key: 'spice',   name: '调料',   ico: '🧂', base: 3 },
      { key: 'can',     name: '铁罐',   ico: '🥫', base: 5 },
      { key: 'box',     name: '包装箱', ico: '📦', base: 4 },
      { key: 'rawfish', name: '收购鲜货', ico: '🐟', base: 0, buy: false },
      { key: 'cleanfish', name: '净鱼',  ico: '🐠', base: 0, buy: false },
      { key: 'semi',    name: '半成品', ico: '🍥', base: 0, buy: false },
      { key: 'cold',    name: '冷链品', ico: '❄️', base: 0, buy: false },
      { key: 'dried',   name: '鱼干',   ico: '🐟', base: 45, sell: true },
      { key: 'canfood', name: '海鲜罐头', ico: '🥫', base: 80, sell: true },
      { key: 'sashimi', name: '刺身拼盘', ico: '🍣', base: 152, sell: true }
    ],
    startInv: { fish: 5, ice: 4, spice: 4, can: 3, box: 4 },

    stations: [
      { key: 'buy',    name: '收购鲜货', model: 'counter',  x: -8, z: -6,  color: '#38bdf8', s: 1.25, in: { fish: 3 },                       out: { rawfish: 3 },   cd: 2.4, equip: 'dock',    score: 6 },
      { key: 'sort',   name: '分拣清洗', model: 'sink',     x: -4, z: -9,  color: '#22d3ee', s: 1.2,  in: { rawfish: 3 },                    out: { cleanfish: 3 }, cd: 2.2, equip: 'sort',    score: 7 },
      { key: 'process',name: '加工',     model: 'oven',     x: 0,  z: -10, color: '#fb923c', s: 1.25, in: { cleanfish: 3, spice: 1 },         out: { semi: 3 },      cd: 2.6, equip: 'process', score: 8 },
      { key: 'cold',   name: '冷链锁鲜', model: 'ice',      x: 4,  z: -9,  color: '#7dd3fc', s: 1.3,  in: { semi: 3, ice: 1 },                out: { cold: 3 },      cd: 2.6, equip: 'cold',    score: 9 },
      { key: 'pack',   name: '鱼干包装', model: 'crate',    x: 8,  z: -6,  color: '#f4c95d', s: 1.2,  in: { cold: 3, box: 1 },                out: { dried: 2 },     cd: 2.8, equip: 'pack',    score: 11 },
      { key: 'can',    name: '海鲜罐头', model: 'machine',  x: -8, z: -1,  color: '#c084fc', s: 1.3,  in: { cold: 3, can: 1, box: 1 },        out: { canfood: 2 },   cd: 3.0, equip: 'process', score: 14, reqResearch: 'deepprocess' },
      { key: 'sashimi',name: '刺身拼盘', model: 'sign',     x: 0,  z: -2,  color: '#fb7185', s: 1.3,  in: { canfood: 2, ice: 1, box: 1 },     out: { sashimi: 1 },   cd: 3.2, equip: 'pack',    score: 17, reqResearch: 'sashimi' }
    ],

    equipList: [
      { key: 'dock',    name: '收购码头', ico: '⚓', cost: 160, max: 4 },
      { key: 'sort',    name: '分拣台',   ico: '🔪', cost: 175, max: 4 },
      { key: 'process', name: '加工线',   ico: '🔥', cost: 195, max: 4 },
      { key: 'cold',    name: '冷库',     ico: '🧊', cost: 215, max: 4 },
      { key: 'pack',    name: '包装线',   ico: '📦', cost: 240, max: 4 },
      { key: 'brand',   name: '码头品牌', ico: '👑', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'coldchain', name: '急速冷链', ico: '🧊', cost: 480, desc: '延长保鲜 / 全产线增产', yield: 0.12 },
      { key: 'deepprocess', name: '精加工', ico: '🥫', cost: 650, desc: '解锁海鲜罐头' },
      { key: 'sashimi', name: '刺身工艺', ico: '🍣', cost: 780, desc: '解锁刺身拼盘', req: 'deepprocess' },
      { key: 'brand',   name: '码头品牌', ico: '👑', cost: 1100, price: { dried: 1.25, canfood: 1.25, sashimi: 1.25 }, req: 'deepprocess' }
    ],

    quota: { base: 212, grow: 63, bonus: 95, boss: 480 },
    maxWorkers: 3, hireCost: 250, workerWage: 37,
    spoilRes: 'cold', hazards: 4, hazardColor: '#f472b6',
    decorCount: 18, decorModels: ['counter', 'crate', 'barrel', 'sign'], decorColors: ['#2f6a7a', '#8a6236', '#3a5a6a', '#1f6b45'],
    bonusModel: 'fish', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '路边小摊' },
      { p: 2, day: 4,  name: '码头水产店' },
      { p: 3, day: 8,  name: '加工冷库', research: 'deepprocess', desc: '海鲜罐头投产' },
      { p: 4, day: 11, name: '城市水产行', research: 'sashimi', desc: '刺身拼盘上市' }
    ],

    events: [
      { text: '开渔节！鲜货充足，水产批发价大涨', priceMul: { dried: 1.3, canfood: 1.2 } },
      { text: '酒楼集中采购，刺身拼盘抢手', priceMul: { sashimi: 1.4, canfood: 1.25 } },
      { text: '休渔期供货紧张，成本上升 fatigue +18', fatigue: 18 },
      { text: '批发商预付货款 +¥160', cash: 160 },
      { text: '制冰设备维护 −¥130', cash: -130 },
      { text: '滑溜水母群，全码头 fatigue +15', fatigue: 15 }
    ],

    achievements: [
      { key: 'first',  name: '首网开张', ico: '🐟', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '货通四方', ico: '📤', desc: '累计出货 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日进斗金', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '水产全艺', ico: '🧊', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '伙计满员', ico: '👷', desc: '雇佣 3 名伙计', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '水产大行', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局大单', ico: '🏅', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
