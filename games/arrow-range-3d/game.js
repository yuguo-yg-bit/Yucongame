/* 神箭营 · 箭术锦标赛：真实弹道 / 风偏重力 / 十关锦标赛 / 弓箭工坊 */
(function () {
  'use strict';
  var ID = 'arrow-range-3d';
  var $ = function (id) { return document.getElementById(id); };
  var ACH_KEY = 'yuconfin_ach_' + ID;
  var W = 900, H = 460, BX = 450, BY = 418, GRAV = 95;

  var LEVELS = [
    { n: '乡试 · 立靶', dist: 18, wind: 0, goal: 35, arrows: 10, types: ['static'], cnt: 2, stars: [35, 55, 75] },
    { n: '乡试 · 双环', dist: 20, wind: 1, goal: 45, arrows: 10, types: ['static'], cnt: 3, stars: [45, 68, 90] },
    { n: '府试 · 风起', dist: 24, wind: 3, goal: 55, arrows: 10, types: ['static', 'moveH'], cnt: 3, stars: [55, 80, 105] },
    { n: '府试 · 横移', dist: 26, wind: 3, goal: 62, arrows: 10, types: ['moveH', 'static'], cnt: 3, stars: [62, 90, 115] },
    { n: '州试 · 起落', dist: 29, wind: 4, goal: 70, arrows: 10, types: ['moveV', 'moveH'], cnt: 3, stars: [70, 100, 128] },
    { n: '州试 · 翻飞', dist: 31, wind: 4, goal: 78, arrows: 10, types: ['spin', 'moveV'], cnt: 4, stars: [78, 110, 138] },
    { n: '围猎 · 连珠', dist: 33, wind: 5, goal: 85, arrows: 12, types: ['chain', 'moveH', 'hostage'], cnt: 4, stars: [85, 118, 148] },
    { n: '围猎 · 避人', dist: 35, wind: 5, goal: 92, arrows: 12, types: ['moveH', 'moveV', 'spin', 'hostage'], cnt: 4, stars: [92, 126, 156] },
    { n: '殿试 · 夜雾', dist: 36, wind: 6, goal: 100, arrows: 12, types: ['chain', 'spin', 'moveV', 'hostage'], cnt: 5, stars: [100, 136, 168] },
    { n: '御前飞射 · 金龙靶', dist: 40, wind: 7, goal: 120, arrows: 14, types: ['boss', 'moveH', 'hostage'], cnt: 4, stars: [120, 158, 195], boss: true }
  ];
  var ARROWS = [
    { k: 'normal', n: '木箭', i: '🏹', d: '常规箭', resist: 0, split: false, slow: false },
    { k: 'wind', n: '破风箭', i: '💨', d: '抗风 70%', resist: .7, split: false, slow: false },
    { k: 'split', n: '连珠箭', i: '✨', d: '命中分裂', resist: 0, split: true, slow: false },
    { k: 'slow', n: '慢心箭', i: '🕊️', d: '飞行减速', resist: .2, split: false, slow: true }
  ];
  var AMAP = {}; ARROWS.forEach(function (a) { AMAP[a.k] = a; });
  var UPGRADES = [
    { k: 'bow', n: '弓身改良', d: '竹弓→角弓→铁胎弓→龙筋弓，箭速与环数加成', max: 3, cost: [95, 185, 310] },
    { k: 'fletch', n: '箭羽精修', d: '每级散布减半、命中更稳', max: 3, cost: [80, 155, 260] },
    { k: 'sight', n: '瞄具刻度', d: 'Lv1 显示落点辅助线，Lv2/3 显示风偏与重力提示', max: 3, cost: [110, 200, 330] },
    { k: 'brace', n: '护腕防抖', d: '每级呼吸抖动 −25%', max: 3, cost: [85, 165, 275] },
    { k: 'quiver', n: '箭袋扩容', d: '每级箭袋上限 +3 支', max: 2, cost: [75, 145] }
  ];
  var RESEARCH = [
    { k: 'wind', n: '风角测术', d: '实时显示精确风偏像素与落点圈', cost: 140 },
    { k: 'combo', n: '连珠指法', d: '连击倍率上限由 1.0 提升至 1.5，特箭补货 +1', cost: 190 }
  ];
  var ACHV = [
    { k: 'first', n: '初鸣十环', d: '射出第一支十环' },
    { k: 'combo5', n: '五连穿云', d: '达成 5 连 ≥7 环' },
    { k: 'wind10', n: '逆风满环', d: '风力 ≥4 时命中十环' },
    { k: 'split3', n: '一箭三雕', d: '连珠箭一次触发 2 次分裂' },
    { k: 'level5', n: '州试入彀', d: '通过第 5 关' },
    { k: 'rich', n: '金库充盈', d: '银两达到 ¥600' },
    { k: 'noHostage', n: '秋毫无犯', d: '第 7~10 关零误射人质' },
    { k: 'allUp', n: '神工淬箭', d: '任意 3 条装备线升至满级' },
    { k: 'zeroMiss', n: '箭无虚发', d: '单关 10 支箭全部 ≥7 环' },
    { k: 'boss', n: '御前金印', d: '射落第 10 关金龙靶' }
  ];

  var S = null, raf = 0, last = 0, toastTimer = 0, aim = { x: 560, y: 220 }, charge = 0, holding = false;
  var arrowsFly = [], particles = [], targets = [], wind = 0, windTimer = 0, tGlobal = 0, uiTick = 0;

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'coin') { YG.tone(880, .09, 'sine', .06); setTimeout(function () { YG.tone(1180, .12, 'sine', .05); }, 60); }
      else if (k === 'shoot') YG.tone(260, .09, 'triangle', .08);
      else if (k === 'ten') { YG.tone(660, .1, 'sine', .08); setTimeout(function () { YG.tone(990, .16, 'sine', .07); }, 70); }
      else YG.click();
    } catch (e) {}
  }
  function toast(msg) {
    var e = $('toast'); e.textContent = msg; e.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { e.classList.remove('show'); }, 1300);
  }
  function comboPop(txt) {
    var e = $('comboPop'); e.textContent = txt; e.classList.add('show');
    clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('show'); }, 1200);
  }
  function log(msg) {
    var e = $('log'); var d = document.createElement('div'); d.innerHTML = msg;
    e.insertBefore(d, e.firstChild); while (e.children.length > 24) e.removeChild(e.lastChild);
  }
  function getAch() { try { return JSON.parse(localStorage.getItem(ACH_KEY) || '{}'); } catch (e) { return {}; } }
  function unlock(k) {
    var a = getAch(); if (a[k]) return;
    var def = null; ACHV.forEach(function (x) { if (x.k === k) def = x; });
    if (!def) return;
    a[k] = 1; try { localStorage.setItem(ACH_KEY, JSON.stringify(a)); } catch (e) {}
    toast('🏅 成就达成：' + def.n); log('🏅 解锁成就 <b>' + def.n + '</b>'); sfx('coin');
  }
  function addScore(v) { S.score = Math.max(0, S.score + v); if (window.YG) YG.best(ID, S.score); }
  function maxArrows() { return 10 + S.up.quiver * 3; }

  function newGame() {
    S = {
      phase: 'idle', lv: 1, cash: 120, score: 0, stars: 0, combo: 0, maxCombo: 0,
      up: { bow: 0, fletch: 0, sight: 0, brace: 0, quiver: 0 }, res: {},
      stock: { normal: 13, wind: 3, split: 2, slow: 2 }, selArrow: 'normal',
      lvPts: 0, arrowsLeft: 0, shotsGood: 0, shotsTotal: 0, hostageHit: 0,
      tenCount: 0, ovMode: 'start', lastTen: false
    };
    $('ovTitle').textContent = '神箭营 · 箭术锦标赛';
    $('ovText').textContent = '按住画面或空格拉弓蓄力，移动准星瞄准；箭会下坠并被风吹偏，须抬高瞄点并逆风留提前量。命中环数累积达标即过关，切勿射中禁射人质靶。十关之后迎战狂风中的御前金龙靶。';
    $('ovStat').innerHTML = '起始银两 ¥120 · 10 关锦标赛 · 10 项成就';
    $('ovAgain').textContent = '入营开赛';
    $('overlay').classList.remove('hidden');
    renderUI();
  }

  function makeTargets(cfg) {
    targets = [];
    var n = cfg.cnt;
    for (var i = 0; i < n; i++) {
      var k = cfg.types[i % cfg.types.length];
      var x = 170 + (i + .5) * (560 / n) + (Math.random() - .5) * 30;
      var y = 130 + (i % 2) * 55 + (Math.random() - .5) * 20;
      targets.push({
        type: k, name: k === 'hostage' ? '人质靶' : k === 'boss' ? '金龙靶' : '箭靶',
        x: x, y: y, bx: x, by: y, r: k === 'boss' ? 52 : 42,
        phase: Math.random() * 6.28, amp: 40 + i * 8, speed: .7 + i * .18,
        alive: true, ring: 1, hits: 0, flash: 0
      });
    }
  }
  function startLevel() {
    var cfg = LEVELS[S.lv - 1];
    S.phase = 'open';
    S.lvPts = 0; S.arrowsLeft = cfg.arrows + S.up.quiver * 3;
    S.shotsGood = 0; S.shotsTotal = 0; S.hostageHit = 0;
    // 保证箭袋够用
    S.stock.normal = Math.max(S.stock.normal, S.arrowsLeft);
    arrowsFly = []; particles = []; charge = 0; holding = false;
    wind = (Math.random() * 2 - 1) * cfg.wind;
    windTimer = 3.5;
    makeTargets(cfg);
    $('overlay').classList.add('hidden');
    log('🏹 第 <b>' + S.lv + '</b> 关 ' + cfg.n + '：目标 ' + cfg.goal + ' 环，箭 ' + S.arrowsLeft + ' 支，风力 ' + wind.toFixed(1));
    renderUI();
  }

  function shoot() {
    if (S.phase !== 'open' || S.arrowsLeft <= 0) return;
    var ar = AMAP[S.selArrow];
    if (S.stock[S.selArrow] <= 0) { toast('该箭种已用尽，按 1 换木箭'); sfx('bad'); return; }
    var pw = Math.max(.25, Math.min(1, charge));
    var sway = Math.sin(tGlobal * 2.6) * (3.6 - S.up.brace * .8 - S.up.sight * .3) * (pw > .92 ? 2.4 : 1);
    var spread = (1 - pw) * 12 + (Math.random() - .5) * (14 / (1 + S.up.fletch * 1.1));
    var tx = aim.x + sway + spread, ty = aim.y + spread * .5;
    var dx = tx - BX, dy = ty - BY, len = Math.hypot(dx, dy) || 1;
    var speed = (380 + S.up.bow * 55) * (.62 + .38 * pw) * (ar.slow ? .66 : 1);
    arrowsFly.push({
      x: BX, y: BY, vx: dx / len * speed, vy: dy / len * speed,
      resist: ar.resist, split: ar.split, life: 3, trail: []
    });
    S.stock[S.selArrow]--; S.arrowsLeft--; S.shotsTotal++;
    charge = 0;
    sfx('shoot');
    if (S.arrowsLeft <= 0 && S.lvPts < LEVELS[S.lv - 1].goal) setTimeout(function () { if (S.phase === 'open') endLevel(false); }, 1200);
    renderUI();
  }

  function hitTarget(t, arrow) {
    var cfg = LEVELS[S.lv - 1];
    if (t.type === 'hostage') {
      S.hostageHit++; S.combo = 0; addScore(-30);
      toast('⚠️ 误射人质靶！−30 分'); log('🚨 误射人质靶，扣 30 分');
      sfx('bad'); burst(t.x, t.y, '#f87171', 18);
      t.flash = .5;
      return;
    }
    var d = Math.hypot(arrow.x - t.x, arrow.y - t.y);
    var ring = Math.max(1, Math.min(10, Math.ceil(10 * (1 - d / t.r))));
    if (ring >= 7) S.combo++; else S.combo = 0;
    S.maxCombo = Math.max(S.maxCombo, S.combo);
    var base = 27 - ring * 2; // 10环=7? 反转：10环最高
    base = 5 + ring * 2; // 10环=25, 9环=23 ... 1环=7
    var mult = 1 + Math.min(S.res.combo ? 1.5 : 1, S.combo * .08);
    var gain = Math.round(base * mult) + S.up.bow * 2;
    S.lvPts += gain; addScore(gain);
    S.shotsGood++;
    t.ring = ring; t.flash = .5;
    if (ring === 10) {
      S.tenCount++;
      if (Math.abs(wind) >= 4) unlock('wind10');
      if (S.tenCount >= 1) unlock('first');
      comboPop('🎯 十环 +' + gain); sfx('ten');
    } else {
      comboPop((ring >= 8 ? '✨ ' : '') + ring + ' 环 +' + gain);
      sfx('good');
    }
    burst(t.x, t.y, ring >= 9 ? '#f4c95d' : '#a3e635', 10 + ring);
    log('🎯 ' + t.name + ' ' + ring + ' 环  +' + gain + (S.combo >= 2 ? '（' + S.combo + ' 连）' : ''));
    if (S.combo >= 5) unlock('combo5');
    if (S.lvPts >= cfg.stars[2] && S.shotsTotal === S.shotsGood && S.shotsTotal >= 10) unlock('zeroMiss');
    if (arrow.split || t.type === 'chain') {
      var splits = 0;
      for (var i = 0; i < targets.length && splits < 2; i++) {
        var o = targets[i];
        if (o === t || !o.alive || o.type === 'hostage') continue;
        var sg = Math.round(11 * mult);
        S.lvPts += sg; addScore(sg); o.ring = 7; o.flash = .4;
        burst(o.x, o.y, '#38bdf8', 10); splits++;
        log('✨ 连珠波及 ' + o.name + '  +' + sg);
      }
      if (splits >= 2) unlock('split3');
    }
    if (t.type === 'boss') { t.hits++; if (t.hits >= 2) t.alive = false; }
    if (S.lvPts >= cfg.goal) setTimeout(function () { if (S.phase === 'open') endLevel(true); }, 500);
  }

  function endLevel(win) {
    S.phase = 'end'; holding = false; charge = 0;
    var cfg = LEVELS[S.lv - 1];
    var stars = win ? (S.lvPts >= cfg.stars[2] ? 3 : S.lvPts >= cfg.stars[1] ? 2 : 1) : 0;
    if (win) {
      S.stars += stars;
      var reward = 45 + S.lv * 28 + stars * 22;
      S.cash += reward; addScore(60 + stars * 40);
      if (S.lv >= 5) unlock('level5');
      if (S.cash >= 600) unlock('rich');
      if (cfg.boss && S.hostageHit === 0) unlock('boss');
      if (S.lv >= 7 && S.hostageHit === 0) unlock('noHostage');
      if (Object.keys(S.up).filter(function (k) { return S.up[k] >= UPGRADES.filter(function (u) { return u.k === k; })[0].max; }).length >= 3) unlock('allUp');
      if (S.lv >= LEVELS.length) {
        S.ovMode = 'win';
        $('ovTitle').textContent = '🏆 御前神箭侯';
        $('ovText').textContent = '金龙靶应弦而落！十关锦标赛全数通关，皇帝亲赐「神箭侯」金印。';
        $('ovStat').innerHTML = statLine() + '<br>累计星级 ' + S.stars + '/30 · 成就 ' + Object.keys(getAch()).length + '/' + ACHV.length;
        $('ovAgain').textContent = '再战锦标赛';
      } else {
        S.ovMode = 'dayend';
        $('ovTitle').textContent = '第 ' + S.lv + ' 关通过 · ' + '★'.repeat(stars) + '☆'.repeat(3 - stars);
        $('ovText').textContent = cfg.n + ' 达标！获奖金 ¥' + reward + '。可去弓箭工坊升级装备、补充特箭，再赴下一关。';
        $('ovStat').innerHTML = statLine();
        $('ovAgain').textContent = '进入第 ' + (S.lv + 1) + ' 关';
      }
      sfx('good');
    } else {
      S.ovMode = 'fail';
      $('ovTitle').textContent = '本关未达标';
      $('ovText').textContent = '箭袋耗尽，环数 ' + S.lvPts + '/' + cfg.goal + '。装备与银两保留，可重试本关（补箭 ¥15）或重开锦标赛。';
      $('ovStat').innerHTML = statLine();
      $('ovAgain').textContent = '重试第 ' + S.lv + ' 关';
      sfx('bad');
    }
    $('overlay').classList.remove('hidden');
    renderUI();
  }
  function statLine() {
    return '本关环数 ' + S.lvPts + ' · 命中 ' + S.shotsGood + '/' + S.shotsTotal +
      ' · 十环 ' + S.tenCount + ' · 最高连击 ' + S.maxCombo + ' · 误射人质 ' + S.hostageHit +
      '<br>银两 ¥' + Math.round(S.cash) + ' · 得分 ' + S.score + ' · 累计星级 ' + S.stars;
  }

  function burst(x, y, c, n) {
    for (var i = 0; i < n; i++) particles.push({
      x: x, y: y, vx: (Math.random() - .5) * 220, vy: (Math.random() - .5) * 220,
      life: .4 + Math.random() * .4, c: c, r: 2 + Math.random() * 3
    });
  }

  function update(dt) {
    tGlobal += dt;
    if (S.phase === 'open') {
      if (holding) charge = Math.min(1, charge + dt * .92);
      windTimer -= dt;
      var cfg = LEVELS[S.lv - 1];
      if (windTimer <= 0) {
        wind = (Math.random() * 2 - 1) * cfg.wind;
        windTimer = 4 + Math.random() * 3;
      }
      targets.forEach(function (t) {
        if (!t.alive || t.type === 'static') return;
        t.phase += dt * t.speed;
        if (t.type === 'moveH' || t.type === 'boss') t.x = t.bx + Math.sin(t.phase) * t.amp;
        else if (t.type === 'moveV') t.y = t.by + Math.cos(t.phase) * t.amp * .7;
        else if (t.type === 'spin') t.r = 42 * (.58 + .42 * Math.abs(Math.cos(t.phase)));
        t.y = Math.max(90, Math.min(320, t.y));
      });
      for (var a = arrowsFly.length - 1; a >= 0; a--) {
        var ar = arrowsFly[a];
        ar.trail.push([ar.x, ar.y]); if (ar.trail.length > 8) ar.trail.shift();
        ar.vy += GRAV * dt;
        ar.vx += wind * 14 * (1 - ar.resist) * dt;
        ar.x += ar.vx * dt; ar.y += ar.vy * dt; ar.life -= dt;
        var hit = false;
        for (var i = 0; i < targets.length; i++) {
          var t = targets[i]; if (!t.alive) continue;
          if (Math.hypot(ar.x - t.x, ar.y - t.y) <= t.r) {
            hitTarget(t, ar); hit = true; break;
          }
        }
        if (hit || ar.y > H + 20 || ar.x < -20 || ar.x > W + 20 || ar.life <= 0) arrowsFly.splice(a, 1);
      }
      uiTick += dt;
      if (uiTick > .18) { uiTick = 0; renderLive(); }
    }
    targets.forEach(function (t) { if (t.flash > 0) t.flash = Math.max(0, t.flash - dt); });
    for (var p = particles.length - 1; p >= 0; p--) {
      var q = particles[p]; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 180 * dt; q.life -= dt;
      if (q.life <= 0) particles.splice(p, 1);
    }
  }

  function draw() {
    var g = $('cv').getContext('2d');
    g.clearRect(0, 0, W, H);
    var sky = g.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#0d1d18'); sky.addColorStop(1, '#1d3a2c');
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    // 远山与草地
    g.fillStyle = '#143126';
    g.beginPath(); g.moveTo(0, 340);
    for (var m = 0; m <= 9; m++) g.lineTo(m * 100, 300 + Math.sin(m * 1.4) * 28);
    g.lineTo(W, 340); g.fill();
    g.fillStyle = '#224a32'; g.fillRect(0, 340, W, 120);
    g.fillStyle = 'rgba(163,230,53,.14)'; g.fillRect(0, 340, W, 2);
    // 距离刻度
    g.strokeStyle = 'rgba(163,230,53,.12)'; g.lineWidth = 1;
    for (var d = 1; d <= 4; d++) { var yy = 340 - d * 52; g.beginPath(); g.moveTo(0, yy); g.lineTo(W, yy); g.stroke(); }
    // 风旗
    g.fillStyle = '#6b5a3a'; g.fillRect(42, 240, 4, 100);
    var fx = 44 + wind * 6;
    g.fillStyle = wind >= 0 ? '#38bdf8' : '#f4c95d';
    g.beginPath(); g.moveTo(46, 244); g.lineTo(fx, 252 + Math.sin(tGlobal * 5) * 3); g.lineTo(46, 262); g.fill();
    g.fillStyle = '#8fae9e'; g.font = '12px sans-serif'; g.fillText('风 ' + (wind >= 0 ? '→' : '←') + Math.abs(wind).toFixed(1) + ' 级', 18, 228);
    // 靶子
    targets.forEach(function (t) {
      if (!t.alive) return;
      var isHost = t.type === 'hostage', isBoss = t.type === 'boss';
      var cols = isHost ? ['#7f1d1d', '#f87171', '#fecaca'] :
        isBoss ? ['#f59e0b', '#fde047', '#a3e635', '#f4c95d', '#ef4444'] :
          ['#f4c95d', '#e9f7ef', '#ef4444', '#e9f7ef', '#f4c95d'];
      for (var r = 0; r < 5; r++) {
        var rr = t.r * (1 - r * .18);
        g.fillStyle = cols[r % cols.length];
        g.beginPath(); g.arc(t.x, t.y, rr, 0, 6.3); g.fill();
      }
      g.strokeStyle = t.flash > 0 ? '#fff' : 'rgba(0,0,0,.4)'; g.lineWidth = t.flash > 0 ? 3 : 1;
      g.beginPath(); g.arc(t.x, t.y, t.r, 0, 6.3); g.stroke();
      g.fillStyle = '#0d1d18'; g.font = 'bold 11px sans-serif'; g.textAlign = 'center';
      g.fillText(isHost ? '🙅 禁射' : isBoss ? '🐉 金龙' : (t.type === 'chain' ? '✦ 连珠' : ''), t.x, t.y + 4);
      if (t.ring > 0 && t.flash > 0) {
        g.fillStyle = '#a3e635'; g.font = 'bold 16px sans-serif';
        g.fillText(t.ring + ' 环', t.x, t.y - t.r - 8);
      }
    });
    g.textAlign = 'left';
    // 辅助线（瞄具/风角测术）
    if (S.phase === 'open' && S.up.sight >= 1) {
      var pw = Math.max(.25, Math.min(1, charge));
      var spd = (380 + S.up.bow * 55) * (.62 + .38 * pw);
      var dx = aim.x - BX, dy = aim.y - BY, len = Math.hypot(dx, dy) || 1;
      var flight = Math.abs(dy) / Math.max(1, Math.abs(dy / len * spd));
      var drop = .5 * GRAV * flight * flight;
      var drift = wind * 14 * (1 - AMAP[S.selArrow].resist) * flight * flight * .5;
      var gx = aim.x + drift, gy = aim.y + drop;
      g.setLineDash([5, 5]); g.strokeStyle = 'rgba(163,230,53,.45)'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(aim.x, aim.y); g.lineTo(gx, gy); g.stroke();
      g.setLineDash([]);
      g.strokeStyle = 'rgba(244,201,93,.7)'; g.beginPath(); g.arc(gx, gy, 7, 0, 6.3); g.stroke();
      if (S.res.wind || S.up.sight >= 2) {
        g.fillStyle = '#f4c95d'; g.font = '11px sans-serif';
        g.fillText('下坠 ' + Math.round(drop) + 'px · 风偏 ' + Math.round(drift) + 'px', gx + 10, gy - 8);
      }
    }
    // 飞箭
    arrowsFly.forEach(function (ar) {
      g.strokeStyle = 'rgba(163,230,53,.5)'; g.lineWidth = 2;
      g.beginPath(); ar.trail.forEach(function (p, i) { if (i === 0) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]); });
      g.lineTo(ar.x, ar.y); g.stroke();
      var ang = Math.atan2(ar.vy, ar.vx);
      g.save(); g.translate(ar.x, ar.y); g.rotate(ang);
      g.strokeStyle = '#f4c95d'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(-18, 0); g.lineTo(4, 0); g.stroke();
      g.fillStyle = '#e9f7ef'; g.beginPath(); g.moveTo(8, 0); g.lineTo(1, -3); g.lineTo(1, 3); g.fill();
      g.restore();
    });
    // 弓与蓄力条
    g.strokeStyle = '#f4c95d'; g.lineWidth = 5;
    g.beginPath(); g.arc(BX - 12, BY, 34, -1.2, 1.2); g.stroke();
    g.strokeStyle = 'rgba(233,247,239,.7)'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(BX - 12 + Math.cos(-1.2) * 34, BY + Math.sin(-1.2) * 34);
    g.lineTo(BX - charge * 26, BY);
    g.lineTo(BX - 12 + Math.cos(1.2) * 34, BY + Math.sin(1.2) * 34); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(BX - 70, H - 24, 140, 8);
    g.fillStyle = charge > .92 ? '#f87171' : '#a3e635'; g.fillRect(BX - 70, H - 24, 140 * charge, 8);
    g.fillStyle = '#8fae9e'; g.font = '11px sans-serif'; g.textAlign = 'center';
    g.fillText('蓄力 ' + Math.round(charge * 100) + '%', BX, H - 30);
    // 准星
    if (S.phase === 'open') {
      var sway = Math.sin(tGlobal * 2.6) * (3.6 - S.up.brace * .8 - S.up.sight * .3) * (charge > .92 ? 2.4 : 1);
      g.strokeStyle = '#a3e635'; g.lineWidth = 1.5;
      g.beginPath(); g.arc(aim.x + sway, aim.y, 11, 0, 6.3); g.stroke();
      g.beginPath(); g.moveTo(aim.x + sway - 17, aim.y); g.lineTo(aim.x + sway - 6, aim.y);
      g.moveTo(aim.x + sway + 6, aim.y); g.lineTo(aim.x + sway + 17, aim.y);
      g.moveTo(aim.x + sway, aim.y - 17); g.lineTo(aim.x + sway, aim.y - 6);
      g.moveTo(aim.x + sway, aim.y + 6); g.lineTo(aim.x + sway, aim.y + 17); g.stroke();
    }
    particles.forEach(function (p) {
      g.globalAlpha = Math.max(0, Math.min(1, p.life));
      g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill();
    });
    g.globalAlpha = 1;
  }

  function renderLive() {
    var cfg = LEVELS[S.lv - 1];
    $('score').textContent = S.score;
    $('best').textContent = YG.best(ID) || '--';
    $('hudline').textContent = '第 ' + S.lv + ' 关 ' + cfg.n + ' · 风 ' + (wind >= 0 ? '→' : '←') + Math.abs(wind).toFixed(1) +
      ' · 环数 ' + S.lvPts + '/' + cfg.goal + ' · 余箭 ' + S.arrowsLeft + ' · 连击 ' + S.combo;
    $('extra').textContent = S.lvPts + '/' + cfg.goal;
    $('levelInfo').innerHTML = '<b>' + cfg.n + '</b><br>距离 ' + cfg.dist + 'm · 风力 ±' + cfg.wind +
      ' · 目标 ' + cfg.goal + ' 环 · 箭 ' + S.arrowsLeft + ' 支<br>三星线：' +
      cfg.stars.join(' / ') + ' 环 · 当前连击 ' + S.combo + '（×' + (1 + Math.min(S.res.combo ? 1.5 : 1, S.combo * .08)).toFixed(2) + '）';
    var ab = $('arrowBar').children;
    ARROWS.forEach(function (a, i) {
      if (ab[i]) ab[i].innerHTML = a.i + ' ' + a.n + '<small>剩 ' + S.stock[a.k] + ' 支 · ' + a.d + '</small>';
    });
  }
  function renderUI() {
    $('score').textContent = S.score; $('cash').textContent = '¥' + Math.round(S.cash);
    $('lv').textContent = S.lv + '/10'; $('best').textContent = YG.best(ID) || '--';
    var ab = $('arrowBar'); ab.innerHTML = '';
    ARROWS.forEach(function (a) {
      var el = document.createElement('div');
      el.className = 'abtn' + (S.selArrow === a.k ? ' on' : '');
      el.innerHTML = a.i + ' ' + a.n + '<small>剩 ' + S.stock[a.k] + ' 支 · ' + a.d + '</small>';
      el.addEventListener('click', function () { S.selArrow = a.k; sfx('click'); renderUI(); });
      ab.appendChild(el);
    });
    var up = $('panelUp'); up.innerHTML = '';
    UPGRADES.forEach(function (u) {
      var lv = S.up[u.k], maxed = lv >= u.max, c = u.cost[lv] || 0;
      var d = document.createElement('div'); d.className = 'item';
      d.innerHTML = '<div><b>' + u.n + '</b> Lv' + lv + '/' + u.max + '<small>' + u.d + '</small></div>';
      var b = document.createElement('button'); b.className = 'mini' + (maxed ? ' gold' : '');
      b.textContent = maxed ? '已满级' : '¥' + c; b.disabled = maxed || S.cash < c;
      b.addEventListener('click', function () {
        if (S.cash < c) return; S.cash -= c; S.up[u.k]++;
        toast('🔧 ' + u.n + ' 升至 Lv' + S.up[u.k]); log('🔧 升级 <b>' + u.n + '</b>'); sfx('coin'); renderUI();
      });
      d.appendChild(b); up.appendChild(d);
    });
    var rp = $('panelRes'); rp.innerHTML = '';
    RESEARCH.forEach(function (r) {
      var done = !!S.res[r.k];
      var d = document.createElement('div'); d.className = 'item';
      d.innerHTML = '<div><b>' + r.n + '</b><small>' + r.d + '</small></div>';
      var b = document.createElement('button'); b.className = 'mini' + (done ? ' gold' : '');
      b.textContent = done ? '已研发' : '¥' + r.cost; b.disabled = done || S.cash < r.cost;
      b.addEventListener('click', function () {
        if (S.cash < r.cost) return; S.cash -= r.cost; S.res[r.k] = 1;
        toast('📜 研发完成：' + r.n); sfx('coin'); renderUI();
      });
      d.appendChild(b); rp.appendChild(d);
    });
    var ac = $('panelAchv'); ac.innerHTML = '<div style="line-height:2">';
    var got = getAch();
    ACHV.forEach(function (a) {
      ac.innerHTML += '<span class="badge' + (got[a.k] ? ' got' : '') + '" title="' + a.d + '">' +
        (got[a.k] ? '🏅 ' : '🔒 ') + a.n + '</span>';
    });
    ac.innerHTML += '</div>';
    renderLive();
  }
  function restock() {
    if (S.cash < 30) { toast('银两不足'); sfx('bad'); return; }
    S.cash -= 30;
    S.stock.normal = maxArrows();
    S.stock.wind = 3 + (S.res.combo ? 1 : 0);
    S.stock.split = 2 + (S.res.combo ? 1 : 0);
    S.stock.slow = 2 + (S.res.combo ? 1 : 0);
    if (S.phase === 'end' && S.ovMode === 'fail') S.arrowsLeft = LEVELS[S.lv - 1].arrows + S.up.quiver * 3;
    toast('🛒 箭袋补满'); sfx('coin'); renderUI();
  }

  function pointer(e, down) {
    var r = $('cv').getBoundingClientRect();
    aim.x = Math.max(60, Math.min(W - 60, (e.clientX - r.left) * W / r.width));
    aim.y = Math.max(60, Math.min(H - 60, (e.clientY - r.top) * H / r.height));
    if (down && S.phase === 'open') holding = true;
    else if (!down && holding) { holding = false; shoot(); }
  }
  $('cv').addEventListener('mousemove', function (e) { pointer(e, false); });
  $('cv').addEventListener('mousedown', function (e) { pointer(e, true); });
  window.addEventListener('mouseup', function (e) { if (holding) pointer(e, false); });
  $('cv').addEventListener('touchstart', function (e) { e.preventDefault(); pointer(e.touches[0], true); }, { passive: false });
  $('cv').addEventListener('touchmove', function (e) { e.preventDefault(); pointer(e.touches[0], false); }, { passive: false });
  $('cv').addEventListener('touchend', function (e) { if (holding) { holding = false; shoot(); } });
  $('buyArrows').addEventListener('click', restock);
  $('newBtn').addEventListener('click', function () { sfx('click'); newGame(); });
  $('soundBtn').addEventListener('click', function () {
    var on = YG.toggleSound(); this.textContent = on ? '🔊 音效开' : '🔇 音效关';
  });
  $('ovAgain').addEventListener('click', function () {
    sfx('click');
    if (S.ovMode === 'start') startLevel();
    else if (S.ovMode === 'dayend') { S.lv++; startLevel(); }
    else if (S.ovMode === 'fail') { if (S.cash >= 15) { S.cash -= 15; S.stock.normal = Math.max(S.stock.normal, 12); } startLevel(); }
    else newGame();
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['up', 'res', 'achv'].forEach(function (k) {
        $('panel' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== b.getAttribute('data-tab'));
      });
    });
  });
  window.addEventListener('keydown', function (e) {
    if (S.phase === 'idle' && e.key === 'Enter') { startLevel(); return; }
    var km = { '1': 'normal', '2': 'wind', '3': 'split', '4': 'slow' };
    if (km[e.key]) { S.selArrow = km[e.key]; sfx('click'); renderUI(); return; }
    if (e.code === 'Space' && S.phase === 'open') {
      e.preventDefault();
      if (!holding) holding = true; else { holding = false; shoot(); }
    }
  });

  function frame(ts) {
    var dt = last ? Math.min(.08, (ts - last) / 1000) : 0;
    last = ts; update(dt); draw();
    raf = requestAnimationFrame(frame);
  }
  newGame();
  raf = requestAnimationFrame(frame);
})();
