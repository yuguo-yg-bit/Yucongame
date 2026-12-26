(function () {
  'use strict';
  /* 天文台大亨 3D —— 真 WebGL 第一视角深度经营：镜片+冷却液→观测数据→星图→论文/门票→深空观测项目 */
  window.__TYCOON = new Tycoon3D({
    id: 'observatory-tycoon-3d',
    title: '天文台大亨 3D',
    seed: 88463,
    world: {
      mode: 'first', ground: '#141a30', playerColor: '#c4b5fd',
      size: 20, start: [0, 16], camDist: 6.6, camHeight: 3.6,
      fogStart: 30, fogEnd: 94
    },
    sim: { days: 12, dayLength: 70, cash: 2600, rent: 170, rep: 50 },
    res: [
      { key: 'lens', name: '光学镜片', ico: '🔭', base: 15 },
      { key: 'storage', name: '观测存储卡', ico: '💾', base: 8 },
      { key: 'ink', name: '论文纸墨', ico: '📄', base: 7 },
      { key: 'merch', name: '文创物料', ico: '🎁', base: 10 },
      { key: 'coolant', name: '冷却液', ico: '🧊', base: 6 },
      { key: 'data', name: '观测数据', ico: '📡', base: 0, buy: false },
      { key: 'chart', name: '星图', ico: '🗺️', base: 46, sell: true },
      { key: 'paper', name: '科研论文', ico: '📜', base: 96, sell: true },
      { key: 'ticket', name: '科普门票', ico: '🎟️', base: 56, sell: true },
      { key: 'project', name: '深空观测项目', ico: '🛰️', base: 252, sell: true }
    ],
    startInv: { lens: 6, storage: 8, ink: 10, merch: 6, coolant: 6 },
    stations: [
      { key: 'observe', name: '天文观测', model: 'rocket', x: -9, z: -9, color: '#6366f1', s: 1.3, solid: true, in: { lens: 1, coolant: 1 }, out: { data: 2 }, cd: 1.9, equip: 'scope', score: 7 },
      { key: 'chart', name: '绘制星图', model: 'table', x: -2, z: -12, color: '#8b5cf6', s: 1.25, solid: true, in: { data: 1, storage: 1 }, out: { chart: 2 }, cd: 2.1, equip: 'plot', score: 10 },
      { key: 'paper', name: '论文发表', model: 'shelf', x: 5, z: -12, color: '#2563eb', s: 1.25, solid: true, in: { chart: 1, ink: 2 }, out: { paper: 2 }, cd: 2.4, equip: 'press', score: 13 },
      { key: 'lecture', name: '科普研学', model: 'wheel', x: 11, z: -5, color: '#0ea5e9', s: 1.3, solid: true, in: { chart: 1, merch: 1 }, out: { ticket: 2 }, cd: 2.4, equip: 'planet', score: 15, reqResearch: 'lecture' },
      { key: 'deep', name: '深空观测网', model: 'portal', x: 1, z: -15, color: '#a855f7', s: 1.25, solid: true, in: { paper: 1, ticket: 1, data: 1 }, out: { project: 2 }, cd: 3.0, equip: 'array', score: 24, reqResearch: 'deepnet' }
    ],
    equipList: [
      { key: 'scope', name: '圆顶望远镜', ico: '🔭', cost: 160, max: 4 },
      { key: 'plot', name: '星图处理台', ico: '🗺️', cost: 185, max: 4 },
      { key: 'press', name: '学术出版室', ico: '📚', cost: 225, max: 4 },
      { key: 'planet', name: '球幕研学厅', ico: '🎪', cost: 265, max: 4 },
      { key: 'array', name: '深空接收阵', ico: '📡', cost: 310, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'optics', name: '自适应光学', ico: '✨', cost: 430, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'lecture', name: '科普研学基地', ico: '🎟️', cost: 620, desc: '解锁科普研学，星图售价 ×1.2', req: 'optics', price: { chart: 1.2 } },
      { key: 'spectrum', name: '光谱分析', ico: '🌈', cost: 820, desc: '科研论文售价 ×1.25', req: 'lecture', price: { paper: 1.25 } },
      { key: 'deepnet', name: '深空观测网', ico: '🛰️', cost: 1040, desc: '解锁深空观测网，科普门票售价 ×1.3', req: 'spectrum', price: { ticket: 1.3 } },
      { key: 'award', name: '国际星空奖', ico: '🏅', cost: 1380, desc: '全工序产出 +22%', req: 'deepnet', yield: 0.22 }
    ],
    quota: { base: 260, grow: 66, bonus: 115, boss: 540 },
    maxWorkers: 3, hireCost: 270, workerWage: 44,
    spoilRes: 'project', hazards: 2, hazardColor: '#a5b4fc',
    decorCount: 16, decorModels: ['rock', 'crystal', 'lamp', 'fence'],
    decorColors: ['#6366f1', '#8b5cf6', '#a5b4fc', '#38bdf8'],
    bonusModel: 'star', bonusRes: 'data',
    phases: [
      { p: 1, day: 1, name: '山顶小观测台' },
      { p: 2, day: 4, name: '业余天文社' },
      { p: 3, day: 8, name: '城市天文台', research: 'spectrum', desc: '光谱分析上线' },
      { p: 4, day: 11, name: '天文科普中心', research: 'deepnet', desc: '深空观测网投用' }
    ],
    events: [
      { text: '流星雨夜，科普门票预约 +40%', priceMul: { ticket: 1.4 } },
      { text: '市科协科普基金到账 +¥180', cash: 180 },
      { text: '通宵观测流星，全员疲劳 +18', fatigue: 18 },
      { text: '论文被顶刊收录，科研论文溢价 +45%', priceMul: { paper: 1.45 } },
      { text: '研学团包场追加 +¥120', cash: 120 },
      { text: '望远镜校准支出 −¥130', cash: -130 }
    ],
    achievements: [
      { key: 'first', name: '首批观测', ico: '📡', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '科普达人', ico: '🎟️', desc: '累计出货 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '科研全开', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '团队满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '口碑大师', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'brand', name: '天文科普中心', ico: '🌌', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '国际星空大会', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
