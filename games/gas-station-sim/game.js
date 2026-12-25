(function () {
  'use strict';
  /* 加油站大亨 3D —— 真 WebGL 第二视角俯视走动深度经营：汽油→加油服务单→便利/洗车/汽修→车队补给产业链 */
  window.__TYCOON = new Tycoon3D({
    id: 'gas-station-sim',
    title: '加油站大亨 3D',
    seed: 5137,
    world: {
      mode: 'third', ground: '#2b241c', playerColor: '#f59e0b',
      size: 20, start: [0, 16], camDist: 6.4, camHeight: 3.6,
      fogStart: 30, fogEnd: 92
    },
    sim: { days: 12, dayLength: 70, cash: 2600, rent: 170, rep: 50 },
    res: [
      { key: 'fuel', name: '汽油', ico: '🛢️', base: 14 },
      { key: 'add', name: '燃油添加剂', ico: '🧪', base: 9 },
      { key: 'goods', name: '便利店货品', ico: '🥤', base: 8 },
      { key: 'soap', name: '洗车液', ico: '🧽', base: 11 },
      { key: 'part', name: '汽配零件', ico: '🔧', base: 17 },
      { key: 'ticket', name: '加油服务单', ico: '⛽', base: 0, buy: false },
      { key: 'kit', name: '便利套餐', ico: '🛍️', base: 48, sell: true },
      { key: 'wash', name: '精洗服务', ico: '🚿', base: 84, sell: true },
      { key: 'fix', name: '维修工单', ico: '🛠️', base: 128, sell: true },
      { key: 'fleet', name: '车队补给包', ico: '🚛', base: 238, sell: true }
    ],
    startInv: { fuel: 8, add: 6, goods: 7, soap: 5, part: 4 },
    stations: [
      { key: 'pump', name: '加油岛', model: 'counter', x: -9, z: -9, color: '#f59e0b', s: 1.25, solid: true, in: { fuel: 1, add: 1 }, out: { ticket: 2 }, cd: 1.9, equip: 'pump', score: 7 },
      { key: 'shop', name: '便利店', model: 'shelf', x: -2, z: -12, color: '#34d399', s: 1.25, solid: true, in: { ticket: 1, goods: 2 }, out: { kit: 2 }, cd: 2.1, equip: 'shop', score: 10 },
      { key: 'washbay', name: '洗车房', model: 'machine', x: 5, z: -12, color: '#38bdf8', s: 1.25, solid: true, in: { ticket: 1, soap: 1 }, out: { wash: 2 }, cd: 2.4, equip: 'wash', score: 13, reqResearch: 'washbay' },
      { key: 'garage', name: '汽修车间', model: 'building', x: 11, z: -5, color: '#a78bfa', s: 1.3, solid: true, in: { ticket: 1, part: 1 }, out: { fix: 2 }, cd: 2.7, equip: 'garage', score: 17, reqResearch: 'garage' },
      { key: 'fleet', name: '车队补给站', model: 'portal', x: 1, z: -15, color: '#f472b6', s: 1.25, solid: true, in: { ticket: 2, kit: 1, fix: 1 }, out: { fleet: 2 }, cd: 3.0, equip: 'fleet', score: 24, reqResearch: 'fleet' }
    ],
    equipList: [
      { key: 'pump', name: '加油岛', ico: '⛽', cost: 160, max: 4 },
      { key: 'shop', name: '便利店', ico: '🏪', cost: 185, max: 4 },
      { key: 'wash', name: '洗车房', ico: '🚿', cost: 225, max: 4 },
      { key: 'garage', name: '汽修车间', ico: '🔧', cost: 265, max: 4 },
      { key: 'fleet', name: '车队补给站', ico: '🚛', cost: 310, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'club', name: '公路会员卡', ico: '💳', cost: 430, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'washbay', name: '自助洗车线', ico: '🚿', cost: 620, desc: '解锁洗车房，精洗服务售价 ×1.2', req: 'club', price: { wash: 1.2 } },
      { key: 'garage', name: '二类汽修资质', ico: '🛠️', cost: 820, desc: '解锁汽修车间，便利套餐售价 ×1.25', req: 'washbay', price: { kit: 1.25 } },
      { key: 'fleet', name: '车队签约权', ico: '🚛', cost: 1040, desc: '解锁车队补给站，维修工单售价 ×1.3', req: 'garage', price: { fix: 1.3 } },
      { key: 'landmark', name: '沙漠能源地标', ico: '🏅', cost: 1380, desc: '全工序产出 +22%', req: 'fleet', yield: 0.22 }
    ],
    quota: { base: 260, grow: 66, bonus: 115, boss: 540 },
    maxWorkers: 3, hireCost: 270, workerWage: 44,
    spoilRes: 'fleet', hazards: 2, hazardColor: '#f97316',
    decorCount: 16, decorModels: ['crate', 'lamp', 'chair', 'rock'],
    decorColors: ['#f59e0b', '#38bdf8', '#34d399', '#a78bfa'],
    bonusModel: 'coin', bonusRes: 'fuel',
    phases: [
      { p: 1, day: 1, name: '荒郊旧油站' },
      { p: 2, day: 4, name: '公路补给站' },
      { p: 3, day: 8, name: '综合服务区', research: 'garage' },
      { p: 4, day: 11, name: '沙漠能源枢纽', research: 'landmark', desc: '车队环线补给筹备' }
    ],
    events: [
      { text: '高速免费周，车流爆满，便利套餐溢价 +35%', priceMul: { kit: 1.35 } },
      { text: '国际油价暴涨，汽配零件行情走高', priceMul: { part: 1.2 } },
      { text: '沙漠沙尘暴来袭，精洗服务溢价 +30%', priceMul: { wash: 1.3 } },
      { text: '长途货车队路过，车队补给包售价 +35%', priceMul: { fleet: 1.35 } },
      { text: '加油站年度安全补贴到账 +¥180', cash: 180 },
      { text: '电泵检修通宵，全员疲劳 +18', fatigue: 18 }
    ],
    achievements: [
      { key: 'first', name: '第一滴油', ico: '⛽', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'served', name: '公路驿站', ico: '🛍️', desc: '累计交付 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '全链通达', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '全员在岗', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '五星油站', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'landmark', name: '能源地标', ico: '🏅', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '车队环线', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
