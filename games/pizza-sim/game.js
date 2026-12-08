(function () {
  'use strict';
  var ID = 'pizza-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 800, H = 480, FOV = Math.PI / 2.3, RAYS = 160;
  var score = 0, running = false, raf = 0, bestAtStart = 0, last = 0;
  var day, cash, rep, dayLeft, spawnT, servedToday, msg, msgT;
  var px, py, ang, keys = {};
  var orders, active, pstate, added, bakeLeft, wrong;

  var TOPPINGS = [
    { n: '蘑菇', ic: '🍄' }, { n: '香肠', ic: '🌭' }, { n: '青椒', ic: '🫑' },
    { n: '橄榄', ic: '🫒' }, { n: '虾仁', ic: '🍤' }, { n: '菠萝', ic: '🍍' }
  ];
  var STATION = { ORDER: 2, PREP: 3, OVEN: 4, SERVE: 5 };

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + cash;
  }
  function showMsg(t) { msg = t; msgT = 2.4; }

  /* 12x12 厨房：外墙 + 四个工位贴墙 */
  function wallAt(x, y) {
    if (x < 0 || y < 0 || x >= 12 || y >= 12) return 1;
    if (x === 0 || y === 0 || x === 11 || y === 11) {
      if (y === 0 && (x === 4 || x === 5)) return STATION.ORDER;
      if (x === 0 && (y === 5 || y === 6)) return STATION.PREP;
      if (x === 11 && (y === 5 || y === 6)) return STATION.OVEN;
      if (y === 11 && (x === 5 || x === 6)) return STATION.SERVE;
      return 1;
    }
    return 0;
  }
  function blocked(x, y) {
    return wallAt(Math.floor(x - .22), Math.floor(y)) || wallAt(Math.floor(x + .22), Math.floor(y)) ||
      wallAt(Math.floor(x), Math.floor(y - .22)) || wallAt(Math.floor(x), Math.floor(y + .22));
  }

  function spawnOrder() {
    var cnt = 2 + YG.randInt(3);
    var pool = TOPPINGS.slice(); YG.shuffle(pool);
    var need = pool.slice(0, cnt).map(function (t) { return t.ic; });
    orders.push({ need: need, patience: 58, color: ['#fca5a5','#93c5fd','#fcd34d','#c4b5fd'][YG.randInt(4)] });
  }
  function near() {
    var cands = [
      { type: STATION.ORDER, x: 4.5, y: .95, label: '点单台' },
      { type: STATION.PREP, x: .95, y: 5.5, label: '备料台' },
      { type: STATION.OVEN, x: 10.95, y: 5.5, label: '烤炉' },
      { type: STATION.SERVE, x: 5.5, y: 10.95, label: '出餐口' }
    ];
    var best = 1.9, obj = null, i, d;
    for (i = 0; i < cands.length; i++) {
      d = Math.hypot(px - cands[i].x, py - cands[i].y);
      if (d < best) { best = d; obj = cands[i]; }
    }
    return obj;
  }
  function acceptOrder() {
    if (!orders.length) { showMsg('暂时没有顾客点单'); YG.bad(); return; }
    active = orders.shift();
    pstate = 'gather'; added = 0; wrong = 0; bakeLeft = 0;
    score += 5;
    showMsg('接单：需要 ' + active.need.join(' ') + ' 共 ' + active.need.length + ' 样');
    YG.good(); hud();
  }
  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('这里没有可操作的工位'); YG.bad(); return; }
    if (n.type === STATION.ORDER) { acceptOrder(); return; }
    if (n.type === STATION.PREP) {
      if (!active || pstate !== 'gather') { showMsg('先到点单台接一单'); YG.bad(); return; }
      var want = active.need[added];
      var got = TOPPINGS[YG.randInt(TOPPINGS.length)].ic;
      if (got === want) {
        added++; score += 4;
        if (added >= active.need.length) { pstate = 'bake-ready'; showMsg('配料齐了，去烤炉烤制'); }
        else showMsg('加料成功  ' + got + '（' + added + '/' + active.need.length + '）');
        YG.good();
      } else {
        wrong++; score = Math.max(0, score - 2);
        showMsg('拿错了！需要 ' + want + '，拿到 ' + got); YG.bad();
      }
      hud(); return;
    }
    if (n.type === STATION.OVEN) {
      if (!active) { showMsg('还没有要做的大饼'); YG.bad(); return; }
      if (pstate === 'gather') { showMsg('配料还没齐，先去备料台'); YG.bad(); return; }
      if (pstate === 'bake-ready') { pstate = 'baking'; bakeLeft = 4; showMsg('已放入烤炉，等 4 秒烤好'); YG.good(); return; }
      if (pstate === 'baked') { pstate = 'ready'; showMsg('披萨出炉！去出餐口交给客人'); YG.good(); return; }
      if (pstate === 'baking') { showMsg('还在烤，再等等'); YG.click(); return; }
      showMsg('先接单并做好再烤'); YG.click(); return;
    }
    if (n.type === STATION.SERVE) {
      if (!active || pstate !== 'ready') { showMsg('还没有烤好的披萨可出餐'); YG.bad(); return; }
      var fee = 60 + active.need.length * 15;
      cash += fee; score += 40 + (active.patience > 25 ? 20 : 0) - wrong * 3;
      rep = Math.min(100, rep + 1); servedToday++;
      showMsg('出餐成功  +¥' + fee); YG.good();
      active = null; pstate = 'none'; added = 0; wrong = 0; hud(); return;
    }
  }
  function move(dt) {
    var f = 0, t = 0;
    if (keys.fwd) f += 1;
    if (keys.back) f -= 1;
    if (keys.right) t += 1;
    if (keys.left) t -= 1;
    ang += t * 2.1 * dt;
    var nx = px + Math.cos(ang) * f * 3 * dt, ny = py + Math.sin(ang) * f * 3 * dt;
    if (!blocked(nx, py)) px = nx;
    if (!blocked(px, ny)) py = ny;
  }
  function update(dt) {
    orders.forEach(function (o) { o.patience -= dt; });
    var before = orders.length;
    orders = orders.filter(function (o) {
      if (o.patience <= 0) { rep = Math.max(0, rep - 2); showMsg('客人等不及走了，口碑 −2'); YG.bad(); return false; }
      return true;
    });
    if (active && pstate === 'baking') {
      bakeLeft -= dt;
      if (bakeLeft <= 0) { pstate = 'baked'; showMsg('叮！披萨烤好了，去烤炉取出'); YG.good(); }
    }
    if (active) active.patience -= dt * .4;
    if (active && active.patience <= 0) {
      active = null; pstate = 'none'; added = 0; rep = Math.max(0, rep - 2);
      showMsg('手上的订单客人走了，口碑 −2'); YG.bad();
    }
    return before;
  }
  function endDay() {
    if (!running) return;
    score += Math.round(rep * .4 + cash * .01 + servedToday * 8);
    hud();
    if (day >= 30) { finish(); return; }
    day++;
    cash = Math.max(0, cash - (100 + day * 6));
    dayLeft = 60; servedToday = 0; orders = []; active = null; pstate = 'none'; added = 0;
    showMsg('第 ' + day + ' 天：房租已付，继续营业'); hud();
  }
  function finish() {
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '经营结束';
    $('ovText').textContent = '30 天经营结束！最终得分 ' + score + '，资金 ¥' + cash + '，口碑 ' + rep + '。' + (isNew ? ' 刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true;
    day = 1; cash = 2000; rep = 55; dayLeft = 60; spawnT = 1.5; servedToday = 0;
    orders = []; active = null; pstate = 'none'; added = 0; wrong = 0; bakeLeft = 0;
    px = 6.5; py = 6.5; ang = -Math.PI / 2; keys = {};
    msg = ''; msgT = 0; hud();
    spawnOrder(); spawnOrder();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    move(dt); update(dt);
    dayLeft -= dt; spawnT -= dt; if (msgT > 0) msgT -= dt;
    if (spawnT <= 0) { spawnT = 6 + Math.random() * 4; if (orders.length < 4) spawnOrder(); }
    if (dayLeft <= 0) endDay();
    draw();
    raf = requestAnimationFrame(tick);
  }

  function cast(a) {
    var dx = Math.cos(a), dy = Math.sin(a), d = 0, t;
    for (var s = 0; s < 210; s++) {
      d += .04;
      t = wallAt(Math.floor(px + dx * d), Math.floor(py + dy * d));
      if (t) return { d: d, type: t };
    }
    return { d: 8.4, type: 0 };
  }
  function drawCustomers() {
    orders.forEach(function (o, i) {
      var sx = 300 + (i % 2) * 200 + Math.sin(performance.now() / 700 + i) * 8;
      var gy = 330 + Math.floor(i / 2) * 26;
      var size = 118;
      c.fillStyle = 'rgba(0,0,0,.32)';
      c.beginPath(); c.ellipse(sx, gy + 2, size * .3, size * .07, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = o.color; c.fillRect(sx - size * .16, gy - size * .62, size * .32, size * .62);
      c.fillStyle = '#ffe0b8';
      c.beginPath(); c.arc(sx, gy - size * .72, size * .15, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center';
      c.fillText('🍕 等餐', sx, gy - size * .95);
      c.fillStyle = o.patience < 16 ? '#f87171' : '#86efac';
      c.fillRect(sx - size * .18, gy - size * 1.04, size * .36 * Math.max(0, Math.min(1, o.patience / 58)), 4);
    });
  }
  function stationColor(t) {
    if (t === STATION.ORDER) return [244, 201, 93];
    if (t === STATION.PREP) return [163, 230, 53];
    if (t === STATION.OVEN) return [248, 113, 113];
    if (t === STATION.SERVE) return [56, 189, 248];
    return [34, 197, 94];
  }
  function draw() {
    var i;
    c.fillStyle = '#0a160f'; c.fillRect(0, 0, W, H / 2);
    c.fillStyle = '#14291b'; c.fillRect(0, H / 2, W, H / 2);
    c.strokeStyle = 'rgba(74,222,128,.1)'; c.lineWidth = 1;
    for (i = 1; i <= 6; i++) {
      var gy = 240 + 180 / i;
      c.beginPath(); c.moveTo(0, gy); c.lineTo(W, gy); c.stroke();
    }
    for (i = -5; i <= 5; i++) {
      c.beginPath(); c.moveTo(400 + i * 26, 240); c.lineTo(400 + i * 300, 480); c.stroke();
    }

    for (i = 0; i < RAYS; i++) {
      var a = ang - FOV / 2 + (i / RAYS) * FOV;
      var hit = cast(a);
      var h = Math.min(520, (250 / Math.max(hit.d, .18)) * 1.05);
      var shade = Math.max(.3, 1 - hit.d / 9);
      var col = stationColor(hit.type);
      c.fillStyle = 'rgb(' + Math.round(col[0] * shade) + ',' + Math.round(col[1] * shade) + ',' + Math.round(col[2] * shade) + ')';
      c.fillRect(i * (W / RAYS), 240 - h / 2, W / RAYS + 1, h);
      if (hit.type && hit.type !== 1 && h > 30) {
        c.fillStyle = 'rgba(8,24,16,.55)';
        c.fillRect(i * (W / RAYS), 240 - h * .3, W / RAYS + 1, h * .18);
      }
    }
    drawCustomers();

    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17);
    c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 104, 17);
    c.fillStyle = '#86efac';
    c.fillText('口碑 ' + rep, 196, 17);
    c.fillText('等位 ' + orders.length, 282, 17);
    c.fillText('出餐 ' + servedToday, 364, 17);
    c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 452, 17);

    if (active) {
      var st = pstate === 'gather' ? ('备料 ' + added + '/' + active.need.length + ' 需 ' + active.need[added])
        : pstate === 'bake-ready' ? '去烤炉烤制' : pstate === 'baking' ? ('烤制中 ' + Math.max(0, Math.ceil(bakeLeft)) + 's')
        : pstate === 'baked' ? '去烤炉取出' : '去出餐口交付';
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(12, 42, 470, 26);
      c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left';
      c.fillText('手上的单：' + st, 20, 55);
    }
    var n = near(), hint = '';
    if (n && running) {
      if (n.type === STATION.ORDER) hint = 'E 接单';
      else if (n.type === STATION.PREP) hint = 'E 加一样配料';
      else if (n.type === STATION.OVEN) hint = pstate === 'baked' ? 'E 取出披萨' : 'E 放入/查看烤炉';
      else hint = 'E 出餐交付';
      c.font = 'bold 16px sans-serif'; c.textAlign = 'center';
      var tw = c.measureText(hint).width + 26;
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(W / 2 - tw / 2, 440, tw, 30);
      c.fillStyle = '#a3e635'; c.fillText(hint, W / 2, 455);
    }
    if (msgT > 0) {
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(170, 78, 460, 34);
      c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center';
      c.fillText(msg, 400, 95);
    }
  }

  function bindHold(id, key) {
    var el = $(id);
    el.addEventListener('pointerdown', function (e) { keys[key] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      el.addEventListener(ev, function () { keys[key] = false; });
    });
  }
  bindHold('mLeft', 'left'); bindHold('mRight', 'right');
  bindHold('mFwd', 'fwd'); bindHold('mBack', 'back');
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
  orders = []; active = null; pstate = 'none'; added = 0;
  px = 6.5; py = 6.5; ang = -Math.PI / 2; msg = ''; msgT = 0;
  hud(); draw();
})();
