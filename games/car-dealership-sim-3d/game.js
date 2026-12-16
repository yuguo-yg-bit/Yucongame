(function () {
  'use strict';
  /* 汽车4S店大亨 3D · 名车帝国 —— 接待展示试驾配件维保交付产业链 + 旗舰交付终局大单 */
  new Tycoon3D({
    id: 'car-dealership-sim-3d',
    title: '汽车4S店大亨 3D',
    seed: 9004,
    world: { mode: 'third', ground: '#243642', playerColor: '#38bdf8', size: 21, start: [0, 14], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 62, cash: 2400, rent: 190, rep: 50 },

    res: [
      { key: 'lead',    name: '客户线索', ico: '📇', base: 11 },
      { key: 'car',     name: '展车',     ico: '🚗', base: 14 },
      { key: 'part',    name: '配件',     ico: '⚙️', base: 9 },
      { key: 'oil',     name: '机油',     ico: '🛢️', base: 8 },
      { key: 'tool',    name: '检测设备', ico: '🔧', base: 12 },
      { key: 'recept',  name: '客户接待', ico: '🤝', base: 0, buy: false },
      { key: 'display', name: '车辆展示', ico: '🚙', base: 0, buy: false },
      { key: 'drive',   name: '试驾登记', ico: '🛣️', base: 0, buy: false },
      { key: 'access',  name: '配件销售', ico: '🧰', base: 0, buy: false },
      { key: 'service', name: '维修保养', ico: '🔩', base: 0, buy: false },
      { key: 'retail',  name: '整车销售', ico: '🏷️', base: 52, sell: true },
      { key: 'premium', name: '精品套餐', ico: '💎', base: 76, sell: true },
      { key: 'flagship',name: '旗舰交付', ico: '👑', base: 120, sell: true }
    ],
    startInv: { lead: 10, car: 8, part: 8, oil: 10, tool: 6 },

    stations: [
      { key: 'recept',  name: '客户接待', model: 'cashier', x: -8, z: -6,  color: '#0284c7', s: 1.15, in: { lead: 2 },              out: { recept: 2 },           cd: 2.0, equip: 'recept',  score: 6 },
      { key: 'display', name: '车辆展示', model: 'car',     x: -4, z: -9,  color: '#e05a5a', s: 1.15, in: { recept: 1, car: 2 },     out: { display: 2 },          cd: 2.2, equip: 'display', score: 8 },
      { key: 'drive',   name: '试驾登记', model: 'sign',    x: 0,  z: -10, color: '#f59e0b', s: 1.15, in: { display: 1, part: 2 },   out: { drive: 2 },            cd: 2.4, equip: 'drive',   score: 9 },
      { key: 'access',  name: '配件销售', model: 'shelf',   x: 4,  z: -9,  color: '#a855f7', s: 1.15, in: { drive: 1, oil: 2 },      out: { access: 2 },           cd: 2.4, equip: 'access',  score: 10 },
      { key: 'service', name: '维修保养', model: 'machine', x: 8,  z: -6,  color: '#22d3ee', s: 1.2,  in: { access: 1, tool: 2 },    out: { retail: 2, premium: 1 },cd: 2.6, equip: 'service', score: 12 },
      { key: 'flag',    name: '交付中心', model: 'building',x: 0,  z: -2,  color: '#f472b6', s: 1.3,  in: { premium: 2, retail: 1 }, out: { flagship: 2 },         cd: 3.0, equip: 'flag',    score: 16, reqResearch: 'energy' }
    ],

    equipList: [
      { key: 'recept',  name: '接待前台', ico: '🤝', cost: 120, max: 4 },
      { key: 'display', name: '展示车位', ico: '🚗', cost: 150, max: 4 },
      { key: 'drive',   name: '试驾车队', ico: '🛣️', cost: 160, max: 4 },
      { key: 'access',  name: '配件货架', ico: '🧰', cost: 170, max: 4 },
      { key: 'service', name: '维保工位', ico: '🔧', cost: 190, max: 4 },
      { key: 'flag',    name: '旗舰展厅', ico: '👑', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'lean',    name: '精益维保', ico: '📊', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'detail',  name: '精品加装', ico: '✨', cost: 640,  desc: '精品套餐售价 ×1.25', price: { premium: 1.25 } },
      { key: 'finance', name: '金融分期', ico: '💳', cost: 820,  desc: '整车销售售价 ×1.3', price: { retail: 1.3 } },
      { key: 'energy',  name: '新能源旗舰', ico: '⚡', cost: 1180, desc: '解锁交付中心与旗舰大单', price: { flagship: 1.3 } }
    ],

    quota: { base: 230, grow: 60, bonus: 105, boss: 480 },
    maxWorkers: 3, hireCost: 280, workerWage: 46,
    spoilRes: 'flagship', hazards: 5, hazardColor: '#f87171',
    decorCount: 18, decorModels: ['car', 'lamp', 'cone', 'fence', 'barrel'], decorColors: ['#e05a5a', '#38bdf8', '#f4c95d', '#d8f5df'],
    bonusModel: 'coin', bonusRes: 'part',

    phases: [
      { p: 1, day: 1,  name: '路边车行' },
      { p: 2, day: 4,  name: '社区4S店', research: 'lean', desc: '精益维保上线' },
      { p: 3, day: 8,  name: '品牌旗舰店', research: 'detail', desc: '精品加装开业' },
      { p: 4, day: 11, name: '名车帝国', research: 'energy', desc: '新能源旗舰交付' }
    ],

    events: [
      { text: '车展旺季！整车与精品走俏', priceMul: { retail: 1.35, premium: 1.3 } },
      { text: '置换补贴到账，整车热卖', priceMul: { retail: 1.4 } },
      { text: '销售淡季，疲劳 +20', fatigue: 20 },
      { text: '厂家返利到账 +¥160', cash: 160 },
      { text: '车辆召回支出 −¥140', cash: -140 },
      { text: '旗舰发布，交付溢价', priceMul: { flagship: 1.4, premium: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '开张大吉', ico: '🚗', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '销售能手', ico: '🏷️', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破650', ico: '💰', desc: '单日营收 ≥650', test: function (s) { return s.maxDayRev >= 650; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '名车帝国', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '旗舰交付', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
