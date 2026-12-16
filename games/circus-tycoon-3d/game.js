(function () {
  'use strict';
  /* 马戏团大亨 3D · 奇幻马戏帝国 —— 售票排练护理搭建餐饮压轴大秀产业链 + 终局大单 */
  new Tycoon3D({
    id: 'circus-tycoon-3d',
    title: '马戏团大亨 3D',
    seed: 6103,
    world: { mode: 'third', ground: '#3a2b45', playerColor: '#f4c95d', size: 21, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 62, cash: 2000, rent: 180, rep: 50 },

    res: [
      { key: 'guest',   name: '观众',     ico: '🧑‍🤝‍🧑', base: 11 },
      { key: 'feed',    name: '饲料',     ico: '🌾', base: 8 },
      { key: 'prop',    name: '道具',     ico: '🎭', base: 9 },
      { key: 'mat',     name: '舞台材料', ico: '🧱', base: 10 },
      { key: 'food',    name: '食材',     ico: '🥩', base: 12 },
      { key: 'ticket',  name: '门票',     ico: '🎫', base: 0, buy: false },
      { key: 'rehearse',name: '节目排练', ico: '🎬', base: 0, buy: false },
      { key: 'animal',  name: '动物护理', ico: '🦁', base: 0, buy: false },
      { key: 'stage',   name: '舞台搭建', ico: '🎪', base: 0, buy: false },
      { key: 'show',    name: '常规演出', ico: '🎟️', base: 50, sell: true },
      { key: 'vip',     name: '贵宾包厢', ico: '💎', base: 72, sell: true },
      { key: 'gala',    name: '压轴大秀', ico: '🌟', base: 114, sell: true }
    ],
    startInv: { guest: 10, feed: 10, prop: 8, mat: 8, food: 6 },

    stations: [
      { key: 'ticket',  name: '票务销售', model: 'sign',    x: -8, z: -6,  color: '#7c3aed', s: 1.15, in: { guest: 2 },             out: { ticket: 2 },          cd: 2.0, equip: 'ticket',  score: 6 },
      { key: 'rehearse',name: '节目排练', model: 'ring',    x: -4, z: -9,  color: '#a855f7', s: 1.15, in: { ticket: 1, prop: 2 },    out: { rehearse: 2 },        cd: 2.2, equip: 'rehearse',score: 8 },
      { key: 'animal',  name: '动物护理', model: 'table',   x: 0,  z: -10, color: '#f59e0b', s: 1.15, in: { rehearse: 1, feed: 2 },  out: { animal: 2 },          cd: 2.4, equip: 'animal',  score: 9 },
      { key: 'stage',   name: '舞台搭建', model: 'flag',    x: 4,  z: -9,  color: '#ec4899', s: 1.15, in: { animal: 1, mat: 2 },     out: { stage: 2 },           cd: 2.4, equip: 'stage',   score: 10 },
      { key: 'cater',   name: '餐饮供应', model: 'counter', x: 8,  z: -6,  color: '#22d3ee', s: 1.2,  in: { stage: 1, food: 2 },     out: { show: 2, vip: 1 },    cd: 2.6, equip: 'cater',   score: 12 },
      { key: 'gala',    name: '压轴大秀', model: 'wheel',   x: 0,  z: -2,  color: '#f472b6', s: 1.3,  in: { show: 2, vip: 1 },       out: { gala: 2 },            cd: 3.0, equip: 'gala',    score: 16, reqResearch: 'grandshow' }
    ],

    equipList: [
      { key: 'ticket',  name: '售票窗口', ico: '🎫', cost: 120, max: 4 },
      { key: 'rehearse',name: '排练场地', ico: '🎬', cost: 140, max: 4 },
      { key: 'animal',  name: '兽栏设施', ico: '🦁', cost: 150, max: 4 },
      { key: 'stage',   name: '舞台机械', ico: '🎪', cost: 170, max: 4 },
      { key: 'cater',   name: '餐饮摊位', ico: '🍿', cost: 190, max: 4 },
      { key: 'gala',    name: '大秀舞台', ico: '🌟', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'science', name: '科学饲养', ico: '📖', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'aerial',  name: '空中飞人', ico: '🤸', cost: 640,  desc: '贵宾包厢售价 ×1.25', price: { vip: 1.25 } },
      { key: 'light',   name: '灯光舞美', ico: '💡', cost: 820,  desc: '常规演出售价 ×1.3', price: { show: 1.3 } },
      { key: 'grandshow', name: '压轴大秀', ico: '🌟', cost: 1180, desc: '解锁大秀台与终局大单', price: { gala: 1.3 } }
    ],

    quota: { base: 220, grow: 58, bonus: 100, boss: 470 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'gala', hazards: 5, hazardColor: '#c084fc',
    decorCount: 18, decorModels: ['cone', 'lamp', 'flag', 'barrel', 'crate'], decorColors: ['#a78bfa', '#f4c95d', '#ec4899', '#22d3ee'],
    bonusModel: 'star', bonusRes: 'feed',

    phases: [
      { p: 1, day: 1,  name: '街头卖艺' },
      { p: 2, day: 4,  name: '社区马戏团', research: 'science', desc: '科学饲养落地' },
      { p: 3, day: 8,  name: '城市大马戏', research: 'aerial', desc: '空中飞人登场' },
      { p: 4, day: 11, name: '皇家马戏', research: 'grandshow', desc: '压轴大秀开演' }
    ],

    events: [
      { text: '节假日门票暴涨！演出与包厢走俏', priceMul: { show: 1.35, vip: 1.3 } },
      { text: '明星加盟，贵宾包厢一票难求', priceMul: { vip: 1.45 } },
      { text: '暴雨停演，疲劳 +20', fatigue: 20 },
      { text: '文化补贴到账 +¥150', cash: 150 },
      { text: '道具与饲料损耗 −¥130', cash: -130 },
      { text: '马戏节巡演，压轴大秀溢价', priceMul: { gala: 1.4, show: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '开张首演', ico: '🎪', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '售票达人', ico: '🎫', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破650', ico: '💰', desc: '单日营收 ≥650', test: function (s) { return s.maxDayRev >= 650; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'royal',  name: '皇家马戏', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '压轴大秀', ico: '🌟', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
