(function () {
  'use strict';
  /* 婚礼庄园大亨 3D —— 真 WebGL 第二视角深度经营：花艺→草坪仪式→高定礼服→庄园婚宴→婚礼影像产业链 */
  window.__TYCOON = new Tycoon3D({
    id: 'wedding-sim',
    title: '婚礼庄园大亨 3D',
    seed: 6156,
    world: {
      mode: 'third', ground: '#33272e', playerColor: '#f9a8d4',
      size: 20, start: [0, 16], startYaw: 0, speed: 5.4, camDist: 6.4, camHeight: 3.6,
      fogStart: 30, fogEnd: 90
    },
    sim: { days: 12, dayLength: 70, cash: 2400, rent: 160, rep: 50 },
    res: [
      { key: 'flower', name: '鲜花', ico: '🌹', base: 10 },
      { key: 'fabric', name: '礼服面料', ico: '🧵', base: 14 },
      { key: 'food', name: '食材酒水', ico: '🍷', base: 11 },
      { key: 'film', name: '摄影耗材', ico: '📷', base: 8 },
      { key: 'floral', name: '婚礼花艺', ico: '💐', base: 0, buy: false },
      { key: 'ceremony', name: '草坪仪式', ico: '💍', base: 74, sell: true },
      { key: 'dress', name: '高定礼服', ico: '👰', base: 142, sell: true },
      { key: 'banquet', name: '庄园婚宴', ico: '🍽️', base: 218, sell: true },
      { key: 'photo', name: '婚礼影像集', ico: '🎬', base: 300, sell: true }
    ],
    startInv: { flower: 10, fabric: 6, food: 8, film: 7 },
    stations: [
      { key: 'floral', name: '花艺布置台', model: 'table', x: -9, z: -9, color: '#fb7185', s: 1.25, solid: true, in: { flower: 1 }, out: { floral: 2 }, cd: 1.9, equip: 'floral', score: 6 },
      { key: 'ceremony', name: '草坪仪式堂', model: 'ring', x: -2, z: -12, color: '#f472b6', s: 1.15, solid: true, in: { floral: 2, film: 1 }, out: { ceremony: 2 }, cd: 2.3, equip: 'ceremony', score: 9 },
      { key: 'dress', name: '高定礼服工坊', model: 'shelf', x: 5, z: -12, color: '#f9a8d4', s: 1.25, solid: true, in: { ceremony: 2, fabric: 1, film: 1 }, out: { dress: 2 }, cd: 2.6, equip: 'dress', score: 15, reqResearch: 'dress' },
      { key: 'banquet', name: '庄园宴会厅', model: 'oven', x: 11, z: -6, color: '#fbbf24', s: 1.25, solid: true, in: { ceremony: 2, food: 2 }, out: { banquet: 2 }, cd: 2.8, equip: 'banquet', score: 19, reqResearch: 'banquet' },
      { key: 'photo', name: '婚礼影像馆', model: 'counter', x: 1, z: -15, color: '#a78bfa', s: 1.25, solid: true, in: { dress: 2, ceremony: 1, film: 1 }, out: { photo: 2 }, cd: 3.0, equip: 'photo', score: 27, reqResearch: 'photo' }
    ],
    equipList: [
      { key: 'floral', name: '花艺布置台', ico: '💐', cost: 175, max: 4 },
      { key: 'ceremony', name: '草坪仪式堂', ico: '💍', cost: 205, max: 4 },
      { key: 'dress', name: '高定礼服工坊', ico: '👰', cost: 240, max: 4 },
      { key: 'banquet', name: '庄园宴会厅', ico: '🍽️', cost: 275, max: 4 },
      { key: 'photo', name: '婚礼影像馆', ico: '🎬', cost: 310, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'referral', name: '客户转介绍体系', ico: '💌', cost: 380, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'dress', name: '高定礼服工坊', ico: '👰', cost: 580, desc: '解锁高定礼服工坊，草坪仪式售价 ×1.2', req: 'referral', price: { ceremony: 1.2 } },
      { key: 'banquet', name: '庄园宴会厅', ico: '🍽️', cost: 820, desc: '解锁庄园宴会厅，高定礼服售价 ×1.25', req: 'dress', price: { dress: 1.25 } },
      { key: 'photo', name: '影像团队', ico: '🎬', cost: 1040, desc: '解锁婚礼影像馆，草坪仪式售价 ×1.3', req: 'banquet', price: { ceremony: 1.3 } },
      { key: 'grand', name: '五星婚礼庄园', ico: '🏅', cost: 1400, desc: '全工序产出 +22%', req: 'photo', yield: 0.22 }
    ],
    quota: { base: 260, grow: 66, bonus: 112, boss: 540 },
    maxWorkers: 3, hireCost: 270, workerWage: 44,
    spoilRes: 'banquet', hazards: 2, hazardColor: '#f9a8d4',
    decorCount: 16, decorModels: ['chair', 'table', 'lamp', 'tree'],
    decorColors: ['#fb7185', '#f9a8d4', '#fbbf24', '#a78bfa'],
    bonusModel: 'coin', bonusRes: 'flower',
    phases: [
      { p: 1, day: 1, name: '城郊旧庄园' },
      { p: 2, day: 4, name: '草坪婚礼庄园' },
      { p: 3, day: 8, name: '五星宴会庄园', research: 'banquet' },
      { p: 4, day: 11, name: '目的地婚礼圣地', research: 'grand', desc: '豪门百桌婚宴筹备' }
    ],
    events: [
      { text: '五一婚季到来，草坪仪式售价 +35%', priceMul: { ceremony: 1.35 } },
      { text: '婚庆花市涨价，鲜花进价上涨', priceMul: { flower: 1.2 } },
      { text: '豪门客户定金到账 +¥200', cash: 200 },
      { text: '草坪彩排通宵布置，全员疲劳 +18', fatigue: 18 },
      { text: '庄园婚宴爆单，庄园婚宴售价 +40%', priceMul: { banquet: 1.4 } },
      { text: '影像集刷屏朋友圈，婚礼影像集售价 +35%', priceMul: { photo: 1.35 } }
    ],
    achievements: [
      { key: 'first', name: '首场婚礼', ico: '💒', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '金牌策划', ico: '💰', desc: '累计交付 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '🤑', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '庄园全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '团队满编', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '梦幻口碑', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'grand', name: '目的地庄园', ico: '🏅', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '百桌婚宴', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
