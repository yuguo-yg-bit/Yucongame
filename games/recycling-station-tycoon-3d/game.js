(function () {
  'use strict';
  /* 回收站大亨 3D · 真 WebGL 第二视角：6 类回收物 → 纸浆/塑料粒 → 玻璃珠/铝锭/板材 → 零碳礼盒 */
  var T = new Tycoon3D({
    id: 'recycling-station-tycoon-3d',
    title: '回收站大亨 3D',
    seed: 62103,
    world: {
      mode: 'third', ground: '#1b2a22', playerColor: '#4ade80',
      size: 20, start: [0, 15], camDist: 6.4, camHeight: 3.7,
      fogStart: 30, fogEnd: 92
    },
    sim: { days: 12, dayLength: 72, cash: 2600, rent: 155, rep: 50 },
    res: [
      { key: 'paper', name: '废纸箱', ico: '📦', base: 4 },
      { key: 'plasticBottle', name: '废塑料瓶', ico: '🧴', base: 5 },
      { key: 'glassBottle', name: '废玻璃瓶', ico: '🍾', base: 3 },
      { key: 'metal', name: '废金属', ico: '🥫', base: 6 },
      { key: 'appliance', name: '废家电', ico: '🔌', base: 10 },
      { key: 'aux', name: '环保助剂', ico: '🧪', base: 7 },
      { key: 'pulp', name: '再生纸浆', ico: '📄', base: 0, buy: false },
      { key: 'plastic', name: '再生塑料粒', ico: '🧩', base: 0, buy: false },
      { key: 'cullet', name: '玻璃再生珠', ico: '🔮', base: 46, sell: true },
      { key: 'ingot', name: '再生铝锭', ico: '🧱', base: 92, sell: true },
      { key: 'board', name: '环保板材', ico: '🛰️', base: 138, sell: true },
      { key: 'eco', name: '零碳礼盒', ico: '♻️', base: 348, sell: true }
    ],
    startInv: { paper: 9, plasticBottle: 8, glassBottle: 8, metal: 7, appliance: 4, aux: 7, pulp: 2 },
    stations: [
      { key: 'pulp', name: '纸浆线', model: 'sink', x: -11, z: -8, color: '#38bdf8', s: 1.25, solid: true, in: { paper: 3, aux: 1 }, out: { pulp: 4 }, cd: 2.0, equip: 'pulper', score: 7 },
      { key: 'plastic', name: '造粒线', model: 'machine', x: -6, z: -13, color: '#f59e0b', s: 1.25, solid: true, in: { plasticBottle: 2, aux: 1 }, out: { plastic: 3 }, cd: 2.1, equip: 'extruder', score: 9 },
      { key: 'glass', name: '玻璃磨珠', model: 'oven', x: 0, z: -14, color: '#22d3ee', s: 1.25, solid: true, in: { glassBottle: 3 }, out: { cullet: 3 }, cd: 2.0, equip: 'crusher', score: 10 },
      { key: 'metal', name: '金属熔铸', model: 'machine', x: 6, z: -13, color: '#94a3b8', s: 1.25, solid: true, in: { metal: 2, appliance: 1 }, out: { ingot: 2 }, cd: 2.6, equip: 'smelter', score: 14 },
      { key: 'board', name: '板材热压', model: 'shelf', x: 11, z: -7, color: '#84cc16', s: 1.3, solid: true, in: { pulp: 2, plastic: 2 }, out: { board: 2 }, cd: 2.8, equip: 'press', score: 20, reqResearch: 'autosort' },
      { key: 'eco', name: '零碳礼盒', model: 'cashier', x: 0, z: -3, color: '#fde047', s: 1.25, solid: true, in: { board: 1, ingot: 1, cullet: 1 }, out: { eco: 2 }, cd: 3.0, equip: 'eco', score: 30, reqResearch: 'zeroCarbon' }
    ],
    equipList: [
      { key: 'pulper', name: '纸浆线', ico: '📄', cost: 145, max: 4 },
      { key: 'extruder', name: '造粒线', ico: '🧩', cost: 160, max: 4 },
      { key: 'crusher', name: '玻璃磨珠', ico: '🔮', cost: 170, max: 4 },
      { key: 'smelter', name: '熔铸炉', ico: '🧱', cost: 205, max: 4 },
      { key: 'press', name: '热压线', ico: '🛰️', cost: 240, max: 4 },
      { key: 'eco', name: '礼盒线', ico: '♻️', cost: 280, max: 4 }
    ],
    equipGain: 0.32,
    researchList: [
      { key: 'sort', name: '精细分拣', ico: '♻️', cost: 340, desc: '全工序产出 +10%', yield: 0.10 },
      { key: 'autosort', name: '自动分选线', ico: '🏭', cost: 520, desc: '解锁板材热压，玻璃再生珠售价 ×1.25', req: 'sort', price: { cullet: 1.25 } },
      { key: 'smeltTech', name: '低温熔炼', ico: '🔥', cost: 700, desc: '再生铝锭售价 ×1.3', req: 'autosort', price: { ingot: 1.3 } },
      { key: 'zeroCarbon', name: '零碳认证', ico: '🌍', cost: 960, desc: '解锁零碳礼盒，环保板材售价 ×1.3', req: 'smeltTech', price: { board: 1.3 } },
      { key: 'cityMine', name: '城市矿山', ico: '🏙️', cost: 1260, desc: '全工序产出 +20%，零碳礼盒售价 ×1.35', req: 'zeroCarbon', yield: 0.20, price: { eco: 1.35 } }
    ],
    quota: { base: 280, grow: 78, bonus: 120, boss: 600 },
    maxWorkers: 3, hireCost: 280, workerWage: 45,
    spoilRes: 'eco', hazards: 2, hazardColor: '#8aa39b',
    decorCount: 18, decorModels: ['tree', 'bin', 'crate', 'lamp', 'barrel'],
    decorColors: ['#2f8f5f', '#22c55e', '#94a3b8', '#f4c95d'],
    bonusModel: 'coin', bonusRes: 'plasticBottle',
    phases: [
      { p: 1, day: 1, name: '社区回收点' },
      { p: 2, day: 4, name: '分拣中转站', research: 'sort', desc: '精细分拣上线' },
      { p: 3, day: 8, name: '再生材料厂', research: 'smeltTech', desc: '低温熔炼投产' },
      { p: 4, day: 11, name: '循环产业园', research: 'cityMine', desc: '零碳礼盒拿下市政单' }
    ],
    events: [
      { text: '环保督察奖励到账 +¥180', cash: 180 },
      { text: '双十一纸箱潮，环保板材售价 +35%', priceMul: { board: 1.35 } },
      { text: '暴雨分拣停摆，全员疲劳 +18', fatigue: 18 },
      { text: '再生铝行情上涨，再生铝锭售价 +42%', priceMul: { ingot: 1.42 } },
      { text: '社区回收日追加 +¥140', cash: 140 },
      { text: '破碎线检修支出 −¥120', cash: -120 }
    ],
    achievements: [
      { key: 'first', name: '变废为宝', ico: '♻️', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '绿色出货', ico: '🏆', desc: '累计出货 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '工艺全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '园区满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '五星回收站', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'combo', name: '流水线大师', ico: '🔥', desc: '连击达到 5', test: function (s) { return (s.bestCombo || 0) >= 5; } },
      { key: 'boss', name: '城市矿山', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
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
