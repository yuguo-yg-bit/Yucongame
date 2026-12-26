/* 玉国游戏 · 深度 3D 经营引擎 Tycoon3D
 * 在既有 WebGL 可走动世界（m3d.js）之上叠加"真实资源世界"经营系统：
 *   - 数据驱动的生产链（原料→中间品→成品，玩家需走到工位按 E 逐步加工）
 *   - 每日波动的市场价格（确定性随机，可低买高卖，形成取舍）
 *   - 设备升级 / 员工雇佣与工资 / 研发解锁 / 阶段成长
 *   - 每日配额与难度递增 / 随机事件 / 疲劳与事故 / 破产与口碑失败
 *   - 成就墙 / 最佳分上报 YG.best
 * 每款游戏仅在自己的目录提供配置（game.js），互不混写。
 */
(function (global) {
  'use strict';

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hashStr(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function rnd(st, tag) { var x = Math.sin((st.seed + hashStr(tag) * 7 + st.day * 131) * 12.9898) * 43758.5453; return x - Math.floor(x); }

  function Tycoon3D(cfg) {
    this.cfg = cfg;
    this.st = null; this.g = null; this._panelBuilt = false; this._uiAcc = 0;
    var self = this;
    // 索引
    cfg._resMap = {}; cfg.res.forEach(function (r) { cfg._resMap[r.key] = r; });
    cfg._equipMap = {}; cfg.equipList.forEach(function (e) { cfg._equipMap[e.key] = e; });
    cfg._researchMap = {}; cfg.researchList.forEach(function (r) { cfg._researchMap[r.key] = r; });
    var C = {
      id: cfg.id,
      mode: cfg.world.mode || 'third',
      ground: cfg.world.ground || '#173a28',
      playerColor: cfg.world.playerColor || '#a3e635',
      playerModel: 'character',
      size: cfg.world.size || 20,
      start: cfg.world.start || [0, 14],
      startYaw: cfg.world.startYaw || 0,
      speed: cfg.world.speed || 5.2,
      jump: false,
      camDist: cfg.world.camDist || 6.4,
      camHeight: cfg.world.camHeight || 3.6,
      fogStart: cfg.world.fogStart || 30,
      fogEnd: cfg.world.fogEnd || 92,
      sim: { days: cfg.sim.days, dayLength: cfg.sim.dayLength, cash: cfg.sim.cash, rent: 0, rep: cfg.sim.rep },
      build: function (g) { self._build(g); },
      onStart: function (g) { self._onStart(g); },
      onInteract: function (g, o) { self._interact(g, o); },
      onDayEnd: function (g) { self._endDay(g); },
      onNewDay: function (g) { self._newDay(g); },
      onHit: function (g, e) { self._hit(g, e); },
      onPickup: function (g, it) { self._pickup(g, it); },
      update: function (g, dt) { self._update(g, dt); },
      extraText: function (g) { return self._extraText(g); }
    };
    this.C = C;
    this.runner = new global.M3D.Runner(C);
    this._buildPanel();
    this._bindPanel();
    this._refreshPanel();
    global.__TYCOON = this;
  }

  Tycoon3D.prototype._newState = function (g) {
    var cfg = this.cfg, st = {
      day: 1, cash: g.cash, rep: g.rep,
      inv: {}, price: {}, equip: {}, research: {}, ach: {}, cd: {},
      today: { rev: 0, produced: 0, actions: 0, spent: 0, lost: 0 },
      totalProduced: 0, totalSold: 0, maxDayRev: 0,
      quota: 0, fatigue: 0, workers: 0, seed: cfg.seed || 1337,
      log: [], phase: 1, finished: false, event: null, eventPriceMul: {}, eventDemand: {}
    };
    cfg.res.forEach(function (r) { st.inv[r.key] = 0; if (r.sell) st.price[r.key] = r.base; });
    Object.keys(cfg.startInv || {}).forEach(function (k) { st.inv[k] = cfg.startInv[k]; });
    cfg.equipList.forEach(function (e) { st.equip[e.key] = 0; });
    this._setMarket(st);
    this._setQuota(st);
    return st;
  };

  Tycoon3D.prototype._build = function (g) {
    var self = this, cfg = this.cfg;
    this.g = g;
    this.st = this._newState(g);
    var st = this.st, i;
    if (cfg.decor) cfg.decor(g, st, this);
    // 工位（全部建出，未研发的显示锁定）
    cfg.stations.forEach(function (s) {
      var p = g.prop(s.model, s.x, s.z, {
        interact: true, radius: s.radius || 2.8, s: s.s || 1.15,
        color: s.color, name: s.name, solid: !!s.solid, sw: s.sw || 1.4, sd: s.sd || 1.4
      });
      p.stKey = s.key; p.station = s;
    });
    // 装饰
    var seed = 9101; function rr() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    for (i = 0; i < (cfg.decorCount || 16); i++) {
      var x = (rr() * 2 - 1) * (cfg.world.size - 2.5), z = (rr() * 2 - 1) * (cfg.world.size - 2.5);
      if (Math.hypot(x - cfg.world.start[0], z - cfg.world.start[1]) < 4) continue;
      g.prop((cfg.decorModels || ['tree', 'rock', 'lamp'])[i % (cfg.decorModels || ['tree', 'rock', 'lamp']).length], x, z, { s: 0.8 + rr() * 0.5, color: (cfg.decorColors || ['#1f7a43', '#5f6f66', '#f4c95d'])[i % 3] });
    }
    // 事故源（巡逻障碍）
    for (i = 0; i < (cfg.hazards || 0); i++) {
      g.enemy('robot', (rr() * 2 - 1) * 14, (rr() * 2 - 1) * 14, {
        color: cfg.hazardColor || '#b8c8cc', speed: 1.15, r: 0.75, kind: 'patrol',
        bx: clamp((rr() * 2 - 1) * 16, -16, 16), bz: clamp((rr() * 2 - 1) * 16, -16, 16)
      });
    }
    //  Bonus 物资拾取
    for (i = 0; i < 6; i++) {
      var it = g.item(cfg.bonusModel || 'coin', (rr() * 2 - 1) * 13, (rr() * 2 - 1) * 13, { value: 12, color: '#f4c95d' });
      it.res = cfg.bonusRes || null;
    }
    if (this._panelBuilt) this._refreshPanel();
  };

  Tycoon3D.prototype._onStart = function (g) {
    var st = this.st;
    st.log = []; this._log('开业！第 1 天开始，先熟悉工位，去市场采购原料。');
    g.showMsg('欢迎来到 ' + this.cfg.title);
  };

  Tycoon3D.prototype._log = function (t) {
    var st = this.st; if (!st) return;
    st.log.unshift(t); if (st.log.length > 7) st.log.pop();
  };

  Tycoon3D.prototype._setMarket = function (st) {
    var cfg = this.cfg;
    // 研发加成：某些研发提升成品售价
    var priceBonus = {};
    (cfg.researchList || []).forEach(function (rr) {
      if (st.research[rr.key] && rr.price) for (var k in rr.price) priceBonus[k] = (priceBonus[k] || 1) * rr.price[k];
    });
    cfg.res.forEach(function (r) {
      if (!r.sell) return;
      var base = r.base;
      var wave = 0.72 + 0.56 * rnd(st, 'mkt_' + r.key);
      var em = st.eventPriceMul[r.key] || 1;
      st.price[r.key] = Math.max(2, Math.round(base * wave * em * (priceBonus[r.key] || 1)));
    });
  };

  Tycoon3D.prototype._setQuota = function (st) {
    var q = this.cfg.quota;
    st.quota = Math.round(q.base + q.grow * (st.day - 1) + (st.day >= this.cfg.sim.days ? (q.boss || 0) : 0));
  };

  Tycoon3D.prototype._updatePhase = function (st) {
    var cfg = this.cfg, self = this, before = st.phase, p = 1;
    cfg.phases.forEach(function (ph) { if (st.day >= ph.day && (!ph.research || st.research[ph.research])) p = Math.max(p, ph.p); });
    st.phase = p;
    if (p !== before) {
      var ph = cfg.phases.filter(function (x) { return x.p === p; })[0];
      if (ph) { self._log('★ 进入阶段 ' + p + '：' + ph.name); self.g.showMsg('★ ' + ph.name + (ph.desc ? ' · ' + ph.desc : '')); if (window.YG) YG.good(); }
    }
  };

  Tycoon3D.prototype._interact = function (g, o) {
    if (!g.running || !o || !o.station) return;
    var st = this.st, cfg = this.cfg, s = o.station, k;
    if (s.reqResearch && !st.research[s.reqResearch]) {
      var rr = cfg._researchMap[s.reqResearch];
      g.showMsg('🔒 需先研发「' + (rr ? rr.name : s.reqResearch) + '」'); if (window.YG) YG.bad(); return;
    }
    if (st.cd[s.key] > 0.06) { g.showMsg('⏳ ' + s.name + ' 冷却中 ' + st.cd[s.key].toFixed(1) + 's'); return; }
    for (k in s.in) {
      if ((st.inv[k] || 0) < s.in[k]) {
        g.showMsg('缺少 ' + this._name(k) + '（需 ' + s.in[k] + '）· 去右侧面板采购'); if (window.YG) YG.bad(); return;
      }
    }
    for (k in s.in) st.inv[k] -= s.in[k];
    var lv = st.equip[s.equip] || 0;
    var rBonus = 0;
    (cfg.researchList || []).forEach(function (rr) { if (st.research[rr.key] && rr.yield) rBonus += rr.yield; });
    var mult = 1 + lv * (cfg.equipGain || 0.35) + rBonus + (st.workers > 0 ? 0.12 * st.workers : 0);
    if (st.fatigue > 70) mult *= 0.7;
    var outTxt = [];
    for (k in s.out) {
      var qty = Math.max(1, Math.round(s.out[k] * mult));
      st.inv[k] = (st.inv[k] || 0) + qty;
      st.today.produced += qty; st.totalProduced += qty; outTxt.push(this._name(k) + '+' + qty);
    }
    st.cd[s.key] = Math.max(0.7, (s.cd || 2.4) - lv * 0.3);
    st.fatigue = clamp(st.fatigue + (st.workers > 0 ? 0.8 : 2.2), 0, 100);
    st.today.actions++;
    g.addScore(Math.round((s.score || 6) + lv * 2));
    g.showMsg(s.name + '：' + outTxt.join('　'));
    if (window.YG) YG.good();
    this._checkAch(); this._refreshPanel();
  };

  Tycoon3D.prototype._pickup = function (g, it) {
    var st = this.st; if (!st) return;
    if (it.res && st.inv[it.res] != null) { st.inv[it.res]++; this._log('拾得物资：' + this._name(it.res)); }
    g.showMsg('拾得 +¥' + it.value);
    g.addScore(4);
  };

  Tycoon3D.prototype._hit = function (g, e) {
    var st = this.st, cfg = this.cfg; if (!st || st.finished) return;
    // 事故：损失随机成品 + 疲劳上升 + 口碑下降
    var lossKey = cfg.spoilRes;
    var lost = 0;
    if (lossKey && st.inv[lossKey] > 0) { var n = Math.min(st.inv[lossKey], 1 + (rnd(st, 'hit' + st.today.actions) > .6 ? 1 : 0)); st.inv[lossKey] -= n; lost = n; }
    st.today.lost += lost; st.fatigue = clamp(st.fatigue + 12, 0, 100);
    g.rep = clamp(g.rep - 1, 0, 100); st.rep = g.rep;
    g.addScore(-6);
    g.showMsg('⚠ 事故！' + (lost ? this._name(lossKey) + '-' + lost : '工期延误') + ' 口碑-1');
    if (window.YG) YG.bad();
  };

  Tycoon3D.prototype._update = function (g, dt) {
    var st = this.st; if (!st || st.finished) return;
    for (var k in st.cd) if (st.cd[k] > 0) st.cd[k] = Math.max(0, st.cd[k] - dt);
    this._uiAcc += dt;
    if (this._uiAcc > 0.3) { this._uiAcc = 0; this._refreshPanel(); }
  };

  Tycoon3D.prototype._extraText = function (g) {
    var st = this.st; if (!st) return '';
    return '第' + st.day + '/' + this.cfg.sim.days + '天 · 阶段' + st.phase + ' · 今日营收 ¥' + st.today.rev + '/¥' + st.quota;
  };

  Tycoon3D.prototype._rollEvent = function (st) {
    var cfg = this.cfg; if (!cfg.events || !cfg.events.length) return;
    st.eventPriceMul = {}; st.eventDemand = {};
    var idx = Math.floor(rnd(st, 'ev' + st.day) * cfg.events.length) % cfg.events.length;
    var ev = cfg.events[idx]; st.event = ev;
    if (ev.priceMul) for (var k in ev.priceMul) st.eventPriceMul[k] = ev.priceMul[k];
    if (ev.cash) { this.g.cash = Math.max(0, this.g.cash + ev.cash); st.cash = this.g.cash; if (ev.cash > 0) st.today.rev += ev.cash; }
    if (ev.fatigue) st.fatigue = clamp(st.fatigue + ev.fatigue, 0, 100);
    this._setMarket(st);
    return ev;
  };

  Tycoon3D.prototype._endDay = function (g) {
    var st = this.st, cfg = this.cfg; if (!st || st.finished) return;
    var wage = st.workers * cfg.workerWage;
    g.cash -= wage; st.today.spent += wage;
    g.cash -= (cfg.sim.rent || 0); st.today.spent += (cfg.sim.rent || 0);
    if (st.today.rev >= st.quota) {
      g.rep = clamp(g.rep + 6, 0, 100);
      var bonus = Math.round(cfg.quota.bonus * (1 + st.day * 0.08));
      g.cash += bonus; st.today.rev += bonus; g.addScore(25);
      g.showMsg('✅ 达成配额！+¥' + bonus + ' 口碑+6'); if (window.YG) YG.good();
      this._log('第' + st.day + '天：配额达成，奖励 ¥' + bonus);
    } else {
      g.rep = clamp(g.rep - 8, 0, 100); g.addScore(-12);
      g.showMsg('⚠ 未达配额（¥' + st.today.rev + '/¥' + st.quota + '）口碑-8'); if (window.YG) YG.bad();
      this._log('第' + st.day + '天：未达配额，口碑-8');
    }
    st.cash = g.cash; st.rep = g.rep;
    st.maxDayRev = Math.max(st.maxDayRev, st.today.rev);
    this._checkAch();
    g.updateHUD && g.updateHUD();
    if (g.cash < 0) { st.finished = true; g.end(false, '资金链断裂，第 ' + st.day + ' 天破产！最终得分 ' + g.score); return; }
    if (g.rep <= 0) { st.finished = true; g.end(false, '口碑尽失，合作方纷纷解约。最终得分 ' + g.score); return; }
    // 注意：M3D.Runner 会在 onDayEnd 后自行处理 day++ 与最终结算
  };

  Tycoon3D.prototype._newDay = function (g) {
    var st = this.st; if (!st || st.finished) return;
    st.day = g.day; st.cash = g.cash; st.rep = g.rep;
    st.today = { rev: 0, produced: 0, actions: 0, spent: 0, lost: 0 };
    st.fatigue = clamp(st.fatigue - 18, 0, 100);
    this._setQuota(st);
    var ev = this._rollEvent(st);
    if (ev) { this._log('事件：' + ev.text); g.showMsg('📢 ' + ev.text); }
    this._updatePhase(st);
    this._checkAch(); this._refreshPanel();
  };

  Tycoon3D.prototype._name = function (k) { var r = this.cfg._resMap[k]; return r ? (r.ico || '') + r.name : k; };

  Tycoon3D.prototype._checkAch = function () {
    var st = this.st, cfg = this.cfg, g = this.g, self = this;
    cfg.achievements.forEach(function (a) {
      if (st.ach[a.key]) return;
      if (a.test(st, g)) { st.ach[a.key] = true; g.addScore(40); g.showMsg('🏆 成就：' + a.name); if (window.YG) YG.good(); self._log('🏆 解锁成就「' + a.name + '」'); }
    });
  };

  Tycoon3D.prototype._do = function (action, key) {
    var g = this.g, st = this.st, cfg = this.cfg;
    if (!st || st.finished || !g.running) return;
    var r, cost, lv, e, rr, q;
    if (action === 'buy') {
      r = cfg._resMap[key]; if (!r) return;
      cost = Math.round(r.base * 1.15);
      if (g.cash < cost) { g.showMsg('现金不足（需 ¥' + cost + '）'); if (window.YG) YG.bad(); return; }
      g.cash -= cost; st.today.spent += cost; st.inv[key] = (st.inv[key] || 0) + 1;
      g.showMsg('采购 ' + r.name + ' −¥' + cost); if (window.YG) YG.click();
    } else if (action === 'sell') {
      r = cfg._resMap[key]; if (!r || !r.sell) return;
      if ((st.inv[key] || 0) < 1) { g.showMsg('暂无可出售的 ' + r.name); return; }
      var p = st.price[key] || r.base;
      st.inv[key]--; g.cash += p; st.today.rev += p; st.totalSold++; g.addScore(Math.max(2, Math.round(p / 4)));
      g.showMsg('出售 ' + r.name + ' +¥' + p); if (window.YG) YG.good();
    } else if (action === 'sellall') {
      var total = 0, cnt = 0;
      cfg.res.forEach(function (x) { if (!x.sell) return; var n = st.inv[x.key] || 0; if (n > 0) { var pr = st.price[x.key] || x.base; total += n * pr; cnt += n; st.inv[x.key] = 0; } });
      if (!cnt) { g.showMsg('暂无成品可售'); return; }
      g.cash += total; st.today.rev += total; st.totalSold += cnt; g.addScore(Math.max(4, Math.round(total / 6)));
      g.showMsg('出货 ' + cnt + ' 件，收入 +¥' + total); if (window.YG) YG.good();
    } else if (action === 'upgrade') {
      e = cfg._equipMap[key]; if (!e) return; lv = st.equip[key] || 0;
      if (lv >= e.max) { g.showMsg(e.name + ' 已满级'); return; }
      cost = Math.round(e.cost * Math.pow(1.75, lv));
      if (g.cash < cost) { g.showMsg('现金不足（需 ¥' + cost + '）'); if (window.YG) YG.bad(); return; }
      g.cash -= cost; st.today.spent += cost; st.equip[key] = lv + 1; g.addScore(20);
      g.showMsg('升级 ' + e.name + ' → Lv' + (lv + 1)); if (window.YG) YG.good();
      this._log('设备升级：' + e.name + ' Lv' + (lv + 1));
    } else if (action === 'research') {
      rr = cfg._researchMap[key]; if (!rr || st.research[key]) return;
      if (rr.req && !st.research[rr.req]) { g.showMsg('需先完成前置研发'); if (window.YG) YG.bad(); return; }
      if (g.cash < rr.cost) { g.showMsg('现金不足（需 ¥' + rr.cost + '）'); if (window.YG) YG.bad(); return; }
      g.cash -= rr.cost; st.today.spent += rr.cost; st.research[key] = true; g.addScore(30);
      g.showMsg('🔬 研发完成：' + rr.name); if (window.YG) YG.good();
      this._log('研发：' + rr.name);
      this._updatePhase(st);
    } else if (action === 'hire') {
      if (st.workers >= cfg.maxWorkers) { g.showMsg('员工已满员'); return; }
      cost = Math.round(cfg.hireCost * (st.workers + 1));
      if (g.cash < cost) { g.showMsg('现金不足（需 ¥' + cost + '）'); if (window.YG) YG.bad(); return; }
      g.cash -= cost; st.workers++; g.addScore(15);
      g.showMsg('雇佣员工 ' + st.workers + ' 名（日薪 ¥' + cfg.workerWage + '/人）'); if (window.YG) YG.good();
      this._log('雇佣员工，现有 ' + st.workers + ' 名');
    } else if (action === 'endday') {
      g.endDay();
    }
    st.cash = g.cash; st.rep = g.rep;
    this._checkAch(); this._refreshPanel(); g.updateHUD && g.updateHUD();
  };

  /* ---------- 面板 ---------- */
  Tycoon3D.prototype._buildPanel = function () {
    var host = document.getElementById('panel'); if (!host) return;
    var cfg = this.cfg;
    var html = '<style>' +
      '.t3{display:flex;flex-direction:column;gap:9px;font-size:12px}' +
      '.t3 .sec{border:1px solid var(--line);border-radius:11px;padding:9px 10px;background:rgba(255,255,255,.03)}' +
      '.t3 .sec h4{margin:0 0 7px;font-size:12px;color:var(--lime);display:flex;justify-content:space-between;align-items:center}' +
      '.t3 .row{display:flex;justify-content:space-between;align-items:center;gap:6px;margin:4px 0}' +
      '.t3 .nm{color:var(--soft)}.t3 .mu{color:var(--muted);font-size:10px}' +
      '.t3 b{color:var(--text)}.t3 .up{color:#f87171}.t3 .dn{color:#4ade80}' +
      '.t3 button{cursor:pointer;border:1px solid var(--line-strong);border-radius:7px;background:rgba(34,197,94,.12);color:var(--soft);font-size:11px;padding:3px 8px;touch-action:manipulation}' +
      '.t3 button:active{background:rgba(163,230,53,.3)}.t3 button:disabled{opacity:.38;cursor:not-allowed}' +
      '.t3 .mini{padding:2px 7px}.t3 .grid{display:grid;grid-template-columns:1fr 1fr;gap:5px}' +
      '.t3 .qbar{height:8px;border-radius:99px;background:rgba(0,0,0,.35);overflow:hidden;margin-top:4px}' +
      '.t3 .qbar i{display:block;height:100%;background:linear-gradient(90deg,var(--green),var(--lime));transition:width .3s}' +
      '.t3 .ach{display:grid;grid-template-columns:repeat(5,1fr);gap:3px}' +
      '.t3 .ach span{aspect-ratio:1;display:grid;place-items:center;border-radius:6px;border:1px solid var(--line);background:rgba(255,255,255,.03);filter:grayscale(1);opacity:.35;font-size:13px}' +
      '.t3 .ach span.got{filter:none;opacity:1;background:rgba(163,230,53,.15);border-color:var(--line-strong)}' +
      '.t3 .log{max-height:96px;overflow:auto;font-size:10px;color:var(--muted);line-height:1.7;text-align:left}' +
      '.t3 .ev{padding:5px 8px;border-radius:7px;background:rgba(244,201,93,.1);border:1px solid rgba(244,201,93,.35);color:#fde68a;font-size:11px}' +
      '</style><div class="t3">' +
      '<div class="sec"><h4><span>📊 今日目标</span><b id="t3Phase">阶段 1</b></h4><div class="row"><span class="nm">营收配额</span><b id="t3Quota">¥0 / ¥0</b></div><div class="qbar"><i id="t3QBar" style="width:0%"></i></div><div class="row"><span class="mu">口碑</span><b id="t3Rep">50</b><span class="mu">现金</span><b id="t3Cash">¥0</b></div><div class="row"><span class="mu">疲劳</span><b id="t3Fat">0%</b><span class="mu">员工</span><b id="t3Workers">0</b></div><div class="ev" id="t3Event" style="display:none"></div></div>' +
      '<div class="sec"><h4><span>📦 库存</span><span class="mu">生产链：走到工位按 E</span></h4><div id="t3Inv" class="grid"></div></div>' +
      '<div class="sec"><h4><span>💹 市场交易</span><span class="mu">价高卖出 · 价低买入</span></h4><div id="t3Market"></div><div class="row" style="margin-top:6px"><button data-act="sellall" style="flex:1">📤 一键出货全部成品</button><button data-act="endday" style="flex:1">🌙 结束今天 (N)</button></div></div>' +
      '<div class="sec"><h4><span>⚙️ 设备升级</span><span class="mu">提产量 / 减冷却</span></h4><div id="t3Equip"></div></div>' +
      '<div class="sec"><h4><span>🔬 研发</span><span class="mu">解锁新产线</span></h4><div id="t3Research"></div></div>' +
      '<div class="sec"><h4><span>👷 员工</span><span class="mu">提效率 / 日薪成本</span></h4><div class="row"><span class="nm">雇佣一名员工</span><button class="mini" data-act="hire" id="t3Hire">雇用</button></div></div>' +
      '<div class="sec"><h4><span>🏆 成就</span><b id="t3AchN">0/' + cfg.achievements.length + '</b></h4><div class="ach" id="t3Ach"></div></div>' +
      '<div class="sec"><h4><span>📜 经营日志</span></h4><div class="log" id="t3Log"></div></div>' +
      '</div>';
    host.innerHTML = html;
    host.className = (host.className ? host.className + ' ' : '') + 'side-panel';
    this._panelBuilt = true;
  };

  Tycoon3D.prototype._bindPanel = function () {
    var host = document.getElementById('panel'); if (!host) return;
    var self = this;
    host.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-act]'); if (!b) return;
      self._do(b.getAttribute('data-act'), b.getAttribute('data-k'));
    });
  };

  Tycoon3D.prototype._refreshPanel = function () {
    if (!this._panelBuilt) return;
    var st = this.st, cfg = this.cfg, g = this.g; if (!st || !g) return;
    var byId = function (id) { return document.getElementById(id); };
    byId('t3Phase').textContent = '阶段 ' + st.phase + '/' + cfg.phases.length;
    byId('t3Quota').textContent = '¥' + st.today.rev + ' / ¥' + st.quota;
    byId('t3QBar').style.width = clamp(st.today.rev / st.quota * 100, 0, 100) + '%';
    byId('t3Rep').textContent = Math.round(g.rep);
    byId('t3Cash').textContent = '¥' + Math.round(g.cash);
    byId('t3Fat').textContent = Math.round(st.fatigue) + '%';
    byId('t3Workers').textContent = st.workers + '/' + cfg.maxWorkers;
    var evEl = byId('t3Event');
    if (st.event) { evEl.style.display = ''; evEl.textContent = '📢 ' + st.event.text; } else evEl.style.display = 'none';
    var hire = byId('t3Hire'); if (hire) { var hc = Math.round(cfg.hireCost * (st.workers + 1)); hire.textContent = '雇用 ¥' + hc; hire.disabled = st.workers >= cfg.maxWorkers; }
    // 库存
    var invH = '';
    cfg.res.forEach(function (r) {
      var n = st.inv[r.key] || 0; if (n <= 0 && !r.sell) return;
      invH += '<div class="row"><span class="nm">' + (r.ico || '') + ' ' + r.name + '</span><b>' + n + '</b></div>';
    });
    byId('t3Inv').innerHTML = invH || '<div class="mu">空空如也，先采购原料</div>';
    // 市场
    var mkH = '';
    cfg.res.forEach(function (r) {
      if (!r.sell) return;
      var price = st.price[r.key] || r.base, diff = price - r.base;
      var cls = diff > 0 ? 'up' : (diff < 0 ? 'dn' : '');
      var sign = diff > 0 ? '▲' : (diff < 0 ? '▼' : '—');
      mkH += '<div class="row"><span class="nm">' + (r.ico || '') + ' ' + r.name + ' <span class="' + cls + '">' + sign + '¥' + price + '</span></span>' +
        '<span><button class="mini" data-act="sell" data-k="' + r.key + '" ' + ((st.inv[r.key] || 0) > 0 ? '' : 'disabled') + '>卖1</button></span></div>';
    });
    // 采购（原料 = 非 sell 的资源）
    var buyH = '';
    cfg.res.forEach(function (r) { if (!r.sell && r.buy !== false) buyH += '<div class="row"><span class="nm">' + (r.ico || '') + ' ' + r.name + ' <span class="mu">¥' + Math.round(r.base * 1.15) + '</span></span><button class="mini" data-act="buy" data-k="' + r.key + '">买1</button></div>'; });
    byId('t3Market').innerHTML = buyH + mkH;
    // 设备
    var eqH = '';
    cfg.equipList.forEach(function (e) {
      var lv = st.equip[e.key] || 0, full = lv >= e.max;
      var cost = Math.round(e.cost * Math.pow(1.75, lv));
      eqH += '<div class="row"><span class="nm">' + e.ico + ' ' + e.name + ' <span class="mu">Lv' + lv + '/' + e.max + '</span></span>' +
        '<button class="mini" data-act="upgrade" data-k="' + e.key + '" ' + (full ? 'disabled' : '') + '>' + (full ? '满级' : '升 ¥' + cost) + '</button></div>';
    });
    byId('t3Equip').innerHTML = eqH;
    // 研发
    var reH = '';
    cfg.researchList.forEach(function (r) {
      var done = !!st.research[r.key], locked = r.req && !st.research[r.req];
      reH += '<div class="row"><span class="nm">' + r.ico + ' ' + r.name + (locked ? ' <span class="mu">(需前置)</span>' : '') + '</span>' +
        '<button class="mini" data-act="research" data-k="' + r.key + '" ' + (done || locked ? 'disabled' : '') + '>' + (done ? '✓已研发' : '¥' + r.cost) + '</button></div>';
    });
    byId('t3Research').innerHTML = reH;
    // 成就
    var got = 0, achH = '';
    cfg.achievements.forEach(function (a) { var on = !!st.ach[a.key]; if (on) got++; achH += '<span class="' + (on ? 'got' : '') + '" title="' + a.name + ' · ' + a.desc + '">' + a.ico + '</span>'; });
    byId('t3Ach').innerHTML = achH;
    byId('t3AchN').textContent = got + '/' + cfg.achievements.length;
    byId('t3Log').innerHTML = st.log.map(function (l) { return '<div>· ' + l + '</div>'; }).join('');
  };

  global.Tycoon3D = Tycoon3D;
})(window);
