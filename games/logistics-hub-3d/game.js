(function () {
  'use strict';
  /* 物流中心大亨 3D · 数字物流帝国 —— 收件分拣装车下单调度仓储产业链 + 全国干线终局大单 */
  new Tycoon3D({
    id: 'logistics-hub-3d',
    title: '物流中心大亨 3D',
    seed: 4159,
    world: { mode: 'third', ground: '#2a3040', playerColor: '#fbbf24', size: 22, start: [0, 15], camDist: 6.4, fogStart: 32, fogEnd: 94 },
    sim: { days: 12, dayLength: 66, cash: 2300, rent: 180, rep: 50 },

    res: [
      { key: 'parcel',  name: '包裹',     ico: '📦', base: 11 },
      { key: 'label',   name: '面单耗材', ico: '🏷️', base: 8 },
      { key: 'fleet',   name: '运力',     ico: '🚚', base: 9 },
      { key: 'pack',    name: '包装材料', ico: '📦', base: 10 },
      { key: 'waybill', name: '干线运单', ico: '🧾', base: 12 },
      { key: 'inbound', name: '入库件',   ico: '📥', base: 0, buy: false },
      { key: 'sorted',  name: '分拣件',   ico: '🔀', base: 0, buy: false },
      { key: 'transit', name: '在途件',   ico: '🚛', base: 0, buy: false },
      { key: 'signed',  name: '已签件',   ico: '✅', base: 0, buy: false },
      { key: 'region',  name: '区域件',   ico: '🗺️', base: 50, sell: true },
      { key: 'express', name: '加急件',   ico: '⚡', base: 72, sell: true },
      { key: 'national',name: '全国干线', ico: '🌐', base: 112, sell: true }
    ],
    startInv: { parcel: 10, label: 10, fleet: 8, pack: 8, waybill: 6 },

    stations: [
      { key: 'recv',   name: '包裹收件', model: 'bin',      x: 8,    z: -3.6, color: '#427a5c', s: 1.15, in: { parcel: 2 },                  out: { inbound: 2 },             cd: 2.0, equip: 'recv',   score: 6 },
      { key: 'sort',   name: '智能分拣', model: 'shelf',    x: 5.5,  z: -6.3, color: '#2f6a4a', s: 1.15, in: { inbound: 1, label: 2 },       out: { sorted: 2 },              cd: 2.2, equip: 'sort',   score: 8 },
      { key: 'load',   name: '装车发运', model: 'crate',    x: 2,    z: -7.8, color: '#7a5a3c', s: 1.15, in: { sorted: 1, fleet: 2 },        out: { transit: 2 },             cd: 2.4, equip: 'load',   score: 9 },
      { key: 'order',  name: '客户下单', model: 'cashier',  x: -2,   z: -7.8, color: '#2f6a4a', s: 1.15, in: { transit: 1, pack: 2 },        out: { signed: 2 },              cd: 2.4, equip: 'order',  score: 10 },
      { key: 'route',  name: '路线调度', model: 'sign',     x: -5.5, z: -6.3, color: '#1f6b45', s: 1.15, in: { signed: 1, waybill: 2 },      out: { region: 2, express: 1 },  cd: 2.6, equip: 'route',  score: 12 },
      { key: 'warehouse',name:'仓储中心', model: 'building', x: -8, z: -3.6, color: '#3a5a7a', s: 1.3, in: { region: 2, express: 1 },       out: { national: 2 },            cd: 3.0, equip: 'warehouse', score: 16, reqResearch: 'trunk' }
    ],

    equipList: [
      { key: 'recv',      name: '收件口',   ico: '📥', cost: 120, max: 4 },
      { key: 'sort',      name: '分拣机',   ico: '🔀', cost: 140, max: 4 },
      { key: 'load',      name: '装车平台', ico: '🚚', cost: 150, max: 4 },
      { key: 'order',     name: '下单柜台', ico: '🖥️', cost: 170, max: 4 },
      { key: 'route',     name: '调度系统', ico: '🗺️', cost: 190, max: 4 },
      { key: 'warehouse', name: '智能仓储', ico: '🏭', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'auto',   name: '自动分拣', ico: '🤖', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'cold',   name: '冷链运输', ico: '❄️', cost: 640,  desc: '发运/下单产量再 +12%', yield: 0.12 },
      { key: 'nextday',name: '次日达',   ico: '⚡', cost: 820,  desc: '加急件售价 ×1.25', price: { express: 1.25 } },
      { key: 'trunk',  name: '全国干线网', ico: '🌐', cost: 1180, desc: '解锁仓储中心与全国干线大单', price: { national: 1.3 } }
    ],

    quota: { base: 210, grow: 56, bonus: 95, boss: 460 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'region', hazards: 8, hazardColor: '#7dd3fc',
    decorCount: 16, decorModels: ['crate', 'barrel', 'machine', 'chair'], decorColors: ['#8a6236', '#6b7280', '#4a5a7a', '#3f7f5f'],
    bonusModel: 'coin', bonusRes: 'label',

    phases: [
      { p: 1, day: 1,  name: '社区中转站' },
      { p: 2, day: 4,  name: '自动化分拨', research: 'auto', desc: '自动分拣上线' },
      { p: 3, day: 8,  name: '区域物流枢纽', research: 'cold', desc: '冷链运输投入' },
      { p: 4, day: 11, name: '智慧物流帝国', research: 'trunk', desc: '全国干线网贯通' }
    ],

    events: [
      { text: '电商大促！区域件与加急件走俏', priceMul: { region: 1.35, express: 1.3 } },
      { text: '双十一爆单，加急件热卖', priceMul: { express: 1.4 } },
      { text: '油价上涨，员工疲劳 +20', fatigue: 20 },
      { text: '物流设备补贴到账 +¥150', cash: 150 },
      { text: '暴雨延误，维护支出 −¥130', cash: -130 },
      { text: '次日达季，全国干线大单溢价', priceMul: { national: 1.4, express: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '开站营业', ico: '📦', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'recv',   name: '首件入库', ico: '📥', desc: '累计产出 20 件', test: function (s) { return s.totalProduced >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '物流帝国', ico: '🌐', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '全国干线大单', ico: '🎉', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
