(function () {
  'use strict';
  /* 外卖骑手大亨 3D —— 食材/肉类/餐盒/电池 → 待送订单 → 送达/团单/企业订餐产业链 + 企业大单 */
  new Tycoon3D({
    id: 'delivery-rider-sim', title: '外卖骑手大亨 3D', seed: 3421,
    world: { mode: 'third', ground: '#2a1f2e', playerColor: '#f472b6', size: 20, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 2500, rent: 170, rep: 50 },
    res: [
      { key: 'veg', name: '食材', ico: '🥬', base: 7 },
      { key: 'meat', name: '肉类', ico: '🍖', base: 11 },
      { key: 'box', name: '餐盒', ico: '📦', base: 5 },
      { key: 'battery', name: '电动车电池', ico: '🔋', base: 9 },
      { key: 'order', name: '待送订单', ico: '🧾', base: 0, buy: false },
      { key: 'delivered', name: '送达收入', ico: '🛵', base: 40, sell: true },
      { key: 'group', name: '团单收入', ico: '🎁', base: 66, sell: true },
      { key: 'enterprise', name: '企业订餐', ico: '🏢', base: 105, sell: true }
    ],
    startInv: { veg: 10, meat: 8, box: 10, battery: 6 },
    stations: [
      { key: 'accept', name: '接单台', model: 'counter', x: -8, z: -7, color: '#f472b6', s: 1.2, in: { veg: 1, meat: 1 }, out: { order: 2 }, cd: 2.0, equip: 'accept', score: 6 },
      { key: 'kitchen', name: '出餐口', model: 'oven', x: -3, z: -10, color: '#fb923c', s: 1.2, in: { order: 2, box: 1 }, out: { delivered: 2 }, cd: 2.2, equip: 'kitchen', score: 8 },
      { key: 'pack', name: '团单打包台', model: 'machine', x: 3, z: -10, color: '#38bdf8', s: 1.2, in: { order: 2, box: 2 }, out: { group: 2 }, cd: 2.4, equip: 'pack', score: 11, reqResearch: 'group' },
      { key: 'corp', name: '企业订餐部', model: 'building', x: 8, z: -7, color: '#fbbf24', s: 1.4, in: { delivered: 2, group: 1 }, out: { enterprise: 2 }, cd: 2.8, equip: 'corp', score: 15, reqResearch: 'corpdeal' }
    ],
    equipList: [
      { key: 'accept', name: '接单台', ico: '📱', cost: 115, max: 4 },
      { key: 'kitchen', name: '出餐口', ico: '🍳', cost: 150, max: 4 },
      { key: 'pack', name: '团单打包台', ico: '🎁', cost: 195, max: 4 },
      { key: 'corp', name: '企业订餐部', ico: '🏢', cost: 300, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'route', name: '智能路由', ico: '🧭', cost: 450, desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'group', name: '团单系统', ico: '🎁', cost: 640, desc: '团单收入售价 ×1.25', price: { group: 1.25 }, req: 'route' },
      { key: 'cold', name: '冷链配送', ico: '❄️', cost: 640, desc: '送达收入售价 ×1.2', price: { delivered: 1.2 }, req: 'route' },
      { key: 'corpdeal', name: '企业餐饮协议', ico: '🏢', cost: 960, desc: '企业订餐售价 ×1.3', price: { enterprise: 1.3 }, req: 'group' }
    ],
    quota: { base: 230, grow: 58, bonus: 92, boss: 480 },
    maxWorkers: 3, hireCost: 230, workerWage: 45,
    spoilRes: 'enterprise', hazards: 3, hazardColor: '#3b82f6',
    decorCount: 16, decorModels: ['car', 'crate', 'sign', 'lamp'], decorColors: ['#f472b6', '#94a3b8', '#64748b', '#f4c95d'],
    bonusModel: 'coin', bonusRes: 'box',
    phases: [
      { p: 1, day: 1, name: '社区配送站' },
      { p: 2, day: 4, name: '智能配送站', research: 'route', desc: '智能路由上线' },
      { p: 3, day: 8, name: '团单中心', research: 'group', desc: '团单系统投产' },
      { p: 4, day: 11, name: '城市配送龙头', research: 'corpdeal', desc: '企业订餐协议签订' }
    ],
    events: [
      { text: '暴雨订单溢价，送达收入 +40%', priceMul: { delivered: 1.4 } },
      { text: '饭点高峰，团单走俏', priceMul: { group: 1.35 } },
      { text: '平台补贴到账 +¥150', cash: 150 },
      { text: '路况延误，疲劳 +22', fatigue: 22 },
      { text: '电池涨价，配送成本上浮', priceMul: { delivered: 0.9 } },
      { text: '好评返券，口碑带来客流 +¥120', cash: 120 }
    ],
    achievements: [
      { key: 'first', name: '开张大吉', ico: '🛵', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '送达能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日营收破750', ico: '💰', desc: '单日营收 ≥750', test: function (s) { return s.maxDayRev >= 750; } },
      { key: 'tech', name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'corpdeal', name: '配送龙头', ico: '🏢', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '企业大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
