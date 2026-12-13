(function () {
  'use strict';
  /* 自来水厂大亨 3D · 取水→沉淀→过滤→消毒→加压输送，供水与水质经营 */
  new Tycoon3D({
    id: 'water-works-tycoon-3d',
    title: '自来水厂大亨 3D',
    seed: 7701,
    world: { mode: 'third', ground: '#2b5560', playerColor: '#7dd3fc', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 2200, rent: 150, rep: 52 },

    res: [
      { key: 'raw',     name: '原水',    ico: '🌊', base: 0, buy: false },
      { key: 'settled', name: '沉淀水',  ico: '🫙', base: 0, buy: false },
      { key: 'filtered',name: '过滤水',  ico: '💧', base: 0, buy: false },
      { key: 'clean',   name: '消毒净水',ico: '🧪', base: 0, buy: false },
      { key: 'supply',  name: '供水订单',ico: '🚰', base: 32, sell: true }
    ],
    startInv: { raw: 8 },

    stations: [
      { key: 'intake',  name: '取水泵房', model: 'sink',   x: -9, z: -8,  color: '#2b7a9a', s: 1.25, out: { raw: 3 },               cd: 2.0, equip: 'pump',    score: 6 },
      { key: 'settle',  name: '混凝沉淀', model: 'barrel', x: -3, z: -10, color: '#4a90a4', s: 1.35, in: { raw: 3 }, out: { settled: 3 }, cd: 2.3, equip: 'coag',   score: 8 },
      { key: 'filter',  name: '过滤净化', model: 'machine',x:  3, z: -9,  color: '#5aa9b8', s: 1.2,  in: { settled: 3 }, out: { filtered: 3 }, cd: 2.5, equip: 'filter', score: 10 },
      { key: 'steril',  name: '消毒杀菌', model: 'oven',   x:  9, z: -6,  color: '#3f8f7a', s: 1.25, in: { filtered: 3 }, out: { clean: 3 }, cd: 2.7, equip: 'chlorine', score: 12 },
      { key: 'pump',    name: '加压输送', model: 'cashier',x:  9, z:  2,  color: '#2563a8', s: 1.2,  in: { clean: 3 }, out: { supply: 2 },  cd: 2.4, equip: 'booster', score: 14 }
    ],

    equipList: [
      { key: 'pump',     name: '取水泵机组', ico: '⚙️', cost: 150, max: 4 },
      { key: 'coag',     name: '混凝沉淀池', ico: '🫙', cost: 180, max: 4 },
      { key: 'filter',   name: '过滤膜组件', ico: '🧽', cost: 210, max: 4 },
      { key: 'chlorine', name: '消毒投加机', ico: '🧪', cost: 240, max: 3 },
      { key: 'booster',  name: '加压泵站',   ico: '💪', cost: 280, max: 3 }
    ],
    equipGain: 0.34,

    researchList: [
      { key: 'floc',   name: '高效絮凝',   ico: '🧫', cost: 460,  desc: '沉淀产量提升', yield: 0.12 },
      { key: 'uf',     name: '超滤膜技术', ico: '🔬', cost: 680,  desc: '过滤产量提升', yield: 0.18, req: 'floc' },
      { key: 'uv',     name: '紫外线消毒', ico: '💡', cost: 860,  desc: '消毒产量提升', yield: 0.2, req: 'uf' },
      { key: 'smart',  name: '智慧水务',   ico: '📡', cost: 1180, desc: '供水订单售价提升', price: { supply: 1.26 }, req: 'uv' }
    ],

    quota: { base: 240, grow: 64, bonus: 110, boss: 520 },
    maxWorkers: 3, hireCost: 250, workerWage: 40,
    spoilRes: 'supply', hazards: 4, hazardColor: '#facc15',
    decorCount: 16, decorModels: ['barrel', 'crate', 'lamp', 'bin'], decorColors: ['#3a6b7a', '#4a90a4', '#f4c95d', '#2b7a5a'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '社区水站' },
      { p: 2, day: 4,  name: '规范水厂' },
      { p: 3, day: 8,  name: '深度处理厂', research: 'uf', desc: '超滤膜投用' },
      { p: 4, day: 11, name: '城市供水枢纽', research: 'smart', desc: '智慧水务上线' }
    ],

    events: [
      { text: '夏季用水高峰，供水订单售价上涨', priceMul: { supply: 1.3 } },
      { text: '政府水务补贴到账 +¥180', cash: 180 },
      { text: '原水浊度飙升，设备疲劳 +20', fatigue: 20 },
      { text: '工业用水订单激增，供水 +45%', priceMul: { supply: 1.45 } },
      { text: '节水宣传见效，水费收入 +¥120', cash: 120 },
      { text: '管网维修支出 −¥130', cash: -130 }
    ],

    achievements: [
      { key: 'first',  name: '首批净水', ico: '💧', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '供水能手', ico: '🚰', desc: '累计出货 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '工人满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'smart',  name: '智慧水务', ico: '📡', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '供水帝国', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
