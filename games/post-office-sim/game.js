(function () {
  'use strict';
  /* 邮局大亨 3D · 驿路风云 —— 真 WebGL 第一视角深度经营：收件→分拣→同城/干线/冷链→国际专递产业链 */
  window.__TYCOON = new Tycoon3D({
    id: 'post-office-sim',
    title: '邮局大亨 3D · 驿路风云',
    seed: 4823,
    world: {
      mode: 'first', ground: '#222b36', playerColor: '#60a5fa',
      size: 20, start: [0, 16], startYaw: 0, speed: 5.2, jump: false,
      fogStart: 30, fogEnd: 88
    },
    sim: { days: 12, dayLength: 70, cash: 2500, rent: 165, rep: 50 },
    res: [
      { key: 'paper', name: '包装纸箱', ico: '📦', base: 7 },
      { key: 'stamp', name: '邮票面单', ico: '📮', base: 6 },
      { key: 'fuel', name: '航油柴油', ico: '🛢️', base: 14 },
      { key: 'ice', name: '干冰冷源', ico: '🧊', base: 11 },
      { key: 'tape', name: '封箱胶带', ico: '🔧', base: 5 },
      { key: 'label', name: '报关单', ico: '📄', base: 9 },
      { key: 'parcel', name: '已分拣包裹', ico: '🧾', base: 0, buy: false },
      { key: 'local', name: '同城妥投', ico: '🏠', base: 46, sell: true },
      { key: 'express', name: '跨岛急件', ico: '⚡', base: 95, sell: true },
      { key: 'cold', name: '冷链生鲜', ico: '🌡️', base: 148, sell: true },
      { key: 'intl', name: '国际专递', ico: '🌍', base: 235, sell: true }
    ],
    startInv: { paper: 9, stamp: 8, fuel: 6, ice: 5, tape: 8, label: 6 },
    stations: [
      { key: 'intake', name: '收件柜台', model: 'counter', x: -9, z: -9, color: '#60a5fa', s: 1.25, solid: true, in: { paper: 1, stamp: 1, tape: 1 }, out: { parcel: 2 }, cd: 1.8, equip: 'intake', score: 7 },
      { key: 'sort', name: '自动分拣机', model: 'machine', x: -2, z: -12, color: '#34d399', s: 1.25, solid: true, in: { parcel: 2, label: 1 }, out: { local: 2 }, cd: 2.1, equip: 'sort', score: 10 },
      { key: 'route', name: '干线发车台', model: 'building', x: 5, z: -12, color: '#f59e0b', s: 1.3, solid: true, in: { parcel: 2, fuel: 1 }, out: { express: 2 }, cd: 2.4, equip: 'route', score: 14, reqResearch: 'route' },
      { key: 'coldchain', name: '冷链仓', model: 'shelf', x: 11, z: -5, color: '#7dd3fc', s: 1.25, solid: true, in: { parcel: 1, ice: 2, fuel: 1 }, out: { cold: 2 }, cd: 2.7, equip: 'coldchain', score: 18, reqResearch: 'cold' },
      { key: 'customs', name: '海关报关台', model: 'portal', x: 1, z: -15, color: '#c084fc', s: 1.25, solid: true, in: { express: 1, cold: 1, label: 2 }, out: { intl: 2 }, cd: 3.0, equip: 'customs', score: 24, reqResearch: 'intl' }
    ],
    equipList: [
      { key: 'intake', name: '收件柜台', ico: '📮', cost: 160, max: 4 },
      { key: 'sort', name: '自动分拣机', ico: '🧾', cost: 190, max: 4 },
      { key: 'route', name: '干线发车台', ico: '⚡', cost: 225, max: 4 },
      { key: 'coldchain', name: '冷链仓', ico: '🌡️', cost: 265, max: 4 },
      { key: 'customs', name: '海关报关台', ico: '🌍', cost: 310, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'route', name: '群岛干线', ico: '⚡', cost: 430, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'cold', name: '生鲜冷链证', ico: '🌡️', cost: 630, desc: '解锁冷链仓，冷链生鲜售价 ×1.2', req: 'route', price: { cold: 1.2 } },
      { key: 'express', name: '次日达专线', ico: '🛵', cost: 840, desc: '跨岛急件售价 ×1.25', req: 'cold', price: { express: 1.25 } },
      { key: 'intl', name: '国际报关权', ico: '🌍', cost: 1060, desc: '解锁海关报关台，国际专递售价 ×1.3', req: 'express', price: { intl: 1.3 } },
      { key: 'hub', name: '枢纽自动网', ico: '🏅', cost: 1400, desc: '全工序产出 +22%', req: 'intl', yield: 0.22 }
    ],
    quota: { base: 255, grow: 65, bonus: 112, boss: 530 },
    maxWorkers: 3, hireCost: 265, workerWage: 43,
    spoilRes: 'intl', hazards: 2, hazardColor: '#60a5fa',
    decorCount: 16, decorModels: ['crate', 'lamp', 'shelf', 'chair'],
    decorColors: ['#60a5fa', '#34d399', '#7dd3fc', '#c084fc'],
    bonusModel: 'coin', bonusRes: 'paper',
    phases: [
      { p: 1, day: 1, name: '社区小邮局' },
      { p: 2, day: 4, name: '群岛转运站' },
      { p: 3, day: 8, name: '冷链速递中心', research: 'cold' },
      { p: 4, day: 11, name: '群岛物流枢纽', research: 'hub', desc: '跨海速递筹备' }
    ],
    events: [
      { text: '群岛节日爆单，同城妥投溢价 +35%', priceMul: { local: 1.35 } },
      { text: '台风封航预警，航油柴油行情走高', priceMul: { fuel: 1.25 } },
      { text: '生鲜集市开张，冷链生鲜售价 +30%', priceMul: { cold: 1.3 } },
      { text: '大客户签下跨海急件，国际专递溢价 +35%', priceMul: { intl: 1.35 } },
      { text: '邮政补贴到账 +¥180', cash: 180 },
      { text: '分拣机通宵运转，全员疲劳 +18', fatigue: 18 }
    ],
    achievements: [
      { key: 'first', name: '第一封信', ico: '📮', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'served', name: '驿路畅通', ico: '🧾', desc: '累计交付 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '全链通达', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '邮员满编', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '信赖邮局', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'landmark', name: '群岛枢纽', ico: '🏅', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '跨海速递', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
