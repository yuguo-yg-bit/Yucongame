(function () {
  'use strict';
  /* 萌宠美容沙龙 · 宠物大亨 —— 登记→洗护→吹干→修剪→造型结算→赛级SPA，服务链 + 宠物耐心/美容师疲劳 */
  new Tycoon3D({
    id: 'pet-groom-3d',
    title: '萌宠美容沙龙 · 宠物大亨',
    seed: 3133,
    world: { mode: 'first', ground: '#3b303c', playerColor: '#f9a8d4', size: 19, start: [0, 13], camDist: 6.2, fogStart: 28, fogEnd: 90 },
    sim: { days: 12, dayLength: 72, cash: 2000, rent: 118, rep: 50 },

    res: [
      { key: 'shampoo', name: '洗护液', ico: '🧴', base: 5 },
      { key: 'conditioner', name: '护毛素', ico: '🧪', base: 4 },
      { key: 'perfume', name: '香氛',   ico: '🌸', base: 7 },
      { key: 'ornament', name: '饰品',  ico: '🎀', base: 6 },
      { key: 'snack',   name: '零食',   ico: '🦴', base: 3 },
      { key: 'checkin', name: '已登记', ico: '📋', base: 0, buy: false },
      { key: 'washed',  name: '洗净',   ico: '🛁', base: 0, buy: false },
      { key: 'dried',   name: '吹干',   ico: '💨', base: 0, buy: false },
      { key: 'styled',  name: '造型',   ico: '✂️', base: 0, buy: false },
      { key: 'basic',   name: '基础洗护', ico: '🐶', base: 42, sell: true },
      { key: 'style',   name: '精致造型', ico: '💇', base: 76, sell: true },
      { key: 'spa',     name: '赛级 SPA', ico: '👑', base: 150, sell: true }
    ],
    startInv: { shampoo: 4, conditioner: 4, perfume: 3, ornament: 3, snack: 4 },

    stations: [
      { key: 'checkin', name: '接单登记', model: 'cashier', x: -8, z: -6,  color: '#93c5fd', s: 1.25, in: { snack: 1 },                     out: { checkin: 3 }, cd: 2.4, equip: 'desk',   score: 6 },
      { key: 'wash',    name: '洗护',     model: 'sink',     x: -4, z: -9,  color: '#7dd3fc', s: 1.2,  in: { checkin: 3, shampoo: 1 },        out: { washed: 3 },  cd: 2.4, equip: 'wash',   score: 7 },
      { key: 'dry',     name: '吹干',     model: 'machine',  x: 0,  z: -10, color: '#fda4af', s: 1.2,  in: { washed: 3, conditioner: 1 },     out: { dried: 3 },   cd: 2.4, equip: 'dry',    score: 8 },
      { key: 'trim',    name: '修剪造型', model: 'chair',    x: 4,  z: -9,  color: '#c084fc', s: 1.3,  in: { dried: 3 },                       out: { styled: 3 },  cd: 2.6, equip: 'trim',   score: 9 },
      { key: 'settle',  name: '基础结算', model: 'counter',  x: 8,  z: -6,  color: '#4ade80', s: 1.2,  in: { styled: 3 },                       out: { basic: 2 },   cd: 2.8, equip: 'desk',   score: 11 },
      { key: 'style',   name: '精致造型', model: 'table',    x: -8, z: -1,  color: '#f472b6', s: 1.3,  in: { styled: 3, ornament: 1 },         out: { style: 2 },   cd: 3.0, equip: 'trim',   score: 14, reqResearch: 'gentle' },
      { key: 'spa',     name: '赛级 SPA', model: 'sign',     x: 0,  z: -2,  color: '#e879f9', s: 1.3,  in: { style: 2, perfume: 1 },           out: { spa: 1 },     cd: 3.2, equip: 'trim',   score: 17, reqResearch: 'protrim' }
    ],

    equipList: [
      { key: 'desk',  name: '接待台',   ico: '📋', cost: 160, max: 4 },
      { key: 'wash',  name: '洗护池',   ico: '🛁', cost: 175, max: 4 },
      { key: 'dry',   name: '吹干机',   ico: '💨', cost: 185, max: 4 },
      { key: 'trim',  name: '修剪台',   ico: '✂️', cost: 215, max: 4 },
      { key: 'spa',   name: 'SPA 房',   ico: '🌸', cost: 245, max: 4 },
      { key: 'brand', name: '网红品牌', ico: '👑', cost: 300, max: 4 }
    ],
    equipGain: 0.35,

    researchList: [
      { key: 'gentle',  name: '温和洗护', ico: '🧴', cost: 480,  desc: '解锁精致造型' },
      { key: 'protrim', name: '专业修剪', ico: '✂️', cost: 650,  desc: '解锁赛级 SPA', req: 'gentle' },
      { key: 'aroma',   name: '香薰疗法', ico: '🌸', cost: 720,  yield: 0.15 },
      { key: 'brand',   name: '网红宠物品牌', ico: '👑', cost: 1100, price: { basic: 1.25, style: 1.25, spa: 1.25 }, req: 'gentle' }
    ],

    quota: { base: 200, grow: 59, bonus: 95, boss: 450 },
    maxWorkers: 3, hireCost: 250, workerWage: 36,
    spoilRes: 'styled', hazards: 3, hazardColor: '#c0843c',
    decorCount: 16, decorModels: ['table', 'sink', 'shelf', 'bin'], decorColors: ['#f9a8d4', '#7dd3fc', '#8a6236', '#4a7a5a'],
    bonusModel: 'star', bonusRes: null,

    phases: [
      { p: 1, day: 1,  name: '街角美容台' },
      { p: 2, day: 4,  name: '社区宠物店' },
      { p: 3, day: 8,  name: '精致沙龙', research: 'protrim', desc: '赛级 SPA 投产' },
      { p: 4, day: 11, name: '赛级美容名苑', research: 'brand', desc: '网红品牌成立' }
    ],

    events: [
      { text: '宠物展临近，赛级 SPA 预约爆满', priceMul: { spa: 1.4, style: 1.25 } },
      { text: '节假日洗护涨价潮', priceMul: { basic: 1.35, style: 1.2 } },
      { text: '换毛季订单激增，美容师疲劳 +20', fatigue: 20 },
      { text: '老客户预付定金 +¥150', cash: 150 },
      { text: '用品采购支出 −¥120', cash: -120 },
      { text: '暴躁宠物闹腾，全店疲劳 +15', fatigue: 15 }
    ],

    achievements: [
      { key: 'first',  name: '首单完成', ico: '🐶', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '服务四方', ico: '📤', desc: '累计结算 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich',   name: '日进斗金', ico: '💰', desc: '单日营收 ≥600', test: function (s) { return s.maxDayRev >= 600; } },
      { key: 'tech',   name: '美容全艺', ico: '✂️', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff',  name: '助手满员', ico: '👷', desc: '雇佣 3 名助手', test: function (s) { return s.workers >= 3; } },
      { key: 'fame',   name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'empire', name: '赛级名苑', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss',   name: '终局大单', ico: '🏅', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
