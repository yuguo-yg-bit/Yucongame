(function () {
  'use strict';
  /* 机场大亨 3D —— 航油/餐食/航材/地勤 → 行李 → 登机 → 执飞 → 客运/货运/贵宾产业链 + 国际包机终局大单 */
  new Tycoon3D({
    id: 'airport-sim', title: '机场大亨 3D', seed: 4021,
    world: { mode: 'third', ground: '#1c2b3a', playerColor: '#fbbf24', size: 22, start: [0, 16], camDist: 6.6, fogStart: 34, fogEnd: 96 },
    sim: { days: 12, dayLength: 68, cash: 2600, rent: 220, rep: 50 },
    res: [
      { key: 'fuel',   name: '航空燃油', ico: '🛢️', base: 8 },
      { key: 'meal',   name: '航空餐食', ico: '🍱', base: 7 },
      { key: 'parts',  name: '航材配件', ico: '⚙️', base: 11 },
      { key: 'svc',    name: '地勤服务', ico: '🧰', base: 9 },
      { key: 'bag',    name: '托运行李', ico: '🧳', base: 0, buy: false },
      { key: 'board',  name: '登机旅客', ico: '🧑‍✈️', base: 0, buy: false },
      { key: 'flight', name: '执飞航班', ico: '✈️', base: 0, buy: false },
      { key: 'pax',    name: '客运收入', ico: '🎫', base: 58, sell: true },
      { key: 'cargo',  name: '货运收入', ico: '📦', base: 82, sell: true },
      { key: 'vip',    name: '贵宾包机', ico: '💎', base: 124, sell: true }
    ],
    startInv: { fuel: 10, meal: 8, parts: 8, svc: 10 },
    stations: [
      { key: 'ground',  name: '地勤补给台', model: 'machine',   x: -9,   z: -6,  color: '#38bdf8', s: 1.2, in: { svc: 2, fuel: 1 },       out: { bag: 2 },    cd: 2.0, equip: 'ground',  score: 6 },
      { key: 'sec',     name: '安检口',     model: 'counter',   x: -5,   z: -10, color: '#818cf8', s: 1.2, in: { bag: 2, parts: 1 },       out: { board: 2 },  cd: 2.2, equip: 'sec',     score: 8 },
      { key: 'bridge',  name: '登机廊桥',   model: 'building',  x: -1,   z: -11, color: '#f472b6', s: 1.2, in: { board: 2, meal: 1 },      out: { flight: 2 }, cd: 2.2, equip: 'bridge',  score: 9 },
      { key: 'paxdesk', name: '客运结算',   model: 'cashier',   x: 3,    z: -11, color: '#34d399', s: 1.2, in: { flight: 2 },             out: { pax: 2 },    cd: 2.4, equip: 'paxdesk',score: 11 },
      { key: 'cargo',   name: '货运站',     model: 'crate',     x: 7,    z: -9,  color: '#f59e0b', s: 1.2, in: { bag: 2, parts: 2 },       out: { cargo: 2 },  cd: 2.6, equip: 'cargo',   score: 13, reqResearch: 'freight' },
      { key: 'vip',     name: '贵宾航站楼', model: 'building',  x: 9,    z: -4,  color: '#fbbf24', s: 1.4, in: { flight: 2, meal: 2 },     out: { vip: 2 },    cd: 3.0, equip: 'vip',     score: 16, reqResearch: 'hub' }
    ],
    equipList: [
      { key: 'ground',  name: '地勤车队',   ico: '🚜', cost: 130, max: 4 },
      { key: 'sec',     name: '安检通道',   ico: '🛃', cost: 150, max: 4 },
      { key: 'bridge',  name: '廊桥机组',   ico: '🌉', cost: 165, max: 4 },
      { key: 'paxdesk', name: '客运柜台',   ico: '🧾', cost: 180, max: 4 },
      { key: 'cargo',   name: '货运吊机',   ico: '🏗️', cost: 210, max: 4 },
      { key: 'vip',     name: '贵宾航站楼', ico: '🏆', cost: 300, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'sched',   name: '智能调度',   ico: '📡', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'freight', name: '货运航线',   ico: '🚚', cost: 640,  desc: '货运收入售价 ×1.25', price: { cargo: 1.25 }, req: 'sched' },
      { key: 'vipSvc',  name: '贵宾服务',   ico: '🛎️', cost: 820,  desc: '贵宾包机售价 ×1.3', price: { vip: 1.3 }, req: 'freight' },
      { key: 'hub',     name: '国际枢纽',   ico: '🌍', cost: 1080, desc: '产量大幅提升', yield: 0.2, req: 'vipSvc' }
    ],
    quota: { base: 250, grow: 64, bonus: 100, boss: 520 },
    maxWorkers: 3, hireCost: 260, workerWage: 45,
    spoilRes: 'vip', hazards: 3, hazardColor: '#f59e0b',
    decorCount: 18, decorModels: ['lamp', 'fence', 'crate', 'barrel'], decorColors: ['#f4c95d', '#94a3b8', '#64748b', '#a16207'],
    bonusModel: 'coin', bonusRes: 'fuel',
    phases: [
      { p: 1, day: 1,  name: '支线机场' },
      { p: 2, day: 4,  name: '区域空港', research: 'sched', desc: '智能调度上线' },
      { p: 3, day: 8,  name: '货运枢纽', research: 'freight', desc: '货运航线开通' },
      { p: 4, day: 11, name: '国际航空港', research: 'hub', desc: '国际枢纽挂牌' }
    ],
    events: [
      { text: '旅游旺季，客运票价 +40%', priceMul: { pax: 1.4 } },
      { text: '航油补贴到账 +¥180', cash: 180 },
      { text: '台风延误，疲劳 +22', fatigue: 22 },
      { text: '货运高峰，货运收入溢价', priceMul: { cargo: 1.45 } },
      { text: '机场协会奖励 +¥140', cash: 140 },
      { text: '跑道检修支出 −¥120', cash: -120 }
    ],
    achievements: [
      { key: 'first',  name: '开张大吉', ico: '🛫', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '运输能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破700', ico: '💰', desc: '单日营收 ≥700', test: function (s) { return s.maxDayRev >= 700; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'hub',    name: '国际枢纽', ico: '🌍', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '包机帝国', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
