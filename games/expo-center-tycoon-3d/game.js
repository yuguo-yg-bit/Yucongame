(function () {
  'use strict';
  /* 会展中心大亨 3D · 国际会展之都 —— 招展搭建安保会务宣传开展产业链 + 国际博览终局大单 */
  new Tycoon3D({
    id: 'expo-center-tycoon-3d',
    title: '会展中心大亨 3D',
    seed: 2130,
    world: { mode: 'third', ground: '#4a5a6a', playerColor: '#a3e635', size: 22, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 94 },
    sim: { days: 12, dayLength: 66, cash: 2400, rent: 200, rep: 50 },

    res: [
      { key: 'lead',    name: '展商线索', ico: '📇', base: 11 },
      { key: 'material',name: '搭建材料', ico: '🧱', base: 8 },
      { key: 'security',name: '安保服务', ico: '🛡️', base: 9 },
      { key: 'service', name: '会务物资', ico: '🍱', base: 10 },
      { key: 'ads',     name: '宣传预算', ico: '📣', base: 12 },
      { key: 'intention',name:'参展意向', ico: '📝', base: 0, buy: false },
      { key: 'booth',   name: '标准展位', ico: '🏛️', base: 0, buy: false },
      { key: 'secureArea',name:'安全展区', ico: '🔒', base: 0, buy: false },
      { key: 'conference',name:'会务服务', ico: '🎤', base: 0, buy: false },
      { key: 'hype',    name: '展会人气', ico: '🔥', base: 0, buy: false },
      { key: 'normal',  name: '普通展票', ico: '🎟️', base: 50, sell: true },
      { key: 'vip',     name: 'VIP 展票',  ico: '💎', base: 72, sell: true },
      { key: 'expo',    name: '国际博览大单', ico: '🌐', base: 112, sell: true }
    ],
    startInv: { lead: 10, material: 10, security: 8, service: 8, ads: 6 },

    stations: [
      { key: 'invite',  name: '招展部',   model: 'sign',     x: -9,   z: -6,  color: '#2f6a4a', s: 1.15, in: { lead: 2 },                      out: { intention: 2 },           cd: 2.0, equip: 'invite',  score: 6 },
      { key: 'build',   name: '搭建区',   model: 'crate',    x: -5.5, z: -9,  color: '#2f6a4a', s: 1.15, in: { intention: 1, material: 2 },     out: { booth: 2 },               cd: 2.2, equip: 'build',   score: 8 },
      { key: 'security',name: '安保台',   model: 'robot',    x: -2,   z: -10, color: '#2f6a4a', s: 1.15, in: { booth: 1, security: 2 },        out: { secureArea: 2 },          cd: 2.4, equip: 'security',score: 9 },
      { key: 'service', name: '会务中心', model: 'counter',  x: 2,    z: -10, color: '#2f6a4a', s: 1.15, in: { secureArea: 1, service: 2 },    out: { conference: 2 },          cd: 2.4, equip: 'service', score: 10 },
      { key: 'promo',   name: '宣传推广', model: 'flag',     x: 5.5,  z: -9,  color: '#2f6a4a', s: 1.15, in: { conference: 1, ads: 2 },        out: { hype: 2 },                cd: 2.6, equip: 'promo',   score: 12 },
      { key: 'open',    name: '开展大厅', model: 'cashier',  x: 9,    z: -6,  color: '#a3e635', s: 1.3, in: { hype: 2, booth: 1 },             out: { normal: 2, vip: 1 },      cd: 2.6, equip: 'open',    score: 14 },
      { key: 'intl',    name: '国际博览厅', model: 'building', x: 0, z: -3,  color: '#facc15', s: 1.3, in: { normal: 2, vip: 1 },              out: { expo: 2 },                cd: 3.0, equip: 'intl',    score: 16, reqResearch: 'intl' }
    ],

    equipList: [
      { key: 'invite',   name: '招展团队', ico: '📇', cost: 120, max: 4 },
      { key: 'build',    name: '搭建机械', ico: '🧱', cost: 140, max: 4 },
      { key: 'security', name: '安保系统', ico: '🛡️', cost: 150, max: 4 },
      { key: 'service',  name: '会务中心', ico: '🍱', cost: 170, max: 4 },
      { key: 'promo',    name: '宣传矩阵', ico: '📣', cost: 190, max: 4 },
      { key: 'open',     name: '开展大厅', ico: '🎟️', cost: 200, max: 4 },
      { key: 'intl',     name: '博览场馆', ico: '🌐', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'smart',  name: '智慧展馆', ico: '📡', cost: 460,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'vipRoom',name: 'VIP 洽谈室', ico: '🛋️', cost: 640, desc: '会务/宣传产量再 +12%', yield: 0.12 },
      { key: 'brand',  name: '品牌大展', ico: '🏅', cost: 820,  desc: 'VIP 展票售价 ×1.25', price: { vip: 1.25 } },
      { key: 'intl',   name: '国际招展', ico: '🌐', cost: 1180, desc: '解锁博览厅与国际博览大单', price: { expo: 1.3 } }
    ],

    quota: { base: 215, grow: 56, bonus: 95, boss: 460 },
    maxWorkers: 3, hireCost: 260, workerWage: 44,
    spoilRes: 'normal', hazards: 4, hazardColor: '#b8c8cc',
    decorCount: 18, decorModels: ['chair', 'table', 'building', 'flag', 'wheel'], decorColors: ['#3f8a5c', '#2f6a4a', '#3a5a78', '#a3e635'],
    bonusModel: 'coin', bonusRes: 'material',

    phases: [
      { p: 1, day: 1,  name: '郊区展棚' },
      { p: 2, day: 4,  name: '城市会展中心', research: 'smart', desc: '智慧展馆上线' },
      { p: 3, day: 8,  name: '区域会展枢纽', research: 'vipRoom', desc: 'VIP 洽谈室开放' },
      { p: 4, day: 11, name: '国际会展之都', research: 'intl', desc: '国际招展启动' }
    ],

    events: [
      { text: '车展旺季！普通展票与 VIP 展票走俏', priceMul: { normal: 1.35, vip: 1.3 } },
      { text: '研学展会扎堆，VIP 展票热卖', priceMul: { vip: 1.4 } },
      { text: '场馆维护，员工疲劳 +20', fatigue: 20 },
      { text: '会展补贴到账 +¥150', cash: 150 },
      { text: '搭建材料涨价，维护支出 −¥130', cash: -130 },
      { text: '国际博览周，博览大单溢价', priceMul: { expo: 1.4, vip: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '开馆营业', ico: '🏛️', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'invite', name: '首个展商', ico: '📇', desc: '累计产出 20 件', test: function (s) { return s.totalProduced >= 20; } },
      { key: 'rich',   name: '日营收破600', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '会展之都', ico: '🌐', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '国际博览大单', ico: '🎉', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
