(function () {
  'use strict';
  /* 超市经营 · 社区连锁帝国 —— 收货仓储上架促销收银总部产业链 + 连锁终局大单 */
  new Tycoon3D({
    id: 'supermarket-sim', title: '超市经营 3D', seed: 3303,
    world: { mode: 'third', ground: '#26414f', playerColor: '#4ade80', size: 22, start: [0, 16], camDist: 6.6, fogStart: 34, fogEnd: 96 },
    sim: { days: 30, dayLength: 66, cash: 2800, rent: 220, rep: 50 },
    res: [
      { key: 'contract', name: '供货合同', ico: '📄', base: 10 },
      { key: 'cold',    name: '冷链设备', ico: '🧊', base: 9 },
      { key: 'slot',    name: '货架位',   ico: '🗄️', base: 7 },
      { key: 'promo',   name: '促销物料', ico: '📢', base: 11 },
      { key: 'pos',     name: '收银能力', ico: '💳', base: 12 },
      { key: 'goods',   name: '进货商品', ico: '📦', base: 0, buy: false },
      { key: 'sorted',  name: '分拣货品', ico: '🧺', base: 0, buy: false },
      { key: 'display', name: '陈列商品', ico: '🛒', base: 0, buy: false },
      { key: 'revenue', name: '营业收入', ico: '💵', base: 42, sell: true },
      { key: 'member',  name: '会员订单', ico: '💳', base: 66, sell: true },
      { key: 'store',   name: '社区门店', ico: '🏪', base: 0, buy: false },
      { key: 'chain',   name: '连锁加盟', ico: '🏆', base: 112, sell: true }
    ],
    startInv: { contract: 10, cold: 8, slot: 10, promo: 6, pos: 6 },
    stations: [
      { key: 'receive', name: '收货区',   model: 'crate',   x: -9,   z: -6,  color: '#2f6a7a', s: 1.15, in: { contract: 2, cold: 1 },        out: { goods: 2 },             cd: 2.0, equip: 'receive', score: 6 },
      { key: 'store',   name: '仓储区',   model: 'shelf',   x: -5.5, z: -9,  color: '#3b7a8a', s: 1.15, in: { goods: 1, cold: 2 },           out: { sorted: 2 },            cd: 2.2, equip: 'store',   score: 8 },
      { key: 'shelf',   name: '货架区',   model: 'shelf',   x: -2,   z: -10, color: '#4ade80', s: 1.2,  in: { sorted: 1, slot: 2 },          out: { display: 2 },           cd: 2.4, equip: 'shelf',   score: 9 },
      { key: 'promo',   name: '促销台',   model: 'sign',    x: 2,    z: -10, color: '#f472b6', s: 1.2,  in: { display: 2, promo: 1 },        out: { revenue: 2, member: 1 },cd: 2.4, equip: 'promo',   score: 10 },
      { key: 'checkout',name: '收银台',   model: 'cashier', x: 5.5,  z: -9,  color: '#fbbf24', s: 1.2,  in: { member: 2, pos: 1 },           out: { store: 2 },             cd: 2.6, equip: 'checkout',score: 12 },
      { key: 'hq',      name: '连锁总部', model: 'building', x: 0,   z: -3,  color: '#facc15', s: 1.3,  in: { revenue: 2, member: 1, store: 2 }, out: { chain: 2 },          cd: 3.0, equip: 'hq',      score: 16, reqResearch: 'ownbrand' }
    ],
    equipList: [
      { key: 'receive', name: '收货月台', ico: '🚚', cost: 120, max: 4 },
      { key: 'store',   name: '冷链仓库', ico: '🧊', cost: 140, max: 4 },
      { key: 'shelf',   name: '黄金货架', ico: '🗄️', cost: 150, max: 4 },
      { key: 'promo',   name: '促销舞台', ico: '📢', cost: 170, max: 4 },
      { key: 'checkout',name: '自助收银', ico: '💳', cost: 190, max: 4 },
      { key: 'hq',      name: '连锁总部', ico: '🏢', cost: 300, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'coldchain',name: '冷链升级', ico: '🧊', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'member', name: '会员体系', ico: '💳', cost: 640,  desc: '促销/收银产量再 +12%', yield: 0.12, req: 'coldchain' },
      { key: 'logis',  name: '智慧物流', ico: '🚛', cost: 820,  desc: '营业收入售价 ×1.25', price: { revenue: 1.25 }, req: 'member' },
      { key: 'ownbrand',name: '自有品牌', ico: '🏷️', cost: 1180, desc: '解锁连锁总部与加盟大单', price: { chain: 1.3 }, req: 'logis' }
    ],
    quota: { base: 250, grow: 50, bonus: 105, boss: 500 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'member', hazards: 5, hazardColor: '#f87171',
    decorCount: 18, decorModels: ['crate', 'bin', 'lamp', 'chair', 'cart'], decorColors: ['#2f6a7a', '#4ade80', '#f4c95d'],
    bonusModel: 'coin', bonusRes: 'contract',
    phases: [
      { p: 1, day: 1,  name: '社区小铺' },
      { p: 2, day: 8,  name: '标准超市', research: 'coldchain', desc: '冷链升级完成' },
      { p: 3, day: 16, name: '精品生活超市', research: 'member', desc: '会员体系上线' },
      { p: 4, day: 24, name: '人气连锁超市', research: 'ownbrand', desc: '自有品牌挂牌' }
    ],
    events: [
      { text: '节庆抢购！营业收入走俏', priceMul: { revenue: 1.3 } },
      { text: '供货商促销，会员订单溢价', priceMul: { member: 1.3 } },
      { text: '冷链故障，疲劳 +20', fatigue: 20 },
      { text: '社区补贴到账 +¥150', cash: 150 },
      { text: '粮油涨价，维护支出 −¥130', cash: -130 },
      { text: '商业考察团来访，连锁加盟高价', priceMul: { chain: 1.4, member: 1.15 } }
    ],
    achievements: [
      { key: 'first', name: '开张', ico: '🛒', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'sale',  name: '首单', ico: '💵', desc: '累计产出 22 件', test: function (s) { return s.totalProduced >= 22; } },
      { key: 'rich',  name: '单日破650', ico: '💰', desc: '单日营收 ≥650', test: function (s) { return s.maxDayRev >= 650; } },
      { key: 'tech',  name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',  name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'chain', name: '连锁门店', ico: '🏪', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',  name: '连锁加盟大单', ico: '🎉', desc: '第 30 天达成终局配额', test: function (s) { return s.day >= 30 && s.today.rev >= s.quota; } }
    ]
  });
})();