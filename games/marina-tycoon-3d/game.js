(function () {
  'use strict';
  /* 游艇港大亨 3D · 滨海航线 —— 船务供应链 + 航线票价博弈 + 码头研发 */
  new Tycoon3D({
    id: 'marina-tycoon-3d',
    title: '游艇港大亨 3D',
    seed: 3102,
    world: { mode: 'third', ground: '#123a4d', playerColor: '#67e8f9', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 2600, rent: 240, rep: 50 },

    res: [
      { key: 'fuel',  name: '燃料',     ico: '⛽', base: 10 },
      { key: 'prov',  name: '船上补给', ico: '🧺', base: 7 },
      { key: 'parts', name: '船用配件', ico: '⚙️', base: 15 },
      { key: 'paint', name: '船漆',     ico: '🎨', base: 8 },
      { key: 'cruise',name: '观光票',   ico: '🎫', base: 0, buy: false },
      { key: 'rental',name: '租赁单',   ico: '📋', base: 0, buy: false },
      { key: 'svc',   name: '服务单',   ico: '🛠️', base: 0, buy: false },
      { key: 'vip',   name: 'VIP 航线', ico: '⭐', base: 72, sell: true },
      { key: 'charter',name: '包船服务', ico: '🛥️', base: 95, sell: true }
    ],
    startInv: { fuel: 8, prov: 8, parts: 6, paint: 6 },

    stations: [
      { key: 'tour',   name: '观光码头', model: 'wheel',    x: -12, z: 14, color: '#65a30d', s: 1.2,  in: { fuel: 1, prov: 1 },   out: { cruise: 2 }, cd: 2.4, equip: 'tour', score: 7 },
      { key: 'rent',   name: '游艇租赁', model: 'cashier',  x: -6,  z: 16, color: '#0f766e', s: 1.15, in: { fuel: 1, parts: 1 },  out: { rental: 2 }, cd: 2.2, equip: 'rent', score: 7 },
      { key: 'port',   name: '港口服务', model: 'bin',      x: 0,   z: 16, color: '#1d4ed8', s: 1.15, in: { prov: 1, paint: 1 },  out: { svc: 2 },    cd: 2.0, equip: 'port', score: 6 },
      { key: 'route',  name: '航线调度', model: 'sign',     x: 7,   z: 15, color: '#be123c', s: 1.2,  in: { rental: 1, svc: 1 },  out: { vip: 2 },    cd: 2.6, equip: 'route', score: 11 },
      { key: 'maint',  name: '船只维护', model: 'robot',    x: 13,  z: 13, color: '#7c3aed', s: 1.2,  in: { parts: 2, svc: 1 },   out: { charter: 2 },cd: 3.0, equip: 'maint', score: 13, reqResearch: 'club' },
      { key: 'deck',   name: '甲板派对', model: 'barrel',   x: 0,   z: -13, color: '#db2777', s: 1.3,  in: { cruise: 2, prov: 1 }, out: { charter: 2 },cd: 3.0, equip: 'deck', score: 12, reqResearch: 'group' }
    ],

    equipList: [
      { key: 'tour',  name: '观光码头', ico: '🎡', cost: 120, max: 4 },
      { key: 'rent',  name: '游艇租赁', ico: '🛥️', cost: 110, max: 4 },
      { key: 'port',  name: '港口服务', ico: '⚓', cost: 100, max: 4 },
      { key: 'route', name: '航线调度', ico: '🧭', cost: 180, max: 4 },
      { key: 'maint', name: '船只维护', ico: '🔧', cost: 220, max: 4 },
      { key: 'deck',  name: '甲板派对', ico: '🎉', cost: 260, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'club',    name: '游艇俱乐部', ico: '🥂', cost: 500,  desc: '解锁船只维护线' },
      { key: 'cold',    name: '冷链补给', ico: '❄️', cost: 460,  desc: '全工位产量+15%', yield: 0.15 },
      { key: 'member',  name: '会员制',   ico: '💳', cost: 680,  desc: 'VIP 航线售价×1.25', price: { vip: 1.25 } },
      { key: 'group',   name: '港务集团', ico: '🌐', cost: 1200, desc: '包船×1.3，解锁终局大单', price: { charter: 1.3, vip: 1.2 }, req: 'club' }
    ],

    quota: { base: 230, grow: 65, bonus: 95, boss: 480 },
    maxWorkers: 3, hireCost: 240, workerWage: 40,
    spoilRes: 'vip', hazards: 4, hazardColor: '#94a3b8',
    decorCount: 16, decorModels: ['flag', 'crate', 'barrel', 'lamp'], decorColors: ['#a3e635', '#8a6236', '#5f9a7a', '#f4c95d'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '小码头' },
      { p: 2, day: 4,  name: '观光港' },
      { p: 3, day: 8,  name: '游艇社区', research: 'club', desc: '游艇俱乐部开业' },
      { p: 4, day: 11, name: '滨海度假胜地', research: 'group', desc: '港务集团成立' }
    ],

    events: [
      { text: '海岛游旺季！VIP 航线一票难求', priceMul: { vip: 1.35, charter: 1.2 } },
      { text: '游艇展开幕，包船服务火爆', priceMul: { charter: 1.4, vip: 1.15 } },
      { text: '台风过境检修，疲劳 +18', fatigue: 18 },
      { text: '燃料涨价，应急补贴 +¥120', cash: 120 },
      { text: '码头疏浚支出 −¥110', cash: -110 },
      { text: '邮轮靠港，游客爆满', priceMul: { vip: 1.25, charter: 1.3 } }
    ],

    achievements: [
      { key: 'first',  name: '开港大吉', ico: '⚓', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '航线达人', ico: '⭐', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破500', ico: '💰', desc: '单日营收 ≥500', test: function (s) { return s.maxDayRev >= 500; } },
      { key: 'tech',   name: '研发展满', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '船员满员', ico: '👥', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '度假胜地', ico: '🛥️', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局包船', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
