(function () {
  'use strict';
  /* 体育场馆大亨 3D · 绿茵圣殿 —— 场地赛事售票餐饮会员转播产业链 + 冠军赛终局大单 */
  new Tycoon3D({
    id: 'stadium-tycoon-3d',
    title: '体育场馆大亨 3D',
    seed: 1301,
    world: { mode: 'third', ground: '#3f5a3a', playerColor: '#a3e635', size: 22, start: [0, 14], camDist: 6.6, fogStart: 32, fogEnd: 96 },
    sim: { days: 12, dayLength: 62, cash: 2200, rent: 190, rep: 50 },

    res: [
      { key: 'turf',    name: '草皮养护', ico: '🌱', base: 11 },
      { key: 'eventop', name: '赛事运营', ico: '📋', base: 13 },
      { key: 'food',    name: '餐饮备货', ico: '🌭', base: 9 },
      { key: 'sponsor', name: '赞助资源', ico: '🤝', base: 12 },
      { key: 'pitch',   name: '平整场地', ico: '🏟️', base: 0, buy: false },
      { key: 'match',   name: '精彩赛事', ico: '🏆', base: 0, buy: false },
      { key: 'ticket',  name: '门票收入', ico: '🎫', base: 50, sell: true },
      { key: 'foodrev', name: '餐饮收入', ico: '🥤', base: 44, sell: true },
      { key: 'fan',     name: '球迷会员', ico: '🧣', base: 58, sell: true },
      { key: 'broadcast',name: '转播分成', ico: '📺', base: 88, sell: true },
      { key: 'champ',   name: '冠军赛',   ico: '🥇', base: 122, sell: true }
    ],
    startInv: { turf: 12, eventop: 12, food: 12, sponsor: 10 },

    stations: [
      { key: 'mow',     name: '场地维护', model: 'machine', x: -8, z: -6,  color: '#4d7c3a', s: 1.15, in: { turf: 2 },              out: { pitch: 2 },               cd: 2.0, equip: 'mow',    score: 6 },
      { key: 'event',   name: '赛事举办', model: 'sign',    x: -4, z: -9,  color: '#f59e0b', s: 1.15, in: { pitch: 1, eventop: 2 }, out: { match: 2 },               cd: 2.3, equip: 'event',  score: 8 },
      { key: 'sell',    name: '售票',     model: 'cashier', x: 0,  z: -10, color: '#22d3ee', s: 1.15, in: { match: 1 },            out: { ticket: 2 },              cd: 2.4, equip: 'sell',   score: 10 },
      { key: 'concess', name: '餐饮售卖', model: 'counter', x: 4,  z: -9,  color: '#ef4444', s: 1.15, in: { ticket: 1, food: 2 },  out: { foodrev: 2 },            cd: 2.4, equip: 'concess',score: 10 },
      { key: 'club',    name: '球迷互动', model: 'flag',    x: 8,  z: -6,  color: '#a3e635', s: 1.2,  in: { foodrev: 1, sponsor: 2 },out: { fan: 2 },              cd: 2.6, equip: 'club',   score: 12 },
      { key: 'media',   name: '转播中心', model: 'building',x: 0,  z: -2,  color: '#818cf8', s: 1.3,  in: { fan: 2, match: 1 },    out: { broadcast: 2, champ: 1 }, cd: 3.0, equip: 'media',  score: 16, reqResearch: 'intl' }
    ],

    equipList: [
      { key: 'mow',     name: '草皮养护', ico: '🌱', cost: 120, max: 4 },
      { key: 'event',   name: '赛事举办', ico: '📋', cost: 150, max: 4 },
      { key: 'sell',    name: '售票',     ico: '🎫', cost: 150, max: 4 },
      { key: 'concess', name: '餐饮售卖', ico: '🌭', cost: 150, max: 4 },
      { key: 'club',    name: '球迷互动', ico: '🧣', cost: 180, max: 4 },
      { key: 'media',   name: '转播中心', ico: '📺', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'light', name: '灯光球场', ico: '💡', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'var',   name: 'VAR系统',  ico: '📹', cost: 640,  desc: '解锁转播中心', price: { broadcast: 1.15 } },
      { key: 'vip',   name: '贵宾包厢', ico: '👑', cost: 860,  desc: '转播分成售价 ×1.25', price: { broadcast: 1.25 } },
      { key: 'intl',  name: '国际赛事', ico: '🌍', cost: 1200, desc: '解锁冠军赛大单', price: { champ: 1.3 } }
    ],

    quota: { base: 215, grow: 58, bonus: 95, boss: 470 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'champ', hazards: 5, hazardColor: '#f87171',
    decorCount: 18, decorModels: ['chair', 'wheel', 'lamp', 'crate', 'flag'], decorColors: ['#4d7c3a', '#a3e635', '#f4c95d', '#22d3ee'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '社区球场' },
      { p: 2, day: 4,  name: '城市主场', research: 'light', desc: '灯光球场落成' },
      { p: 3, day: 8,  name: '专业赛场', research: 'var', desc: 'VAR 系统上线' },
      { p: 4, day: 11, name: '国家级场馆', research: 'intl', desc: '冠军赛承办' }
    ],

    events: [
      { text: '德比大战！门票与转播暴涨', priceMul: { ticket: 1.4, broadcast: 1.3 } },
      { text: '冠名赞助到账 +¥160', cash: 160 },
      { text: '器材故障，场馆混乱疲劳 +20', fatigue: 20 },
      { text: '球星登场，门票一票难求', priceMul: { ticket: 1.45 } },
      { text: '场馆维护支出 −¥130', cash: -130 },
      { text: '冠军赛预热，冠军赛溢价', priceMul: { champ: 1.4, broadcast: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '开馆大吉', ico: '🏟️', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '售票达人', ico: '🎫', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发展满', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '团队满员', ico: '👥', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '国家级场馆', ico: '🏟️', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '冠军赛', ico: '🥇', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
