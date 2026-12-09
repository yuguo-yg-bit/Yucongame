(function () {
  'use strict';
  var ID = 'brewery-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 800, H = 480, FOV = Math.PI / 2.3, RAYS = 150;
  var score, running, raf, last, bestAtStart, day, cash, rep, dayLeft, servedToday, msg, msgT;
  var px, py, ang, keys = {};
  var orders, active, pstate, styleIdx, hopLv;
  // 工位: 1接单 2麦芽 3糖化 4煮沸 5酒花 6发酵 7灌装 8交付
  var ST = { ORDER:1, MALT:2, MASH:3, BOIL:4, HOP:5, FERMENT:6, FILL:7, DELIVER:8 };
  var BEER = [{ n:'淡艾尔', ic:'🍺' }, { n:'IPA', ic:'🍻' }, { n:'世涛', ic:'🍷' }, { n:'小麦', ic:'🍶' }];
  var STATIONS = [
    { type:ST.ORDER,   x:4.5,  y:.95,  label:'接单吧台', ic:'📋' },
    { type:ST.MALT,    x:.95,  y:2.5,  label:'麦芽仓',   ic:'🌾' },
    { type:ST.MASH,    x:10.95,y:2.5,  label:'糖化锅',   ic:'🥘' },
    { type:ST.BOIL,    x:8.5,  y:10.95,label:'煮沸锅',   ic:'🔥' },
    { type:ST.HOP,     x:.95,  y:8.5,  label:'酒花台',   ic:'🌿' },
    { type:ST.FERMENT, x:10.95,y:6.5,  label:'发酵罐',   ic:'🛢️' },
    { type:ST.FILL,    x:2.5,  y:10.95,label:'灌装机',   ic:'🫗' },
    { type:ST.DELIVER, x:5.5,  y:10.95,label:'交付台',   ic:'🎁' }
  ];
  var STATE_TXT = {
    'need-malt':'去麦芽仓取麦芽', 'malt':'去糖化锅糖化', 'mash':'去煮沸锅煮沸',
    'boil':'去酒花台加酒花', 'hop':'去发酵罐发酵', 'ferment':'去灌装机灌装',
    'fill':'去交付台交付收银'
  };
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
      if (y === 0  && (x === 4 || x === 5)) return ST.ORDER;
      if (x === 0  && (y === 2 || y === 3)) return ST.MALT;
      if (x === 11 && (y === 2 || y === 3)) return ST.MASH;
      if (y === 11 && (x === 8 || x === 9)) return ST.BOIL;
      if (x === 0  && (y === 8 || y === 9)) return ST.HOP;
      if (x === 11 && (y === 6 || y === 7)) return ST.FERMENT;
      if (y === 11 && (x === 2 || x === 3)) return ST.FILL;
      if (y === 11 && (x === 5 || x === 6)) return ST.DELIVER;
      return 1;
    }
    return 0;
  }
  function blocked(x, y) {
    return wallAt(Math.floor(x - .22), Math.floor(y)) || wallAt(Math.floor(x + .22), Math.floor(y)) ||
      wallAt(Math.floor(x), Math.floor(y - .22)) || wallAt(Math.floor(x), Math.floor(y + .22));
  }
  function spawnOrder() {
    var style = YG.randInt(BEER.length);
    orders.push({ style:style, wantHop:2 + YG.randInt(3), patience:78, color:['#fca5a5','#93c5fd','#fcd34d','#c4b5fd'][YG.randInt(4)] });
  }
  function near() {
    var best = 1.9, obj = null, d;
    for (var i = 0; i < STATIONS.length; i++) { d = Math.hypot(px - STATIONS[i].x, py - STATIONS[i].y); if (d < best) { best = d; obj = STATIONS[i]; } }
    return obj;
  }
  function acceptOrder() {
    if (!orders.length) { showMsg('暂时没有客人下单'); YG.bad(); return; }
    active = orders.shift();
    pstate = 'need-malt'; hopLv = 1;
    score += 6; showMsg('接单：' + BEER[active.style].ic + BEER[active.style].n + '，酒花需 ' + active.wantHop + ' 级'); YG.good(); hud();
  }
  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('这里没有可操作的工位'); YG.bad(); return; }
    var t = n.type;
    if (t === ST.ORDER) { acceptOrder(); return; }
    var chain = [
      [ST.MALT, 'need-malt', 'malt',   4, '取好麦芽，去糖化锅糖化'],
      [ST.MASH, 'malt',      'mash',   5, '糖化完成，去煮沸锅煮沸'],
      [ST.BOIL, 'mash',      'boil',   6, '煮沸完成，去酒花台调酒花'],
      [ST.FERMENT,'hop',     'ferment',7, '发酵完成，去灌装机灌装'],
      [ST.FILL, 'ferment',   'fill',   8, '灌装完成，去交付台收银']
    ];
    for (var i = 0; i < chain.length; i++) {
      if (t === chain[i][0]) {
        if (!active || pstate !== chain[i][1]) { showMsg('工序不对，先完成前面步骤'); YG.bad(); return; }
        pstate = chain[i][2]; score += chain[i][3]; showMsg(chain[i][4]); YG.good(); hud(); return;
      }
    }
    if (t === ST.HOP) {
      if (!active || (pstate !== 'boil' && pstate !== 'hop')) { showMsg('先取麦芽、糖化、煮沸'); YG.bad(); return; }
      hopLv++; if (hopLv > 4) hopLv = 1;
      pstate = 'hop'; showMsg('酒花 ' + hopLv + ' 级（需要 ' + active.wantHop + ' 级），调好去发酵'); YG.click(); hud(); return;
    }
    if (t === ST.DELIVER) {
      if (!active || pstate !== 'fill') { showMsg('还没有灌装好的啤酒'); YG.bad(); return; }
      var hopOK = hopLv === active.wantHop;
      var fee = 80 + (hopOK ? 40 : 0);
      cash += fee; score += 50 + (hopOK ? 35 : 0) + (active.patience > 25 ? 15 : 0);
      rep = Math.min(100, rep + (hopOK ? 2 : 1)); servedToday++;
      showMsg('交付 +¥' + fee + (hopOK ? ' 酒花完美！' : ' 口味略有偏差')); YG.good();
      active = null; pstate = 'none'; hopLv = 1; hud(); return;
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
      if (o.patience <= 0) { rep = Math.max(0, rep - 3); showMsg('客人等不及走了，口碑 −3'); YG.bad(); return false; }
      return true;
    });
    if (active) active.patience -= dt * .35;
    if (active && active.patience <= 0) {
      active = null; pstate = 'none'; rep = Math.max(0, rep - 3);
      showMsg('手上的客人走了，口碑 −3'); YG.bad();
    }
  }
  function endDay() {
    if (!running) return;
    score += Math.round(rep * .4 + cash * .01 + servedToday * 8); hud();
    if (day >= 30) { finish(); return; }
    day++; cash = Math.max(0, cash - (110 + day * 7)); dayLeft = 62; servedToday = 0;
    orders = []; active = null; pstate = 'none';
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
    orders = []; active = null; pstate = 'none'; hopLv = 1;
    px = 6.5; py = 6.5; ang = -Math.PI / 2; keys = {}; msg = ''; msgT = 0; hud();
    spawnOrder(); spawnOrder(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    move(dt); update(dt);
    dayLeft -= dt; if (msgT > 0) msgT -= dt;
    if (Math.random() < dt * .5 && orders.length < 4) spawnOrder();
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
    if (t === ST.MALT) return [217, 119, 6];
    if (t === ST.MASH) return [251, 146, 60];
    if (t === ST.BOIL) return [239, 68, 68];
    if (t === ST.HOP) return [132, 204, 22];
    if (t === ST.FERMENT) return [167, 139, 250];
    if (t === ST.FILL) return [56, 189, 248];
    if (t === ST.DELIVER) return [74, 222, 128];
    return [34, 197, 94];
  }
  function drawCustomers() {
    orders.forEach(function (o, i) {
      var sx = 300 + (i % 2) * 200 + Math.sin(performance.now() / 720 + i) * 8, gy = 320 + Math.floor(i / 2) * 24, size = 116;
      c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(sx, gy + 2, size * .3, size * .07, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = o.color; c.fillRect(sx - size * .16, gy - size * .62, size * .32, size * .62);
      c.fillStyle = '#ffe0b8'; c.beginPath(); c.arc(sx, gy - size * .72, size * .15, 0, Math.PI * 2); c.fill();
      c.fillStyle = BEER[o.style].ic; c.font = '20px sans-serif'; c.textAlign = 'center'; c.fillText('🍺', sx, gy - size * .95);
      c.fillStyle = o.patience < 18 ? '#f87171' : '#86efac'; c.fillRect(sx - size * .18, gy - size * 1.04, size * .36 * Math.max(0, Math.min(1, o.patience / 78)), 4);
    });
  }
  function draw() {
    var i;
    c.fillStyle = '#0a160f'; c.fillRect(0, 0, W, H / 2);
    c.fillStyle = '#1a2410'; c.fillRect(0, H / 2, W, H / 2);
    c.strokeStyle = 'rgba(244,201,93,.1)'; c.lineWidth = 1;
    for (i = 1; i <= 6; i++) { c.beginPath(); c.moveTo(0, 240 + 180 / i); c.stroke(); }
    for (i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(400 + i * 26, 240); c.lineTo(400 + i * 300, 480); c.stroke(); }
    for (i = 0; i < RAYS; i++) {
      var a = ang - FOV / 2 + (i / RAYS) * FOV, hit = cast(a);
      var h = Math.min(520, (250 / Math.max(hit.d, .18)) * 1.05), shade = Math.max(.3, 1 - hit.d / 9), col = stationColor(hit.type);
      c.fillStyle = 'rgb(' + Math.round(col[0] * shade) + ',' + Math.round(col[1] * shade) + ',' + Math.round(col[2] * shade) + ')';
      c.fillRect(i * (W / RAYS), 240 - h / 2, W / RAYS + 1, h);
      if (hit.type && hit.type !== 1 && h > 30) { c.fillStyle = 'rgba(8,24,16,.5)'; c.fillRect(i * (W / RAYS), 240 - h * .3, W / RAYS + 1, h * .18); }
    }
    drawCustomers();
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17); c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 104, 17);
    c.fillStyle = '#86efac'; c.fillText('口碑 ' + rep, 196, 17); c.fillText('订单 ' + orders.length, 282, 17);
    c.fillText('出酒 ' + servedToday, 364, 17); c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 452, 17);
    if (active) {
      var st = STATE_TXT[pstate] || '';
      if (pstate === 'hop') st = '酒花 ' + hopLv + ' 级（需 ' + active.wantHop + '）';
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(12, 42, 520, 26);
      c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.fillText('手上的单：' + st, 20, 55);
    }
    var n = near(), hint = '';
    if (n && running) {
      if (n.type === ST.ORDER) hint = 'E 接单';
      else if (n.type === ST.MALT) hint = 'E 取麦芽';
      else if (n.type === ST.MASH) hint = 'E 糖化';
      else if (n.type === ST.BOIL) hint = 'E 煮沸';
      else if (n.type === ST.HOP) hint = 'E 加酒花';
      else if (n.type === ST.FERMENT) hint = 'E 发酵';
      else if (n.type === ST.FILL) hint = 'E 灌装';
      else hint = 'E 交付收银';
      c.font = 'bold 16px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      var tw = c.measureText(hint).width + 26;
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(W / 2 - tw / 2, 440, tw, 30);
      c.fillStyle = '#a3e635'; c.fillText(hint, W / 2, 455);
    }
    if (msgT > 0) { c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(150, 78, 500, 34); c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.fillText(msg, 400, 95); }
  }
  function bindHold(id, key) {
    var el = $(id);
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
  cash = 2000; rep = 55; day = 1; dayLeft = 62; servedToday = 0;
  orders = []; active = null; pstate = 'none'; hopLv = 1; px = 6.5; py = 6.5; ang = -Math.PI / 2; msg = ''; msgT = 0;
  hud(); draw();
})();
