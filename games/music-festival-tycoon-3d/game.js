(function () {
  'use strict';
  /* 音乐节大亨 3D · 音浪帝国 —— 舞台艺人票务餐饮周边流量产业链 + 世界巡演终局大单 */
  new Tycoon3D({
    id: 'music-festival-tycoon-3d',
    title: '音乐节大亨 3D',
    seed: 2131,
    world: { mode: 'third', ground: '#4a3a5a', playerColor: '#c084fc', size: 22, start: [0, 14], camDist: 6.6, fogStart: 32, fogEnd: 96 },
    sim: { days: 12, dayLength: 62, cash: 2400, rent: 180, rep: 50 },

    res: [
      { key: 'equip',  name: '舞台设备', ico: '🎚️', base: 12 },
      { key: 'artist', name: '艺人出场', ico: '🎤', base: 14 },
      { key: 'promo',  name: '宣传物料', ico: '📣', base: 9 },
      { key: 'food',   name: '餐饮备货', ico: '🍔', base: 10 },
      { key: 'goods',  name: '周边备货', ico: '👕', base: 8 },
      { key: 'stage',  name: '舞台',     ico: '🎪', base: 0, buy: false },
      { key: 'lineup', name: '签约阵容', ico: '🎸', base: 0, buy: false },
      { key: 'ticket', name: '门票收入', ico: '🎫', base: 48, sell: true },
      { key: 'foodrev',name: '餐饮收入', ico: '🥤', base: 42, sell: true },
      { key: 'merch',  name: '周边收入', ico: '🧢', base: 56, sell: true },
      { key: 'flow',   name: '流量分成', ico: '📡', base: 82, sell: true },
      { key: 'world',  name: '世界巡演', ico: '🌐', base: 120, sell: true }
    ],
    startInv: { equip: 12, artist: 12, promo: 12, food: 10, goods: 10 },

    stations: [
      { key: 'build',  name: '舞台搭建', model: 'machine', x: -8, z: -6,  color: '#7c3aed', s: 1.15, in: { equip: 2 },              out: { stage: 2 },               cd: 2.0, equip: 'build',  score: 6 },
      { key: 'sign',   name: '艺人签约', model: 'sign',    x: -4, z: -9,  color: '#a855f7', s: 1.15, in: { stage: 1, artist: 2 },   out: { lineup: 2 },             cd: 2.3, equip: 'sign',   score: 8 },
      { key: 'ticket', name: '票务销售', model: 'cashier', x: 0,  z: -10, color: '#f43f5e', s: 1.15, in: { lineup: 1, promo: 2 },   out: { ticket: 2 },             cd: 2.4, equip: 'ticket', score: 10 },
      { key: 'food',   name: '餐饮摊位', model: 'counter', x: 4,  z: -9,  color: '#f59e0b', s: 1.15, in: { ticket: 1, food: 2 },    out: { foodrev: 2 },            cd: 2.4, equip: 'food',   score: 10 },
      { key: 'merch',  name: '周边售卖', model: 'shelf',   x: 8,  z: -6,  color: '#22d3ee', s: 1.15, in: { foodrev: 1, goods: 2 },  out: { merch: 2 },              cd: 2.5, equip: 'merch',  score: 12 },
      { key: 'stream', name: '卫星直播', model: 'rocket', x: 0,  z: -2,  color: '#38bdf8', s: 1.3,  in: { merch: 2, lineup: 1 },   out: { flow: 2, world: 1 },     cd: 3.0, equip: 'stream', score: 16, reqResearch: 'sat' }
    ],

    equipList: [
      { key: 'build',  name: '舞台搭建', ico: '🎚️', cost: 120, max: 4 },
      { key: 'sign',   name: '艺人签约', ico: '🎤', cost: 150, max: 4 },
      { key: 'ticket', name: '票务销售', ico: '🎫', cost: 160, max: 4 },
      { key: 'food',   name: '餐饮摊位', ico: '🍔', cost: 150, max: 4 },
      { key: 'merch',  name: '周边售卖', ico: '👕', cost: 180, max: 4 },
      { key: 'stream', name: '卫星直播', ico: '📡', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'light', name: '灯光秀',   ico: '💡', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'sat',   name: '卫星直播', ico: '📡', cost: 640,  desc: '解锁直播台与世界巡演', price: { world: 1.2 } },
      { key: 'star',  name: '明星阵容', ico: '🌟', cost: 860,  desc: '流量分成售价 ×1.25', price: { flow: 1.25 } },
      { key: 'brand', name: '音乐品牌', ico: '🏆', cost: 1200, desc: '世界巡演售价 ×1.3', price: { world: 1.3 } }
    ],

    quota: { base: 215, grow: 58, bonus: 95, boss: 470 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'world', hazards: 5, hazardColor: '#f87171',
    decorCount: 18, decorModels: ['flag', 'ring', 'lamp', 'crate', 'chair'], decorColors: ['#a3e635', '#7dd3fc', '#f4c95d', '#c084fc'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '草坪演出' },
      { p: 2, day: 4,  name: '城市音乐节', research: 'light', desc: '灯光秀点亮夜场' },
      { p: 3, day: 8,  name: '音乐嘉年华', research: 'sat', desc: '卫星直播开通' },
      { p: 4, day: 11, name: '国际音乐节', research: 'brand', desc: '世界巡演启动' }
    ],

    events: [
      { text: '音乐节旺季！门票与周边热卖', priceMul: { ticket: 1.35, foodrev: 1.25 } },
      { text: '顶流明星助阵，流量分成暴涨', priceMul: { flow: 1.45 } },
      { text: '设备故障，现场混乱疲劳 +20', fatigue: 20 },
      { text: '品牌赞助到账 +¥160', cash: 160 },
      { text: '场地租金上涨 −¥130', cash: -130 },
      { text: '全球巡演预热，世界巡演溢价', priceMul: { world: 1.4, flow: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '开演大吉', ico: '🎪', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '售票达人', ico: '🎫', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发展满', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '团队满员', ico: '👥', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '国际音乐节', ico: '🌐', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '世界巡演', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
