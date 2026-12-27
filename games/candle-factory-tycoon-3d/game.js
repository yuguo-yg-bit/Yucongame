(function () {
  'use strict';
  /* 蜡烛工厂大亨 3D · 真 WebGL 第二视角：6 原料 → 蜡液/香氛蜡 → 长烛/杯蜡/雕花烛 → 香氛礼盒 */
  var T = new Tycoon3D({
    id: 'candle-factory-tycoon-3d',
    title: '蜡烛工厂大亨 3D',
    seed: 63102,
    world: {
      mode: 'third', ground: '#2b1b33', playerColor: '#f4c95d',
      size: 20, start: [0, 15], camDist: 6.4, camHeight: 3.7,
      fogStart: 30, fogEnd: 92
    },
    sim: { days: 12, dayLength: 72, cash: 2800, rent: 160, rep: 50 },
    res: [
      { key: 'wax', name: '大豆蜡', ico: '🫒', base: 6 },
      { key: 'wick', name: '棉芯', ico: '🧵', base: 4 },
      { key: 'oil', name: '植物精油', ico: '🌸', base: 8 },
      { key: 'jar', name: '玻璃杯', ico: '🫙', base: 6 },
      { key: 'dye', name: '矿物色料', ico: '🎨', base: 5 },
      { key: 'box', name: '礼盒盒纸', ico: '🎀', base: 10 },
      { key: 'melt', name: '蜡液', ico: '🕯️', base: 0, buy: false },
      { key: 'scented', name: '香氛蜡', ico: '🌿', base: 0, buy: false },
      { key: 'taper', name: '手工长烛', ico: '🕯️', base: 42, sell: true },
      { key: 'cup', name: '香薰杯蜡', ico: '🥃', base: 86, sell: true },
      { key: 'art', name: '艺术雕花烛', ico: '🎨', base: 138, sell: true },
      { key: 'gift', name: '香氛礼盒', ico: '🎁', base: 318, sell: true }
    ],
    startInv: { wax: 9, wick: 6, oil: 6, jar: 5, dye: 4, box: 4, melt: 2 },
    stations: [
      { key: 'melt', name: '熔蜡炉', model: 'oven', x: -11, z: -8, color: '#f59e0b', s: 1.25, solid: true, in: { wax: 3 }, out: { melt: 4 }, cd: 1.9, equip: 'furnace', score: 7 },
      { key: 'taper', name: '长烛浇注', model: 'table', x: -6, z: -13, color: '#fbbf24', s: 1.25, solid: true, in: { melt: 2, wick: 1 }, out: { taper: 3 }, cd: 2.0, equip: 'dipper', score: 10 },
      { key: 'scent', name: '调香台', model: 'counter', x: 0, z: -14, color: '#f472b6', s: 1.25, solid: true, in: { melt: 2, oil: 2 }, out: { scented: 3 }, cd: 2.3, equip: 'scent', score: 13 },
      { key: 'cup', name: '杯蜡灌装', model: 'sink', x: 6, z: -13, color: '#c084fc', s: 1.25, solid: true, in: { scented: 2, wick: 2, jar: 1 }, out: { cup: 2 }, cd: 2.4, equip: 'pour', score: 16 },
      { key: 'art', name: '艺术蜡坊', model: 'shelf', x: 11, z: -7, color: '#38bdf8', s: 1.25, solid: true, in: { scented: 1, dye: 1 }, out: { art: 2 }, cd: 2.5, equip: 'art', score: 20, reqResearch: 'artwax' },
      { key: 'gift', name: '礼盒工坊', model: 'cashier', x: 0, z: -3, color: '#fde047', s: 1.25, solid: true, in: { cup: 1, art: 1, box: 1 }, out: { gift: 2 }, cd: 3.0, equip: 'pack', score: 28, reqResearch: 'brand' }
    ],
    equipList: [
      { key: 'furnace', name: '熔蜡炉', ico: '🔥', cost: 150, max: 4 },
      { key: 'dipper', name: '浇注台', ico: '🕯️', cost: 165, max: 4 },
      { key: 'scent', name: '调香台', ico: '🌸', cost: 180, max: 4 },
      { key: 'pour', name: '灌装线', ico: '🫙', cost: 200, max: 4 },
      { key: 'art', name: '艺术蜡坊', ico: '🎨', cost: 240, max: 4 },
      { key: 'pack', name: '礼盒线', ico: '🎁', cost: 285, max: 4 }
    ],
    equipGain: 0.32,
    researchList: [
      { key: 'soy', name: '大豆蜡配方', ico: '🫒', cost: 380, desc: '全工序产出 +10%', yield: 0.10 },
      { key: 'artwax', name: '艺术浇花工艺', ico: '🎨', cost: 560, desc: '解锁艺术蜡坊，手工长烛售价 ×1.2', req: 'soy', price: { taper: 1.2 } },
      { key: 'scentBlend', name: '精油调香', ico: '🌸', cost: 720, desc: '香薰杯蜡售价 ×1.3', req: 'artwax', price: { cup: 1.3 } },
      { key: 'brand', name: '城市香氛品牌', ico: '🏅', cost: 980, desc: '解锁礼盒工坊，艺术雕花烛售价 ×1.3', req: 'scentBlend', price: { art: 1.3 } },
      { key: 'soyOrganic', name: '有机认证', ico: '🌿', cost: 1280, desc: '全工序产出 +20%，香氛礼盒售价 ×1.35', req: 'brand', yield: 0.20, price: { gift: 1.35 } }
    ],
    quota: { base: 290, grow: 80, bonus: 125, boss: 620 },
    maxWorkers: 3, hireCost: 280, workerWage: 45,
    spoilRes: 'gift', hazards: 2, hazardColor: '#f4c95d',
    decorCount: 18, decorModels: ['tree', 'crate', 'lamp', 'barrel', 'sign'],
    decorColors: ['#7c3aed', '#f59e0b', '#f472b6', '#a78bfa'],
    bonusModel: 'star', bonusRes: 'wax',
    phases: [
      { p: 1, day: 1, name: '家庭蜡坊' },
      { p: 2, day: 4, name: '街区香氛铺', research: 'soy', desc: '大豆蜡配方定型' },
      { p: 3, day: 8, name: '艺术蜡烛工作室', research: 'scentBlend', desc: '精油调香投产' },
      { p: 4, day: 11, name: '城市香氛名厂', research: 'soyOrganic', desc: '有机香氛进百货' }
    ],
    events: [
      { text: '情人节订单飞来，香氛礼盒售价 +38%', priceMul: { gift: 1.38 } },
      { text: '市集摊位补贴到账 +¥180', cash: 180 },
      { text: '熬夜赶制情人节订单，全员疲劳 +18', fatigue: 18 },
      { text: '网红直播爆单，香薰杯蜡售价 +45%', priceMul: { cup: 1.45 } },
      { text: '酒店香氛采购追加 +¥140', cash: 140 },
      { text: '熔蜡炉检修支出 −¥120', cash: -120 }
    ],
    achievements: [
      { key: 'first', name: '第一支蜡烛', ico: '🕯️', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '香氛卖家', ico: '🏆', desc: '累计出货 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '工艺全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '工坊满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '五星香氛', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'combo', name: '流水线大师', ico: '🔥', desc: '连击达到 5', test: function (s) { return (s.bestCombo || 0) >= 5; } },
      { key: 'boss', name: '年度香氛礼盒', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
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
