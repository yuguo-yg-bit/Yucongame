(function () {
  'use strict';
  /* 水族馆大亨 3D —— 第二视角俯视走动 WebGL 3D 深度经营：真实资源链 + 市场波动 + 质变研发 + 终局大单 */
  new Tycoon3D({
    id: 'aquarium-sim', title: '水族馆大亨 3D', seed: 2503,
    world: { mode: 'third', ground: '#122a38', playerColor: '#38bdf8', size: 20, start: [0, 15], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 3200, rent: 225, rep: 50 },
    res: [
      { key: 'feed', name: '专用饲料', ico: '🦐', base: 8 },
      { key: 'clean', name: '净水剂', ico: '💧', base: 10 },
      { key: 'coral', name: '造景珊瑚', ico: '🪸', base: 18 },
      { key: 'ticket', name: '门票纸', ico: '🎫', base: 6 },
      { key: 'water', name: '洁净水体', ico: '🌊', base: 0, buy: false },
      { key: 'fish', name: '健康鱼群', ico: '🐠', base: 0, buy: false },
      { key: 'show', name: '海底表演', ico: '🪼', base: 82, sell: true },
      { key: 'family', name: '亲子套票', ico: '👨‍👩‍👧', base: 138, sell: true },
      { key: 'night', name: '海洋夜场', ico: '🌃', base: 220, sell: true },
    ],
    startInv: {"feed": 12, "clean": 10, "coral": 6, "ticket": 14},
    stations: [
      { key: 'filter', name: '水质处理站', model: 'machine', x: -8, z: -6, color: '#38bdf8', s: 1.25, solid: true, in: {"clean": 1}, out: {"water": 2}, cd: 2.0, equip: 'filter', score: 6 },
      { key: 'feedst', name: '投喂台', model: 'crate', x: -3, z: -10, color: '#fbbf24', s: 1.2, solid: true, in: {"water": 2, "feed": 1}, out: {"fish": 2}, cd: 2.2, equip: 'feedst', score: 9 },
      { key: 'reef', name: '珊瑚造景', model: 'building', x: 3, z: -10, color: '#f472b6', s: 1.3, solid: true, in: {"fish": 2, "coral": 1}, out: {"show": 2}, cd: 2.5, equip: 'reef', score: 13 },
      { key: 'ticketst', name: '亲子售票台', model: 'machine', x: 8, z: -6, color: '#34d399', s: 1.2, solid: true, in: {"show": 2, "ticket": 2}, out: {"family": 2}, cd: 2.4, equip: 'ticketst', score: 16, reqResearch: 'family' },
      { key: 'nightst', name: '夜场灯光台', model: 'oven', x: 0, z: -14, color: '#a78bfa', s: 1.3, solid: true, in: {"family": 2, "coral": 2}, out: {"night": 2}, cd: 2.9, equip: 'nightst', score: 22, reqResearch: 'night' },
    ],
    equipList: [
      { key: 'filter', name: '水质处理站', ico: '⚙️', cost: 140, max: 4 },
      { key: 'feedst', name: '投喂台', ico: '⚙️', cost: 175, max: 4 },
      { key: 'reef', name: '珊瑚造景', ico: '⚙️', cost: 210, max: 4 },
      { key: 'ticketst', name: '亲子售票台', ico: '⚙️', cost: 245, max: 4 },
      { key: 'nightst', name: '夜场灯光台', ico: '⚙️', cost: 280, max: 4 },
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'eco', name: '循环水生态', ico: '💧', cost: 430, desc: '全工序产量 +12%', yield: 0.12 },
      { key: 'family', name: '亲子互动区', ico: '👨‍👩‍👧', cost: 640, desc: '解锁亲子售票台，套票售价 ×1.22', req: 'eco', price: {"family": 1.22} },
      { key: 'show', name: '海洋剧场', ico: '🪼', cost: 860, desc: '海底表演售价 ×1.28', req: 'family', price: {"show": 1.28} },
      { key: 'night', name: '夜场光影秀', ico: '🌃', cost: 1130, desc: '解锁夜场灯光台，夜场售价 ×1.3', req: 'show', price: {"night": 1.3} },
      { key: 'brand', name: '城市打卡地', ico: '🏅', cost: 1460, desc: '全工序产量 +20%', req: 'night', yield: 0.2 },
    ],
    quota: { base: 260, grow: 64, bonus: 110, boss: 550 },
    maxWorkers: 3, hireCost: 310, workerWage: 56,
    spoilRes: 'night', hazards: 2, hazardColor: '#60a5fa',
    decorCount: 16, decorModels: ["tree", "lamp", "rock", "character"], decorColors: ["#0ea5e9", "#38bdf8", "#1e3a5f", "#f4c95d"],
    bonusModel: 'coin', bonusRes: 'feed',
    phases: [
      { p: 1, day: 1, name: '社区小馆', desc: '净水→投喂→造景起步' },
      { p: 2, day: 4, name: '亲子水族馆', research: 'family', desc: '亲子套票上线' },
      { p: 3, day: 8, name: '海洋剧场', research: 'show', desc: '表演场扩容' },
      { p: 4, day: 11, name: '城市打卡地', research: 'brand', desc: '嘉年华筹备' },
    ],
    events: [
      { text: '暑期亲子潮，套票 +35%', priceMul: {"family": 1.35} },
      { text: '海水循环系统升级，水质稳' },
      { text: '科普馆补贴 +¥175', cash: 175 },
      { text: '水质浑浊事故，疲劳 +20', fatigue: 20 },
      { text: '夜场光影热，夜场票 +30%', priceMul: {"night": 1.3} },
      { text: '打卡传播带来客流 +¥150', cash: 150 },
    ],
    achievements: [
      { key: 'first', name: '开馆迎客', ico: '🌊', desc: '累计产出 12 件', test: function (s, gv) { return (s.totalProduced || 0) >= 12; } },
      { key: 'seller', name: '人气展馆', ico: '🐠', desc: '累计售出 20 单', test: function (s, gv) { return (s.totalSold || 0) >= 20; } },
      { key: 'rich', name: '日营收破950', ico: '💰', desc: '单日营收 ≥950', test: function (s, gv) { return (s.maxDayRev || 0) >= 950; } },
      { key: 'tech', name: '展陈全开', ico: '🔬', desc: '完成全部 5 项研发', test: function (s, gv) { return Object.keys(s.research || {}).length >= 5; } },
      { key: 'staff', name: '饲养员满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s, gv) { return (s.workers || 0) >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gv) { return (gv.rep || 0) >= 90; } },
      { key: 'phase4', name: '城市打卡地', ico: '🐠', desc: '进入阶段 4', test: function (s, gv) { return (s.phase || 0) >= 4; } },
      { key: 'boss', name: '嘉年华大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s, gv) { return (s.day || 0) >= 12 && (s.today.rev || 0) >= s.quota; } },
    ]
  });
})();
