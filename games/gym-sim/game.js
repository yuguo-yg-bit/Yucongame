(function () {
  'use strict';
  /* 健身俱乐部大亨 3D —— 器械/蛋白粉/瑜伽垫/运动饮料 → 课程排期 → 会籍 → 私教 → 年度黑卡 + 联赛赞助大单 */
  new Tycoon3D({
    id: 'gym-sim', title: '健身俱乐部大亨 3D', seed: 3321,
    world: { mode: 'third', ground: '#1a2436', playerColor: '#a3e635', size: 20, start: [0, 16], camDist: 6.4, fogStart: 32, fogEnd: 92 },
    sim: { days: 12, dayLength: 68, cash: 2600, rent: 180, rep: 50 },
    res: [
      { key: 'gear', name: '健身器械', ico: '🏋️', base: 12 },
      { key: 'whey', name: '蛋白粉', ico: '🥤', base: 9 },
      { key: 'mat', name: '瑜伽垫', ico: '🧘', base: 7 },
      { key: 'drink', name: '运动饮料', ico: '🧃', base: 6 },
      { key: 'schedule', name: '课程排期', ico: '📅', base: 0, buy: false },
      { key: 'member', name: '会籍收入', ico: '🎫', base: 52, sell: true },
      { key: 'personal', name: '私教课收入', ico: '💪', base: 78, sell: true },
      { key: 'black', name: '年度黑卡', ico: '👑', base: 120, sell: true }
    ],
    startInv: { gear: 10, whey: 8, mat: 8, drink: 8 },
    stations: [
      { key: 'area', name: '器械区', model: 'machine', x: -8, z: -7, color: '#a3e635', s: 1.2, in: { gear: 1, mat: 1 }, out: { schedule: 2 }, cd: 2.0, equip: 'area', score: 6 },
      { key: 'studio', name: '团课厅', model: 'building', x: -3, z: -10, color: '#38bdf8', s: 1.2, in: { schedule: 2, drink: 1 }, out: { member: 2 }, cd: 2.2, equip: 'studio', score: 8 },
      { key: 'trainer', name: '私教区', model: 'counter', x: 3, z: -10, color: '#f472b6', s: 1.2, in: { schedule: 2, whey: 2 }, out: { personal: 2 }, cd: 2.4, equip: 'trainer', score: 11, reqResearch: 'cert' },
      { key: 'lounge', name: '贵宾区', model: 'building', x: 8, z: -7, color: '#fbbf24', s: 1.4, in: { personal: 2, member: 1 }, out: { black: 2 }, cd: 2.8, equip: 'lounge', score: 15, reqResearch: 'vipclub' }
    ],
    equipList: [
      { key: 'area', name: '器械区', ico: '🏋️', cost: 130, max: 4 },
      { key: 'studio', name: '团课厅', ico: '💃', cost: 160, max: 4 },
      { key: 'trainer', name: '私教区', ico: '💪', cost: 200, max: 4 },
      { key: 'lounge', name: '贵宾区', ico: '👑', cost: 300, max: 4 }
    ],
    equipGain: 0.35,
    researchList: [
      { key: 'app', name: '智能健身 App', ico: '📱', cost: 440, desc: '各工序产量 +12%', yield: 0.12 },
      { key: 'cert', name: '私教认证', ico: '💪', cost: 620, desc: '私教课售价 ×1.25', price: { personal: 1.25 }, req: 'app' },
      { key: 'nutri', name: '营养餐吧', ico: '🥗', cost: 620, desc: '会籍收入售价 ×1.2', price: { member: 1.2 }, req: 'app' },
      { key: 'vipclub', name: '高端会员俱乐部', ico: '👑', cost: 980, desc: '黑卡售价 ×1.3', price: { black: 1.3 }, req: 'cert' }
    ],
    quota: { base: 210, grow: 54, bonus: 88, boss: 440 },
    maxWorkers: 3, hireCost: 240, workerWage: 45,
    spoilRes: 'black', hazards: 2, hazardColor: '#fb7185',
    decorCount: 16, decorModels: ['balloon', 'sign', 'lamp', 'chair'], decorColors: ['#a3e635', '#94a3b8', '#f4c95d', '#38bdf8'],
    bonusModel: 'star', bonusRes: 'drink',
    phases: [
      { p: 1, day: 1, name: '社区健身房' },
      { p: 2, day: 4, name: '连锁健身门店', research: 'app', desc: '智能 App 上线' },
      { p: 3, day: 8, name: '私教中心', research: 'cert', desc: '私教认证通过' },
      { p: 4, day: 11, name: '城市健身标杆', research: 'vipclub', desc: '高端俱乐部开业' }
    ],
    events: [
      { text: '健身热潮，会籍收入 +40%', priceMul: { member: 1.4 } },
      { text: '蛋白粉涨价，私教成本上浮', priceMul: { personal: 0.9 } },
      { text: '教练休假，疲劳 +20', fatigue: 20 },
      { text: '赛事赞助到账 +¥150', cash: 150 },
      { text: '社区活动，口碑带来客流 +¥120', cash: 120 },
      { text: '淡季客流下滑，会籍收入走低', priceMul: { member: 0.85 } }
    ],
    achievements: [
      { key: 'first', name: '开张大吉', ico: '🏋️', desc: '累计产出 12 件', test: function (s) { return s.totalProduced >= 12; } },
      { key: 'seller', name: '会籍能手', ico: '🏆', desc: '累计售出 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日营收破700', ico: '💰', desc: '单日营收 ≥700', test: function (s) { return s.maxDayRev >= 700; } },
      { key: 'tech', name: '研发全开', ico: '🔬', desc: '完成全部 4 项研发', test: function (s) { return Object.keys(s.research).length >= 4; } },
      { key: 'staff', name: '员工满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'vipclub', name: '城市标杆', ico: '👑', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '联赛赞助', ico: '🏅', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
