(function () {
  'use strict';
  var ID = 'icecream-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 800, H = 480, FOV = Math.PI / 2.3, RAYS = 160;
  var score, running, raf, last, bestAtStart, day, cash, rep, dayLeft, spawnT, servedToday, msg, msgT;
  var px, py, ang, keys = {};
  var orders, active, pstate, scoops, needScoops, topSel, cupSel;
  var TOPS = ['巧克力酱', '草莓酱', '焦糖', '坚果碎'];
  var CUPS = ['蛋筒', '纸杯'];
  var FLAVORS = ['🍨', '🍦', '🍧'];
  var ST = { ORDER: 2, SCOOP: 3, TOPPING: 4, CUP: 5, DELIVER: 6 };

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
      if (x === 0 && (y === 4 || y === 5)) return ST.SCOOP;
      if (x === 11 && (y === 4 || y === 5)) return ST.TOPPING;
      if (y === 11 && (x === 3 || x === 4)) return ST.CUP;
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
    orders.push({ scoops: 1 + YG.randInt(3), top: YG.randInt(TOPS.length), cup: YG.randInt(CUPS.length), patience: 58, color: ['#fca5a5', '#93c5fd', '#fcd34d', '#c4b5fd'][YG.randInt(4)] });
  }
  function near() {
    var cands = [
      { type: ST.ORDER, x: 5.5, y: .95, label: '接单台' },
      { type: ST.SCOOP, x: .95, y: 4.5, label: '挖球台' },
      { type: ST.TOPPING, x: 10.95, y: 4.5, label: '配料台' },
      { type: ST.CUP, x: 3.5, y: 10.95, label: '装杯台' },
      { type: ST.DELIVER, x: 7.5, y: 10.95, label: '交付台' }
    ];
    var bestN = 1.9, obj = null, d;
    for (var i = 0; i < cands.length; i++) { d = Math.hypot(px - cands[i].x, py - cands[i].y); if (d < bestN) { bestN = d; obj = cands[i]; } }
    return obj;
  }
  function acceptOrder() {
    if (!orders.length) { showMsg('暂时没有顾客点单'); YG.bad(); return; }
    active = orders.shift(); needScoops = active.scoops; scoops = 0; topSel = 0; cupSel = 0;
    pstate = 'need-scoop'; score += 5; showMsg('接单：' + active.scoops + ' 球 + ' + TOPS[active.top] + ' + ' + CUPS[active.cup]); YG.good(); hud();
  }
  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('这里没有可操作的工位'); YG.bad(); return; }
    if (n.type === ST.ORDER) { acceptOrder(); return; }
    if (n.type === ST.SCOOP) {
      if (!active || pstate !== 'need-scoop') { showMsg('先到接单台接单'); YG.bad(); return; }
      scoops++; score += 4;
      if (scoops >= needScoops) { pstate = 'need-top'; showMsg(FLAVORS[YG.randInt(3)] + ' 挖好了，去配料台'); }
      else showMsg('挖了第 ' + scoops + '/' + needScoops + ' 球');
      YG.good(); hud(); return;
    }
    if (n.type === ST.TOPPING) {
      if (!active || pstate !== 'need-top') { showMsg('先接单并挖好球'); YG.bad(); return; }
      topSel = (topSel + 1) % TOPS.length;
      if (topSel === active.top) { pstate = 'need-cup'; score += 8; showMsg('加了 ' + TOPS[topSel] + '，去装杯台'); YG.good(); }
      else { showMsg('当前 ' + TOPS[topSel] + '（顾客要 ' + TOPS[active.top] + '）'); YG.click(); }
      hud(); return;
    }
    if (n.type === ST.CUP) {
      if (!active || pstate !== 'need-cup') { showMsg('先接单、挖球、加配料'); YG.bad(); return; }
      cupSel = (cupSel + 1) % CUPS.length;
      if (cupSel === active.cup) { pstate = 'need-deliver'; score += 8; showMsg('装进 ' + CUPS[cupSel] + '，去交付台'); YG.good(); }
      else { showMsg('当前 ' + CUPS[cupSel] + '（顾客要 ' + CUPS[active.cup] + '）'); YG.click(); }
      hud(); return;
    }
    if (n.type === ST.DELIVER) {
      if (!active || pstate !== 'need-deliver') { showMsg('还没有做好的冰淇淋'); YG.bad(); return; }
      var fee = 30 + active.scoops * 12 + active.top * 3;
      cash += fee; score += 40 + (active.patience > 25 ? 20 : 0);
      rep = Math.min(100, rep + 1); servedToday++;
      showMsg('交付成功 +¥' + fee); YG.good();
      active = null; pstate = 'none'; scoops = 0; hud(); return;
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
      if (o.patience <= 0) { rep = Math.max(0, rep - 2); showMsg('客人等不及走了，口碑 −2'); YG.bad(); return false; }
      return true;
    });
    if (active) active.patience -= dt * .4;
    if (active && active.patience <= 0) { active = null; pstate = 'none'; rep = Math.max(0, rep - 2); showMsg('手上的单客人走了，口碑 −2'); YG.bad(); }
  }
  function endDay() {
    if (!running) return;
    score += Math.round(rep * .4 + cash * .01 + servedToday * 8); hud();
    if (day >= 30) { finish(); return; }
    day++; cash = Math.max(0, cash - (100 + day * 6)); dayLeft = 60; servedToday = 0;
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
    orders = []; active = null; pstate = 'none'; scoops = 0; topSel = 0; cupSel = 0;
    px = 6.5; py = 6.5; ang = -Math.PI / 2; keys = {}; msg = ''; msgT = 0; hud();
    spawnOrder(); spawnOrder(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    move(dt); update(dt);
    dayLeft -= dt; spawnT -= dt; if (msgT > 0) msgT -= dt;
    if (spawnT <= 0) { spawnT = 5 + Math.random() * 4; if (orders.length < 4) spawnOrder(); }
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
    if (t === ST.SCOOP) return [248, 180, 120];
    if (t === ST.TOPPING) return [244, 114, 182];
    if (t === ST.CUP) return [163, 230, 53];
    if (t === ST.DELIVER) return [56, 189, 248];
    return [34, 197, 94];
  }
  function drawCustomers() {
    orders.forEach(function (o, i) {
      var sx = 300 + (i % 2) * 200 + Math.sin(performance.now() / 700 + i) * 8, gy = 330 + Math.floor(i / 2) * 26, size = 118;
      c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(sx, gy + 2, size * .3, size * .07, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = o.color; c.fillRect(sx - size * .16, gy - size * .62, size * .32, size * .62);
      c.fillStyle = '#ffe0b8'; c.beginPath(); c.arc(sx, gy - size * .72, size * .15, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f4c95d'; c.font = '14px sans-serif'; c.textAlign = 'center'; c.fillText('🍦 等餐', sx, gy - size * .95);
      c.fillStyle = o.patience < 16 ? '#f87171' : '#86efac'; c.fillRect(sx - size * .18, gy - size * 1.04, size * .36 * Math.max(0, Math.min(1, o.patience / 58)), 4);
    });
  }
  function draw() {
    var i;
    c.fillStyle = '#140f0a'; c.fillRect(0, 0, W, H / 2);
    c.fillStyle = '#291f14'; c.fillRect(0, H / 2, W, H / 2);
    c.strokeStyle = 'rgba(244,201,93,.08)'; c.lineWidth = 1;
    for (i = 1; i <= 6; i++) { c.beginPath(); c.moveTo(0, 240 + 180 / i); c.stroke(); }
    for (i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(400 + i * 26, 240); c.lineTo(400 + i * 300, 480); c.stroke(); }
    for (i = 0; i < RAYS; i++) {
      var a = ang - FOV / 2 + (i / RAYS) * FOV, hit = cast(a);
      var h = Math.min(520, (250 / Math.max(hit.d, .18)) * 1.05), shade = Math.max(.3, 1 - hit.d / 9), col = stationColor(hit.type);
      c.fillStyle = 'rgb(' + Math.round(col[0] * shade) + ',' + Math.round(col[1] * shade) + ',' + Math.round(col[2] * shade) + ')';
      c.fillRect(i * (W / RAYS), 240 - h / 2, W / RAYS + 1, h);
      if (hit.type && hit.type !== 1 && h > 30) { c.fillStyle = 'rgba(24,16,8,.55)'; c.fillRect(i * (W / RAYS), 240 - h * .3, W / RAYS + 1, h * .18); }
    }
    drawCustomers();
    c.fillStyle = 'rgba(20,12,4,.85)'; c.fillRect(0, 0, W, 34);
    c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17); c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 104, 17);
    c.fillStyle = '#86efac'; c.fillText('口碑 ' + rep, 196, 17); c.fillText('等位 ' + orders.length, 282, 17);
    c.fillText('出餐 ' + servedToday, 364, 17); c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 452, 17);
    if (active) {
      var st = pstate === 'need-scoop' ? ('去挖球台挖 ' + active.scoops + ' 球') : pstate === 'need-top' ? ('去配料台加 ' + TOPS[active.top])
        : pstate === 'need-cup' ? ('去装杯台用 ' + CUPS[active.cup]) : '去交付台交付';
      c.fillStyle = 'rgba(20,12,4,.9)'; c.fillRect(12, 42, 500, 26);
      c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.fillText('手上的单：' + st, 20, 55);
    }
    var nn = near(), hint = '';
    if (nn && running) {
      if (nn.type === ST.ORDER) hint = 'E 接单';
      else if (nn.type === ST.SCOOP) hint = 'E 挖一球';
      else if (nn.type === ST.TOPPING) hint = 'E 切换/加配料';
      else if (nn.type === ST.CUP) hint = 'E 切换/装杯';
      else hint = 'E 交付收银';
      c.font = 'bold 16px sans-serif'; c.textAlign = 'center';
      var tw = c.measureText(hint).width + 26;
      c.fillStyle = 'rgba(20,12,4,.9)'; c.fillRect(W / 2 - tw / 2, 440, tw, 30);
      c.fillStyle = '#f4c95d'; c.fillText(hint, W / 2, 455);
    }
    if (msgT > 0) { c.fillStyle = 'rgba(20,12,4,.9)'; c.fillRect(150, 78, 500, 34); c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.fillText(msg, 400, 95); }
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
