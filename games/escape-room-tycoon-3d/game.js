(function () {
  'use strict';
  /* 密室逃脱大亨 3D · 编剧→机关→演员→主题房→文创，密室经营 */
  new Tycoon3D({
    id: 'escape-room-tycoon-3d',
    title: '密室逃脱大亨 3D',
    seed: 9301,
    world: { mode: 'third', ground: '#2b1b3d', playerColor: '#f472b6', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 2400, rent: 170, rep: 50 },
    res: [
      { key: 'story', name: '剧本剧情', ico: '📜', base: 0, buy: false },
      { key: 'trap',  name: '机关道具', ico: '🧩', base: 0, buy: false },
      { key: 'actor', name: 'NPC演员', ico: '🎭', base: 0, buy: false },
      { key: 'ticket',name: '门票收入', ico: '🎟️', base: 0, buy: false },
      { key: 'merch', name: '文创周边', ico: '🛍️', base: 32, sell: true }
    ],
    startInv: { story: 8 },
    stations: [
      { key: 'write',   name: '编剧室',   model: 'table',   x: -9, z: -8,  color: '#a855f7', s: 1.25, out: { story: 3 },                 cd: 2.0, equip: 'desk',   score: 6 },
      { key: 'build',   name: '机关工坊', model: 'machine', x: -3, z: -10, color: '#f43f5e', s: 1.3,  in: { story: 3 }, out: { trap: 3 }, cd: 2.3, equip: 'bench',  score: 8 },
      { key: 'rehearse',name: '演员排练', model: 'sign',    x:  3, z: -9,  color: '#ec4899', s: 1.3,  in: { trap: 3 }, out: { actor: 3 }, cd: 2.5, equip: 'stage',  score: 10 },
      { key: 'room',    name: '主题密室', model: 'portal',  x:  9, z: -6,  color: '#6366f1', s: 1.3,  in: { actor: 3 }, out: { ticket: 3 }, cd: 2.6, equip: 'maze',   score: 12 },
      { key: 'shop',    name: '文创商店', model: 'shelf',   x:  9, z:  2,  color: '#22d3ee', s: 1.2,  in: { ticket: 2 }, out: { merch: 2 }, cd: 2.4, equip: 'vendor', score: 14 }
    ],
    equipList: [
      { key: 'desk',   name: '编剧工作台', ico: '✍️', cost: 150, max: 4 },
      { key: 'bench',  name: '机关加工台',  ico: '🔧', cost: 180, max: 4 },
      { key: 'stage',  name: '排练小舞台',  ico: '🎭', cost: 220, max: 4 },
      { key: 'maze',   name: '主题密室房',  ico: '🚪', cost: 260, max: 3 },
      { key: 'vendor', name: '文创货架',    ico: '🛍️', cost: 280, max: 3 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'plot',   name: '烧脑剧情',   ico: '🧠', cost: 440,  desc: '剧本产量提升', yield: 0.12 },
      { key: 'tech',   name: '机关黑科技', ico: '⚙️', cost: 660,  desc: '机关产量提升', yield: 0.18, req: 'plot' },
      { key: 'immersive',name:'沉浸演出',  ico: '🎬', cost: 840,  desc: '演员产量提升', yield: 0.2, req: 'tech' },
      { key: 'ip',     name: '主题IP',     ico: '⭐', cost: 1140, desc: '文创售价提升', price: { merch: 1.26 }, req: 'immersive' }
    ],
    quota: { base: 250, grow: 66, bonus: 110, boss: 540 },
    maxWorkers: 3, hireCost: 260, workerWage: 42,
    spoilRes: 'merch', hazards: 4, hazardColor: '#f472b6',
    decorCount: 16, decorModels: ['crate', 'barrel', 'bin', 'chair'], decorColors: ['#4c1d95', '#7c3aed', '#f4c95d', '#22d3ee'],
    bonusModel: 'gem', bonusRes: null,
    phases: [
      { p: 1, day: 1,  name: '小密室' },
      { p: 2, day: 4,  name: '主题工坊' },
      { p: 3, day: 8,  name: '沉浸剧场', research: 'immersive', desc: '沉浸式演出' },
      { p: 4, day: 11, name: '逃脱地标', research: 'ip', desc: '主题IP落地' }
    ],
    events: [
      { text: '周末探店潮，文创周边售价上涨', priceMul: { merch: 1.3 } },
      { text: '网红打卡带来赞助 +¥180', cash: 180 },
      { text: '机关故障频发，疲劳 +20', fatigue: 20 },
      { text: '直播开箱爆火，周边收入 +45%', priceMul: { merch: 1.45 } },
      { text: '团体包场收入 +¥120', cash: 120 },
      { text: '道具升级支出 −¥130', cash: -130 }
    ],
    achievements: [
      { key: 'first',  name: '开门迎客', ico: '🎟️', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '销售能手', ico: '🛍️', desc: '累计出货 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'brand',  name: '逃脱地标', ico: '🏆', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '逃脱帝国', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
