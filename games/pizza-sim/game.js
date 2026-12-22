(function () {
  'use strict';
  /* 披萨店大亨 3D —— 第一视角 WebGL 3D 深度经营：真实资源链 + 市场波动 + 质变研发 + 终局大单 */
  new Tycoon3D({
    id: 'pizza-sim', title: '披萨店大亨 3D', seed: 2101,
    world: { mode: 'first', ground: '#2b1f1a', playerColor: '#f59e0b', size: 20, start: [0, 15], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 3000, rent: 210, rep: 50 },
    res: [
      { key: 'flour', name: '高筋面粉', ico: '🌾', base: 8 },
      { key: 'tomato', name: '番茄酱', ico: '🍅', base: 7 },
      { key: 'cheese', name: '马苏里拉', ico: '🧀', base: 12 },
      { key: 'sausage', name: '意式香肠', ico: '🌭', base: 14 },
      { key: 'dough', name: '面团', ico: '🫓', base: 0, buy: false },
      { key: 'rawpizza', name: '披萨生坯', ico: '🥟', base: 0, buy: false },
      { key: 'baked', name: '现烤披萨', ico: '🍕', base: 72, sell: true },
      { key: 'combo', name: '家庭套餐', ico: '📦', base: 125, sell: true },
      { key: 'gourmet', name: '名厨限定', ico: '👑', base: 205, sell: true },
    ],
    startInv: {"flour": 12, "tomato": 8, "cheese": 8, "sausage": 6},
    stations: [
      { key: 'knead', name: '和面台', model: 'machine', x: -8, z: -6, color: '#f4c95d', s: 1.25, solid: true, in: {"flour": 1}, out: {"dough": 2}, cd: 2.0, equip: 'knead', score: 6 },
      { key: 'prep', name: '配料台', model: 'crate', x: -3, z: -10, color: '#f87171', s: 1.2, solid: true, in: {"dough": 2, "tomato": 1, "cheese": 1}, out: {"rawpizza": 2}, cd: 2.2, equip: 'prep', score: 9 },
      { key: 'oven', name: '石窑烤炉', model: 'oven', x: 3, z: -10, color: '#fb923c', s: 1.35, solid: true, in: {"rawpizza": 2, "sausage": 1}, out: {"baked": 2}, cd: 2.4, equip: 'oven', score: 12 },
      { key: 'combo', name: '套餐打包台', model: 'machine', x: 8, z: -6, color: '#34d399', s: 1.2, solid: true, in: {"baked": 2, "cheese": 1}, out: {"combo": 2}, cd: 2.5, equip: 'combo', score: 15, reqResearch: 'combo' },
      { key: 'gourmet', name: '名厨料理台', model: 'oven', x: 0, z: -14, color: '#c084fc', s: 1.3, solid: true, in: {"combo": 2, "sausage": 2}, out: {"gourmet": 2}, cd: 2.9, equip: 'gourmet', score: 20, reqResearch: 'gourmet' },
    ],
    equipList: [
      { key: 'knead', name: '和面台', ico: '⚙️', cost: 140, max: 4 },
      { key: 'prep', name: '配料台', ico: '⚙️', cost: 175, max: 4 },
      { key: 'oven', name: '石窑烤炉', ico: '⚙️', cost: 210, max: 4 },
      { key: 'combo', name: '套餐打包台', ico: '⚙️', cost: 245, max: 4 },
      { key: 'gourmet', name: '名厨料理台', ico: '⚙️', cost: 280, max: 4 },
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'fastknead', name: '低温发酵工艺', ico: '🫓', cost: 420, desc: '全工序产量 +12%', yield: 0.12 },
      { key: 'combo', name: '家庭套餐盒', ico: '📦', cost: 620, desc: '解锁套餐打包台，套餐售价 ×1.2', req: 'fastknead', price: {"combo": 1.2} },
      { key: 'stone', name: '耐火石窑', ico: '🔥', cost: 820, desc: '现烤披萨售价 ×1.25', req: 'combo', price: {"baked": 1.25} },
      { key: 'gourmet', name: '名厨秘方', ico: '👑', cost: 1080, desc: '解锁名厨料理台，限定售价 ×1.3', req: 'stone', price: {"gourmet": 1.3} },
      { key: 'brand', name: '城市美食品牌', ico: '🏅', cost: 1420, desc: '全工序产量 +20%', req: 'gourmet', yield: 0.2 },
    ],
    quota: { base: 250, grow: 62, bonus: 110, boss: 520 },
    maxWorkers: 3, hireCost: 300, workerWage: 55,
    spoilRes: 'gourmet', hazards: 2, hazardColor: '#ef4444',
    decorCount: 16, decorModels: ["crate", "lamp", "barrel", "character"], decorColors: ["#f4c95d", "#fb923c", "#78350f", "#fca5a5"],
    bonusModel: 'coin', bonusRes: 'flour',
    phases: [
      { p: 1, day: 1, name: '街角披萨铺', desc: '和面→配料→石窑起步' },
      { p: 2, day: 4, name: '人气小馆', research: 'combo', desc: '家庭套餐上线' },
      { p: 3, day: 8, name: '连锁名店', research: 'stone', desc: '耐火石窑扩容' },
      { p: 4, day: 11, name: '全城人气餐厅', research: 'brand', desc: '美食节筹备' },
    ],
    events: [
      { text: '球赛之夜，现烤披萨溢价 +35%', priceMul: {"baked": 1.35} },
      { text: '芝士到货价回落，抓紧囤货' },
      { text: '外卖平台补贴到账 +¥170', cash: 170 },
      { text: '石窑火候失控，疲劳 +18', fatigue: 18 },
      { text: '家庭聚餐季，套餐售价 +30%', priceMul: {"combo": 1.3} },
      { text: '老客口碑推荐 +¥140', cash: 140 },
    ],
    achievements: [
      { key: 'first', name: '开张大吉', ico: '🫓', desc: '累计产出 12 件', test: function (s, gv) { return (s.totalProduced || 0) >= 12; } },
      { key: 'seller', name: '炉火纯青', ico: '🍕', desc: '累计售出 20 单', test: function (s, gv) { return (s.totalSold || 0) >= 20; } },
      { key: 'rich', name: '日营收破900', ico: '💰', desc: '单日营收 ≥900', test: function (s, gv) { return (s.maxDayRev || 0) >= 900; } },
      { key: 'tech', name: '配方全开', ico: '🔬', desc: '完成全部 5 项研发', test: function (s, gv) { return Object.keys(s.research || {}).length >= 5; } },
      { key: 'staff', name: '后厨满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s, gv) { return (s.workers || 0) >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gv) { return (gv.rep || 0) >= 90; } },
      { key: 'phase4', name: '全城名店', ico: '🍕', desc: '进入阶段 4', test: function (s, gv) { return (s.phase || 0) >= 4; } },
      { key: 'boss', name: '美食节大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s, gv) { return (s.day || 0) >= 12 && (s.today.rev || 0) >= s.quota; } },
    ]
  });
})();
