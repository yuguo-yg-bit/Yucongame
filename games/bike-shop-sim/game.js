(function () {
  'use strict';
  var ID = 'bike-shop-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 800, H = 480, FOV = Math.PI / 2.3, RAYS = 150;
  var score, running, raf, last, bestAtStart, day, cash, rep, dayLeft, servedToday, msg, msgT;
  var px, py, ang, keys = {};
  var jobs, active, pstate, partIdx, tuneOK, retries;
  var ST = { RECV: 1, CHECK: 2, PARTS: 3, ASSEMBLE: 4, TUNE: 5, DELIVER: 6 };
  var BIKES = [{ n:'山地车',ic:'🚵'},{n:'公路车',ic:'🚴'},{n:'折叠车',ic:'🛴'},{n:'童车',ic:'🧒'}];
  var PARTS = ['🔧 链条','🛞 轮胎','🪑 坐垫','⚙️ 齿轮'];
  var STATIONS = [
    { type: ST.RECV, x: 4.5, y: .95, label: '接车台', ic: '📋' },
    { type: ST.CHECK, x: .95, y: 4.5, label: '检修架', ic: '🔍' },
    { type: ST.PARTS, x: 10.95, y: 4.5, label: '配件柜', ic: '📦' },
    { type: ST.ASSEMBLE, x: 6.5, y: 10.95, label: '组装台', ic: '🔩' },
    { type: ST.TUNE, x: 2.5, y: 10.95, label: '调试台', ic: '🎚️' },
    { type: ST.DELIVER, x: 9.5, y: 10.95, label: '交车台', ic: '💰' }
  ];
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + cash;
  }
  function showMsg(t) { msg = t; msgT = 2.6; }
  function wallAt(x, y) {
    if (x < 0 || y < 0 || x >= 12 || y >= 12) return 1;
    if (x === 0 || y === 0 || x === 11 || y === 11) {
      if (y === 0 && (x === 4 || x === 5)) return ST.RECV;
      if (x === 0 && (y === 4 || y === 5)) return ST.CHECK;
      if (x === 11 && (y === 4 || y === 5)) return ST.PARTS;
      if (y === 11 && (x === 6 || x === 7)) return ST.ASSEMBLE;
      if (y === 11 && (x === 2 || x === 3)) return ST.TUNE;
      if (y === 11 && (x === 9 || x === 10)) return ST.DELIVER;
      return 1;
    }
    return 0;
  }
  function blocked(x, y) {
    return wallAt(Math.floor(x - .22), Math.floor(y)) || wallAt(Math.floor(x + .22), Math.floor(y)) ||
      wallAt(Math.floor(x), Math.floor(y - .22)) || wallAt(Math.floor(x), Math.floor(y + .22));
  }
  function spawnJob() {
    var b = BIKES[YG.randInt(BIKES.length)];
    jobs.push({ bike: b, needPart: YG.randInt(PARTS.length), tuneLv: 2 + YG.randInt(2), patience: 72, color: ['#fca5a5','#93c5fd','#fcd34d','#c4b5fd'][YG.randInt(4)] });
  }
  function near() { var best = 1.9, obj = null, d; for (var i = 0; i < STATIONS.length; i++) { d = Math.hypot(px - STATIONS[i].x, py - STATIONS[i].y); if (d < best) { best = d; obj = STATIONS[i]; } } return obj; }
  function acceptJob() {
    if (!jobs.length) { showMsg('暂时没有来车'); YG.bad(); return; }
    active = jobs.shift(); pstate = 'need-check'; retries = 0; tuneOK = false; partIdx = -1;
    score += 6; showMsg('接车：' + active.bike.ic + active.bike.n + '，需换' + PARTS[active.needPart] + '，调试' + active.tuneLv + '级'); YG.good(); hud();
  }
  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('这里没有可操作的工位'); YG.bad(); return; }
    if (n.type === ST.RECV) { acceptJob(); return; }
    if (n.type === ST.CHECK) {
      if (!active || (pstate !== 'need-check' && pstate !== 'checked')) { showMsg('先接车'); YG.bad(); return; }
      pstate = 'checked'; score += 4;
      showMsg('查出问题：需换' + PARTS[active.needPart] + '，去配件柜取件'); YG.good(); hud(); return;
    }
    if (n.type === ST.PARTS) {
      if (!active || (pstate !== 'checked' && pstate !== 'part-got')) { showMsg('先检修'); YG.bad(); return; }
      partIdx = active.needPart; pstate = 'part-got'; showMsg('取到 ' + PARTS[partIdx] + '，去组装台'); YG.click(); hud(); return;
    }
    if (n.type === ST.ASSEMBLE) {
      if (!active) { showMsg('还没有要修的车'); YG.bad(); return; }
      if (pstate !== 'part-got' && pstate !== 'assembled') { showMsg('先检修、取配件'); YG.bad(); return; }
      if (partIdx !== active.needPart) { score = Math.max(0, score - 3); showMsg('配件装错了'); YG.bad(); hud(); return; }
      pstate = 'assembled'; score += 8; showMsg('组装完成，去调试台调校'); YG.good(); hud(); return;
    }
    if (n.type === ST.TUNE) {
      if (!active || pstate !== 'assembled') { showMsg('还没有组装好的车'); YG.bad(); return; }
      tuneOK = Math.random() < .65;
      if (tuneOK) { pstate = 'tuned'; score += 10; showMsg('调试到位，去交车台交车'); YG.good(); }
      else { retries++; score = Math.max(0, score - 2); showMsg('再调一次'); YG.bad(); }
      hud(); return;
    }
    if (n.type === ST.DELIVER) {
      if (!active || pstate !== 'tuned') { showMsg('还没有调好的车'); YG.bad(); return; }
      var fee = 80 + (tuneOK ? 30 : 0) - retries * 6;
      cash += fee; score += 45 + (tuneOK ? 30 : 0) - retries * 4 + (active.patience > 25 ? 15 : 0);
      rep = Math.min(100, rep + (tuneOK ? 2 : 1)); servedToday++;
      showMsg('交车 +¥' + fee + (tuneOK ? ' 调试完美！' : '')); YG.good();
      active = null; pstate = 'none'; retries = 0; hud(); return;
    }
  }
  function move(dt) {
    var f = 0, t = 0;
    if (keys.fwd) f += 1; if (keys.back) f -= 1;
    if (keys.right) t += 1; if (keys.left) t -= 1;
    ang += t * 2.1 * dt;
    var nx = px + Math.cos(ang) * f * 3 * dt, ny = py + Math.sin(ang) * f * 3 * dt;
    if (!blocked(nx, py)) px = nx; if (!blocked(px, ny)) py = ny;
  }
  function update(dt) {
    jobs.forEach(function (o) { o.patience -= dt; });
    jobs = jobs.filter(function (o) {
      if (o.patience <= 0) { rep = Math.max(0, rep - 3); showMsg('客人等不及走了，口碑 −3'); YG.bad(); return false; }
      return true;
    });
    if (active) active.patience -= dt * .35;
    if (active && active.patience <= 0) { active = null; pstate = 'none'; rep = Math.max(0, rep - 3); showMsg('客人把车取走了，口碑 −3'); YG.bad(); }
  }
  function endDay() {
    if (!running) return;
    score += Math.round(rep * .4 + cash * .01 + servedToday * 8); hud();
    if (day >= 30) { finish(); return; }
    day++; cash = Math.max(0, cash - (110 + day * 7)); dayLeft = 62; servedToday = 0;
    jobs = []; active = null; pstate = 'none';
    showMsg('第 ' + day + ' 天：房租已付，继续营业'); hud();
  }
  function finish() {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '经营结束';
    $('ovText').textContent = '30 天经营结束！得分 ' + score + '，资金 ¥' + cash + '，口碑 ' + rep + '。' + (isNew ? ' 刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true;
    day = 1; cash = 2000; rep = 55; dayLeft = 62; servedToday = 0;
    jobs = []; active = null; pstate = 'none'; retries = 0; partIdx = -1;
    px = 6.5; py = 6.5; ang = -Math.PI / 2; keys = {}; msg = ''; msgT = 0; hud();
    spawnJob(); spawnJob(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    move(dt); update(dt); dayLeft -= dt; if (msgT > 0) msgT -= dt;
    if (Math.random() < dt * .5 && jobs.length < 4) spawnJob();
    if (dayLeft <= 0) endDay();
    draw(); raf = requestAnimationFrame(tick);
  }
  function cast(a) {
    var dx = Math.cos(a), dy = Math.sin(a), d = 0;
    for (var s = 0; s < 210; s++) { d += .04; var t = wallAt(Math.floor(px + dx * d), Math.floor(py + dy * d)); if (t) return { d: d, type: t }; }
    return { d: 8.4, type: 0 };
  }
  function stationColor(t) {
    if (t === ST.RECV) return [244, 201, 93];
    if (t === ST.CHECK) return [167, 139, 250];
    if (t === ST.PARTS) return [250, 204, 21];
    if (t === ST.ASSEMBLE) return [56, 189, 248];
    if (t === ST.TUNE) return [129, 140, 248];
    if (t === ST.DELIVER) return [74, 222, 128];
    return [34, 197, 94];
  }
  function drawJobs() {
    jobs.forEach(function (o, i) {
      var sx = 300 + (i % 2) * 200 + Math.sin(performance.now() / 720 + i) * 8, gy = 320 + Math.floor(i / 2) * 24, size = 108;
      c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(sx, gy + 2, size * .3, size * .07, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = o.color; c.fillRect(sx - size * .16, gy - size * .55, size * .32, size * .55);
      c.fillStyle = '#ffe0b8'; c.beginPath(); c.arc(sx, gy - size * .65, size * .14, 0, Math.PI * 2); c.fill();
      c.font = '20px sans-serif'; c.textAlign = 'center'; c.fillText(o.bike.ic, sx, gy - size * .86);
      c.fillStyle = o.patience < 18 ? '#f87171' : '#86efac'; c.fillRect(sx - size * .18, gy - size * .98, size * .36 * Math.max(0, Math.min(1, o.patience / 72)), 4);
    });
  }
  function draw() {
    var i;
    c.fillStyle = '#0a160f'; c.fillRect(0, 0, W, H / 2);
    c.fillStyle = '#14291b'; c.fillRect(0, H / 2, W, H / 2);
    c.strokeStyle = 'rgba(74,222,128,.1)'; c.lineWidth = 1;
    for (i = 1; i <= 6; i++) { c.beginPath(); c.moveTo(0, 240 + 180 / i); c.stroke(); }
    for (i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(400 + i * 26, 240); c.lineTo(400 + i * 300, 480); c.stroke(); }
    for (i = 0; i < RAYS; i++) {
      var a = ang - FOV / 2 + (i / RAYS) * FOV, hit = cast(a);
      var h = Math.min(520, (250 / Math.max(hit.d, .18)) * 1.05), shade = Math.max(.3, 1 - hit.d / 9), col = stationColor(hit.type);
      c.fillStyle = 'rgb(' + Math.round(col[0] * shade) + ',' + Math.round(col[1] * shade) + ',' + Math.round(col[2] * shade) + ')';
      c.fillRect(i * (W / RAYS), 240 - h / 2, W / RAYS + 1, h);
      if (hit.type && hit.type !== 1 && h > 30) { c.fillStyle = 'rgba(8,24,16,.5)'; c.fillRect(i * (W / RAYS), 240 - h * .3, W / RAYS + 1, h * .18); }
    }
    drawJobs();
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17); c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 104, 17);
    c.fillStyle = '#86efac'; c.fillText('口碑 ' + rep, 196, 17); c.fillText('来车 ' + jobs.length, 282, 17);
    c.fillText('交车 ' + servedToday, 364, 17); c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 452, 17);
    if (active) {
      var st = pstate === 'need-check' ? '去检修架查车' : pstate === 'checked' ? ('去配件柜取' + PARTS[active.needPart])
        : pstate === 'part-got' ? '去组装台装配' : pstate === 'assembled' ? '去调试台调校' : '去交车台交车';
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(12, 42, 540, 26);
      c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.fillText('在手车：' + st, 20, 55);
    }
    var n = near(), hint = '';
    if (n && running) {
      if (n.type === ST.RECV) hint = 'E 接车'; else if (n.type === ST.CHECK) hint = 'E 检修';
      else if (n.type === ST.PARTS) hint = 'E 取配件'; else if (n.type === ST.ASSEMBLE) hint = 'E 组装';
      else if (n.type === ST.TUNE) hint = 'E 调试'; else hint = 'E 交车';
      c.font = 'bold 16px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      var tw = c.measureText(hint).width + 26;
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(W / 2 - tw / 2, 440, tw, 30);
      c.fillStyle = '#a3e635'; c.fillText(hint, W / 2, 455);
    }
    if (msgT > 0) { c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(140, 78, 520, 34); c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.fillText(msg, 400, 95); }
  }
  function bindHold(id, key) {
    var el = $(id);
    el.addEventListener('pointerdown', function (e) { keys[key] = true; e.preventDefault(); });
    ['pointerup','pointercancel','pointerleave'].forEach(function (ev) { el.addEventListener(ev, function () { keys[key] = false; }); });
  }
  bindHold('mLeft','left'); bindHold('mRight','right'); bindHold('mFwd','fwd'); bindHold('mBack','back');
  $('mAct').addEventListener('click', function () { YG.click(); act(); });
  $('mDay').addEventListener('click', function () { YG.click(); endDay(); });
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') { keys.fwd = true; e.preventDefault(); }
    else if (k === 's' || k === 'arrowdown') { keys.back = true; e.preventDefault(); }
    else if (k === 'a' || k === 'arrowleft') { keys.left = true; e.preventDefault(); }
    else if (k === 'd' || k === 'arrowright') { keys.right = true; e.preventDefault(); }
    else if (k === 'e' || k === ' ') { act(); e.preventDefault(); }
    else if (k === 'n') { endDay(); e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') keys.fwd = false;
    else if (k === 's' || k === 'arrowdown') keys.back = false;
    else if (k === 'a' || k === 'arrowleft') keys.left = false;
    else if (k === 'd' || k === 'arrowright') keys.right = false;
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  cash = 2000; rep = 55; day = 1; dayLeft = 62; servedToday = 0;
  jobs = []; active = null; pstate = 'none'; px = 6.5; py = 6.5; ang = -Math.PI / 2; msg = ''; msgT = 0;
  hud(); draw();
})();
