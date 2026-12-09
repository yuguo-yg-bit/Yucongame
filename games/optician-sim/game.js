(function () {
  'use strict';
  var ID = 'optician-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 800, H = 480, FOV = Math.PI / 2.3, RAYS = 160;
  var score, running, raf, last, bestAtStart, day, cash, rep, dayLeft, spawnT, servedToday, msg, msgT;
  var px, py, ang, keys = {};
  var orders, active, pstate, power, frameSel, lensSel, workLeft;
  var FRAMES = ['金属框', '板材框', '钛金架', '无边框', '运动框'];
  var POWERS = [100, 150, 200, 250, 300, 350, 400];
  var ST = { ORDER: 2, OPT: 3, FRAME: 4, LENS: 5, WORK: 6, DELIVER: 7 };

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + cash;
  }
  function showMsg(t) { msg = t; msgT = 2.4; }
  function wallAt(x, y) {
    if (x < 0 || y < 0 || x >= 12 || y >= 12) return 1;
    if (x === 0 || y === 0 || x === 11 || y === 11) {
      if (y === 0 && (x === 5 || x === 6)) return ST.ORDER;
      if (x === 0 && (y === 3 || y === 4)) return ST.OPT;
      if (x === 11 && (y === 3 || y === 4)) return ST.FRAME;
      if (y === 11 && (x === 1 || x === 2)) return ST.LENS;
      if (x === 11 && (y === 8 || y === 9)) return ST.WORK;
      if (y === 11 && (x === 7 || x === 8)) return ST.DELIVER;
      return 1;
    }
    return 0;
  }
  function blocked(x, y) {
    return wallAt(Math.floor(x - .22), Math.floor(y)) || wallAt(Math.floor(x + .22), Math.floor(y)) ||
      wallAt(Math.floor(x), Math.floor(y - .22)) || wallAt(Math.floor(x), Math.floor(y + .22));
  }
  function spawnOrder() {
    orders.push({ frame: YG.randInt(FRAMES.length), power: null, patience: 62, color: ['#fca5a5', '#93c5fd', '#fcd34d', '#c4b5fd'][YG.randInt(4)] });
  }
  function near() {
    var cands = [
      { type: ST.ORDER, x: 5.5, y: .95, label: '接待台' },
      { type: ST.OPT, x: .95, y: 3.5, label: '验光台' },
      { type: ST.FRAME, x: 10.95, y: 3.5, label: '镜框墙' },
      { type: ST.LENS, x: 1.5, y: 10.95, label: '镜片台' },
      { type: ST.WORK, x: 10.95, y: 8.5, label: '加工台' },
      { type: ST.DELIVER, x: 7.5, y: 10.95, label: '交付台' }
    ];
    var bestN = 1.9, obj = null, d;
    for (var i = 0; i < cands.length; i++) { d = Math.hypot(px - cands[i].x, py - cands[i].y); if (d < bestN) { bestN = d; obj = cands[i]; } }
    return obj;
  }
  function acceptOrder() {
    if (!orders.length) { showMsg('暂时没有顾客上门'); YG.bad(); return; }
    active = orders.shift(); pstate = 'need-opt'; power = null; frameSel = 0; lensSel = 0; workLeft = 0;
    score += 5; showMsg('接待顾客：想配一副 ' + FRAMES[active.frame]); YG.good(); hud();
  }
  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('这里没有可操作的工位'); YG.bad(); return; }
    if (n.type === ST.ORDER) { acceptOrder(); return; }
    if (n.type === ST.OPT) {
      if (!active || pstate !== 'need-opt') { showMsg('先到接待台接客'); YG.bad(); return; }
      active.power = POWERS[YG.randInt(POWERS.length)]; power = active.power;
      pstate = 'need-frame'; score += 6; showMsg('验光完成：' + power + ' 度，去镜框墙挑镜框'); YG.good(); hud(); return;
    }
    if (n.type === ST.FRAME) {
      if (!active || pstate !== 'need-frame') { showMsg('先接客并验光'); YG.bad(); return; }
      frameSel = (frameSel + 1) % FRAMES.length;
      if (frameSel === active.frame) { pstate = 'need-lens'; score += 8; showMsg('选好 ' + FRAMES[frameSel] + '，去镜片台配镜片'); YG.good(); }
      else { showMsg('展示 ' + FRAMES[frameSel] + '（顾客要 ' + FRAMES[active.frame] + '）'); YG.click(); }
      hud(); return;
    }
    if (n.type === ST.LENS) {
      if (!active || pstate !== 'need-lens') { showMsg('先选好镜框'); YG.bad(); return; }
      lensSel = (lensSel + 1) % POWERS.length;
      if (POWERS[lensSel] === active.power) { pstate = 'need-work'; score += 8; showMsg('镜片 ' + active.power + ' 度配好，去加工台'); YG.good(); }
      else { showMsg('试装 ' + POWERS[lensSel] + ' 度（需要 ' + active.power + ' 度）'); YG.click(); }
      hud(); return;
    }
    if (n.type === ST.WORK) {
      if (!active) { showMsg('还没有要加工的眼镜'); YG.bad(); return; }
      if (pstate === 'need-work') { pstate = 'working'; workLeft = 3; showMsg('加工中，等 3 秒'); YG.good(); return; }
      if (pstate === 'work-done') { pstate = 'need-deliver'; showMsg('眼镜加工好了，去交付台'); YG.good(); return; }
      showMsg('还没到加工环节'); YG.click(); return;
    }
    if (n.type === ST.DELIVER) {
      if (!active || pstate !== 'need-deliver') { showMsg('还没有做好的眼镜可交付'); YG.bad(); return; }
      var fee = 90 + (active.power || 0) / 6;
      cash += fee; score += 50 + (active.patience > 25 ? 20 : 0);
      rep = Math.min(100, rep + 1); servedToday++;
      showMsg('交付成功 +¥' + Math.round(fee)); YG.good();
      active = null; pstate = 'none'; power = null; hud(); return;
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
    orders.forEach(function (o) { o.patience -= dt; });
    orders = orders.filter(function (o) {
      if (o.patience <= 0) { rep = Math.max(0, rep - 2); showMsg('顾客等不及走了，口碑 −2'); YG.bad(); return false; }
      return true;
    });
    if (active && pstate === 'working') { workLeft -= dt; if (workLeft <= 0) { pstate = 'work-done'; showMsg('加工完成，去加工台取出'); YG.good(); } }
    if (active) active.patience -= dt * .4;
    if (active && active.patience <= 0) { active = null; pstate = 'none'; rep = Math.max(0, rep - 2); showMsg('手上的顾客走了，口碑 −2'); YG.bad(); }
  }
  function endDay() {
    if (!running) return;
    score += Math.round(rep * .4 + cash * .01 + servedToday * 8); hud();
    if (day >= 30) { finish(); return; }
    day++; cash = Math.max(0, cash - (110 + day * 6)); dayLeft = 60; servedToday = 0;
    orders = []; active = null; pstate = 'none';
    showMsg('第 ' + day + ' 天：房租已付，继续营业'); hud();
  }
  function finish() {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '经营结束';
    $('ovText').textContent = '30 天经营结束！最终得分 ' + score + '，资金 ¥' + cash + '，口碑 ' + rep + '。' + (isNew ? ' 刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true;
    day = 1; cash = 2000; rep = 55; dayLeft = 60; spawnT = 1.5; servedToday = 0;
    orders = []; active = null; pstate = 'none'; power = null; frameSel = 0; lensSel = 0; workLeft = 0;
    px = 6.5; py = 6.5; ang = -Math.PI / 2; keys = {}; msg = ''; msgT = 0; hud();
    spawnOrder(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    move(dt); update(dt);
    dayLeft -= dt; spawnT -= dt; if (msgT > 0) msgT -= dt;
    if (spawnT <= 0) { spawnT = 6 + Math.random() * 4; if (orders.length < 4) spawnOrder(); }
    if (dayLeft <= 0) endDay();
    draw(); raf = requestAnimationFrame(tick);
  }
  function cast(a) {
    var dx = Math.cos(a), dy = Math.sin(a), d = 0;
    for (var s = 0; s < 210; s++) { d += .04; var t = wallAt(Math.floor(px + dx * d), Math.floor(py + dy * d)); if (t) return { d: d, type: t }; }
    return { d: 8.4, type: 0 };
  }
  function stationColor(t) {
    if (t === ST.ORDER) return [244, 201, 93];
    if (t === ST.OPT) return [125, 211, 252];
    if (t === ST.FRAME) return [163, 230, 53];
    if (t === ST.LENS) return [196, 181, 253];
    if (t === ST.WORK) return [248, 113, 113];
    if (t === ST.DELIVER) return [56, 189, 248];
    return [34, 197, 94];
  }
  function drawCustomers() {
    orders.forEach(function (o, i) {
      var sx = 300 + (i % 2) * 200 + Math.sin(performance.now() / 700 + i) * 8, gy = 330 + Math.floor(i / 2) * 26, size = 118;
      c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(sx, gy + 2, size * .3, size * .07, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = o.color; c.fillRect(sx - size * .16, gy - size * .62, size * .32, size * .62);
      c.fillStyle = '#ffe0b8'; c.beginPath(); c.arc(sx, gy - size * .72, size * .15, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#93c5fd'; c.font = '13px sans-serif'; c.textAlign = 'center'; c.fillText('👓 等配镜', sx, gy - size * .95);
      c.fillStyle = o.patience < 16 ? '#f87171' : '#86efac'; c.fillRect(sx - size * .18, gy - size * 1.04, size * .36 * Math.max(0, Math.min(1, o.patience / 62)), 4);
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
      if (hit.type && hit.type !== 1 && h > 30) { c.fillStyle = 'rgba(8,24,16,.55)'; c.fillRect(i * (W / RAYS), 240 - h * .3, W / RAYS + 1, h * .18); }
    }
    drawCustomers();
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17); c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 104, 17);
    c.fillStyle = '#86efac'; c.fillText('口碑 ' + rep, 196, 17); c.fillText('等位 ' + orders.length, 282, 17);
    c.fillText('交付 ' + servedToday, 364, 17); c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 452, 17);
    if (active) {
      var st = pstate === 'need-opt' ? '去验光台验光' : pstate === 'need-frame' ? ('去镜框墙选 ' + FRAMES[active.frame])
        : pstate === 'need-lens' ? ('去镜片台配 ' + active.power + ' 度') : pstate === 'need-work' ? '去加工台加工'
        : pstate === 'working' ? ('加工中 ' + Math.max(0, Math.ceil(workLeft)) + 's') : pstate === 'work-done' ? '去加工台取出'
        : '去交付台交付';
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(12, 42, 500, 26);
      c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.fillText('手上的单：' + st, 20, 55);
    }
    var nn = near(), hint = '';
    if (nn && running) {
      if (nn.type === ST.ORDER) hint = 'E 接待顾客';
      else if (nn.type === ST.OPT) hint = 'E 验光';
      else if (nn.type === ST.FRAME) hint = 'E 切换/选镜框';
      else if (nn.type === ST.LENS) hint = 'E 切换/配镜片';
      else if (nn.type === ST.WORK) hint = pstate === 'work-done' ? 'E 取出眼镜' : 'E 加工/查看';
      else hint = 'E 交付收银';
      c.font = 'bold 16px sans-serif'; c.textAlign = 'center';
      var tw = c.measureText(hint).width + 26;
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(W / 2 - tw / 2, 440, tw, 30);
      c.fillStyle = '#a3e635'; c.fillText(hint, W / 2, 455);
    }
    if (msgT > 0) { c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(150, 78, 500, 34); c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.fillText(msg, 400, 95); }
  }
  function bindHold(id, key) {
    var el = $(id);
    if (!el) return;
    el.addEventListener('pointerdown', function (e) { keys[key] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { el.addEventListener(ev, function () { keys[key] = false; }); });
  }
  bindHold('mLeft', 'left'); bindHold('mRight', 'right'); bindHold('mFwd', 'fwd'); bindHold('mBack', 'back');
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
  cash = 2000; rep = 55; day = 1; dayLeft = 60; servedToday = 0;
  orders = []; active = null; pstate = 'none'; px = 6.5; py = 6.5; ang = -Math.PI / 2; msg = ''; msgT = 0;
  hud(); draw();
})();
