(function () {
  'use strict';
  /* 影视基地大亨 3D · 票房传奇 —— 制片流水线 + 档期行情 + 流媒体/冲奖博弈 */
  new Tycoon3D({
    id: 'film-studio-tycoon-3d',
    title: '影视基地大亨 3D',
    seed: 6222,
    world: { mode: 'third', ground: '#4a3a46', playerColor: '#f472b6', size: 22, start: [0, 14], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 2000, rent: 130, rep: 50 },

    res: [
      { key: 'script',  name: '剧本',     ico: '📜', base: 8 },
      { key: 'actor',   name: '演员',     ico: '🎭', base: 12 },
      { key: 'gear',    name: '器材',     ico: '🎥', base: 5 },
      { key: 'scene',   name: '场景',     ico: '🏗️', base: 0, buy: false },
      { key: 'footage', name: '素材',     ico: '🎞️', base: 0, buy: false },
      { key: 'preview', name: '样片',     ico: '💿', base: 0, buy: false },
      { key: 'ticket',  name: '电影票',   ico: '🎫', base: 45, sell: true },
      { key: 'rights',  name: '流媒体版权', ico: '📺', base: 72, sell: true },
      { key: 'award',   name: '获奖大片', ico: '🏆', base: 125, sell: true }
    ],
    startInv: { script: 8, actor: 6, gear: 8 },

    stations: [
      { key: 'set',     name: '搭景布光', model: 'building',  x: -8, z: -6,  color: '#8a5ac0', s: 1.3,  in: { script: 1, gear: 1 }, out: { scene: 2 },   cd: 2.4, equip: 'set', score: 6 },
      { key: 'shoot',   name: '开机拍摄', model: 'character', x: -4, z: -9,  color: '#f472b6', s: 1.2,  in: { scene: 2, actor: 1 }, out: { footage: 2 }, cd: 2.8, equip: 'shoot', score: 8 },
      { key: 'edit',    name: '后期剪辑', model: 'machine',   x: 0,  z: -10, color: '#e05a5a', s: 1.25, in: { footage: 2 },         out: { preview: 2 }, cd: 2.4, equip: 'edit', score: 8 },
      { key: 'release', name: '院线发行', model: 'shelf',     x: 4,  z: -9,  color: '#3b82f6', s: 1.25, in: { preview: 2 },         out: { ticket: 2 },  cd: 2.6, equip: 'release', score: 10 },
      { key: 'stream',  name: '流媒体上线', model: 'sign',    x: 8,  z: -6,  color: '#f4c95d', s: 1.3,  in: { preview: 2 },         out: { rights: 2 },  cd: 2.6, equip: 'stream', score: 11, reqResearch: 'streaming' },
      { key: 'festival', name: '冲奖',   model: 'chest',      x: 0,  z: -2,  color: '#be123c', s: 1.3,  in: { ticket: 2, actor: 1 }, out: { award: 1 },   cd: 3.2, equip: 'award', score: 15, reqResearch: 'festival' }
    ],

    equipList: [
      { key: 'set',     name: '摄影棚',   ico: '🎬', cost: 180, max: 4 },
      { key: 'shoot',   name: '拍摄组',   ico: '🎥', cost: 200, max: 4 },
      { key: 'edit',    name: '剪辑台',   ico: '✂️', cost: 180, max: 4 },
      { key: 'release', name: '院线渠道', ico: '🎫', cost: 220, max: 4 },
      { key: 'stream',  name: '流媒体部', ico: '📺', cost: 260, max: 4 },
      { key: 'award',   name: '冲奖公关', ico: '🏆', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'streaming', name: '流媒体', ico: '📺', cost: 500,  desc: '解锁版权变现' },
      { key: 'festival',  name: '电影节', ico: '🎪', cost: 650,  desc: '解锁冲奖大片' },
      { key: 'vfx',       name: '特效棚', ico: '✨', cost: 800,  yield: 0.15 },
      { key: 'alliance',  name: '院线联盟', ico: '🏢', cost: 1200, price: { ticket: 1.25, rights: 1.25, award: 1.25 }, req: 'streaming' }
    ],

    quota: { base: 200, grow: 62, bonus: 95, boss: 480 },
    maxWorkers: 3, hireCost: 250, workerWage: 35,
    spoilRes: 'preview', hazards: 3, hazardColor: '#c084fc',
    decorCount: 18, decorModels: ['crate', 'cone', 'lamp', 'barrel'], decorColors: ['#8a6236', '#ff8c42', '#f4c95d', '#3f7f5f'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '独立制片' },
      { p: 2, day: 4,  name: '商业片厂' },
      { p: 3, day: 8,  name: '影视集团', research: 'streaming', desc: '流媒体上线' },
      { p: 4, day: 11, name: '票房帝国', research: 'alliance', desc: '院线联盟成立' }
    ],

    events: [
      { text: '黄金档期！院线票价大涨', priceMul: { ticket: 1.35, rights: 1.2 } },
      { text: '爆款预告刷屏，版权热卖', priceMul: { rights: 1.4, ticket: 1.15 } },
      { text: '剧组连轴转，疲劳 +20', fatigue: 20 },
      { text: '投资人注资 +¥160', cash: 160 },
      { text: '审查整改支出 −¥130', cash: -130 },
      { text: '竞品撤档，票房空间打开', priceMul: { ticket: 1.25, award: 1.2 } }
    ],

    achievements: [
      { key: 'first',  name: '开机大吉', ico: '🎬', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '票房红人', ico: '📤', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日票房破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '制作全开', ico: '✨', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '团队满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '票房帝国', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '贺岁档大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
