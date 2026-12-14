(function () {
  'use strict';
  /* 购物中心大亨 3D · 霓虹商圈 —— 招商装修产业链 + 节假日行情博弈 + VIP 会员研发 */
  new Tycoon3D({
    id: 'shopping-mall-tycoon-3d',
    title: '购物中心大亨 3D',
    seed: 20211,
    world: { mode: 'third', ground: '#5b6b7a', playerColor: '#a3e635', size: 22, start: [0, 14], camDist: 6.4, fogStart: 30, fogEnd: 90 },
    sim: { days: 12, dayLength: 60, cash: 2200, rent: 200, rep: 50 },

    res: [
      { key: 'brand',    name: '品牌货源', ico: '📦', base: 10 },
      { key: 'decor',    name: '装修材料', ico: '🧱', base: 8 },
      { key: 'food',     name: '食品原料', ico: '🥩', base: 7 },
      { key: 'film',     name: '影片版权', ico: '🎬', base: 12 },
      { key: 'merchant', name: '入驻商户', ico: '🏪', base: 0, buy: false },
      { key: 'flagship', name: '旗舰店',   ico: '🏬', base: 0, buy: false },
      { key: 'dish',     name: '美食套餐', ico: '🍜', base: 0, buy: false },
      { key: 'show',     name: '电影场次', ico: '🎞️', base: 0, buy: false },
      { key: 'combo',    name: '活动套票', ico: '🎟️', base: 0, buy: false },
      { key: 'revenue',  name: '营业收入', ico: '💰', base: 55, sell: true },
      { key: 'vip',      name: '会员年卡', ico: '💳', base: 95, sell: true }
    ],
    startInv: { brand: 8, decor: 8, food: 8, film: 6 },

    stations: [
      { key: 'lease',    name: '招商台',   model: 'counter', x: -12, z: 14,  color: '#2f6a4a', s: 1.15, in: { brand: 1, decor: 1 },    out: { merchant: 2 },          cd: 2.4, equip: 'lease',    score: 7 },
      { key: 'decorate', name: '装修队',   model: 'shelf',   x: -6,  z: 16,  color: '#8a5a3c', s: 1.15, in: { merchant: 1, decor: 1 }, out: { flagship: 2 },          cd: 2.2, equip: 'decorate', score: 7 },
      { key: 'food',     name: '美食广场', model: 'oven',    x: 0,   z: 16,  color: '#5b6f64', s: 1.15, in: { food: 2 },                out: { dish: 2 },              cd: 2.0, equip: 'food',     score: 6 },
      { key: 'cinema',   name: '影院放映', model: 'machine', x: 7,   z: 15,  color: '#427a5c', s: 1.15, in: { film: 1, food: 1 },       out: { show: 2 },              cd: 2.2, equip: 'cinema',   score: 7 },
      { key: 'promo',    name: '促销台',   model: 'sign',    x: 13,  z: 13,  color: '#1f6b45', s: 1.15, in: { dish: 1, show: 1 },       out: { combo: 1, revenue: 2 }, cd: 2.6, equip: 'promo',    score: 10 },
      { key: 'vip',      name: '会员中心', model: 'cashier', x: 0,   z: -13, color: '#7c3aed', s: 1.2,  in: { combo: 1, flagship: 1 }, out: { vip: 2 },               cd: 3.0, equip: 'vip',      score: 15, reqResearch: 'member' }
    ],

    equipList: [
      { key: 'lease',    name: '招商台',   ico: '📋', cost: 120, max: 4 },
      { key: 'decorate', name: '装修队',   ico: '🧱', cost: 110, max: 4 },
      { key: 'food',     name: '美食广场', ico: '🍜', cost: 100, max: 4 },
      { key: 'cinema',   name: '影院放映', ico: '🎬', cost: 130, max: 4 },
      { key: 'promo',    name: '促销台',   ico: '📣', cost: 150, max: 4 },
      { key: 'vip',      name: '会员中心', ico: '💳', cost: 260, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'member',    name: '会员体系', ico: '💳', cost: 480,  desc: '解锁会员中心' },
      { key: 'brand',     name: '品牌招商', ico: '🏷️', cost: 460,  desc: '全工位产量+15%', yield: 0.15 },
      { key: 'foodcourt', name: '美食广场评级', ico: '⭐', cost: 640, desc: '营业收入售价×1.25', price: { revenue: 1.25 } },
      { key: 'chain',     name: '连锁经营', ico: '🌆', cost: 1200, desc: '会员年卡×1.3，解锁终局大单', price: { vip: 1.3, revenue: 1.15 }, req: 'member' }
    ],

    quota: { base: 200, grow: 55, bonus: 90, boss: 420 },
    maxWorkers: 3, hireCost: 220, workerWage: 38,
    spoilRes: 'vip', hazards: 4, hazardColor: '#94a3b8',
    decorCount: 18, decorModels: ['crate', 'barrel', 'lamp', 'sign'], decorColors: ['#4a6b8a', '#3a5a78', '#f4c95d', '#1f6b45'],
    bonusModel: 'coin', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '破旧底商' },
      { p: 2, day: 4,  name: '购物中心' },
      { p: 3, day: 8,  name: '城市商圈', research: 'member', desc: '会员中心开业' },
      { p: 4, day: 11, name: '霓虹地标', research: 'chain', desc: '连锁商圈成型' }
    ],

    events: [
      { text: '周末客流爆满！营收与会员卡热卖', priceMul: { revenue: 1.35, vip: 1.2 } },
      { text: '美食节开幕，活动套票一票难求', priceMul: { revenue: 1.4 } },
      { text: '设备检修，客流减少，疲劳 +18', fatigue: 18 },
      { text: '品牌入驻补贴到账 +¥120', cash: 120 },
      { text: '商场物业费上涨 −¥110', cash: -110 },
      { text: '电影节开幕，营业收入水涨船高', priceMul: { revenue: 1.35, vip: 1.15 } }
    ],

    achievements: [
      { key: 'first',  name: '开业大吉', ico: '🏬', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '招商达人', ico: '💰', desc: '累计出售 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日营收破500', ico: '💎', desc: '单日营收 ≥500', test: function (s) { return s.maxDayRev >= 500; } },
      { key: 'tech',   name: '研发展满', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '团队满员', ico: '👥', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'city',   name: '霓虹地标', ico: '🌆', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '购物节庆', ico: '🎊', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
