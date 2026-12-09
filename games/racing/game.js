/* 玉国游戏 · 狂飙赛车：车队生涯
 * 12 站拉力赛 / 车辆改装 / 燃油轮胎与进站 / 天气胎型 / BOSS 赤焰 */
(function () {
  'use strict';
  var ID = 'racing';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('raceCanvas'), ctx = cv.getContext('2d');
  var W = 360, H = 560, LANE = W / 3, PY = H - 92;
  var KEY = ID + '_meta';
  var meta = (function () {
    var m = { stage: 1, wallet: 0, stars: {}, upgrades: { engine: 0, tank: 0, grip: 0, turbo: 0, sus: 0 }, ach: {}, bestScore: 0 };
    try { var r = localStorage.getItem('yuconfin_' + KEY); if (r) { var p = JSON.parse(r); m.stage = p.stage || 1; m.wallet = p.wallet || 0; m.stars = p.stars || {}; m.upgrades = p.upgrades || m.upgrades; m.ach = p.ach || {}; m.bestScore = p.bestScore || 0; } } catch (e) {}
    return m;
  })();
  function saveMeta() { try { localStorage.setItem('yuconfin_' + KEY, JSON.stringify(meta)); } catch (e) {} }

  var STAGES = [
    { n: '环城夜跑', theme: 'city', len: 1200, w: '晴空', tip: '干地胎' },
    { n: '港口直道', theme: 'city', len: 1400, w: '晴空', tip: '干地胎' },
    { n: '青石盘山', theme: 'city', len: 1600, w: '小雨', tip: '雨胎' },
    { n: '流沙戈壁', theme: 'sand', len: 1800, w: '沙尘', tip: '越野胎' },
    { n: '盐湖风暴', theme: 'sand', len: 2000, w: '沙尘', tip: '越野胎' },
    { n: '绿洲补给', theme: 'sand', len: 1900, w: '晴空', tip: '干地胎' },
    { n: '雪岭通道', theme: 'snow', len: 2200, w: '霜冻', tip: '越野胎' },
    { n: '冰川隧洞', theme: 'snow', len: 2400, w: '霜冻', tip: '越野胎' },
    { n: '极光高原', theme: 'snow', len: 2500, w: '晴空', tip: '干地胎' },
    { n: '暴雨山道', theme: 'rain', len: 2700, w: '暴雨', tip: '雨胎' },
    { n: '雷鸣峡谷', theme: 'rain', len: 2900, w: '暴雨', tip: '雨胎' },
    { n: '云端决战', theme: 'boss', len: 3200, w: '风暴', tip: '雨胎 / 满改' }
  ];
  var TIRES = [
    { k: 'dry', n: '干地胎', ic: '🔴', speed: 1.08, wet: .55, sand: .85 },
    { k: 'rain', n: '雨胎', ic: '🔵', speed: .96, wet: 1, sand: .85 },
    { k: 'off', n: '越野胎', ic: '🟠', speed: .97, wet: .8, sand: 1.15 }
  ];
  var UPG = [
    { k: 'engine', n: '引擎', ic: '⚙️', max: 5, cost: function (l) { return 300 + l * 220; } },
    { k: 'tank', n: '油箱', ic: '⛽', max: 4, cost: function (l) { return 280 + l * 180; } },
    { k: 'grip', n: '悬挂', ic: '🛞', max: 4, cost: function (l) { return 260 + l * 170; } },
    { k: 'turbo', n: '涡轮', ic: '💨', max: 3, cost: function (l) { return 450 + l * 350; } },
    { k: 'sus', n: '减震', ic: '🔧', max: 3, cost: function (l) { return 350 + l * 260; } }
  ];
  var ACH = [
    { k: 'first', n: '首站完赛', d: '完成第一站' }, { k: 's5', n: '五站金牌', d: '拿到 5 个三星' },
    { k: 'n pit', n: '不进站达人', d: '不进站完成一站' }, { k: 'boss', n: '车神陨落', d: '击败赤焰' },
    { k: 'rich', n: '车库大亨', d: '累计奖金 5000' }, { k: 'all', n: '赛季冠军', d: '完成 12 站' }
  ];
  var COL = ['#f43f5e', '#3b82f6', '#a855f7', '#eab308', '#06b6d4', '#fb923c'];
  var S = null, running = false, raf = 0, last = 0, spawnT = 0, pickT = 0, dash = 0, moveCd = 0, toastT = 0;

  function ach(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; saveMeta();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) toast('🏅 ' + a.n);
  }
  function toast(msg) { $('toast').textContent = msg; $('toast').classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { $('toast').classList.remove('show'); }, 2200); }
  function careerScore() {
    var stars = 0; for (var k in meta.stars) stars += meta.stars[k];
    var a = 0; for (var key in meta.ach) if (meta.ach[key]) a++;
    return Math.round(S.earned + stars * 120 + a * 150);
  }
  function hud() {
    $('score').textContent = Math.floor(S.dist / 10);
    $('speed').textContent = Math.floor(S.speed * 1.8) + ' km/h';
    $('extra').textContent = '⛽' + Math.max(0, Math.round(S.fuel)) + ' 🛞' + Math.max(0, Math.round(S.tire));
    $('best').textContent = YG.best(ID) || '--';
  }
  function stageCfg() { return STAGES[S.stage - 1]; }
  function tireCfg() {
    for (var i = 0; i < TIRES.length; i++) if (TIRES[i].k === S.tireType) return TIRES[i];
    return TIRES[0];
  }
  function baseSpeed() {
    var u = meta.upgrades;
    return (158 + u.engine * 19) * tireCfg().speed * (1 + u.turbo * .05);
  }
  function openGarage() {
    running = false;
    var st = stageCfg();
    $('stageInfo').innerHTML = '第 <b>' + S.stage + '</b>/12 站 · <b>' + st.n + '</b> · ' + st.w +
      '<br>赛程 ' + st.len + 'm　推荐：' + st.tip + '　已获奖金 ¥' + S.earned +
      '<br><small>赛道主题：' + ({ city: '城市柏油', sand: '松软沙地', snow: '湿滑冰面', rain: '暴雨山道', boss: '风暴云端' }[st.theme]) + '</small>';
    $('upList').innerHTML = UPG.map(function (u) {
      var l = meta.upgrades[u.k], c = u.cost(l);
      return '<button data-u="' + u.k + '"' + (l >= u.max ? ' disabled' : '') + '>' + u.ic + ' ' + u.n +
        ' Lv' + l + '/' + u.max + '<small>' + (l >= u.max ? '已满级' : '¥' + c) + '</small></button>';
    }).join('');
    $('tireList').innerHTML = TIRES.map(function (t) {
      return '<button data-t="' + t.k + '"' + (S.tireType === t.k ? ' class="on"' : '') + '>' + t.ic + ' ' + t.n + '</button>';
    }).join('');
    $('map').innerHTML = STAGES.map(function (x, i) {
      var n = i + 1, cls = n < meta.stage ? 'done' : n === meta.stage ? 'now' : '';
      return '<span class="' + cls + '" title="' + x.n + '">' + (meta.stars[n] ? '★' : n) + '</span>';
    }).join('');
    $('garage').classList.remove('hidden');
    $('pitBtn').classList.add('hidden');
    draw(); hud();
  }
  function upgrade(k) {
    var u = UPG.filter(function (x) { return x.k === k; })[0];
    var l = meta.upgrades[k], c = u.cost(l);
    if (l >= u.max) return;
    if (S.earned < c) { toast('奖金不足，需要 ¥' + c); YG.bad(); return; }
    S.earned -= c; meta.wallet = S.earned; meta.upgrades[k]++; saveMeta();
    YG.good(); toast(u.n + ' 升到 Lv' + meta.upgrades[k]); openGarage();
  }
  function showOverlay(title, html, btn, cb, btn2, cb2) {
    $('ovTitle').textContent = title;
    $('ovText').innerHTML = html;
    $('ovAgain').textContent = btn;
    $('ovAgain').onclick = cb;
    var b2 = $('ovBtn2');
    if (btn2) { b2.textContent = btn2; b2.onclick = cb2; b2.classList.remove('hidden'); }
    else b2.classList.add('hidden');
    $('overlay').classList.remove('hidden');
  }
  function startRace() {
    var st = stageCfg();
    S.dist = 0; S.obs = []; S.picks = []; S.lane = 1; S.fuel = 100 + meta.upgrades.tank * 18;
    S.tire = 100; S.pits = 0; S.coins = 0; S.time = 0; S.crash = 0; S.speed = baseSpeed() * .8;
    S.boss = false; S.bossHit = 0;
    spawnT = 700; pickT = 1100; dash = 0; moveCd = 0;
    running = true;
    $('garage').classList.add('hidden');
    $('overlay').classList.add('hidden');
    $('pitBtn').classList.remove('hidden');
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    hud(); toast(st.n + '　发车！');
    YG.good();
  }
  function move(d) {
    if (!running || moveCd > 0) return;
    var n = Math.max(0, Math.min(2, S.lane + d));
    if (n !== S.lane) { S.lane = n; moveCd = grip() < .7 ? .34 : .16; YG.click(); }
  }
  function grip() {
    var g = 1 + meta.upgrades.grip * .16 + meta.upgrades.sus * .1;
    if (S.tire < 30) g *= .55;
    var th = stageCfg().theme;
    if ((th === 'rain' || th === 'boss') && S.tireType !== 'rain') g *= .6;
    if ((th === 'sand' || th === 'snow') && S.tireType !== 'off') g *= .7;
    return Math.min(1.4, g);
  }
  function pit() {
    if (!running || S.pits >= 3) { toast('进站次数已用完'); return; }
    S.pits++; S.fuel = Math.min(100 + meta.upgrades.tank * 18, S.fuel + 60);
    S.tire = Math.min(100, S.tire + 50); S.speed *= .35;
    YG.good(); toast('🛠️ 进站补给！用时 2 秒（剩余 ' + (3 - S.pits) + ' 次）');
  }
  function dnf(reason) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var keep = Math.round(S.dist / 10);
    S.earned += keep; meta.wallet = S.earned; saveMeta();
    var sc = careerScore(); YG.best(ID, sc);
    showOverlay('💥 退赛 · ' + reason, '已跑 ' + Math.floor(S.dist) + 'm，保底奖金 ¥' + keep +
      '<br>改装与已解锁赛段全部保留。<br>赛季累计 ¥' + S.earned, '重跑本站', function () { startRace(); },
      '回到车库', function () { $('overlay').classList.add('hidden'); openGarage(); });
    YG.bad(); hud();
  }
  function finish() {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var st = stageCfg();
    var par = st.len / (baseSpeed() * .92);
    var ratio = par / Math.max(1, S.time);
    var rank = S.stage === 12 && !S.bossHit ? 'B' : ratio >= 1.05 && S.pits <= 1 ? 'S' : ratio >= .92 ? 'A' : ratio >= .78 ? 'B' : 'C';
    var mul = { S: 1.6, A: 1.25, B: 1, C: .7 }[rank];
    var prize = Math.round((300 + S.stage * 45) * mul + S.coins * 5);
    var star = rank === 'S' ? 3 : rank === 'A' ? 2 : rank === 'B' ? 1 : 0;
    if (!meta.stars[S.stage] || meta.stars[S.stage] < star) meta.stars[S.stage] = star;
    S.earned += prize; meta.wallet = S.earned;
    if (S.pits === 0) ach('n pit');
    ach('first');
    if (S.stage === 12 && S.bossHit) ach('boss');
    if (S.earned >= 5000) ach('rich');
    var previous = meta.stage;
    if (S.stage >= meta.stage && meta.stage < 12) meta.stage = Math.min(12, S.stage + 1);
    if (S.stage >= 12) ach('all');
    var sc = careerScore(); if (sc > meta.bestScore) meta.bestScore = sc;
    YG.best(ID, sc); saveMeta();
    var unlocked = meta.stage > previous ? '<br>🔓 解锁第 ' + meta.stage + ' 站：' + STAGES[meta.stage - 1].n : '';
    showOverlay((rank === 'S' ? '🏆' : '🏁') + ' ' + st.n + ' · ' + rank + ' 级',
      '用时 ' + S.time.toFixed(1) + 's　里程 ' + Math.floor(S.dist) + 'm　金币 ' + S.coins +
      '<br>奖金 ¥' + prize + '　进站 ' + S.pits + ' 次' + unlocked +
      (S.stage === 12 ? '<br>' + (S.bossHit ? '👑 你击败了赤焰，成为赛季冠军！' : '赤焰率先冲线，再战一次！') : ''),
      S.stage >= 12 ? '再跑决赛' : '前往下一站', function () {
        $('overlay').classList.add('hidden');
        S.stage = S.stage >= 12 ? 12 : S.stage + 1;
        openGarage();
      }, '重跑本站', function () { $('overlay').classList.add('hidden'); startRace(); });
    YG.good(); hud();
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.04, (ts - last) / 1000 || 0); last = ts;
    if (!running) return;
    var st = stageCfg(), th = st.theme;
    moveCd = Math.max(0, moveCd - dt);
    var target = baseSpeed() * (1 + Math.min(.25, S.dist / st.len * .25));
    S.speed += (target - S.speed) * Math.min(1, dt * 2.4);
    S.dist += S.speed * dt; S.time += dt;
    S.fuel -= (5.5 + S.speed / 90) * dt;
    S.tire -= ((th === 'sand' ? 2.1 : th === 'snow' || th === 'rain' || th === 'boss' ? 1.9 : 1.2) +
      (S.tireType === 'off' ? .2 : 0)) * dt;
    if (S.fuel <= 0) { dnf('燃油耗尽'); return; }
    if (S.tire <= 0) { dnf('轮胎爆胎'); return; }
    spawnT -= dt * 1000; pickT -= dt * 1000;
    if (spawnT <= 0) {
      var lane = YG.randInt(3);
      S.obs.push({ lane: lane, y: -90, kind: 'car', color: COL[YG.randInt(COL.length)] });
      spawnT = Math.max(310, 780 - S.stage * 28 - S.dist / st.len * 160);
    }
    if (pickT <= 0) {
      var kinds = ['fuel', 'wrench', 'coin'];
      S.picks.push({ lane: YG.randInt(3), y: -80, kind: kinds[YG.randInt(3)] });
      pickT = 900 + Math.random() * 900;
    }
    if (S.stage === 12 && S.dist > st.len * .55 && !S.boss) {
      S.boss = true; toast('👑 赤焰出现了！超过他！');
      YG.tone(180, .5, 'sawtooth', .09);
    }
    var i;
    for (i = S.obs.length - 1; i >= 0; i--) {
      var o = S.obs[i]; o.y += S.speed * dt;
      if (o.y > H + 100) { S.obs.splice(i, 1); continue; }
      if (o.lane === S.lane && o.y + 40 > PY - 38 && o.y - 40 < PY + 38) { dnf('撞上前车'); return; }
    }
    for (i = S.picks.length - 1; i >= 0; i--) {
      var p = S.picks[i]; p.y += S.speed * dt;
      if (p.y > H + 80) { S.picks.splice(i, 1); continue; }
      if (p.lane === S.lane && Math.abs(p.y - PY) < 42) {
        if (p.kind === 'fuel') S.fuel = Math.min(100 + meta.upgrades.tank * 18, S.fuel + 22);
        else if (p.kind === 'wrench') S.tire = Math.min(100, S.tire + 30);
        else S.coins++;
        S.picks.splice(i, 1); YG.note(p.kind === 'coin' ? 7 : 4);
      }
    }
    dash = (dash + S.speed * dt * 2.6) % 70;
    if (S.dist >= st.len) {
      if (S.stage === 12) S.bossHit = S.fuel > 0 && S.tire > 0 && S.crash === 0;
      finish(); return;
    }
    hud(); draw();
  }
  function drawCar(x, y, w, h, col, boss) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 8); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.32)'; ctx.fillRect(x - w / 2 + 5, y - h / 2 + 14, w - 10, 11);
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(x - w / 2 + 3, y - h / 2 + 5, 7, 8); ctx.fillRect(x + w / 2 - 10, y - h / 2 + 5, 7, 8);
    if (boss) { ctx.fillStyle = '#fde047'; ctx.fillRect(x - 14, y - 6, 28, 5); }
  }
  function draw() {
    var th = stageCfg() ? stageCfg().theme : 'city';
    ctx.fillStyle = th === 'sand' ? '#3a2b16' : th === 'snow' ? '#13202d' : th === 'rain' || th === 'boss' ? '#101421' : '#0a1510';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = th === 'sand' ? '#5a4425' : th === 'snow' ? '#24384c' : '#18251e';
    ctx.fillRect(LANE * .3, 0, LANE * 2.4, H);
    ctx.strokeStyle = 'rgba(163,230,53,.24)'; ctx.lineWidth = 2;
    for (var x = LANE; x < W; x += LANE) {
      ctx.beginPath();
      for (var y = -70 + dash; y < H; y += 70) { ctx.moveTo(x, y); ctx.lineTo(x, y + 32); }
      ctx.stroke();
    }
    if (th === 'rain' || th === 'boss') {
      ctx.strokeStyle = 'rgba(160,190,255,.25)'; ctx.lineWidth = 1;
      for (var r = 0; r < 26; r++) {
        var rx = (r * 47 + dash * 3) % W, ry = (r * 83 + dash * 8) % H;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 5, ry + 16); ctx.stroke();
      }
    }
    if (th === 'snow') {
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      for (var s = 0; s < 22; s++) { ctx.beginPath(); ctx.arc((s * 61 + dash) % W, (s * 97 + dash * 4) % H, 2, 0, 7); ctx.fill(); }
    }
    if (S && S.obs) S.obs.forEach(function (o) { drawCar((o.lane + .5) * LANE, o.y, 50, 84, o.color); });
    if (S && S.picks) S.picks.forEach(function (p) {
      ctx.fillStyle = p.kind === 'fuel' ? '#f59e0b' : p.kind === 'wrench' ? '#38bdf8' : '#facc15';
      ctx.beginPath(); ctx.arc((p.lane + .5) * LANE, p.y, 15, 0, 7); ctx.fill();
      ctx.fillStyle = '#0a1510'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(p.kind === 'fuel' ? '⛽' : p.kind === 'wrench' ? '🔧' : '¥', (p.lane + .5) * LANE, p.y + 5);
    });
    if (S && S.boss) {
      var by = Math.max(80, PY - 220 + Math.sin(performance.now() / 600) * 30);
      drawCar((S.lane + .5) * LANE + (Math.sin(performance.now() / 900) * 55), by, 54, 88, '#ef4444', true);
    }
    if (S) drawCar((S.lane + .5) * LANE, PY, 46, 78, S.tire < 30 ? '#fb923c' : '#22c55e');
  }
  function resetCareer() {
    meta.stage = 1; meta.wallet = 0; meta.stars = {}; meta.bestScore = 0;
    meta.upgrades = { engine: 0, tank: 0, grip: 0, turbo: 0, sus: 0 }; saveMeta();
  }
  $('upList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-u]'); if (b) upgrade(b.getAttribute('data-u'));
  });
  $('tireList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-t]'); if (!b) return;
    S.tireType = b.getAttribute('data-t'); YG.click(); openGarage();
  });
  $('startBtn').addEventListener('click', startRace);
  $('pitBtn').addEventListener('click', pit);
  $('newBtn').addEventListener('click', function () {
    YG.click(); $('overlay').classList.add('hidden'); resetCareer();
    S = { stage: 1, earned: meta.wallet || 0, tireType: 'dry', dist: 0, speed: 0, fuel: 100, tire: 100 };
    openGarage();
  });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') { move(-1); e.preventDefault(); }
    else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') { move(1); e.preventDefault(); }
    else if (e.key.toLowerCase() === 'p' || e.key === ' ') { pit(); e.preventDefault(); }
  });
  var tx = null;
  cv.addEventListener('pointerdown', function (e) { tx = e.clientX; });
  cv.addEventListener('pointerup', function (e) {
    if (tx === null) return;
    var dx = e.clientX - tx; tx = null;
    var r = cv.getBoundingClientRect();
    if (Math.abs(dx) < 12) dx = e.clientX - r.left - r.width / 2;
    move(dx < 0 ? -1 : 1);
  });
  S = { stage: 1, earned: meta.wallet || 0, tireType: 'dry', dist: 0, speed: 0, fuel: 100, tire: 100 };
  openGarage();
  showOverlay('🏎️ 车队生涯', '12 站拉力锦标赛：赛前改装车辆与选胎，赛中管理燃油与轮胎，必要时进站。' +
    '<br>急弯雨胎更稳，沙地越野胎更快；第 12 站迎战卫冕冠军赤焰。' +
    '<br>退赛保留改装与赛段，奖金可一直累积。', '进入车库', function () { $('overlay').classList.add('hidden'); openGarage(); });
})();
