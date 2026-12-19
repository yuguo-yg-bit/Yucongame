(function () {
  'use strict';
  /* 酒店大亨 3D —— 布草/洗漱/食材/装饰 → 洁净客房 → 入住客人 → 客房/餐饮/会议/SPA 服务链 + 五星评星终局大单 */
  new Tycoon3D({
    id: 'hotel-sim', title: '酒店大亨 3D', seed: 7419,
    world: { mode: 'third', ground: '#241d31', playerColor: '#f0abfc', size: 22, start: [0, 16], camDist: 6.6, fogStart: 34, fogEnd: 96 },
    sim: { days: 12, dayLength: 66, cash: 2600, rent: 200, rep: 50 },
    res: [
      { key: 'linen',  name: '布草床品', ico: '🛏️', base: 8 },
      { key: 'amen',   name: '洗漱用品', ico: '🧴', base: 6 },
      { key: 'food',   name: '餐饮食材', ico: '🥩', base: 9 },
      { key: 'decor',  name: '装饰陈设', ico: '🪴', base: 11 },
      { key: 'clean',  name: '洁净客房',  ico: '🧹', base: 0, buy: false },
      { key: 'guest',  name: '入住客人',  ico: '🧳', base: 0, buy: false },
      { key: 'room',   name: '客房收入',  ico: '🔑', base: 50, sell: true },
      { key: 'dining', name: '餐饮收入',  ico: '🍽️', base: 56, sell: true },
      { key: 'meet',   name: '会议收入',  ico: '📊', base: 70, sell: true },
      { key: 'spa',    name: 'SPA套餐',  ico: '💆', base: 108, sell: true }
    ],
    startInv: { linen: 12, amen: 10, food: 10, decor: 8 },
    stations: [
      { key: 'house',  name: '客房部',   model: 'bed',      x: -9,  z: -6,  color: '#60a5fa', s: 1.2, in: { linen: 2, amen: 1 },      out: { clean: 2 },   cd: 2.0, equip: 'house',  score: 6 },
      { key: 'front',  name: '接待台',   model: 'counter',  x: -5,  z: -10, color: '#34d399', s: 1.2, in: { clean: 2 },              out: { guest: 2 },   cd: 2.2, equip: 'front',  score: 8 },
      { key: 'roomS',  name: '客房结算', model: 'building', x: -1,  z: -11, color: '#818cf8', s: 1.2, in: { guest: 2 },              out: { room: 2 },    cd: 2.4, equip: 'roomS',  score: 10 },
      { key: 'rest',   name: '餐厅',     model: 'oven',     x: 3,   z: -11, color: '#f59e0b', s: 1.2, in: { food: 2, guest: 1 },     out: { dining: 2 },  cd: 2.5, equip: 'rest',   score: 12, reqResearch: 'food' },
      { key: 'meetS',  name: '会议室',   model: 'table',    x: 7,   z: -9,  color: '#a78bfa', s: 1.2, in: { guest: 2, decor: 1 },    out: { meet: 2 },    cd: 2.7, equip: 'meetS',  score: 14, reqResearch: 'meet' },
      { key: 'spaS',   name: 'SPA会所',  model: 'water',    x: 9,   z: -4,  color: '#f472b6', s: 1.4, in: { dining: 1, decor: 2 },   out: { spa: 2 },     cd: 3.0, equip: 'spaS',   score: 17, reqResearch: 'spa' }
    ],
    equipList: [
      { key: 'house',  name: '客房清洁组', ico: '🧹', cost: 125, max: 4 },
      { key: 'front',  name: '前台系统',   ico: '💻', cost: 145, max: 4 },
      { key: 'roomS',  name: '客房楼层',   ico: '🏨', cost: 160, max: 4 },
      { key: 'rest',   name: '后厨团队',   ico: '👨‍🍳', cost: 185, max: 4 },
      { key: 'meetS',  name: '宴会会议厅', ico: '🏛️', cost: 215, max: 4 },
      { key: 'spaS',   name: '康养中心',   ico: '💆', cost: 300, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'std',   name: '标准流程', ico: '📋', cost: 440,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'food',  name: '特色餐饮', ico: '🍽️', cost: 640,  desc: '餐饮收入售价 ×1.25', price: { dining: 1.25 }, req: 'std' },
      { key: 'meet',  name: '商务会议', ico: '📊', cost: 820,  desc: '会议收入售价 ×1.25', price: { meet: 1.25 }, req: 'food' },
      { key: 'spa',   name: '康养SPA',  ico: '💆', cost: 1060, desc: 'SPA套餐售价 ×1.3', price: { spa: 1.3 }, req: 'meet' }
    ],
    quota: { base: 245, grow: 62, bonus: 98, boss: 500 },
    maxWorkers: 3, hireCost: 260, workerWage: 43,
    spoilRes: 'spa', hazards: 3, hazardColor: '#c084fc',
    decorCount: 18, decorModels: ['lamp', 'fence', 'table', 'barrel'], decorColors: ['#f4c95d', '#94a3b8', '#a16207', '#6d28d9'],
    bonusModel: 'gem', bonusRes: 'linen',
    phases: [
      { p: 1, day: 1,  name: '小旅馆' },
      { p: 2, day: 4,  name: '商务酒店', research: 'std', desc: '标准流程上线' },
      { p: 3, day: 8,  name: '四星酒店', research: 'meet', desc: '商务会议中心落成' },
      { p: 4, day: 11, name: '五星地标', research: 'spa', desc: '康养SPA挂牌五星' }
    ],
    events: [
      { text: '旅游旺季，房费溢价', priceMul: { room: 1.4 } },
      { text: 'OTA平台返佣 +¥160', cash: 160 },
      { text: '卫生检查，疲劳 +20', fatigue: 20 },
      { text: '名人入住，会议收入走高', priceMul: { meet: 1.45 } },
      { text: '长住客续约 +¥140', cash: 140 },
      { text: '设备检修支出 −¥120', cash: -120 }
    ],
    achievements: [
      { key: 'first',  name: '开业大吉', ico: '🏨', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '服务能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '单日破680', ico: '💰', desc: '单日营收 ≥680', test: function (s) { return s.maxDayRev >= 680; } },
      { key: 'tech',   name: '服务全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'fame2',  name: '五星地标', ico: '🌟', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '酒店帝国', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
