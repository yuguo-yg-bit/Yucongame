(function () {
  'use strict';
  /* 汽车制造厂大亨 3D · 智造王朝 —— 整车流水线 + 工序瓶颈 + 车市行情博弈 */
  new Tycoon3D({
    id: 'car-factory-tycoon-3d',
    title: '汽车制造厂大亨 3D',
    seed: 6740,
    world: { mode: 'third', ground: '#3a4652', playerColor: '#fbbf24', size: 22, start: [0, 14], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 2200, rent: 140, rep: 50 },

    res: [
      { key: 'steel',   name: '钢板',     ico: '🧱', base: 7 },
      { key: 'parts',   name: '零部件',   ico: '⚙️', base: 9 },
      { key: 'paint',   name: '车漆',     ico: '🎨', base: 5 },
      { key: 'chip',    name: '芯片',     ico: '🔲', base: 14 },
      { key: 'body',    name: '白车身',   ico: '🚘', base: 0, buy: false },
      { key: 'welded',  name: '焊接车身', ico: '🔩', base: 0, buy: false },
      { key: 'painted', name: '涂装车身', ico: '✨', base: 0, buy: false },
      { key: 'vehicle', name: '整车',     ico: '🏎️', base: 0, buy: false },
      { key: 'sedan',   name: '轿车',     ico: '🚙', base: 48, sell: true },
      { key: 'suv',     name: 'SUV',      ico: '🚐', base: 88, sell: true },
      { key: 'ev',      name: '新能源车', ico: '⚡', base: 135, sell: true }
    ],
    startInv: { steel: 12, parts: 8, paint: 6, chip: 5 },

    stations: [
      { key: 'stamp',    name: '冲压车间', model: 'machine', x: -8, z: -6,  color: '#427a5c', s: 1.25, in: { steel: 2 },                    out: { body: 2 },    cd: 2.4, equip: 'stamp', score: 6 },
      { key: 'weld',     name: '车身焊接', model: 'robot',   x: -5, z: -8,  color: '#6b7f8a', s: 1.25, in: { body: 2, parts: 1 },          out: { welded: 2 },  cd: 2.6, equip: 'weld', score: 7 },
      { key: 'paintbox', name: '喷漆涂装', model: 'oven',    x: -2, z: -9,  color: '#8a5ac0', s: 1.25, in: { welded: 2, paint: 1 },       out: { painted: 2 }, cd: 2.8, equip: 'paint', score: 8 },
      { key: 'assemble', name: '总装线',   model: 'counter', x: 2,  z: -9,  color: '#2f6a4a', s: 1.25, in: { painted: 2, parts: 1, chip: 1 }, out: { vehicle: 2 }, cd: 3.0, equip: 'assemble', score: 10 },
      { key: 'quality',  name: '质检下线', model: 'shelf',   x: 5,  z: -8,  color: '#7a5a3c', s: 1.25, in: { vehicle: 2 },                out: { sedan: 2 },   cd: 2.4, equip: 'quality', score: 9 },
      { key: 'suvline',  name: 'SUV 产线', model: 'car',     x: 8,  z: -6,  color: '#e05a5a', s: 1.3,  in: { vehicle: 2, parts: 1 },      out: { suv: 1 },     cd: 3.0, equip: 'suvline', score: 13, reqResearch: 'suvline' },
      { key: 'evline',   name: '新能源线', model: 'machine', x: 0,  z: -13, color: '#0891b2', s: 1.3,  in: { vehicle: 2, chip: 2 },       out: { ev: 1 },      cd: 3.4, equip: 'evline', score: 16, reqResearch: 'evtech' }
    ],

    equipList: [
      { key: 'stamp',    name: '冲压机',   ico: '🧱', cost: 160, max: 4 },
      { key: 'weld',     name: '焊接臂',   ico: '🔩', cost: 180, max: 4 },
      { key: 'paint',    name: '涂装线',   ico: '🎨', cost: 200, max: 4 },
      { key: 'assemble', name: '总装线',   ico: '🏭', cost: 240, max: 4 },
      { key: 'quality',  name: '质检台',   ico: '🔍', cost: 180, max: 4 },
      { key: 'suvline',  name: 'SUV 产线', ico: '🚐', cost: 280, max: 4 },
      { key: 'evline',   name: '新能源线', ico: '⚡', cost: 320, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'suvline', name: 'SUV 产线', ico: '🚐', cost: 500,  desc: '解锁 SUV 高价车' },
      { key: 'evtech',  name: '电动技术', ico: '⚡', cost: 650,  desc: '解锁新能源车' },
      { key: 'robot',   name: '工业机器人', ico: '🤖', cost: 800, yield: 0.15 },
      { key: 'smart',   name: '智能工厂', ico: '🏭', cost: 1300, price: { sedan: 1.2, suv: 1.25, ev: 1.3 }, req: 'evtech' }
    ],

    quota: { base: 210, grow: 65, bonus: 100, boss: 520 },
    maxWorkers: 3, hireCost: 280, workerWage: 40,
    spoilRes: 'vehicle', hazards: 4, hazardColor: '#fbbf24',
    decorCount: 18, decorModels: ['crate', 'barrel', 'lamp', 'machine'], decorColors: ['#8a6236', '#3f7f5f', '#f4c95d', '#6b7f8a'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '手工作坊' },
      { p: 2, day: 4,  name: '流水线' },
      { p: 3, day: 8,  name: '现代工厂', research: 'suvline', desc: 'SUV 产线投产' },
      { p: 4, day: 11, name: '智造王朝', research: 'smart', desc: '智能工厂落成' }
    ],

    events: [
      { text: '车展旺季！整车售价走高', priceMul: { sedan: 1.3, suv: 1.25, ev: 1.2 } },
      { text: '新能源补贴落地，电动车抢手', priceMul: { ev: 1.45 } },
      { text: '供应链中断，员工疲劳 +18', fatigue: 18 },
      { text: '技改专项资金到账 +¥180', cash: 180 },
      { text: '环保设备升级支出 −¥140', cash: -140 },
      { text: '竞品工厂停产，市占率上升', priceMul: { sedan: 1.25, suv: 1.3 } }
    ],

    achievements: [
      { key: 'first',  name: '下线大吉', ico: '🏭', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '销量冠军', ico: '📤', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破700', ico: '💰', desc: '单日营收 ≥700', test: function (s) { return s.maxDayRev >= 700; } },
      { key: 'tech',   name: '智造全开', ico: '🤖', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '技工满员', ico: '👷', desc: '雇佣 3 名技工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '智造王朝', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '万辆大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
