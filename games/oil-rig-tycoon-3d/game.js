(function () {
  'use strict';
  /* 海上钻井平台大亨 3D · 真 WebGL 第二视角：6 类工程物资 → 原油 → 柴油/航煤/润滑油 → 出口成品油 */
  var T = new Tycoon3D({
    id: 'oil-rig-tycoon-3d',
    title: '海上钻井平台大亨 3D',
    seed: 61104,
    world: {
      mode: 'third', ground: '#0e2233', playerColor: '#fbbf24',
      size: 20, start: [0, 15], camDist: 6.6, camHeight: 3.8,
      fogStart: 28, fogEnd: 90
    },
    sim: { days: 12, dayLength: 72, cash: 2800, rent: 170, rep: 50 },
    res: [
      { key: 'steel', name: '耐压钢管', ico: '🛠️', base: 8 },
      { key: 'bit', name: '钻头齿', ico: '⛏️', base: 11 },
      { key: 'chem', name: '炼化药剂', ico: '🧪', base: 7 },
      { key: 'seal', name: '密封件', ico: '🔧', base: 6 },
      { key: 'barrel', name: '储运油桶', ico: '🛢️', base: 9 },
      { key: 'catalyst', name: '催化剂', ico: '⚗️', base: 10 },
      { key: 'crude', name: '原油', ico: '🛢️', base: 0, buy: false },
      { key: 'diesel', name: '船用柴油', ico: '⛽', base: 76, sell: true },
      { key: 'jet', name: '航空煤油', ico: '✈️', base: 154, sell: true },
      { key: 'lube', name: '工业润滑油', ico: '🛢️', base: 238, sell: true },
      { key: 'export', name: '出口成品油', ico: '🚢', base: 468, sell: true }
    ],
    startInv: { steel: 9, bit: 5, chem: 7, seal: 6, barrel: 4, catalyst: 3, crude: 2 },
    stations: [
      { key: 'drill', name: '钻井平台', model: 'machine', x: -11, z: -8, color: '#0ea5e9', s: 1.3, solid: true, in: { steel: 2, bit: 1 }, out: { crude: 4 }, cd: 1.9, equip: 'rig', score: 8 },
      { key: 'pump', name: '增压采油', model: 'sink', x: -6, z: -13, color: '#38bdf8', s: 1.25, solid: true, in: { steel: 1, seal: 2 }, out: { crude: 3 }, cd: 1.8, equip: 'pump', score: 8 },
      { key: 'refine', name: '常压炼化', model: 'oven', x: 0, z: -14, color: '#f59e0b', s: 1.3, solid: true, in: { crude: 2, chem: 1 }, out: { diesel: 3 }, cd: 2.2, equip: 'refinery', score: 12 },
      { key: 'hydro', name: '加氢裂化', model: 'shelf', x: 6, z: -13, color: '#a78bfa', s: 1.3, solid: true, in: { crude: 2, chem: 1, catalyst: 1 }, out: { jet: 2 }, cd: 2.5, equip: 'hydro', score: 18, reqResearch: 'hydrocrack' },
      { key: 'lube', name: '润滑油调配', model: 'counter', x: 11, z: -7, color: '#f472b6', s: 1.3, solid: true, in: { crude: 2, chem: 2 }, out: { lube: 2 }, cd: 2.6, equip: 'lube', score: 22, reqResearch: 'lubeTech' },
      { key: 'fill', name: '灌装码头', model: 'cashier', x: 0, z: -3, color: '#fde047', s: 1.3, solid: true, in: { diesel: 1, jet: 1, barrel: 1 }, out: { export: 2 }, cd: 3.0, equip: 'fill', score: 32, reqResearch: 'exportDeal' }
    ],
    equipList: [
      { key: 'rig', name: '钻井机', ico: '🛠️', cost: 160, max: 4 },
      { key: 'pump', name: '增压泵', ico: '🔧', cost: 170, max: 4 },
      { key: 'refinery', name: '炼化炉', ico: '🔥', cost: 190, max: 4 },
      { key: 'hydro', name: '裂化塔', ico: '⚗️', cost: 230, max: 4 },
      { key: 'lube', name: '调配罐', ico: '🛢️', cost: 260, max: 4 },
      { key: 'fill', name: '灌装线', ico: '🚢', cost: 300, max: 4 }
    ],
    equipGain: 0.32,
    researchList: [
      { key: 'deep', name: '深水钻探', ico: '🛢️', cost: 400, desc: '全工序产出 +10%', yield: 0.10 },
      { key: 'hydrocrack', name: '加氢裂化', ico: '⚗️', cost: 580, desc: '解锁加氢裂化，船用柴油售价 ×1.25', req: 'deep', price: { diesel: 1.25 } },
      { key: 'lubeTech', name: '润滑油精制', ico: '🛠️', cost: 760, desc: '解锁润滑油调配，航空煤油售价 ×1.3', req: 'hydrocrack', price: { jet: 1.3 } },
      { key: 'exportDeal', name: '国际出口船单', ico: '🚢', cost: 1020, desc: '解锁灌装码头，工业润滑油售价 ×1.3', req: 'lubeTech', price: { lube: 1.3 } },
      { key: 'zeroFlare', name: '零火炬认证', ico: '🌍', cost: 1340, desc: '全工序产出 +20%，出口成品油售价 ×1.4', req: 'exportDeal', yield: 0.20, price: { export: 1.4 } }
    ],
    quota: { base: 300, grow: 84, bonus: 130, boss: 660 },
    maxWorkers: 3, hireCost: 280, workerWage: 45,
    spoilRes: 'export', hazards: 2, hazardColor: '#e0a63a',
    decorCount: 18, decorModels: ['barrel', 'crate', 'lamp', 'building', 'sign'],
    decorColors: ['#38bdf8', '#f59e0b', '#94a3b8', '#fbbf24'],
    bonusModel: 'gem', bonusRes: 'steel',
    phases: [
      { p: 1, day: 1, name: '浅海小井' },
      { p: 2, day: 4, name: '海上平台', research: 'deep', desc: '深水钻探扩产' },
      { p: 3, day: 8, name: '炼化一体', research: 'lubeTech', desc: '航煤与润滑油双线' },
      { p: 4, day: 11, name: '国际能源商', research: 'zeroFlare', desc: '出口船单落地' }
    ],
    events: [
      { text: '国际油价上涨，船用柴油售价 +40%', priceMul: { diesel: 1.4 } },
      { text: '航司追加订单，航空煤油售价 +38%', priceMul: { jet: 1.38 } },
      { text: '海上能源补贴到账 +¥180', cash: 180 },
      { text: '台风外围影响，全员疲劳 +18', fatigue: 18 },
      { text: '出口退税到账 +¥140', cash: 140 },
      { text: '平台设备检修支出 −¥130', cash: -130 }
    ],
    achievements: [
      { key: 'first', name: '第一桶油', ico: '🛢️', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '能源出货', ico: '🏆', desc: '累计出货 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 1000', ico: '💰', desc: '单日营收 ≥1000', test: function (s) { return s.maxDayRev >= 1000; } },
      { key: 'tech', name: '工艺全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '平台满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '五星能源商', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'combo', name: '流水线大师', ico: '🔥', desc: '连击达到 5', test: function (s) { return (s.bestCombo || 0) >= 5; } },
      { key: 'boss', name: '零火炬', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });

  /* 流水线连击：6.5 秒内交替操作不同工位，额外 +1 件该工位产出并加分 */
  function addCombo(T) {
    var orig = T._interact.bind(T);
    T._interact = function (g, o) {
      var st = this.st;
      var key = o && o.station && o.station.key;
      var before = st ? st.today.actions : 0;
      orig(g, o);
      if (!st || !o || !o.station || st.today.actions === before) return;
      var now = performance.now();
      if (this._cbKey && this._cbKey !== key && now - this._cbTime < 6500) {
        this._cbCombo = (this._cbCombo || 1) + 1;
        var outK = Object.keys(o.station.out || {})[0];
        if (outK) { st.inv[outK] = (st.inv[outK] || 0) + 1; st.totalProduced++; st.today.produced++; }
        st.combo = this._cbCombo;
        st.bestCombo = Math.max(st.bestCombo || 0, this._cbCombo);
        g.addScore(4 * this._cbCombo);
        g.showMsg('🔥 流水线连击 ×' + this._cbCombo + '　' + this._name(outK) + ' 额外 +1');
        if (window.YG) YG.good();
        this._log('流水线连击 ×' + this._cbCombo + '：' + this._name(outK) + ' 额外 +1');
        this._cbTime = now; this._cbKey = key;
        this._checkAch(); this._refreshPanel();
      } else {
        if (this._cbKey !== key) this._cbCombo = 1;
        this._cbTime = now; this._cbKey = key;
      }
    };
  }
  addCombo(T);
  window.__TYCOON = T;
})();
