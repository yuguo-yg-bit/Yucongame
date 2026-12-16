(function () {
  'use strict';
  /* 制药厂大亨 3D · 生命药厂 —— 原料合成提纯压片包装质检产业链 + 疫苗终局大单 */
  new Tycoon3D({
    id: 'pharma-factory-tycoon-3d',
    title: '制药厂大亨 3D',
    seed: 6877,
    world: { mode: 'third', ground: '#2f4a42', playerColor: '#7dd3fc', size: 22, start: [0, 14], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 62, cash: 2200, rent: 190, rep: 50 },

    res: [
      { key: 'raw',     name: '原料药',  ico: '⚗️', base: 13 },
      { key: 'cat',     name: '催化剂',  ico: '🧪', base: 10 },
      { key: 'excip',   name: '药用辅料', ico: '🥛', base: 9 },
      { key: 'pack',    name: '包装材料', ico: '📦', base: 8 },
      { key: 'clean',   name: '合格原料', ico: '✅', base: 0, buy: false },
      { key: 'synth',   name: '合成中间体', ico: '🧫', base: 0, buy: false },
      { key: 'crystal', name: '高纯晶体', ico: '💠', base: 0, buy: false },
      { key: 'tablet',  name: '药片',    ico: '💊', base: 0, buy: false },
      { key: 'medicine',name: '成品药',  ico: '🏥', base: 58, sell: true },
      { key: 'release', name: '质检放行', ico: '🔖', base: 80, sell: true },
      { key: 'vaccine', name: '疫苗大单', ico: '💉', base: 115, sell: true }
    ],
    startInv: { raw: 12, cat: 12, excip: 12, pack: 10 },

    stations: [
      { key: 'store',   name: '原料入库', model: 'sink',    x: -8, z: -6,  color: '#427a5c', s: 1.15, in: { raw: 2 },             out: { clean: 2 },              cd: 2.1, equip: 'store',   score: 6 },
      { key: 'react',   name: '合成反应', model: 'machine', x: -4, z: -9,  color: '#6b7f8a', s: 1.15, in: { clean: 1, cat: 2 },   out: { synth: 2 },              cd: 2.3, equip: 'react',   score: 8 },
      { key: 'purify',  name: '提纯结晶', model: 'crystal', x: -1, z: -10, color: '#7dd3fc', s: 1.2,  in: { synth: 1, excip: 2 }, out: { crystal: 2 },            cd: 2.5, equip: 'purify',  score: 10 },
      { key: 'press',   name: '压片成型', model: 'oven',    x: 2,  z: -10, color: '#5b6f64', s: 1.15, in: { crystal: 1 },        out: { tablet: 2 },             cd: 2.4, equip: 'press',   score: 10 },
      { key: 'package', name: '包装贴标', model: 'counter', x: 5,  z: -9,  color: '#2f6a4a', s: 1.15, in: { tablet: 1, pack: 2 }, out: { medicine: 2 },           cd: 2.6, equip: 'package', score: 12 },
      { key: 'qc',      name: '质检发货', model: 'cashier', x: 8,  z: -6,  color: '#3a5a7a', s: 1.2,  in: { medicine: 2 },       out: { release: 2, vaccine: 1 }, cd: 3.0, equip: 'qc',      score: 15, reqResearch: 'vax' }
    ],

    equipList: [
      { key: 'store',   name: '原料入库', ico: '⚗️', cost: 120, max: 4 },
      { key: 'react',   name: '合成反应', ico: '🧪', cost: 150, max: 4 },
      { key: 'purify',  name: '提纯结晶', ico: '💠', cost: 170, max: 4 },
      { key: 'press',   name: '压片成型', ico: '💊', cost: 160, max: 4 },
      { key: 'package', name: '包装贴标', ico: '📦', cost: 190, max: 4 },
      { key: 'qc',      name: '质检发货', ico: '🔖', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'gmp',  name: 'GMP认证',  ico: '🏅', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'slow', name: '缓释技术', ico: '⏳', cost: 620,  desc: '质检放行产量 +20%', yield: 0.20 },
      { key: 'bio',  name: '生物发酵', ico: '🧬', cost: 840,  desc: '成品药售价 ×1.25', price: { medicine: 1.25 } },
      { key: 'vax',  name: '疫苗平台', ico: '💉', cost: 1200, desc: '解锁质检台与疫苗大单', price: { vaccine: 1.3 } }
    ],

    quota: { base: 215, grow: 58, bonus: 95, boss: 470 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'vaccine', hazards: 5, hazardColor: '#f87171',
    decorCount: 18, decorModels: ['barrel', 'crate', 'lamp', 'sink', 'gem'], decorColors: ['#3f7f5f', '#7a5a3c', '#f4c95d', '#7dd3fc'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '原料药小厂' },
      { p: 2, day: 4,  name: 'GMP车间', research: 'gmp', desc: '通过 GMP 认证' },
      { p: 3, day: 8,  name: '制剂基地', research: 'slow', desc: '缓释工艺上线' },
      { p: 4, day: 11, name: '生物制药', research: 'vax', desc: '疫苗平台投产' }
    ],

    events: [
      { text: '流感季！成品药与放行药走俏', priceMul: { medicine: 1.35, release: 1.3 } },
      { text: '名医背书，质检放行药溢价', priceMul: { release: 1.45 } },
      { text: '原料药集采降价，成本下降', priceMul: { medicine: 1.05 }, cash: 60 },
      { text: '抽检不合格，批次返工疲劳 +20', fatigue: 20 },
      { text: '车间净化改造支出 −¥140', cash: -140 },
      { text: '公共卫生应急，疫苗大单紧俏', priceMul: { vaccine: 1.4, release: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '投产大吉', ico: '⚗️', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '出货达人', ico: '📦', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发展满', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👥', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '生物制药', ico: '🧬', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '疫苗大单', ico: '💉', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
