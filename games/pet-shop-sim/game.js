(function () {
  'use strict';
  /* 宠物店大亨 3D —— 饲料/玩具/洗护/疫苗 → 幼宠 → 仓鼠 → 兔子 → 小猫 → 小狗养成链 */
  new Tycoon3D({
    id: 'pet-shop-sim', title: '宠物店大亨 3D', seed: 9431,
    world: { mode: 'third', ground: '#1e2b1c', playerColor: '#a3e635', size: 20, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 66, cash: 2400, rent: 190, rep: 50 },
    res: [
      { key: 'feed', name: '饲料', ico: '🌾', base: 4 },
      { key: 'toy', name: '玩具', ico: '🧸', base: 6 },
      { key: 'care', name: '洗护', ico: '🧴', base: 8 },
      { key: 'vaccine', name: '疫苗', ico: '💉', base: 10 },
      { key: 'pet', name: '幼宠', ico: '🐾', base: 0, buy: false },
      { key: 'hamster', name: '仓鼠收入', ico: '🐹', base: 70, sell: true },
      { key: 'rabbit', name: '兔子收入', ico: '🐰', base: 100, sell: true },
      { key: 'cat', name: '小猫收入', ico: '🐱', base: 150, sell: true },
      { key: 'dog', name: '小狗收入', ico: '🐶', base: 210, sell: true }
    ],
    startInv: {"feed": 10, "toy": 6, "care": 6, "vaccine": 5},
    stations: [
      { key: 'source', name: '进货台', model: 'crate', x: -8, z: -7, color: '#a3e635', s: 1.2, in: {feed:2,vaccine:1}, out: {pet:2}, cd: 2.4, equip: 'source', score: 6 },
      { key: 'hamster', name: '喂养区', model: 'table', x: -3, z: -10, color: '#84cc16', s: 1.2, in: {pet:2,feed:1}, out: {hamster:2}, cd: 2.0, equip: 'hamster', score: 9 },
      { key: 'rabbit', name: '美容台', model: 'sink', x: 3, z: -10, color: '#f472b6', s: 1.2, in: {pet:2,care:2}, out: {rabbit:2}, cd: 2.4, equip: 'rabbit', score: 11 },
      { key: 'cat', name: '训练场', model: 'machine', x: 8, z: -7, color: '#a78bfa', s: 1.2, in: {rabbit:2,toy:2}, out: {cat:2}, cd: 2.8, equip: 'cat', score: 15, reqResearch: 'cat' },
      { key: 'dog', name: '寄养别墅', model: 'building', x: 0, z: -14, color: '#fbbf24', s: 1.2, in: {cat:2,care:2,vaccine:1}, out: {dog:2}, cd: 3.2, equip: 'dog', score: 19, reqResearch: 'dog' }
    ],
    equipList: [
      { key: 'source', name: '进货台', ico: '🐾', cost: 140, max: 4 },
      { key: 'hamster', name: '喂养区', ico: '🐹', cost: 175, max: 4 },
      { key: 'rabbit', name: '美容台', ico: '🐰', cost: 220, max: 4 },
      { key: 'cat', name: '训练场', ico: '🐱', cost: 300, max: 4 },
      { key: 'dog', name: '寄养别墅', ico: '🐶', cost: 380, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'care', name: '科学喂养', ico: '🐾', cost: 460, desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'cat', name: '训猫师', ico: '🐱', cost: 660, desc: '小猫收入售价 ×1.25', price: { cat: 1.25 }, req: 'care' },
      { key: 'dog', name: '训犬师', ico: '🐶', cost: 880, desc: '小狗收入售价 ×1.3', price: { dog: 1.30 }, req: 'cat' },
      { key: 'park', name: '萌宠乐园', ico: '🎡', cost: 1200, desc: '产量大幅提升', yield: 0.20, req: 'dog' }
    ],
    quota: { base: 260, grow: 65, bonus: 100, boss: 540 },
    maxWorkers: 3, hireCost: 300, workerWage: 55,
    spoilRes: 'dog', hazards: 2, hazardColor: '#f87171',
    decorCount: 16, decorModels: ["tree", "crate", "barrel", "lamp"], decorColors: ["#a3e635", "#84cc16", "#8a6236", "#f4c95d"],
    bonusModel: 'coin', bonusRes: 'feed',
    phases: [
      { p: 1, day: 1, name: '社区小店' },
      { p: 2, day: 4, name: '人气宠物店', research: 'cat', desc: '训猫师上岗' },
      { p: 3, day: 8, name: '城市名店', research: 'dog', desc: '训犬师上岗' },
      { p: 4, day: 11, name: '萌宠乐园', research: 'park', desc: '萌宠乐园开园' }
    ],
    events: [
      { text: '萌宠热潮，仓鼠收入 +40%', priceMul: { hamster:1.40 } },
      { text: '节假日寄养，小猫溢价', priceMul: { cat:1.35 } },
      { text: '饲料补贴到账 +¥170', cash: 170 },
      { text: '防疫检查，疲劳 +20', fatigue: 20 },
      { text: '萌宠展会，小狗溢价', priceMul: { dog:1.30 } },
      { text: '网红宠物推荐，口碑客流 +¥130', cash: 130 }
    ],
    achievements: [
      { key: 'first', name: '开张大吉', ico: '🐾', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '经营能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日营收破千', ico: '💰', desc: '单日营收 ≥1000', test: function (s) { return s.maxDayRev >= 1000; } },
      { key: 'tech', name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, gg) { return gg.rep >= 90; } },
      { key: 'phase4', name: '萌宠乐园', ico: '🏢', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '终局大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
