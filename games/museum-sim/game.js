(function () {
  'use strict';
  /* 博物馆大亨 3D —— 真 WebGL 第一视角深度经营：文物征集→修复→策展→特展→文创产业链 */
  window.__TYCOON = new Tycoon3D({
    id: 'museum-sim',
    title: '博物馆大亨 3D',
    seed: 7712,
    world: {
      mode: 'first', ground: '#26262e', playerColor: '#e2b714',
      size: 20, start: [0, 16], startYaw: 0, speed: 5.2, jump: false,
      fogStart: 30, fogEnd: 88
    },
    sim: { days: 12, dayLength: 70, cash: 2300, rent: 150, rep: 50 },
    res: [
      { key: 'relic', name: '文物残件', ico: '🏺', base: 26 },
      { key: 'chem', name: '修复耗材', ico: '🧪', base: 12 },
      { key: 'wood', name: '展陈木材', ico: '🪵', base: 9 },
      { key: 'clay', name: '文创坯料', ico: '🧱', base: 7 },
      { key: 'archive', name: '鉴真档案', ico: '📜', base: 0, buy: false },
      { key: 'restored', name: '修复文物', ico: '🏛️', base: 0, buy: false },
      { key: 'ticket', name: '常设展门票', ico: '🎫', base: 52, sell: true },
      { key: 'special', name: '特展联票', ico: '🖼️', base: 118, sell: true },
      { key: 'gift', name: '文创礼盒', ico: '🎁', base: 192, sell: true }
    ],
    startInv: { relic: 9, chem: 6, wood: 7, clay: 5 },
    stations: [
      { key: 'archive', name: '征集鉴宝台', model: 'counter', x: -9, z: -9, color: '#e2b714', s: 1.25, solid: true, in: { relic: 1 }, out: { archive: 2 }, cd: 2.0, equip: 'desk', score: 7 },
      { key: 'restored', name: '文物修复室', model: 'machine', x: -2, z: -12, color: '#7dd3fc', s: 1.25, solid: true, in: { archive: 2, chem: 1 }, out: { restored: 2 }, cd: 2.3, equip: 'repair', score: 9 },
      { key: 'ticket', name: '常设展厅', model: 'shelf', x: 5, z: -12, color: '#f59e0b', s: 1.25, solid: true, in: { restored: 2, wood: 1 }, out: { ticket: 2 }, cd: 2.4, equip: 'exhibit', score: 12 },
      { key: 'special', name: '特展策划厅', model: 'portal', x: 11, z: -5, color: '#c084fc', s: 1.2, solid: true, in: { restored: 2, ticket: 2, chem: 1 }, out: { special: 2 }, cd: 2.9, equip: 'special', score: 18, reqResearch: 'special' },
      { key: 'gift', name: '文创商店', model: 'cashier', x: 1, z: -15, color: '#f472b6', s: 1.25, solid: true, in: { ticket: 2, clay: 2 }, out: { gift: 2 }, cd: 2.8, equip: 'gift', score: 24, reqResearch: 'creative' }
    ],
    equipList: [
      { key: 'desk', name: '征集鉴宝台', ico: '🔍', cost: 160, max: 4 },
      { key: 'repair', name: '文物修复室', ico: '🧪', cost: 190, max: 4 },
      { key: 'exhibit', name: '常设展厅', ico: '🖼️', cost: 225, max: 4 },
      { key: 'special', name: '特展策划厅', ico: '✨', cost: 265, max: 4 },
      { key: 'gift', name: '文创商店', ico: '🛍️', cost: 300, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'guide', name: '数字导览系统', ico: '📱', cost: 430, desc: '全工序展品产出 +12%', yield: 0.12 },
      { key: 'special', name: '特展策展权', ico: '🖼️', cost: 640, desc: '解锁特展策划厅，特展联票售价 ×1.2', req: 'guide', price: { special: 1.2 } },
      { key: 'creative', name: '文创 IP 授权', ico: '🎁', cost: 850, desc: '解锁文创商店，常设展门票售价 ×1.25', req: 'special', price: { ticket: 1.25 } },
      { key: 'night', name: '博物馆夜场', ico: '🌙', cost: 1060, desc: '特展联票售价 ×1.3', req: 'creative', price: { special: 1.3 } },
      { key: 'landmark', name: '城市文化地标', ico: '🏅', cost: 1400, desc: '全工序展品产出 +22%', req: 'night', yield: 0.22 }
    ],
    quota: { base: 250, grow: 64, bonus: 110, boss: 520 },
    maxWorkers: 3, hireCost: 260, workerWage: 42,
    spoilRes: 'special', hazards: 2, hazardColor: '#c084fc',
    decorCount: 16, decorModels: ['shelf', 'chair', 'lamp', 'crate'],
    decorColors: ['#e2b714', '#7dd3fc', '#c084fc', '#f472b6'],
    bonusModel: 'coin', bonusRes: 'relic',
    phases: [
      { p: 1, day: 1, name: '社区陈列馆' },
      { p: 2, day: 4, name: '城市博物馆' },
      { p: 3, day: 8, name: '特展美术馆', research: 'creative' },
      { p: 4, day: 11, name: '城市文化地标', research: 'landmark', desc: '特展之夜筹备' }
    ],
    events: [
      { text: '国庆假期客流暴涨，常设展门票溢价 +35%', priceMul: { ticket: 1.35 } },
      { text: '民间收藏家送拍，文物残件行情走高', priceMul: { relic: 1.2 } },
      { text: '文保基金捐赠到账 +¥180', cash: 180 },
      { text: '修复室通宵赶工，全员疲劳 +18', fatigue: 18 },
      { text: '媒体探馆报道，特展联票售价 +30%', priceMul: { special: 1.3 } },
      { text: '文创市集爆单，文创礼盒售价 +35%', priceMul: { gift: 1.35 } }
    ],
    achievements: [
      { key: 'first', name: '首件展品', ico: '🏺', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'curator', name: '金牌策展人', ico: '🖼️', desc: '累计交付 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 850', ico: '💰', desc: '单日营收 ≥850', test: function (s) { return s.maxDayRev >= 850; } },
      { key: 'tech', name: '学术全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '馆员满编', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '人气展馆', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'landmark', name: '文化地标', ico: '🏅', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '特展之夜', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
