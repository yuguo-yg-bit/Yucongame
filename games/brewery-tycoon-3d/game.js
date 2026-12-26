(function () {
  'use strict';
  /* 啤酒工坊大亨 3D —— 真 WebGL 第二视角俯视走动深度经营：大麦+啤酒花→麦汁→鲜啤→瓶装/桶陈→精酿大师礼盒 */
  window.__TYCOON = new Tycoon3D({
    id: 'brewery-tycoon-3d',
    title: '啤酒工坊大亨 3D',
    seed: 44101,
    world: {
      mode: 'third', ground: '#32271a', playerColor: '#fbbf24',
      size: 20, start: [0, 16], camDist: 6.4, camHeight: 3.6,
      fogStart: 30, fogEnd: 94
    },
    sim: { days: 12, dayLength: 70, cash: 2600, rent: 175, rep: 50 },
    res: [
      { key: 'barley', name: '大麦', ico: '🌾', base: 8 },
      { key: 'hop', name: '啤酒花', ico: '🌿', base: 11 },
      { key: 'yeast', name: '酵母', ico: '🧪', base: 7 },
      { key: 'bottle', name: '酒瓶', ico: '🍾', base: 6 },
      { key: 'label', name: '酒标', ico: '🏷️', base: 5 },
      { key: 'wort', name: '麦汁', ico: '🍲', base: 0, buy: false },
      { key: 'beer', name: '鲜啤', ico: '🍺', base: 48, sell: true },
      { key: 'bottled', name: '瓶装精酿', ico: '🍾', base: 98, sell: true },
      { key: 'cask', name: '桶陈精酿', ico: '🛢️', base: 152, sell: true },
      { key: 'gift', name: '精酿大师礼盒', ico: '🎁', base: 262, sell: true }
    ],
    startInv: { barley: 10, hop: 6, yeast: 8, bottle: 8, label: 6 },
    stations: [
      { key: 'mash', name: '糖化熬煮', model: 'sink', x: -9, z: -9, color: '#b45309', s: 1.25, solid: true, in: { barley: 2, hop: 1 }, out: { wort: 2 }, cd: 1.9, equip: 'mash', score: 7 },
      { key: 'ferment', name: '发酵灌装', model: 'barrel', x: -2, z: -12, color: '#f59e0b', s: 1.25, solid: true, in: { wort: 1, yeast: 1 }, out: { beer: 2 }, cd: 2.1, equip: 'ferment', score: 10 },
      { key: 'bottling', name: '瓶装线', model: 'machine', x: 5, z: -12, color: '#fbbf24', s: 1.25, solid: true, in: { beer: 1, bottle: 1, label: 1 }, out: { bottled: 2 }, cd: 2.4, equip: 'bottle', score: 13, reqResearch: 'bottleline' },
      { key: 'cask', name: '橡木桶窖', model: 'barrel', x: 11, z: -5, color: '#92400e', s: 1.3, solid: true, in: { beer: 2, yeast: 1 }, out: { cask: 2 }, cd: 2.6, equip: 'cask', score: 16, reqResearch: 'caskroom' },
      { key: 'gift', name: '礼盒总装', model: 'portal', x: 1, z: -15, color: '#fde68a', s: 1.25, solid: true, in: { bottled: 1, cask: 1, label: 1 }, out: { gift: 2 }, cd: 3.0, equip: 'gift', score: 24, reqResearch: 'taproom' }
    ],
    equipList: [
      { key: 'mash', name: '糖化锅', ico: '🍲', cost: 160, max: 4 },
      { key: 'ferment', name: '发酵罐', ico: '🛢️', cost: 185, max: 4 },
      { key: 'bottle', name: '瓶装线', ico: '🍾', cost: 225, max: 4 },
      { key: 'cask', name: '橡木桶窖', ico: '🪵', cost: 265, max: 4 },
      { key: 'gift', name: '礼盒线', ico: '🎁', cost: 310, max: 4 }
    ],
    equipGain: 0.34,
    researchList: [
      { key: 'hoppy', name: '酒花配方', ico: '🌿', cost: 430, desc: '全工序产出 +12%', yield: 0.12 },
      { key: 'bottleline', name: '瓶装生产线', ico: '🍾', cost: 620, desc: '解锁瓶装线，鲜啤售价 ×1.2', req: 'hoppy', price: { beer: 1.2 } },
      { key: 'caskroom', name: '橡木桶窖藏', ico: '🪵', cost: 820, desc: '解锁橡木桶窖，瓶装精酿售价 ×1.25', req: 'bottleline', price: { bottled: 1.25 } },
      { key: 'taproom', name: '品牌酒馆', ico: '🍻', cost: 1040, desc: '解锁礼盒总装，桶陈精酿售价 ×1.3', req: 'caskroom', price: { cask: 1.3 } },
      { key: 'award', name: '国际啤酒金奖', ico: '🏅', cost: 1380, desc: '全工序产出 +22%', req: 'taproom', yield: 0.22 }
    ],
    quota: { base: 260, grow: 66, bonus: 115, boss: 540 },
    maxWorkers: 3, hireCost: 270, workerWage: 44,
    spoilRes: 'gift', hazards: 2, hazardColor: '#f59e0b',
    decorCount: 16, decorModels: ['barrel', 'crate', 'lamp', 'table'],
    decorColors: ['#b45309', '#92400e', '#fbbf24', '#65a30d'],
    bonusModel: 'coin', bonusRes: 'beer',
    phases: [
      { p: 1, day: 1, name: '社区小酒坊' },
      { p: 2, day: 4, name: '精酿工坊' },
      { p: 3, day: 8, name: '城市酒厂', research: 'caskroom', desc: '橡木桶窖藏投产' },
      { p: 4, day: 11, name: '精酿品牌', research: 'award', desc: '国际啤酒金奖' }
    ],
    events: [
      { text: '啤酒节开幕，瓶装精酿售价 +35%', priceMul: { bottled: 1.35 } },
      { text: '农庄丰收补贴到账 +¥180', cash: 180 },
      { text: '酵母批次异常，全员疲劳 +18', fatigue: 18 },
      { text: '酒吧连锁订单，桶陈精酿溢价 +40%', priceMul: { cask: 1.4 } },
      { text: '酒厂参观团消费 +¥120', cash: 120 },
      { text: '发酵罐检修支出 −¥130', cash: -130 }
    ],
    achievements: [
      { key: 'first', name: '第一锅麦汁', ico: '🍲', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '泡沫大师', ico: '🍺', desc: '累计出货 20 单', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '酿造全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '酒厂满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '五星酒厂', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'brand', name: '精酿品牌', ico: '🍻', desc: '进入阶段 4', test: function (s) { return s.phase >= 4; } },
      { key: 'boss', name: '啤酒节大单', ico: '🏆', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
