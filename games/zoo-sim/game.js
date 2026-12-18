(function () {
  'use strict';
  /* 动物园大亨 · 奇境动物园 —— 引种展区饲养康检表演文创产业链 + 奇境终局大单 */
  new Tycoon3D({
    id: 'zoo-sim', title: '动物园大亨 3D', seed: 3404,
    world: { mode: 'third', ground: '#2f5138', playerColor: '#fbbf24', size: 22, start: [0, 16], camDist: 6.6, fogStart: 34, fogEnd: 96 },
    sim: { days: 30, dayLength: 66, cash: 3000, rent: 230, rep: 55 },
    res: [
      { key: 'source', name: '引种指标', ico: '📋', base: 10 },
      { key: 'feed',   name: '动物饲料', ico: '🌾', base: 9 },
      { key: 'med',    name: '兽医药品', ico: '💊', base: 7 },
      { key: 'mat',    name: '展区建材', ico: '🧱', base: 11 },
      { key: 'prop',   name: '表演道具', ico: '🎪', base: 12 },
      { key: 'beast',  name: '珍兽',      ico: '🦁', base: 0, buy: false },
      { key: 'exhibit',name: '开放展区', ico: '🏞️', base: 0, buy: false },
      { key: 'fed',    name: '饱食动物', ico: '🍖', base: 0, buy: false },
      { key: 'healthy',name: '健康动物', ico: '💚', base: 0, buy: false },
      { key: 'ticket', name: '游园套票', ico: '🎟️', base: 44, sell: true },
      { key: 'souvenir',name:'文创纪念品',ico:'🧸', base: 68, sell: true },
      { key: 'wonder', name: '奇境嘉年华', ico: '🏆', base: 112, sell: true }
    ],
    startInv: { source: 10, feed: 8, med: 10, mat: 6, prop: 6 },
    stations: [
      { key: 'import', name: '引种站',   model: 'sign',     x: -9,   z: -6,  color: '#3a6b4a', s: 1.15, in: { source: 2, mat: 1 },          out: { beast: 2 },              cd: 2.0, equip: 'import', score: 6 },
      { key: 'exhibit',name: '展区',     model: 'fence',    x: -5.5, z: -9,  color: '#4a7b5a', s: 1.15, in: { beast: 1, mat: 2 },           out: { exhibit: 2 },            cd: 2.2, equip: 'exhibit',score: 8 },
      { key: 'feed',   name: '饲养区',   model: 'bin',      x: -2,   z: -10, color: '#86a34a', s: 1.2,  in: { exhibit: 1, feed: 2 },        out: { fed: 2 },                cd: 2.4, equip: 'feed',   score: 9 },
      { key: 'vet',    name: '兽医站',   model: 'sink',     x: 2,    z: -10, color: '#38bdf8', s: 1.2,  in: { fed: 1, med: 2 },             out: { healthy: 2 },            cd: 2.4, equip: 'vet',    score: 10 },
      { key: 'show',   name: '表演场',   model: 'ring',     x: 5.5,  z: -9,  color: '#f472b6', s: 1.2,  in: { healthy: 2, prop: 1 },        out: { ticket: 2, souvenir: 1 },cd: 2.6, equip: 'show',   score: 12 },
      { key: 'gift',   name: '文创中心', model: 'building', x: 0,    z: -3,  color: '#facc15', s: 1.3,  in: { ticket: 2, souvenir: 1, exhibit: 1 }, out: { wonder: 2 },     cd: 3.0, equip: 'gift',   score: 16, reqResearch: 'breed' }
    ],
    equipList: [
      { key: 'import', name: '引种基地', ico: '🦁', cost: 130, max: 4 },
      { key: 'exhibit',name: '生态展区', ico: '🏞️', cost: 150, max: 4 },
      { key: 'feed',   name: '饲养中心', ico: '🍖', cost: 160, max: 4 },
      { key: 'vet',    name: '兽医诊所', ico: '💊', cost: 180, max: 4 },
      { key: 'show',   name: '表演舞台', ico: '🎪', cost: 200, max: 4 },
      { key: 'gift',   name: '文创中心', ico: '🏆', cost: 320, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'vetmed', name: '兽医体系', ico: '💊', cost: 480,  desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'show',   name: '动物表演', ico: '🎪', cost: 660,  desc: '饲养/康检产量再 +12%', yield: 0.12, req: 'vetmed' },
      { key: 'design', name: '文创设计', ico: '🎨', cost: 840,  desc: '文创纪念品售价 ×1.25', price: { souvenir: 1.25 }, req: 'show' },
      { key: 'breed',  name: '珍稀繁育', ico: '🧬', cost: 1200, desc: '解锁文创中心与嘉年华大单', price: { wonder: 1.3 }, req: 'design' }
    ],
    quota: { base: 255, grow: 52, bonus: 108, boss: 500 },
    maxWorkers: 3, hireCost: 270, workerWage: 46,
    spoilRes: 'souvenir', hazards: 5, hazardColor: '#f87171',
    decorCount: 18, decorModels: ['tree', 'pine', 'fence', 'lamp', 'rock'], decorColors: ['#3a6b4a', '#86efac', '#f4c95d'],
    bonusModel: 'coin', bonusRes: 'feed',
    phases: [
      { p: 1, day: 1,  name: '荒地小园' },
      { p: 2, day: 8,  name: '标准动物园', research: 'vetmed', desc: '兽医站投用' },
      { p: 3, day: 16, name: '亲子乐园', research: 'show', desc: '表演场开放' },
      { p: 4, day: 24, name: '奇境动物园', research: 'breed', desc: '珍稀繁育挂牌' }
    ],
    events: [
      { text: '亲子周末！游园套票走俏', priceMul: { ticket: 1.3 } },
      { text: '饲料涨价，维护支出 −¥130', cash: -130 },
      { text: '动物生日会，文创溢价', priceMul: { souvenir: 1.35 } },
      { text: '科普进园补贴 +¥160', cash: 160 },
      { text: '游园高峰，疲劳 +20', fatigue: 20 },
      { text: '旅游团来访，嘉年华高价', priceMul: { wonder: 1.4, ticket: 1.15 } }
    ],
    achievements: [
      { key: 'first', name: '开园', ico: '🦁', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'beast', name: '首兽', ico: '🐼', desc: '累计产出 22 件', test: function (s) { return s.totalProduced >= 22; } },
      { key: 'rich',  name: '单日破650', ico: '💰', desc: '单日营收 ≥650', test: function (s) { return s.maxDayRev >= 650; } },
      { key: 'tech',  name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',  name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'park',  name: '奇境名园', ico: '🏞️', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',  name: '奇境嘉年华大单', ico: '🎉', desc: '第 30 天达成终局配额', test: function (s) { return s.day >= 30 && s.today.rev >= s.quota; } }
    ]
  });
})();