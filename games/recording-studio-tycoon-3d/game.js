(function () {
  'use strict';
  /* 录音棚大亨 3D · 真 WebGL 第一视角：6 类制作资源 → 原始母带 → 单曲/黑胶/MV → 年度纪念碟盒 */
  var T = new Tycoon3D({
    id: 'recording-studio-tycoon-3d',
    title: '录音棚大亨 3D',
    seed: 60105,
    world: {
      mode: 'first', ground: '#1a1626', playerColor: '#c084fc',
      size: 20, start: [0, 15], fogStart: 28, fogEnd: 88
    },
    sim: { days: 12, dayLength: 72, cash: 2800, rent: 160, rep: 50 },
    res: [
      { key: 'mic', name: '电容麦克风', ico: '🎙️', base: 9 },
      { key: 'cable', name: '音频线材', ico: '🔌', base: 5 },
      { key: 'panel', name: '吸音板', ico: '🧱', base: 8 },
      { key: 'pack', name: '编曲素材', ico: '🎼', base: 7 },
      { key: 'tape', name: '母带盘', ico: '💿', base: 10 },
      { key: 'promo', name: '宣传流量', ico: '📣', base: 11 },
      { key: 'demo', name: '原始母带', ico: '🎧', base: 0, buy: false },
      { key: 'single', name: '流媒体单曲', ico: '💽', base: 52, sell: true },
      { key: 'vinyl', name: '黑胶专辑', ico: '💿', base: 132, sell: true },
      { key: 'mv', name: '音乐录影带', ico: '🎬', base: 186, sell: true },
      { key: 'box', name: '年度纪念碟盒', ico: '🏆', base: 428, sell: true }
    ],
    startInv: { mic: 8, cable: 8, panel: 5, pack: 7, tape: 4, promo: 4, demo: 2 },
    stations: [
      { key: 'record', name: '主录音间', model: 'shelf', x: -11, z: -8, color: '#8b5cf6', s: 1.15, solid: true, in: { mic: 1, cable: 2, panel: 1 }, out: { demo: 4 }, cd: 2.1, equip: 'mic', score: 8 },
      { key: 'vocal', name: '人声棚', model: 'counter', x: -6, z: -13, color: '#c084fc', s: 1.15, solid: true, in: { mic: 1, panel: 1 }, out: { demo: 3 }, cd: 2.0, equip: 'vocal', score: 8 },
      { key: 'mix', name: '混音台', model: 'table', x: 0, z: -14, color: '#38bdf8', s: 1.2, solid: true, in: { demo: 2, pack: 1 }, out: { single: 3 }, cd: 2.2, equip: 'mixer', score: 12 },
      { key: 'master', name: '母带室', model: 'machine', x: 6, z: -13, color: '#f59e0b', s: 1.15, solid: true, in: { single: 2, tape: 1 }, out: { vinyl: 2 }, cd: 2.5, equip: 'master', score: 18, reqResearch: 'masterTech' },
      { key: 'vision', name: '视觉棚', model: 'oven', x: 11, z: -7, color: '#f472b6', s: 1.15, solid: true, in: { single: 1, promo: 2 }, out: { mv: 2 }, cd: 2.4, equip: 'vision', score: 20, reqResearch: 'mvTech' },
      { key: 'tour', name: '巡演中心', model: 'cashier', x: 11, z: 0, color: '#fde047', s: 1.2, solid: true, in: { vinyl: 1, mv: 1, promo: 1 }, out: { box: 2 }, cd: 3.0, equip: 'tour', score: 32, reqResearch: 'label' }
    ],
    equipList: [
      { key: 'mic', name: '主录音间', ico: '🎙️', cost: 155, max: 4 },
      { key: 'vocal', name: '人声棚', ico: '🎤', cost: 165, max: 4 },
      { key: 'mixer', name: '混音台', ico: '🎚️', cost: 185, max: 4 },
      { key: 'master', name: '母带室', ico: '💿', cost: 225, max: 4 },
      { key: 'vision', name: '视觉棚', ico: '🎬', cost: 250, max: 4 },
      { key: 'tour', name: '巡演中心', ico: '🏆', cost: 295, max: 4 }
    ],
    equipGain: 0.32,
    researchList: [
      { key: 'soundproof', name: '声学改造', ico: '🎛️', cost: 380, desc: '全工序产出 +10%', yield: 0.10 },
      { key: 'masterTech', name: '母带工艺', ico: '💿', cost: 560, desc: '解锁母带室，流媒体单曲售价 ×1.2', req: 'soundproof', price: { single: 1.2 } },
      { key: 'mvTech', name: '视觉企划', ico: '🎬', cost: 740, desc: '解锁视觉棚，黑胶专辑售价 ×1.3', req: 'masterTech', price: { vinyl: 1.3 } },
      { key: 'label', name: '独立厂牌', ico: '🏅', cost: 1000, desc: '解锁巡演中心，音乐录影带售价 ×1.3', req: 'mvTech', price: { mv: 1.3 } },
      { key: 'grammy', name: '金曲认证', ico: '🏆', cost: 1340, desc: '全工序产出 +20%，年度纪念碟盒售价 ×1.4', req: 'label', yield: 0.20, price: { box: 1.4 } }
    ],
    quota: { base: 290, grow: 80, bonus: 125, boss: 640 },
    maxWorkers: 3, hireCost: 280, workerWage: 45,
    spoilRes: 'box', hazards: 2, hazardColor: '#c4b5fd',
    decorCount: 18, decorModels: ['lamp', 'sign', 'shelf', 'crate', 'barrel'],
    decorColors: ['#8b5cf6', '#c084fc', '#38bdf8', '#f4c95d'],
    bonusModel: 'star', bonusRes: 'demo',
    phases: [
      { p: 1, day: 1, name: '地下练习棚' },
      { p: 2, day: 4, name: '独立录音棚', research: 'soundproof', desc: '声学改造完成' },
      { p: 3, day: 8, name: '唱片企划厂牌', research: 'label', desc: '视觉与发行一体化' },
      { p: 4, day: 11, name: '城市王牌厂牌', research: 'grammy', desc: '金曲认证加冕' }
    ],
    events: [
      { text: '流媒体首页推荐，流媒体单曲售价 +40%', priceMul: { single: 1.4 } },
      { text: '校园巡演爆满，音乐录影带售价 +45%', priceMul: { mv: 1.45 } },
      { text: '版权分成到账 +¥160', cash: 160 },
      { text: '通宵混音赶专辑，全员疲劳 +18', fatigue: 18 },
      { text: '品牌代言签约到账 +¥140', cash: 140 },
      { text: '调音台检修支出 −¥120', cash: -120 }
    ],
    achievements: [
      { key: 'first', name: '第一首母带', ico: '🎧', desc: '累计产出 10 件', test: function (s) { return s.totalProduced >= 10; } },
      { key: 'seller', name: '厂牌新声', ico: '🏆', desc: '累计出货 20 件', test: function (s) { return s.totalSold >= 20; } },
      { key: 'rich', name: '日入 900', ico: '💰', desc: '单日营收 ≥900', test: function (s) { return s.maxDayRev >= 900; } },
      { key: 'tech', name: '工艺全通', ico: '🔬', desc: '完成全部 5 项研发', test: function (s) { return Object.keys(s.research).length >= 5; } },
      { key: 'staff', name: '厂牌满员', ico: '👷', desc: '雇佣 3 名员工', test: function (s) { return s.workers >= 3; } },
      { key: 'fame', name: '五星厂牌', ico: '⭐', desc: '口碑达到 90', test: function (s, g) { return g.rep >= 90; } },
      { key: 'combo', name: '流水线大师', ico: '🔥', desc: '连击达到 5', test: function (s) { return (s.bestCombo || 0) >= 5; } },
      { key: 'boss', name: '金曲大单', ico: '👑', desc: '第 12 天达成终局配额', test: function (s) { return s.day >= 12 && s.today.rev >= s.quota; } }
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
