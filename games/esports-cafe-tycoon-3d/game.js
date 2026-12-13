(function () {
  'use strict';
  /* 电竞馆大亨 3D · 上机→会员→赛事→直播→外设，电竞馆经营 */
  new Tycoon3D({
    id: 'esports-cafe-tycoon-3d',
    title: '电竞馆大亨 3D',
    seed: 8802,
    world: { mode: 'third', ground: '#2a2b4a', playerColor: '#c084fc', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 2400, rent: 160, rep: 50 },

    res: [
      { key: 'seat',   name: '上机时长', ico: '🖥️', base: 0, buy: false },
      { key: 'member', name: '会员充值', ico: '💳', base: 0, buy: false },
      { key: 'match',  name: '赛事奖金', ico: '🏆', base: 0, buy: false },
      { key: 'stream', name: '直播分成', ico: '📡', base: 0, buy: false },
      { key: 'goods',  name: '外设饮品', ico: '🥤', base: 30, sell: true }
    ],
    startInv: { seat: 8 },

    stations: [
      { key: 'boot',   name: '开机上座', model: 'machine', x: -9, z: -8,  color: '#7c3aed', s: 1.25, out: { seat: 3 },                 cd: 2.0, equip: 'pc',      score: 6 },
      { key: 'vip',    name: '会员前台', model: 'cashier', x: -3, z: -10, color: '#a855f7', s: 1.3,  in: { seat: 3 }, out: { member: 3 }, cd: 2.3, equip: 'counter', score: 8 },
      { key: 'tourney',name: '赛事擂台', model: 'sign',    x:  3, z: -9,  color: '#f43f5e', s: 1.3,  in: { member: 3 }, out: { match: 3 }, cd: 2.5, equip: 'stage',  score: 10 },
      { key: 'live',   name: '直播分区', model: 'machine', x:  9, z: -6,  color: '#38bdf8', s: 1.25, in: { match: 3 }, out: { stream: 3 }, cd: 2.6, equip: 'rig',   score: 12 },
      { key: 'shop',   name: '外设售卖', model: 'shelf',   x:  9, z:  2,  color: '#22d3ee', s: 1.2,  in: { stream: 3 }, out: { goods: 2 }, cd: 2.4, equip: 'vendor', score: 14 }
    ],

    equipList: [
      { key: 'pc',      name: '高配电竞主机', ico: '🖥️', cost: 160, max: 4 },
      { key: 'counter', name: '会员收银台',   ico: '💳', cost: 180, max: 4 },
      { key: 'stage',   name: '赛事擂台',     ico: '🏆', cost: 220, max: 4 },
      { key: 'rig',     name: '直播设备',     ico: '🎥', cost: 250, max: 3 },
      { key: 'vendor',  name: '外设货架',     ico: '🛍️', cost: 280, max: 3 }
    ],
    equipGain: 0.34,

    researchList: [
      { key: 'periph', name: '外设升级',   ico: '⌨️', cost: 450,  desc: '上机产量提升', yield: 0.12 },
      { key: 'league', name: '城市联赛',   ico: '🏅', cost: 670,  desc: '赛事产量提升', yield: 0.18, req: 'periph' },
      { key: 'media',  name: 'MCN 直播',   ico: '📡', cost: 850,  desc: '直播产量提升', yield: 0.2, req: 'league' },
      { key: 'brand',  name: '电竞品牌',   ico: '⭐', cost: 1160, desc: '外设饮品售价提升', price: { goods: 1.26 }, req: 'media' }
    ],

    quota: { base: 250, grow: 66, bonus: 110, boss: 540 },
    maxWorkers: 3, hireCost: 260, workerWage: 42,
    spoilRes: 'goods', hazards: 4, hazardColor: '#f87171',
    decorCount: 16, decorModels: ['crate', 'lamp', 'bin', 'chair'], decorColors: ['#4c1d95', '#7c3aed', '#f4c95d', '#22d3ee'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '街边网吧' },
      { p: 2, day: 4,  name: '潮流电竞馆' },
      { p: 3, day: 8,  name: '赛事中心', research: 'league', desc: '城市联赛落地' },
      { p: 4, day: 11, name: '电竞地标', research: 'brand', desc: '品牌电竞馆' }
    ],

    events: [
      { text: '电竞赛事季，外设饮品售价上涨', priceMul: { goods: 1.3 } },
      { text: '赞助商注资 +¥180', cash: 180 },
      { text: '设备过热频发，疲劳 +20', fatigue: 20 },
      { text: '直播爆火，分成收入 +45%', priceMul: { goods: 1.45 } },
      { text: '会员充值活动收入 +¥120', cash: 120 },
      { text: '服务器升级支出 −¥130', cash: -130 }
    ],

    achievements: [
      { key: 'first',  name: '首批上机', ico: '🖥️', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '销售能手', ico: '🥤', desc: '累计出货 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'brand',  name: '电竞品牌', ico: '🏆', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '电竞帝国', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
