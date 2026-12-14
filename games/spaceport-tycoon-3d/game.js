(function () {
  'use strict';
  /* 航天发射中心大亨 3D · 星港序章 —— 火箭总装产业链 + 科研签约 + 深空终局大单 */
  new Tycoon3D({
    id: 'spaceport-tycoon-3d',
    title: '航天发射中心大亨 3D',
    seed: 20221,
    world: { mode: 'third', ground: '#3a4258', playerColor: '#67e8f9', size: 22, start: [0, 14], camDist: 6.6, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 62, cash: 2400, rent: 220, rep: 50 },

    res: [
      { key: 'alloy',   name: '合金材料', ico: '🔩', base: 11 },
      { key: 'fuel',    name: '火箭燃料', ico: '⛽', base: 8 },
      { key: 'chip',    name: '导航芯片', ico: '🔌', base: 13 },
      { key: 'payload', name: '载荷设备', ico: '📡', base: 10 },
      { key: 'body',    name: '火箭箭体', ico: '🚀', base: 0, buy: false },
      { key: 'fuelled', name: '待发火箭', ico: '🛢️', base: 0, buy: false },
      { key: 'tested',  name: '合格载荷', ico: '🧪', base: 0, buy: false },
      { key: 'launch',  name: '发射服务', ico: '🛰️', base: 50, sell: true },
      { key: 'data',    name: '科研数据', ico: '📊', base: 38, sell: true },
      { key: 'contract',name: '商业合同', ico: '📄', base: 65, sell: true },
      { key: 'deep',    name: '深空订单', ico: '🌌', base: 110, sell: true }
    ],
    startInv: { alloy: 8, fuel: 8, chip: 6, payload: 6 },

    stations: [
      { key: 'assembly', name: '火箭总装', model: 'rocket',   x: -12, z: 14,  color: '#e8efe8', s: 1.2,  in: { alloy: 2, chip: 1 },    out: { body: 2 },                cd: 2.5, equip: 'assembly', score: 8 },
      { key: 'fueling',  name: '燃料加注', model: 'barrel',   x: -6,  z: 16,  color: '#f4c95d', s: 1.15, in: { body: 1, fuel: 2 },      out: { fuelled: 2 },              cd: 2.2, equip: 'fueling',  score: 8 },
      { key: 'testing',  name: '载荷测试', model: 'ufo',      x: 0,   z: 16,  color: '#8a9fb0', s: 1.15, in: { payload: 1, chip: 1 },   out: { tested: 2 },              cd: 2.2, equip: 'testing',  score: 8 },
      { key: 'tower',    name: '发射塔调试', model: 'machine', x: 7, z: 15,   color: '#427a5c', s: 1.15, in: { fuelled: 1, tested: 1 }, out: { launch: 2 },               cd: 2.6, equip: 'tower',    score: 11 },
      { key: 'research', name: '科研合作', model: 'crystal',  x: 13,  z: 13,  color: '#7dd3fc', s: 1.15, in: { tested: 1, payload: 1 },out: { data: 2 },                 cd: 2.4, equip: 'research', score: 10 },
      { key: 'contract', name: '发射签约', model: 'counter',  x: 0,   z: -13, color: '#7c3aed', s: 1.2,  in: { launch: 1, data: 1 },    out: { contract: 2, deep: 1 },    cd: 3.0, equip: 'contract', score: 15, reqResearch: 'reuse' }
    ],

    equipList: [
      { key: 'assembly', name: '火箭总装', ico: '🚀', cost: 140, max: 4 },
      { key: 'fueling',  name: '燃料加注', ico: '⛽', cost: 110, max: 4 },
      { key: 'testing',  name: '载荷测试', ico: '🧪', cost: 120, max: 4 },
      { key: 'tower',    name: '发射塔',   ico: '🏗️', cost: 160, max: 4 },
      { key: 'research', name: '科研合作', ico: '🔬', cost: 150, max: 4 },
      { key: 'contract', name: '发射签约', ico: '📄', cost: 260, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'reuse',     name: '可复用火箭', ico: '♻️', cost: 500,  desc: '解锁发射签约台' },
      { key: 'guidance',  name: '精密制导', ico: '🎯', cost: 460,  desc: '全工位产量+15%', yield: 0.15 },
      { key: 'telemetry', name: '遥感数据', ico: '📡', cost: 680,  desc: '科研数据售价×1.25', price: { data: 1.25 } },
      { key: 'deepdrive', name: '深空推进', ico: '🌌', cost: 1200, desc: '深空订单×1.3，解锁终局大单', price: { deep: 1.3, contract: 1.2 }, req: 'reuse' }
    ],

    quota: { base: 220, grow: 60, bonus: 95, boss: 480 },
    maxWorkers: 3, hireCost: 240, workerWage: 40,
    spoilRes: 'deep', hazards: 4, hazardColor: '#9fb0b6',
    decorCount: 18, decorModels: ['crate', 'barrel', 'rock', 'lamp'], decorColors: ['#4a5a78', '#3a4a68', '#5f7f5f', '#f4c95d'],
    bonusModel: 'star', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '简易发射台' },
      { p: 2, day: 4,  name: '商业航天港' },
      { p: 3, day: 8,  name: '科研试验场', research: 'reuse', desc: '发射签约台启用' },
      { p: 4, day: 11, name: '深空星港', research: 'deepdrive', desc: '深空推进就位' }
    ],

    events: [
      { text: '卫星发射潮！发射服务与商业合同热卖', priceMul: { launch: 1.35, contract: 1.2 } },
      { text: '科研突破，遥感数据身价翻倍', priceMul: { data: 1.4 } },
      { text: '恶劣天气延误，疲劳 +18', fatigue: 18 },
      { text: '航天产业补贴到账 +¥130', cash: 130 },
      { text: '燃料价格上涨，成本 −¥120', cash: -120 },
      { text: '深空探测立项，深空订单一票难求', priceMul: { deep: 1.4, contract: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '首飞成功', ico: '🚀', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '签约达人', ico: '📄', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💎', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发展满', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '团队满员', ico: '👥', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '深空星港', ico: '🌌', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '深空大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
