(function () {
  'use strict';
  /* 窑火传奇 · 陶瓷工坊 —— 练泥拉坯→素烧施釉→釉烧彩绘，制瓷工艺链 + 窑变行情博弈 */
  new Tycoon3D({
    id: 'pottery-studio-3d',
    title: '窑火传奇 · 陶瓷工坊',
    seed: 3647,
    world: { mode: 'third', ground: '#3f322c', playerColor: '#fb923c', size: 22, start: [0, 14], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: { days: 12, dayLength: 70, cash: 2000, rent: 125, rep: 50 },

    res: [
      { key: 'clay',  name: '陶土',     ico: '🟤', base: 5 },
      { key: 'glaze', name: '釉料',     ico: '🎨', base: 7 },
      { key: 'wood',  name: '木柴',     ico: '🪵', base: 4 },
      { key: 'box',   name: '锦盒',     ico: '🎁', base: 6 },
      { key: 'mud',   name: '泥坯',     ico: '🧱', base: 0, buy: false },
      { key: 'green', name: '素坯',     ico: '🏺', base: 0, buy: false },
      { key: 'bisque',name: '素烧坯',   ico: '🔥', base: 0, buy: false },
      { key: 'glazed',name: '釉坯',     ico: '✨', base: 0, buy: false },
      { key: 'ceramic',name: '日用瓷',  ico: '🍵', base: 46, sell: true },
      { key: 'fine',  name: '精品瓷',   ico: '🏆', base: 78, sell: true },
      { key: 'art',   name: '御窑重器', ico: '👑', base: 150, sell: true }
    ],
    startInv: { clay: 8, glaze: 4, wood: 6, box: 4 },

    stations: [
      { key: 'knead', name: '练泥',     model: 'bin',       x: -8, z: -6,  color: '#8a6236', s: 1.3,  in: { clay: 2 },             out: { mud: 3 },     cd: 2.2, equip: 'knead', score: 6 },
      { key: 'throw', name: '拉坯成型', model: 'machine',   x: -4, z: -9,  color: '#c18a4a', s: 1.2,  in: { mud: 3 },              out: { green: 3 },   cd: 2.6, equip: 'throw', score: 7 },
      { key: 'bisque',name: '素烧',     model: 'building',  x: 0,  z: -10, color: '#e06a3a', s: 1.25, in: { green: 3, wood: 1 },   out: { bisque: 3 },  cd: 2.6, equip: 'kiln', score: 8 },
      { key: 'glaze', name: '施釉',     model: 'barrel',    x: 4,  z: -9,  color: '#5aa0c0', s: 1.2,  in: { bisque: 3, glaze: 1 }, out: { glazed: 3 },  cd: 2.4, equip: 'glaze', score: 8 },
      { key: 'fire',  name: '釉烧出窑', model: 'chest',     x: 8,  z: -6,  color: '#3b82f6', s: 1.25, in: { glazed: 3, wood: 1 },  out: { ceramic: 2 }, cd: 2.8, equip: 'kiln', score: 10 },
      { key: 'fine',  name: '高温窑烧', model: 'building',  x: -8, z: -1,  color: '#b5462f', s: 1.3,  in: { glazed: 3 },          out: { fine: 2 },    cd: 3.0, equip: 'kiln', score: 13, reqResearch: 'hikiln' },
      { key: 'art',   name: '大师彩绘', model: 'sign',      x: 0,  z: -2,  color: '#6b4f8a', s: 1.3,  in: { fine: 2, box: 1 },    out: { art: 1 },     cd: 3.2, equip: 'glaze', score: 16, reqResearch: 'paint' }
    ],

    equipList: [
      { key: 'knead', name: '练泥台',   ico: '🧱', cost: 160, max: 4 },
      { key: 'throw', name: '陶轮',     ico: '🏺', cost: 180, max: 4 },
      { key: 'kiln',  name: '窑炉',     ico: '🔥', cost: 230, max: 4 },
      { key: 'glaze', name: '施釉坊',   ico: '🎨', cost: 200, max: 4 },
      { key: 'electric',name:'电窑',    ico: '⚡', cost: 280, max: 4 },
      { key: 'kilnart', name:'御窑品牌', ico: '👑', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'hikiln', name: '高温窑', ico: '🔥', cost: 500,  desc: '解锁精品瓷' },
      { key: 'paint',  name: '彩绘工艺', ico: '🖌️', cost: 680, desc: '解锁御窑重器' },
      { key: 'electric',name: '电窑控温', ico: '⚡', cost: 780, yield: 0.15 },
      { key: 'kilnart',name: '窑变秘谱', ico: '👑', cost: 1200, price: { ceramic: 1.25, fine: 1.25, art: 1.25 }, req: 'hikiln' }
    ],

    quota: { base: 200, grow: 60, bonus: 92, boss: 480 },
    maxWorkers: 3, hireCost: 250, workerWage: 35,
    spoilRes: 'glazed', hazards: 3, hazardColor: '#d97706',
    decorCount: 16, decorModels: ['table', 'shelf', 'bin', 'lamp'], decorColors: ['#8a6236', '#7a5a3c', '#5a3a2a', '#f4c95d'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '街角陶铺' },
      { p: 2, day: 4,  name: '陶艺工坊' },
      { p: 3, day: 8,  name: '名窑瓷庄', research: 'hikiln', desc: '精品瓷出窑' },
      { p: 4, day: 11, name: '御窑传奇', research: 'kilnart', desc: '御窑重器面世' }
    ],

    events: [
      { text: '窑变天成！精品瓷售价大涨', priceMul: { fine: 1.35, art: 1.2 } },
      { text: '收藏家到访，御窑重器抢手', priceMul: { art: 1.4, fine: 1.3 } },
      { text: '窑温失控，工匠疲劳 +20', fatigue: 20 },
      { text: '老主顾预付定金 +¥160', cash: 160 },
      { text: '釉料涨价，额外支出 −¥130', cash: -130 },
      { text: '阴雨天柴湿，全窑疲劳 +15', fatigue: 15 }
    ],

    achievements: [
      { key: 'first',  name: '首窑出炉', ico: '🔥', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '瓷销四方', ico: '📤', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日进斗金', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '制瓷全艺', ico: '👑', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '工匠满员', ico: '👷', desc: '雇佣 3 名工匠', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '御窑传奇', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
