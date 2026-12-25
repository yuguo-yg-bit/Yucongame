(function () {
  'use strict';
  /* 洗车店大亨 3D —— 真 WebGL 第二视角俯视走动深度经营：预洗→泡沫/打蜡→内饰→镀晶汽车美容产业链 */
  window.__TYCOON = new Tycoon3D({
    id: 'car-wash-sim',
    title: '洗车店大亨 3D',
    seed: 6421,
    world: {
      mode: 'third', ground: '#1f2933', playerColor: '#38bdf8',
      size: 20, start: [0, 16], camDist: 6.4, camHeight: 3.6,
      fogStart: 30, fogEnd: 92
    },
    sim: { days: 12, dayLength: 70, cash: 2500, rent: 165, rep: 50 },
    res: [
      { key: 'water', name: '净水', ico: '💧', base: 6 },
      { key: 'soap', name: '洗车泡沫', ico: '🧽', base: 10 },
      { key: 'wax', name: '棕榈蜡', ico: '🕯️', base: 16 },
      { key: 'coat', name: '镀晶液', ico: '💎', base: 26 },
      { key: 'cloth', name: '纤维巾', ico: '🧻', base: 8 },
      { key: 'freshener', name: '香氛剂', ico: '🌸', base: 12 },
      { key: 'clean', name: '预洗车身', ico: '🚿', base: 0, buy: false },
      { key: 'foam', name: '泡沫精洗', ico: '🫧', base: 62, sell: true },
      { key: 'detail', name: '内饰精护', ico: '🛋️', base: 95, sell: true },
      { key: 'waxed', name: '打蜡上光', ico: '✨', base: 148, sell: true },
      { key: 'crystal', name: '镀晶封釉', ico: '💎', base: 245, sell: true }
    ],
    startInv: { water: 10, soap: 7, wax: 5, coat: 3, cloth: 7, freshener: 5 },
    stations: [
      { key: 'prewash', name: '预洗工位', model: 'counter', x: -9, z: -9, color: '#38bdf8', s: 1.25, solid: true, in: { water: 2, soap: 1 }, out: { clean: 2 }, cd: 1.9, equip: 'prewash', score: 7 },
      { key: 'foam', name: '泡沫精洗机', model: 'machine', x: -2, z: -12, color: '#7dd3fc', s: 1.25, solid: true, in: { clean: 2, soap: 1 }, out: { foam: 2 }, cd: 2.2, equip: 'foam', score: 10 },
      { key: 'interior', name: '内饰精护间', model: 'shelf', x: 5, z: -12, color: '#f472b6', s: 1.25, solid: true, in: { foam: 1, freshener: 1, cloth: 1 }, out: { detail: 2 }, cd: 2.5, equip: 'interior', score: 14, reqResearch: 'interior' },
      { key: 'waxbay', name: '打蜡抛光位', model: 'building', x: 11, z: -5, color: '#f59e0b', s: 1.3, solid: true, in: { clean: 2, wax: 1, cloth: 1 }, out: { waxed: 2 }, cd: 2.7, equip: 'wax', score: 17, reqResearch: 'wax' },
      { key: 'crystal', name: '镀晶无尘间', model: 'portal', x: 1, z: -15, color: '#c084fc', s: 1.25, solid: true, in: { waxed: 1, detail: 1, coat: 1 }, out: { crystal: 2 }, cd: 3.1, equip: 'crystal', score: 24, reqResearch: 'crystal' }
    ],
    equipList: [
      { key: 'prewash', name: '预洗工位', ico: '🚿', cost: 160, max: 4 },
      { key: 'foam', name: '泡沫精洗机', ico: '🫧', cost: 185, max: 4 },
      { key: 'interior', name: '内饰精护间', ico: '🛋️', cost: 225, max: 4 },
      { key: 'wax', name: '打蜡抛光位', ico: '✨', cost: 265, max: 4 },
      { key: 'crystal', name: '镀晶无尘间', ico: '💎', cost: 310, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'eco', name: '循环净水系统', ico: '💧', cost: 430, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'interior', name: '内饰精护认证', ico: '🛋️', cost: 620, desc: '解锁内饰精护间，内饰精护售价 ×1.2', req: 'eco', price: { detail: 1.2 } },
      { key: 'wax', name: '巴西蜡工艺', ico: '✨', cost: 830, desc: '解锁打蜡抛光位，打蜡上光售价 ×1.25', req: 'interior', price: { waxed: 1.25 } },
      { key: 'crystal', name: '纳米镀晶资质', ico: '💎', cost: 1060, desc: '解锁镀晶无尘间，镀晶封釉售价 ×1.3', req: 'wax', price: { crystal: 1.3 } },
      { key: 'landmark', name: '全城美容名店', ico: '🏅', cost: 1400, desc: '全工序产出 +22%', req: 'crystal', yield: 0.22 }
    ],
    quota: { base: 255, grow: 65, bonus: 112, boss: 530 },
    maxWorkers: 3, hireCost: 265, workerWage: 43,
    spoilRes: 'crystal', hazards: 2, hazardColor: '#38bdf8',
    decorCount: 16, decorModels: ['crate', 'lamp', 'chair', 'rock'],
    decorColors: ['#38bdf8', '#7dd3fc', '#f59e0b', '#c084fc'],
    bonusModel: 'coin', bonusRes: 'soap',
    phases: [
      { p: 1, day: 1, name: '路边洗车点' },
      { p: 2, day: 4, name: '精洗工坊' },
      { p: 3, day: 8, name: '汽车美容中心', research: 'wax' },
      { p: 4, day: 11, name: '城市美容名店', research: 'landmark', desc: '车队整容筹备' }
    ],
    events: [
      { text: '梅雨季来临，泡沫精洗溢价 +35%', priceMul: { foam: 1.35 } },
      { text: '豪车车主群包场，镀晶封釉溢价 +30%', priceMul: { crystal: 1.3 } },
      { text: '巴西棕榈蜡到岸涨价，打蜡上光售价 +30%', priceMul: { waxed: 1.3 } },
      { text: '市政限水通知，净水行情走高', priceMul: { water: 1.25 } },
      { text: '老客户预付洗车卡到账 +¥180', cash: 180 },
      { text: '抛光机过载检修，全员疲劳 +18', fatigue: 18 }
    ],
    achievements: [
      { key: 'first', name: '第一桶水', ico: '🚿', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'served', name: '车流不息', ico: '🫧', desc: '累计交付 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '工艺全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '技师满编', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑名店', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'landmark', name: '美容名店', ico: '🏅', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '车队整容', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
