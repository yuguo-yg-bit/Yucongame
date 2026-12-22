(function () {
  'use strict';
  /* 精酿啤酒厂大亨 3D —— 第一视角 WebGL 3D 深度经营：真实资源链 + 市场波动 + 质变研发 + 终局大单 */
  new Tycoon3D({
    id: 'brewery-sim', title: '精酿啤酒厂大亨 3D', seed: 2411,
    world: { mode: 'first', ground: '#2a2118', playerColor: '#f4c95d', size: 20, start: [0, 15], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 3100, rent: 220, rep: 50 },
    res: [
      { key: 'malt', name: '澳洲麦芽', ico: '🌾', base: 8 },
      { key: 'hop', name: '啤酒花', ico: '🌿', base: 13 },
      { key: 'yeast', name: '精酿酵母', ico: '🧫', base: 11 },
      { key: 'bottle', name: '玻璃瓶', ico: '🍾', base: 7 },
      { key: 'wort', name: '麦汁', ico: '🥣', base: 0, buy: false },
      { key: 'ferment', name: '发酵原浆', ico: '🛢️', base: 0, buy: false },
      { key: 'draft', name: '桶装生啤', ico: '🍺', base: 76, sell: true },
      { key: 'bottled', name: '瓶装鲜啤', ico: '🍾', base: 128, sell: true },
      { key: 'reserve', name: '橡木桶陈酿', ico: '👑', base: 215, sell: true },
    ],
    startInv: {"malt": 14, "hop": 8, "yeast": 8, "bottle": 10},
    stations: [
      { key: 'mash', name: '糖化锅', model: 'oven', x: -8, z: -6, color: '#f59e0b', s: 1.3, solid: true, in: {"malt": 1}, out: {"wort": 2}, cd: 2.0, equip: 'mash', score: 6 },
      { key: 'boil', name: '煮沸釜', model: 'oven', x: -3, z: -10, color: '#fb923c', s: 1.3, solid: true, in: {"wort": 2, "hop": 1}, out: {"ferment": 2}, cd: 2.2, equip: 'boil', score: 9 },
      { key: 'ferm', name: '发酵罐', model: 'machine', x: 3, z: -10, color: '#34d399', s: 1.35, solid: true, in: {"ferment": 2, "yeast": 1}, out: {"draft": 2}, cd: 2.5, equip: 'ferm', score: 13 },
      { key: 'bottl', name: '灌装线', model: 'machine', x: 8, z: -6, color: '#60a5fa', s: 1.2, solid: true, in: {"draft": 2, "bottle": 2}, out: {"bottled": 2}, cd: 2.5, equip: 'bottl', score: 16, reqResearch: 'bottl_r' },
      { key: 'cellar', name: '橡木桶酒窖', model: 'crate', x: 0, z: -14, color: '#c084fc', s: 1.3, solid: true, in: {"bottled": 2, "hop": 2}, out: {"reserve": 2}, cd: 3.0, equip: 'cellar', score: 22, reqResearch: 'cellar_r' },
    ],
    equipList: [
      { key: 'mash', name: '糖化锅', ico: '⚙️', cost: 140, max: 4 },
      { key: 'boil', name: '煮沸釜', ico: '⚙️', cost: 175, max: 4 },
      { key: 'ferm', name: '发酵罐', ico: '⚙️', cost: 210, max: 4 },
      { key: 'bottl', name: '灌装线', ico: '⚙️', cost: 245, max: 4 },
      { key: 'cellar', name: '橡木桶酒窖', ico: '⚙️', cost: 280, max: 4 },
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'malt', name: '麦芽粉碎工艺', ico: '🌾', cost: 410, desc: '全工序产量 +12%', yield: 0.12 },
      { key: 'bottl_r', name: '无菌灌装线', ico: '🍾', cost: 630, desc: '解锁灌装线，瓶装售价 ×1.22', req: 'malt', price: {"bottled": 1.22} },
      { key: 'dryhop', name: '干投酒花技术', ico: '🌿', cost: 850, desc: '桶装生啤售价 ×1.28', req: 'bottl_r', price: {"draft": 1.28} },
      { key: 'cellar_r', name: '橡木桶陈酿', ico: '🛢️', cost: 1120, desc: '解锁酒窖，陈酿售价 ×1.3', req: 'dryhop', price: {"reserve": 1.3} },
      { key: 'brand', name: '城市精酿标杆', ico: '🏅', cost: 1450, desc: '全工序产量 +20%', req: 'cellar_r', yield: 0.2 },
    ],
    quota: { base: 250, grow: 62, bonus: 110, boss: 540 },
    maxWorkers: 3, hireCost: 310, workerWage: 56,
    spoilRes: 'reserve', hazards: 2, hazardColor: '#f43f5e',
    decorCount: 16, decorModels: ["barrel", "crate", "lamp", "character"], decorColors: ["#f59e0b", "#92400e", "#f4c95d", "#34d399"],
    bonusModel: 'coin', bonusRes: 'malt',
    phases: [
      { p: 1, day: 1, name: '车间小酒坊', desc: '糖化→煮沸→发酵起步' },
      { p: 2, day: 4, name: '精酿 tapped', research: 'bottl_r', desc: '瓶装线上线' },
      { p: 3, day: 8, name: '城市酒厂', research: 'dryhop', desc: '干投酒花出圈' },
      { p: 4, day: 11, name: '精酿名厂', research: 'brand', desc: '啤酒节备货' },
    ],
    events: [
      { text: '夏日夜市，桶装生啤 +35%', priceMul: {"draft": 1.35} },
      { text: '麦芽丰收，原料价稳' },
      { text: '酒馆渠道预付款 +¥175', cash: 175 },
      { text: '发酵温控失灵，疲劳 +20', fatigue: 20 },
      { text: '节日礼盒热，瓶装鲜啤 +30%', priceMul: {"bottled": 1.3} },
      { text: '啤酒达人打卡 +¥145', cash: 145 },
    ],
    achievements: [
      { key: 'first', name: '第一锅麦汁', ico: '🥣', desc: '累计产出 12 件', test: function (s, gv) { return (s.totalProduced || 0) >= 12; } },
      { key: 'seller', name: '酒香全城', ico: '🍺', desc: '累计售出 20 单', test: function (s, gv) { return (s.totalSold || 0) >= 20; } },
      { key: 'rich', name: '日营收破900', ico: '💰', desc: '单日营收 ≥900', test: function (s, gv) { return (s.maxDayRev || 0) >= 900; } },
      { key: 'tech', name: '全酒款解锁', ico: '🔬', desc: '完成全部 5 项研发', test: function (s, gv) { return Object.keys(s.research || {}).length >= 5; } },
      { key: 'staff', name: '酿造满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s, gv) { return (s.workers || 0) >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gv) { return (gv.rep || 0) >= 90; } },
      { key: 'phase4', name: '精酿名厂', ico: '🍺', desc: '进入阶段 4', test: function (s, gv) { return (s.phase || 0) >= 4; } },
      { key: 'boss', name: '啤酒节大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s, gv) { return (s.day || 0) >= 12 && (s.today.rev || 0) >= s.quota; } },
    ]
  });
})();
