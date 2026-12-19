(function () {
  'use strict';
  /* 游乐园大亨 3D —— 零件/电力/食材/纪念品坯 → 可用设施 → 入园游客 → 欢乐体验 → 门票/餐饮/纪念品/摩天轮产业链 */
  new Tycoon3D({
    id: 'theme-park-sim', title: '游乐园大亨 3D', seed: 8527,
    world: { mode: 'third', ground: '#1f2b3a', playerColor: '#c4b5fd', size: 22, start: [0, 16], camDist: 6.6, fogStart: 34, fogEnd: 96 },
    sim: { days: 12, dayLength: 68, cash: 2800, rent: 210, rep: 50 },
    res: [
      { key: 'part',  name: '设备零件', ico: '⚙️', base: 10 },
      { key: 'power', name: '电力',      ico: '⚡', base: 6 },
      { key: 'food',  name: '食材',      ico: '🌭', base: 7 },
      { key: 'blank', name: '纪念品坯',  ico: '🎨', base: 8 },
      { key: 'facil', name: '可用设施',  ico: '🎢', base: 0, buy: false },
      { key: 'visitor',name:'入园游客',  ico: '🧑‍🤝‍🧑', base: 0, buy: false },
      { key: 'joy',   name: '欢乐体验',  ico: '🎡', base: 0, buy: false },
      { key: 'ticket',name: '门票收入',  ico: '🎟️', base: 42, sell: true },
      { key: 'dfood', name: '餐饮收入',  ico: '🍔', base: 48, sell: true },
      { key: 'merch', name: '纪念品收入', ico: '🧸', base: 66, sell: true },
      { key: 'wheel', name: '摩天轮套餐', ico: '🎡', base: 112, sell: true }
    ],
    startInv: { part: 12, power: 12, food: 10, blank: 8 },
    stations: [
      { key: 'repair', name: '检修站',   model: 'machine',  x: -9,  z: -6,  color: '#64748b', s: 1.2, in: { part: 2, power: 1 },     out: { facil: 2 },    cd: 2.0, equip: 'repair', score: 6 },
      { key: 'gate',   name: '售票亭',   model: 'cashier',  x: -5,  z: -10, color: '#34d399', s: 1.2, in: { facil: 2 },             out: { visitor: 2 },  cd: 2.2, equip: 'gate',   score: 8 },
      { key: 'ride',   name: '游乐项目', model: 'rocket',   x: -1,  z: -11, color: '#f472b6', s: 1.2, in: { visitor: 2 },           out: { joy: 2 },      cd: 2.3, equip: 'ride',   score: 9 },
      { key: 'ticketS',name: '门票结算', model: 'counter',  x: 3,   z: -11, color: '#60a5fa', s: 1.2, in: { joy: 2 },               out: { ticket: 2 },   cd: 2.4, equip: 'ticketS',score: 11 },
      { key: 'foodS',  name: '餐饮摊',   model: 'oven',     x: 7,   z: -9,  color: '#f59e0b', s: 1.2, in: { visitor: 2, food: 1 },   out: { dfood: 2 },    cd: 2.6, equip: 'foodS',  score: 13, reqResearch: 'dfood' },
      { key: 'merchS', name: '纪念品店', model: 'shelf',    x: 9,   z: -5,  color: '#a78bfa', s: 1.2, in: { joy: 2, blank: 1 },     out: { merch: 2 },    cd: 2.7, equip: 'merchS', score: 14, reqResearch: 'merchR' },
      { key: 'wheelS', name: '摩天轮',   model: 'building', x: 6,   z: -3,  color: '#fbbf24', s: 1.4, in: { joy: 2, power: 2 },     out: { wheel: 2 },    cd: 3.0, equip: 'wheelS', score: 17, reqResearch: 'landmark' }
    ],
    equipList: [
      { key: 'repair', name: '维修班组',   ico: '🔧', cost: 125, max: 4 },
      { key: 'gate',   name: '售票闸机',   ico: '🎟️', cost: 140, max: 4 },
      { key: 'ride',   name: '游乐设施',   ico: '🎢', cost: 155, max: 4 },
      { key: 'ticketS',name: '检票系统',   ico: '🧾', cost: 175, max: 4 },
      { key: 'foodS',  name: '美食街区',   ico: '🍔', cost: 200, max: 4 },
      { key: 'merchS', name: '文创商店',   ico: '🧸', cost: 215, max: 4 },
      { key: 'wheelS', name: '摩天轮地标', ico: '🎡', cost: 305, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'safety',  name: '安全管理', ico: '🛡️', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'dfood',   name: '特色餐饮', ico: '🍔', cost: 640,  desc: '餐饮收入售价 ×1.25', price: { dfood: 1.25 }, req: 'safety' },
      { key: 'merchR',  name: '文创周边', ico: '🧸', cost: 820,  desc: '纪念品收入售价 ×1.25', price: { merch: 1.25 }, req: 'dfood' },
      { key: 'landmark',name: '地标项目', ico: '🎡', cost: 1060, desc: '摩天轮套餐售价 ×1.3', price: { wheel: 1.3 }, req: 'merchR' }
    ],
    quota: { base: 255, grow: 65, bonus: 100, boss: 530 },
    maxWorkers: 3, hireCost: 270, workerWage: 44,
    spoilRes: 'wheel', hazards: 4, hazardColor: '#f472b6',
    decorCount: 18, decorModels: ['tree', 'pine', 'lamp', 'fence'], decorColors: ['#3a6b2f', '#86efac', '#f4c95d', '#94a3b8'],
    bonusModel: 'coin', bonusRes: 'part',
    phases: [
      { p: 1, day: 1,  name: '荒地乐园' },
      { p: 2, day: 4,  name: '社区乐园', research: 'safety', desc: '安全管理上线' },
      { p: 3, day: 8,  name: '主题乐园', research: 'dfood', desc: '美食街区开张' },
      { p: 4, day: 11, name: '欢乐帝国', research: 'landmark', desc: '摩天轮地标落成' }
    ],
    events: [
      { text: '节假日客流，门票溢价', priceMul: { ticket: 1.4 } },
      { text: '文旅补贴 +¥180', cash: 180 },
      { text: '设备故障，疲劳 +24', fatigue: 24 },
      { text: '亲子高峰，纪念品走俏', priceMul: { merch: 1.45 } },
      { text: '厂商赞助 +¥150', cash: 150 },
      { text: '电力涨价支出 −¥120', cash: -120 }
    ],
    achievements: [
      { key: 'first',  name: '开园大吉', ico: '🎢', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '人气乐园', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '单日破700', ico: '💰', desc: '单日营收 ≥700', test: function (s) { return s.maxDayRev >= 700; } },
      { key: 'tech',   name: '项目全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'fame2',  name: '欢乐帝国', ico: '🌟', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '黄金周之王', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
