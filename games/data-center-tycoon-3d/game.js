(function () {
  'use strict';
  /* 数据中心大亨 3D · 算力帝国 —— 机柜散热电力产业链 + 安全云服务 + AI算力终局大单 */
  new Tycoon3D({
    id: 'data-center-tycoon-3d',
    title: '数据中心大亨 3D',
    seed: 61111,
    world: { mode: 'third', ground: '#2f3a46', playerColor: '#60a5fa', size: 22, start: [0, 14], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 60, cash: 2200, rent: 200, rep: 50 },

    res: [
      { key: 'server',   name: '服务器',   ico: '🖥️', base: 14 },
      { key: 'coolant',  name: '冷却液',   ico: '❄️', base: 8 },
      { key: 'power',    name: '电力配额', ico: '⚡', base: 9 },
      { key: 'band',     name: '带宽资源', ico: '🌐', base: 11 },
      { key: 'rack',     name: '上架机柜', ico: '🗄️', base: 0, buy: false },
      { key: 'cooled',   name: '温控机柜', ico: '🌡️', base: 0, buy: false },
      { key: 'stable',   name: '稳定算力', ico: '⚙️', base: 0, buy: false },
      { key: 'secure',   name: '安全节点', ico: '🔒', base: 0, buy: false },
      { key: 'cloud',    name: '云服务合同', ico: '📄', base: 48, sell: true },
      { key: 'compute',  name: '云计算收入', ico: '☁️', base: 60, sell: true },
      { key: 'ai',       name: 'AI训练大单', ico: '🤖', base: 105, sell: true }
    ],
    startInv: { server: 8, coolant: 8, power: 8, band: 6 },

    stations: [
      { key: 'rack',     name: '机柜上架', model: 'machine', x: -8, z: -6,   color: '#427a5c', s: 1.15, in: { server: 2 },            out: { rack: 2 },              cd: 2.4, equip: 'rack',    score: 8 },
      { key: 'cooling',  name: '散热调控', model: 'machine', x: -4, z: -9,   color: '#3b82f6', s: 1.15, in: { rack: 1, coolant: 2 },   out: { cooled: 2 },            cd: 2.2, equip: 'cooling', score: 8 },
      { key: 'power',    name: '电力扩容', model: 'barrel',  x: 0,  z: -10,  color: '#f4c95d', s: 1.15, in: { cooled: 1, power: 2 },  out: { stable: 2 },            cd: 2.4, equip: 'power',   score: 10 },
      { key: 'security', name: '网络安全', model: 'crystal', x: 4,  z: -9,   color: '#e05a5a', s: 1.15, in: { stable: 1, band: 1 },   out: { secure: 2 },            cd: 2.4, equip: 'security',score: 10 },
      { key: 'service',  name: '客户服务', model: 'counter', x: 8,  z: -6,   color: '#2f6a4a', s: 1.15, in: { stable: 1, secure: 1 }, out: { cloud: 2 },             cd: 2.6, equip: 'service', score: 12 },
      { key: 'schedule', name: '云计算调度', model: 'shelf', x: 0, z: -2,    color: '#8a5ac0', s: 1.2,  in: { cloud: 1, secure: 1 },  out: { compute: 2, ai: 1 },    cd: 3.0, equip: 'schedule',score: 15, reqResearch: 'ai' }
    ],

    equipList: [
      { key: 'rack',     name: '机柜上架', ico: '🗄️', cost: 130, max: 4 },
      { key: 'cooling',  name: '散热调控', ico: '❄️', cost: 110, max: 4 },
      { key: 'power',    name: '电力扩容', ico: '⚡', cost: 120, max: 4 },
      { key: 'security', name: '网络安全', ico: '🔒', cost: 150, max: 4 },
      { key: 'service',  name: '客户服务', ico: '🤝', cost: 160, max: 4 },
      { key: 'schedule', name: '云计算调度', ico: '☁️', cost: 260, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'ai',       name: 'AI算力', ico: '🤖', cost: 560,  desc: '解锁云计算调度台' },
      { key: 'virt',     name: '虚拟化', ico: '🧩', cost: 480,  desc: '全工位产量+15%', yield: 0.15 },
      { key: 'cdn',      name: 'CDN加速', ico: '🚀', cost: 640, desc: '云服务合同售价×1.25', price: { cloud: 1.25 } },
      { key: 'quantum',  name: '量子计算', ico: '⚛️', cost: 1200, desc: 'AI大单×1.3，解锁终局大单', price: { ai: 1.3, compute: 1.15 }, req: 'ai' }
    ],

    quota: { base: 200, grow: 58, bonus: 92, boss: 460 },
    maxWorkers: 3, hireCost: 220, workerWage: 38,
    spoilRes: 'ai', hazards: 6, hazardColor: '#e05a5a',
    decorCount: 18, decorModels: ['crate', 'barrel', 'machine', 'lamp'], decorColors: ['#4a6b8a', '#3a5a78', '#427a5c', '#60a5fa'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '小型机房' },
      { p: 2, day: 4,  name: 'IDC托管' },
      { p: 3, day: 8,  name: '云服务中心', research: 'ai', desc: '云计算调度台启用' },
      { p: 4, day: 11, name: '算力枢纽', research: 'quantum', desc: '量子计算就位' }
    ],

    events: [
      { text: '云计算涨价！云服务与算力收入走俏', priceMul: { cloud: 1.35, compute: 1.2 } },
      { text: '安全攻防演练，客户加大采购', priceMul: { cloud: 1.4 } },
      { text: '机房过热告警，疲劳 +18', fatigue: 18 },
      { text: '数字产业补贴到账 +¥130', cash: 130 },
      { text: '电价飙升，运营成本 −¥120', cash: -120 },
      { text: 'AI 训练潮爆发，AI大单一票难求', priceMul: { ai: 1.4, compute: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '开柜大吉', ico: '🗄️', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '签约达人', ico: '📄', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破500', ico: '💎', desc: '单日营收 ≥500', test: function (s) { return s.maxDayRev >= 500; } },
      { key: 'tech',   name: '研发展满', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '团队满员', ico: '👥', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '算力枢纽', ico: '⚛️', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: 'AI大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
