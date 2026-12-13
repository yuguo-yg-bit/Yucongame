(function () {
  'use strict';
  /* 天文馆大亨 3D · 星海探秘 —— 科普展陈产业链 + 票价博弈 + 球幕研发 */
  new Tycoon3D({
    id: 'planetarium-tycoon-3d',
    title: '天文馆大亨 3D',
    seed: 3101,
    world: { mode: 'third', ground: '#141b3a', playerColor: '#67e8f9', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 2400, rent: 220, rep: 50 },

    res: [
      { key: 'meteor',  name: '陨石样本', ico: '☄️', base: 8 },
      { key: 'dust',    name: '星尘试剂', ico: '✨', base: 5 },
      { key: 'lens',    name: '光学镜片', ico: '🔍', base: 12 },
      { key: 'frame',   name: '展柜框架', ico: '🖼️', base: 9 },
      { key: 'display', name: '陈列展品', ico: '🪐', base: 0, buy: false },
      { key: 'starmap', name: '星图',     ico: '🗺️', base: 0, buy: false },
      { key: 'course',  name: '科普课件', ico: '📖', base: 0, buy: false },
      { key: 'gift',    name: '文创纪念品', ico: '🎁', base: 22, sell: true },
      { key: 'ticket',  name: '导览套票', ico: '🎟️', base: 38, sell: true },
      { key: 'gala',    name: '星际特展票', ico: '🌌', base: 85, sell: true }
    ],
    startInv: { meteor: 8, dust: 8, lens: 6, frame: 6 },

    stations: [
      { key: 'hall',  name: '宇宙展厅', model: 'rocket',   x: -12, z: 14, color: '#4338ca', s: 1.3,  in: { meteor: 1, frame: 1 },  out: { display: 2 }, cd: 2.4, equip: 'hall', score: 7 },
      { key: 'observ',name: '星空观测', model: 'crystal',  x: -6,  z: 16, color: '#0891b2', s: 1.15, in: { lens: 1, dust: 1 },     out: { starmap: 2 }, cd: 2.2, equip: 'observ', score: 7 },
      { key: 'class', name: '科普课堂', model: 'building', x: 0,   z: 16, color: '#1d4ed8', s: 1.2,  in: { starmap: 1 },          out: { course: 2 },  cd: 2.0, equip: 'class', score: 6 },
      { key: 'shop',  name: '文创工坊', model: 'machine',  x: 7,   z: 15, color: '#be123c', s: 1.15, in: { display: 1, dust: 1 },  out: { gift: 2 },    cd: 2.5, equip: 'shop', score: 9 },
      { key: 'desk',  name: '导览台',   model: 'cashier',  x: 13,  z: 13, color: '#7c3aed', s: 1.2,  in: { course: 1, display: 1 },out: { ticket: 2 },  cd: 2.6, equip: 'desk', score: 11 },
      { key: 'gala',  name: '特展中心', model: 'sign',     x: 0,   z: -13, color: '#db2777', s: 1.35, in: { display: 2, starmap: 1 }, out: { gala: 2 }, cd: 3.0, equip: 'gala', score: 13, reqResearch: 'dome' }
    ],

    equipList: [
      { key: 'hall',   name: '宇宙展厅', ico: '🚀', cost: 120, max: 4 },
      { key: 'observ', name: '星空观测', ico: '🔭', cost: 110, max: 4 },
      { key: 'class',  name: '科普课堂', ico: '🏫', cost: 100, max: 4 },
      { key: 'shop',   name: '文创工坊', ico: '🎁', cost: 130, max: 4 },
      { key: 'desk',   name: '导览台',   ico: '🎟️', cost: 180, max: 4 },
      { key: 'gala',   name: '特展中心', ico: '🌌', cost: 260, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'dome',     name: '球幕放映', ico: '🎬', cost: 500,  desc: '解锁特展中心' },
      { key: 'scope',    name: '天文望远镜', ico: '🔭', cost: 460,  desc: '全工位产量+15%', yield: 0.15 },
      { key: 'study',    name: '天文研学', ico: '🎓', cost: 680,  desc: '导览套票售价×1.25', price: { ticket: 1.25 } },
      { key: 'alliance', name: '天文联盟', ico: '🌐', cost: 1200, desc: '特展票×1.3，解锁终局大单', price: { gala: 1.3, ticket: 1.2 }, req: 'dome' }
    ],

    quota: { base: 220, grow: 62, bonus: 95, boss: 450 },
    maxWorkers: 3, hireCost: 240, workerWage: 40,
    spoilRes: 'ticket', hazards: 4, hazardColor: '#94a3b8',
    decorCount: 16, decorModels: ['crystal', 'star', 'lamp', 'building'], decorColors: ['#7dd3fc', '#a78bfa', '#f4c95d', '#312e81'],
    bonusModel: 'star', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '破旧小馆' },
      { p: 2, day: 4,  name: '城市展馆' },
      { p: 3, day: 8,  name: '网红天文馆', research: 'dome', desc: '特展中心开业' },
      { p: 4, day: 11, name: '星海殿堂', research: 'alliance', desc: '天文联盟成立' }
    ],

    events: [
      { text: '流星雨观测夜！导览套票热卖', priceMul: { ticket: 1.35, gala: 1.2 } },
      { text: '亲子研学团爆满，文创全线走俏', priceMul: { gift: 1.4, ticket: 1.15 } },
      { text: '设备检修，客流减少，疲劳 +18', fatigue: 18 },
      { text: '陨石涨价，应急补贴 +¥120', cash: 120 },
      { text: '穹顶维护支出 −¥110', cash: -110 },
      { text: '星空节开幕，特展票一票难求', priceMul: { gala: 1.35, ticket: 1.2 } }
    ],

    achievements: [
      { key: 'first',  name: '开馆大吉', ico: '🚀', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '售票达人', ico: '🎟️', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破500', ico: '💰', desc: '单日营收 ≥500', test: function (s) { return s.maxDayRev >= 500; } },
      { key: 'tech',   name: '研发展满', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '讲解满员', ico: '👥', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '星海殿堂', ico: '🌌', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局特展', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
