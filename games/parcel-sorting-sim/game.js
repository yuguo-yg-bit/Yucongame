(function () {
  'use strict';
  /* 快递分拣中心大亨 3D —— 第二视角俯视走动 WebGL 3D 深度经营：真实资源链 + 市场波动 + 质变研发 + 终局大单 */
  new Tycoon3D({
    id: 'parcel-sorting-sim', title: '快递分拣中心大亨 3D', seed: 2819,
    world: { mode: 'third', ground: '#26231c', playerColor: '#fbbf24', size: 20, start: [0, 15], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 3100, rent: 220, rep: 50 },
    res: [
      { key: 'box', name: '瓦楞纸箱', ico: '📦', base: 7 },
      { key: 'label', name: '电子面单', ico: '🏷️', base: 6 },
      { key: 'tape', name: '封箱胶带', ico: '🩹', base: 5 },
      { key: 'fuel', name: '车用柴油', ico: '⛽', base: 14 },
      { key: 'scan', name: '已扫码包裹', ico: '🔍', base: 0, buy: false },
      { key: 'sorted', name: '分拣包裹', ico: '🔀', base: 0, buy: false },
      { key: 'regional', name: '区域装车', ico: '🚚', base: 80, sell: true },
      { key: 'cold', name: '冷链专递', ico: '❄️', base: 140, sell: true },
      { key: 'express', name: '次日达特快', ico: '⚡', base: 225, sell: true },
    ],
    startInv: {"box": 14, "label": 12, "tape": 12, "fuel": 8},
    stations: [
      { key: 'unload', name: '卸货口', model: 'crate', x: -8, z: -6, color: '#fbbf24', s: 1.25, solid: true, in: {"box": 1}, out: {"scan": 2}, cd: 2.0, equip: 'unload', score: 6 },
      { key: 'scan', name: '扫码台', model: 'machine', x: -3, z: -10, color: '#38bdf8', s: 1.2, solid: true, in: {"scan": 2, "label": 1}, out: {"sorted": 2}, cd: 2.1, equip: 'scan', score: 9 },
      { key: 'wheel', name: '分拣转盘', model: 'machine', x: 3, z: -10, color: '#34d399', s: 1.35, solid: true, in: {"sorted": 2, "tape": 1}, out: {"regional": 2}, cd: 2.4, equip: 'wheel', score: 13 },
      { key: 'cold', name: '冷链装车', model: 'oven', x: 8, z: -6, color: '#60a5fa', s: 1.25, solid: true, in: {"regional": 2, "fuel": 1}, out: {"cold": 2}, cd: 2.6, equip: 'cold', score: 17, reqResearch: 'cold' },
      { key: 'express', name: '特快调度台', model: 'building', x: 0, z: -14, color: '#f472b6', s: 1.3, solid: true, in: {"cold": 2, "fuel": 2}, out: {"express": 2}, cd: 3.0, equip: 'express', score: 23, reqResearch: 'express' },
    ],
    equipList: [
      { key: 'unload', name: '卸货口', ico: '⚙️', cost: 140, max: 4 },
      { key: 'scan', name: '扫码台', ico: '⚙️', cost: 175, max: 4 },
      { key: 'wheel', name: '分拣转盘', ico: '⚙️', cost: 210, max: 4 },
      { key: 'cold', name: '冷链装车', ico: '⚙️', cost: 245, max: 4 },
      { key: 'express', name: '特快调度台', ico: '⚙️', cost: 280, max: 4 },
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'barcode', name: '智能扫码系统', ico: '🔍', cost: 420, desc: '全工序产量 +12%', yield: 0.12 },
      { key: 'cold', name: '冷链温控仓', ico: '❄️', cost: 640, desc: '解锁冷链装车，专递售价 ×1.22', req: 'barcode', price: {"cold": 1.22} },
      { key: 'route', name: '智能路由算法', ico: '🗺️', cost: 860, desc: '区域装车售价 ×1.28', req: 'cold', price: {"regional": 1.28} },
      { key: 'express', name: '次日达特快网', ico: '⚡', cost: 1130, desc: '解锁特快调度台，售价 ×1.3', req: 'route', price: {"express": 1.3} },
      { key: 'hub', name: '区域物流枢纽', ico: '🏅', cost: 1460, desc: '全工序产量 +20%', req: 'express', yield: 0.2 },
    ],
    quota: { base: 260, grow: 64, bonus: 110, boss: 550 },
    maxWorkers: 3, hireCost: 310, workerWage: 56,
    spoilRes: 'express', hazards: 2, hazardColor: '#f87171',
    decorCount: 16, decorModels: ["crate", "barrel", "lamp", "character"], decorColors: ["#fbbf24", "#64748b", "#334155", "#34d399"],
    bonusModel: 'coin', bonusRes: 'box',
    phases: [
      { p: 1, day: 1, name: '社区分拣站', desc: '卸货→扫码→分拣起步' },
      { p: 2, day: 4, name: '冷链站点', research: 'cold', desc: '冷链专递上线' },
      { p: 3, day: 8, name: '区域分拨中心', research: 'route', desc: '智能路由投产' },
      { p: 4, day: 11, name: '物流枢纽', research: 'hub', desc: '大促干线筹备' },
    ],
    events: [
      { text: '电商大促临近，次日达 +35%', priceMul: {"express": 1.35} },
      { text: '柴油价格回落，运力成本稳' },
      { text: '大客户预付运费 +¥175', cash: 175 },
      { text: '错分漏扫投诉，疲劳 +20', fatigue: 20 },
      { text: '生鲜旺季，冷链专递 +30%', priceMul: {"cold": 1.3} },
      { text: '时效好评带来单量 +¥150', cash: 150 },
    ],
    achievements: [
      { key: 'first', name: '第一车包裹', ico: '📦', desc: '累计产出 12 件', test: function (s, gv) { return (s.totalProduced || 0) >= 12; } },
      { key: 'seller', name: '准时达人名站', ico: '🚚', desc: '累计售出 20 单', test: function (s, gv) { return (s.totalSold || 0) >= 20; } },
      { key: 'rich', name: '日营收破950', ico: '💰', desc: '单日营收 ≥950', test: function (s, gv) { return (s.maxDayRev || 0) >= 950; } },
      { key: 'tech', name: '调度全开', ico: '🔬', desc: '完成全部 5 项研发', test: function (s, gv) { return Object.keys(s.research || {}).length >= 5; } },
      { key: 'staff', name: '分拣员满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s, gv) { return (s.workers || 0) >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gv) { return (gv.rep || 0) >= 90; } },
      { key: 'phase4', name: '区域枢纽', ico: '📦', desc: '进入阶段 4', test: function (s, gv) { return (s.phase || 0) >= 4; } },
      { key: 'boss', name: '大促干线大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s, gv) { return (s.day || 0) >= 12 && (s.today.rev || 0) >= s.quota; } },
    ]
  });
})();
