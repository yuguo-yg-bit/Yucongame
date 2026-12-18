(function () {
  'use strict';
  /* 城市建造 · 百万幸福城 —— 征地路网住宅商圈工业市政产业链 + 幸福城终局大单 */
  new Tycoon3D({
    id: 'city-sim', title: '城市建造 3D', seed: 3202,
    world: { mode: 'third', ground: '#2b3a4a', playerColor: '#38bdf8', size: 22, start: [0, 16], camDist: 6.6, fogStart: 34, fogEnd: 96 },
    sim: { days: 24, dayLength: 60, cash: 3000, rent: 240, rep: 50 },
    res: [
      { key: 'land',   name: '土地指标', ico: '📐', base: 10 },
      { key: 'mat',    name: '建筑建材', ico: '🧱', base: 9 },
      { key: 'water',  name: '供水管道', ico: '💧', base: 7 },
      { key: 'cable',  name: '电力电缆', ico: '⚡', base: 11 },
      { key: 'green',  name: '绿化苗木', ico: '🌳', base: 12 },
      { key: 'ripe',   name: '熟地',      ico: '🟫', base: 0, buy: false },
      { key: 'road',   name: '城市路网', ico: '🛣️', base: 0, buy: false },
      { key: 'community', name: '宜居社区', ico: '🏘️', base: 0, buy: false },
      { key: 'factory',name: '产出工厂', ico: '🏭', base: 0, buy: false },
      { key: 'newArea',name: '城市新区', ico: '🏗️', base: 44, sell: true },
      { key: 'cbd',    name: '中央商务区', ico: '🏢', base: 68, sell: true },
      { key: 'mega',   name: '城市之门', ico: '🏆', base: 110, sell: true }
    ],
    startInv: { land: 10, mat: 8, water: 10, cable: 6, green: 6 },
    stations: [
      { key: 'expro', name: '征地办',   model: 'sign',     x: -9,   z: -6,  color: '#3b5f8a', s: 1.15, in: { land: 2, mat: 1 },              out: { ripe: 2 },             cd: 2.0, equip: 'expro', score: 6 },
      { key: 'road',  name: '路桥队',   model: 'machine',  x: -5.5, z: -9,  color: '#4b6f9a', s: 1.15, in: { ripe: 1, mat: 2 },              out: { road: 2 },             cd: 2.2, equip: 'road',  score: 8 },
      { key: 'resid', name: '住宅区',   model: 'building', x: -2,   z: -10, color: '#5b8fc0', s: 1.2,  in: { road: 1, water: 2 },           out: { community: 2 },        cd: 2.4, equip: 'resid', score: 9 },
      { key: 'busi',  name: '商业圈',   model: 'cashier',  x: 2,    z: -10, color: '#38bdf8', s: 1.2,  in: { community: 1, cable: 2 },      out: { newArea: 2, cbd: 1 },  cd: 2.4, equip: 'busi',  score: 10 },
      { key: 'ind',   name: '工业区',   model: 'oven',     x: 5.5,  z: -9,  color: '#f59e0b', s: 1.2,  in: { road: 1, mat: 1, cable: 1 },    out: { factory: 2 },          cd: 2.6, equip: 'ind',   score: 12 },
      { key: 'hall',  name: '市政厅',   model: 'building', x: 0,    z: -3,  color: '#facc15', s: 1.3,  in: { newArea: 2, cbd: 1, factory: 1 },out: { mega: 2 },            cd: 3.0, equip: 'hall',  score: 16, reqResearch: 'smart' }
    ],
    equipList: [
      { key: 'expro', name: '测绘中心', ico: '📐', cost: 130, max: 4 },
      { key: 'road',  name: '路桥工程队', ico: '🛣️', cost: 150, max: 4 },
      { key: 'resid', name: '住宅开发商', ico: '🏘️', cost: 160, max: 4 },
      { key: 'busi',  name: '商业综合体', ico: '🏢', cost: 180, max: 4 },
      { key: 'ind',   name: '产业园', ico: '🏭', cost: 200, max: 4 },
      { key: 'hall',  name: '城市之门', ico: '🏆', cost: 320, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'water', name: '自来水厂', ico: '💧', cost: 480,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'power', name: '电网升级', ico: '⚡', cost: 660,  desc: '住宅/工业产量再 +12%', yield: 0.12, req: 'water' },
      { key: 'tour',  name: '文旅商圈', ico: '🎡', cost: 840,  desc: '中央商务区售价 ×1.25', price: { cbd: 1.25 }, req: 'power' },
      { key: 'smart', name: '智慧城市', ico: '🌐', cost: 1200, desc: '解锁城市之门与幸福城大单', price: { mega: 1.3 }, req: 'tour' }
    ],
    quota: { base: 260, grow: 52, bonus: 110, boss: 520 },
    maxWorkers: 3, hireCost: 280, workerWage: 48,
    spoilRes: 'cbd', hazards: 5, hazardColor: '#f87171',
    decorCount: 18, decorModels: ['tree', 'lamp', 'fence', 'chair', 'crate'], decorColors: ['#3b6f9a', '#38bdf8', '#f4c95d'],
    bonusModel: 'coin', bonusRes: 'mat',
    phases: [
      { p: 1, day: 1,  name: '规划新区' },
      { p: 2, day: 7,  name: '宜居新城', research: 'water', desc: '自来水厂建成' },
      { p: 3, day: 14, name: '产业新城', research: 'power', desc: '电网升级完成' },
      { p: 4, day: 21, name: '百万幸福城', research: 'smart', desc: '智慧城市挂牌' }
    ],
    events: [
      { text: '招商季！城市新区溢价', priceMul: { newArea: 1.3 } },
      { text: '地产热潮，商务区高价', priceMul: { cbd: 1.35 } },
      { text: '暴雨内涝，工期延误疲劳 +20', fatigue: 20 },
      { text: '建材补贴到账 +¥180', cash: 180 },
      { text: '建材涨价，维护支出 −¥140', cash: -140 },
      { text: '宜居城市评选，城市之门溢价', priceMul: { mega: 1.4, cbd: 1.15 } }
    ],
    achievements: [
      { key: 'first', name: '开工', ico: '🏗️', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'road',  name: '通路', ico: '🛣️', desc: '累计产出 22 件', test: function (s) { return s.totalProduced >= 22; } },
      { key: 'rich',  name: '月税收破650', ico: '💰', desc: '单月营收 ≥650', test: function (s) { return s.maxDayRev >= 650; } },
      { key: 'tech',  name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '团队满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',  name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',  name: '百万人口', ico: '🏙️', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',  name: '百万幸福城大单', ico: '🎉', desc: '第 24 月达成终局配额', test: function (s) { return s.day >= 24 && s.today.rev >= s.quota; } }
    ]
  });
})();