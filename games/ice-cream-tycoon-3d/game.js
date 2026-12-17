(function () {
  'use strict';
  /* 冰淇淋大亨 3D · 夏日冰品王国 —— 采购凝冻成型售卖推广配送产业链 + 夏日超级订单 */
  new Tycoon3D({
    id: 'ice-cream-tycoon-3d',
    title: '冰淇淋大亨 3D',
    seed: 4261,
    world: { mode: 'third', ground: '#2b3540', playerColor: '#f9a8d4', size: 22, start: [0, 15], camDist: 6.4, fogStart: 32, fogEnd: 94 },
    sim: { days: 12, dayLength: 66, cash: 2300, rent: 180, rep: 50 },

    res: [
      { key: 'cream',   name: '奶油',     ico: '🥛', base: 11 },
      { key: 'syrup',   name: '糖浆',     ico: '🍯', base: 8 },
      { key: 'fruit',   name: '鲜果',     ico: '🍓', base: 9 },
      { key: 'freeze',  name: '凝冻剂',   ico: '🧪', base: 10 },
      { key: 'box',     name: '包装盒',   ico: '📦', base: 11 },
      { key: 'cold',    name: '冷链运单', ico: '🧾', base: 12 },
      { key: 'base',    name: '冰淇淋浆', ico: '🥣', base: 0, buy: false },
      { key: 'frozen',  name: '凝冻胚',   ico: '🧊', base: 0, buy: false },
      { key: 'product', name: '冰品成品', ico: '🍦', base: 0, buy: false },
      { key: 'sale',    name: '门店销量', ico: '🏪', base: 0, buy: false },
      { key: 'street',  name: '门店款',   ico: '🍨', base: 50, sell: true },
      { key: 'net',     name: '网红款',   ico: '💎', base: 72, sell: true },
      { key: 'summer',  name: '夏日超级订单', ico: '🌞', base: 112, sell: true }
    ],
    startInv: { cream: 10, syrup: 10, fruit: 8, freeze: 8, box: 8, cold: 6 },

    stations: [
      { key: 'buy',     name: '原料采购', model: 'sink',    x: 8,    z: -3.6, color: '#427a5c', s: 1.15, in: { cream: 2, syrup: 2 },        out: { base: 2 },                cd: 2.0, equip: 'buy',     score: 6 },
      { key: 'freezer', name: '凝冻机',   model: 'machine', x: 5.5,  z: -6.3, color: '#2f6a4a', s: 1.15, in: { base: 1, freeze: 2 },        out: { frozen: 2 },              cd: 2.2, equip: 'freezer', score: 8 },
      { key: 'mold',    name: '冷冻成型', model: 'ice',     x: 2,    z: -7.8, color: '#7a9ab0', s: 1.15, in: { frozen: 1, fruit: 2 },       out: { product: 2 },             cd: 2.4, equip: 'mold',    score: 9 },
      { key: 'store',   name: '门店售卖', model: 'counter', x: -2,   z: -7.8, color: '#2f6a4a', s: 1.15, in: { product: 1, box: 2 },        out: { sale: 2 },                cd: 2.4, equip: 'store',   score: 10 },
      { key: 'promo',   name: '新品推广', model: 'sign',    x: -5.5, z: -6.3, color: '#1f6b45', s: 1.15, in: { sale: 1, cold: 2 },         out: { street: 2, net: 1 },      cd: 2.6, equip: 'promo',   score: 12 },
      { key: 'deliver', name: '夏日配送站', model: 'cashier', x: -8, z: -3.6, color: '#3a5a7a', s: 1.3, in: { street: 2, net: 1 },         out: { summer: 2 },              cd: 3.0, equip: 'deliver', score: 16, reqResearch: 'coldchain' }
    ],

    equipList: [
      { key: 'buy',     name: '采购台',   ico: '🥛', cost: 120, max: 4 },
      { key: 'freezer', name: '凝冻机',   ico: '🧊', cost: 140, max: 4 },
      { key: 'mold',    name: '成型线',   ico: '🍦', cost: 150, max: 4 },
      { key: 'store',   name: '门店柜台', ico: '🏪', cost: 170, max: 4 },
      { key: 'promo',   name: '推广台',   ico: '📣', cost: 190, max: 4 },
      { key: 'deliver', name: '冷链配送', ico: '🚚', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'homo',      name: '均质机',   ico: '⚙️', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'molecular', name: '分子凝冻', ico: '🧪', cost: 640,  desc: '凝冻/成型产量再 +12%', yield: 0.12 },
      { key: 'collab',    name: '联名包装', ico: '🎁', cost: 820,  desc: '网红款售价 ×1.25', price: { net: 1.25 } },
      { key: 'coldchain', name: '冷链工厂', ico: '❄️', cost: 1180, desc: '解锁配送站与夏日超级订单', price: { summer: 1.3 } }
    ],

    quota: { base: 210, grow: 56, bonus: 95, boss: 460 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'street', hazards: 8, hazardColor: '#fbbf24',
    decorCount: 16, decorModels: ['chair', 'table', 'cone', 'bin'], decorColors: ['#f9a8d4', '#fbbf24', '#7dd3fc', '#f472b6'],
    bonusModel: 'coin', bonusRes: 'syrup',

    phases: [
      { p: 1, day: 1,  name: '街边冰铺' },
      { p: 2, day: 4,  name: '冷饮连锁', research: 'homo', desc: '均质机上线' },
      { p: 3, day: 8,  name: '网红冰品', research: 'molecular', desc: '分子凝冻投入' },
      { p: 4, day: 11, name: '国民冰品帝国', research: 'coldchain', desc: '冷链工厂落成' }
    ],

    events: [
      { text: '热浪来袭！门店款与网红款走俏', priceMul: { street: 1.35, net: 1.3 } },
      { text: '儿童节，网红款热卖', priceMul: { net: 1.4 } },
      { text: '停电融货，员工疲劳 +20', fatigue: 20 },
      { text: '冷饮设备补贴到账 +¥150', cash: 150 },
      { text: '奶油涨价，维护支出 −¥130', cash: -130 },
      { text: '网红联名季，超级订单溢价', priceMul: { summer: 1.4, net: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '开铺营业', ico: '🍦', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'sell',   name: '首支售出', ico: '🍨', desc: '累计产出 20 件', test: function (s) { return s.totalProduced >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '冰品帝国', ico: '🌞', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '夏日超级订单', ico: '🎉', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
