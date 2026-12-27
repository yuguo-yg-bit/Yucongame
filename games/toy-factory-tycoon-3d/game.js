(function () {
  'use strict';
  /* 玩具制造大亨 3D · 真 WebGL 第一视角：6 原料 → 木板/彩绘壳/玩偶/拼图 → 机器人 → 典藏礼盒 */
  var T = new Tycoon3D({
    id: 'toy-factory-tycoon-3d',
    title: '玩具制造大亨 3D',
    seed: 64002,
    world: {
      mode: 'first', ground: '#1e2b38', playerColor: '#a3e635',
      size: 20, start: [0, 15], fogStart: 30, fogEnd: 92
    },
    sim: { days: 12, dayLength: 72, cash: 2800, rent: 160, rep: 50 },
    res: [
      { key: 'wood', name: '木料', ico: '🪵', base: 6 },
      { key: 'paint', name: '环保漆', ico: '🎨', base: 5 },
      { key: 'gear', name: '发条齿轮', ico: '⚙️', base: 7 },
      { key: 'fabric', name: '棉布', ico: '🧵', base: 6 },
      { key: 'core', name: '电子机芯', ico: '🔌', base: 9 },
      { key: 'box', name: '礼盒包材', ico: '🎀', base: 12 },
      { key: 'board', name: '木板', ico: '🪚', base: 0, buy: false },
      { key: 'shell', name: '彩绘壳', ico: '🖌️', base: 0, buy: false },
      { key: 'plush', name: '毛绒玩偶', ico: '🧸', base: 62, sell: true },
      { key: 'puzzle', name: '木质拼图', ico: '🧩', base: 46, sell: true },
      { key: 'robot', name: '发条机器人', ico: '🤖', base: 178, sell: true },
      { key: 'gift', name: '典藏礼盒', ico: '🎁', base: 352, sell: true }
    ],
    startInv: { wood: 8, paint: 6, gear: 5, fabric: 6, core: 4, box: 3, board: 2 },
    stations: [
      { key: 'cut', name: '切割机', model: 'machine', x: -11, z: -8, color: '#c0703a', s: 1.25, solid: true, in: { wood: 3 }, out: { board: 4 }, cd: 1.9, equip: 'saw', score: 7 },
      { key: 'puzzle', name: '拼装台', model: 'table', x: -6, z: -13, color: '#f59e0b', s: 1.25, solid: true, in: { board: 2 }, out: { puzzle: 3 }, cd: 2.1, equip: 'laser', score: 10 },
      { key: 'paint', name: '喷漆台', model: 'oven', x: 0, z: -14, color: '#ec4899', s: 1.25, solid: true, in: { board: 2, paint: 2 }, out: { shell: 3 }, cd: 2.2, equip: 'spray', score: 12 },
      { key: 'sew', name: '缝纫台', model: 'counter', x: 6, z: -13, color: '#38bdf8', s: 1.25, solid: true, in: { fabric: 2, paint: 1 }, out: { plush: 2 }, cd: 2.3, equip: 'sew', score: 14 },
      { key: 'assembly', name: '装配台', model: 'cashier', x: 11, z: -7, color: '#a3e635', s: 1.3, solid: true, in: { shell: 2, gear: 2, core: 1 }, out: { robot: 2 }, cd: 2.6, equip: 'arm', score: 20, reqResearch: 'clockwork' },
      { key: 'gift', name: '礼盒总装', model: 'shelf', x: 11, z: 0, color: '#fde047', s: 1.25, solid: true, in: { robot: 1, plush: 1, box: 1 }, out: { gift: 2 }, cd: 3.0, equip: 'pack', score: 30, reqResearch: 'brand' }
    ],
    equipList: [
      { key: 'saw', name: '精密锯', ico: '🪚', cost: 150, max: 4 },
      { key: 'laser', name: '激光拼装台', ico: '🧩', cost: 170, max: 4 },
      { key: 'spray', name: '喷涂线', ico: '🎨', cost: 185, max: 4 },
      { key: 'sew', name: '缝纫线', ico: '🧵', cost: 195, max: 4 },
      { key: 'arm', name: '装配臂', ico: '🤖', cost: 240, max: 4 },
      { key: 'pack', name: '礼盒线', ico: '🎁', cost: 290, max: 4 }
    ],
    equipGain: 0.32,
    researchList: [
      { key: 'plywood', name: '多层胶合板', ico: '🪵', cost: 380, desc: '全工序产出 +10%', yield: 0.10 },
      { key: 'clockwork', name: '发条传动工艺', ico: '⚙️', cost: 560, desc: '解锁装配台，木质拼图售价 ×1.2', req: 'plywood', price: { puzzle: 1.2 } },
      { key: 'plushTech', name: '亲肤填充工艺', ico: '🧵', cost: 760, desc: '毛绒玩偶售价 ×1.35', req: 'clockwork', price: { plush: 1.35 } },
      { key: 'brand', name: '收藏级涂装', ico: '🏅', cost: 980, desc: '解锁礼盒总装，发条机器人售价 ×1.3', req: 'plushTech', price: { robot: 1.3 } },
      { key: 'global', name: '国际玩具认证', ico: '🌍', cost: 1280, desc: '全工序产出 +20%，典藏礼盒售价 ×1.35', req: 'brand', yield: 0.20, price: { gift: 1.35 } }
    ],
    quota: { base: 300, grow: 82, bonus: 130, boss: 640 },
    maxWorkers: 3, hireCost: 280, workerWage: 45,
    spoilRes: 'gift', hazards: 2, hazardColor: '#9aa8b8',
    decorCount: 18, decorModels: ['tree', 'crate', 'lamp', 'sign', 'barrel'],
    decorColors: ['#2f8f5f', '#7a6a4f', '#f4c95d', '#38bdf8'],
    bonusModel: 'gem', bonusRes: 'wood',
    phases: [
      { p: 1, day: 1, name: '家庭玩具作坊' },
      { p: 2, day: 4, name: '社区玩具工坊', research: 'plywood', desc: '胶合板工艺投产' },
      { p: 3, day: 8, name: '潮玩制造厂', research: 'plushTech', desc: '毛绒与发条双线量产' },
      { p: 4, day: 11, name: '国际玩具品牌', research: 'global', desc: '典藏礼盒走向国际' }
    ],
    events: [
      { text: '儿童节备货潮，典藏礼盒售价 +38%', priceMul: { gift: 1.38 } },
      { text: '区里文创补贴到账 +¥180', cash: 180 },
      { text: '连夜赶工，全员疲劳 +18', fatigue: 18 },
      { text: '亲子市集爆单，毛绒玩偶售价 +45%', priceMul: { plush: 1.45 } },
      { text: '电商大促追加订单 +¥140', cash: 140 },
      { text: '喷涂线检修支出 −¥120', cash: -120 }
    ],
    achievements: [
      { key: 'first', name: '第一件玩具', ico: '🧸', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '玩具新星', ico: '🏆', desc: '累计出货 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '工艺全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '车间满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '五星玩具厂', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'combo', name: '流水线大师', ico: '🔥', desc: '连击达到 5', test: function (s) { return (s.bestCombo || 0) >= 5; } },
      { key: 'boss', name: '年度礼盒', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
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
