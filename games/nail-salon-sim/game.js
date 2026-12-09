(function () {
  'use strict';
  var ID = 'nail-salon-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 800, H = 480, FOV = Math.PI / 2.3, RAYS = 150;
  var score, running, raf, last, bestAtStart, day, cash, rep, dayLeft, servedToday, msg, msgT;
  var px, py, ang, keys = {};
  var orders, active, pstate, nailStyle, colorIdx;
  // 工位: 1接待 2修形 3打磨 4上色 5烤灯 6装饰 7收银
  var ST = { ORDER:1, SHAPE:2, BUFF:3, COLOR:4, LAMP:5, DECOR:6, CASH:7 };
  var NAILS = [
    { n:'法式', ic:'💅', col:'#fbcfe8' }, { n:'正红', ic:'❤️', col:'#f87171' },
    { n:'星空', ic:'🌌', col:'#818cf8' }, { n:'薄荷', ic:'🌿', col:'#6ee7b7' },
    { n:'鎏金', ic:'✨', col:'#f4c95d' }
  ];
  var STATIONS = [
    { type:ST.ORDER, x:4.5,  y:.95,   label:'接待台', ic:'📋' },
    { type:ST.SHAPE, x:.95,  y:2.5,   label:'修形台', ic:'✂️' },
    { type:ST.BUFF,  x:10.95,y:2.5,   label:'打磨台', ic:'🪥' },
    { type:ST.COLOR, x:.95,  y:8.5,   label:'上色台', ic:'🎨' },
    { type:ST.LAMP,  x:10.95,y:6.5,   label:'烤灯台', ic:'💡' },
    { type:ST.DECOR, x:2.5,  y:10.95, label:'装饰台', ic:'💎' },
    { type:ST.CASH,  x:7.5,  y:10.95, label:'收银台', ic:'💰' }
  ];
  var STATE_TXT = {
    'need-shape':'去修形台修甲形', 'shape':'去打磨台打磨', 'buff':'去上色台选颜色',
    'color':'去烤灯台固化', 'lamp':'去装饰台贴钻', 'decor':'去收银台结账'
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
      if (x === 0  && (y === 2 || y === 3)) return ST.SHAPE;
      if (x === 11 && (y === 2 || y === 3)) return ST.BUFF;
      if (x === 0  && (y === 8 || y === 9)) return ST.COLOR;
      if (x === 11 && (y === 6 || y === 7)) return ST.LAMP;
      if (y === 11 && (x === 2 || x === 3)) return ST.DECOR;
      if (y === 11 && (x === 7 || x === 8)) return ST.CASH;
      return 1;
    }
    return 0;
  }
  function blocked(x, y) {
    return wallAt(Math.floor(x - .22), Math.floor(y)) || wallAt(Math.floor(x + .22), Math.floor(y)) ||
      wallAt(Math.floor(x), Math.floor(y - .22)) || wallAt(Math.floor(x), Math.floor(y + .22));
  }
  function spawnOrder() {
    var style = YG.randInt(NAILS.length);
    orders.push({ style:style, patience:74, color:['#fca5a5','#93c5fd','#fcd34d','#c4b5fd'][YG.randInt(4)] });
  }
  function near() {
    var best = 1.9, obj = null, d;
    for (var i = 0; i < STATIONS.length; i++) { d = Math.hypot(px - STATIONS[i].x, py - STATIONS[i].y); if (d < best) { best = d; obj = STATIONS[i]; } }
    return obj;
  }
  function acceptOrder() {
    if (!orders.length) { showMsg('暂时没有客人预约'); YG.bad(); return; }
    active = orders.shift();
    pstate = 'need-shape'; colorIdx = 0;
    score += 6; showMsg('接客：想要' + NAILS[active.style].ic + NAILS[active.style].n + '款'); YG.good(); hud();
  }
  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('这里没有可操作的工位'); YG.bad(); return; }
    var t = n.type;
    if (t === ST.ORDER) { acceptOrder(); return; }
    var chain = [
      [ST.SHAPE, 'need-shape', 'shape',  4, '修好甲形，去打磨台'],
      [ST.BUFF,  'shape',      'buff',   5, '打磨完成，去上色台选颜色'],
      [ST.LAMP,  'color',      'lamp',   7, '烤灯固化完成，去装饰台贴钻'],
      [ST.DECOR, 'lamp',       'decor',  8, '装饰完成，去收银台结账']
    ];
    for (var i = 0; i < chain.length; i++) {
      if (t === chain[i][0]) {
        if (!active || pstate !== chain[i][1]) { showMsg('工序不对，先完成前面步骤'); YG.bad(); return; }
        pstate = chain[i][2]; score += chain[i][3]; showMsg(chain[i][4]); YG.good(); hud(); return;
      }
    }
    if (t === ST.COLOR) {
      if (!active || (pstate !== 'buff' && pstate !== 'color')) { showMsg('先修形、打磨'); YG.bad(); return; }
      colorIdx++; if (colorIdx >= NAILS.length) colorIdx = 0;
      pstate = 'color'; showMsg('甲油 ' + NAILS[colorIdx].ic + NAILS[colorIdx].n + '（客人要' + NAILS[active.style].n + '），选好去烤灯'); YG.click(); hud(); return;
    }
    if (t === ST.CASH) {
      if (!active || pstate !== 'decor') { showMsg('还没有做好的美甲'); YG.bad(); return; }
      var colorOK = colorIdx === active.style;
      var fee = 70 + (colorOK ? 45 : 0);
      cash += fee; score += 45 + (colorOK ? 40 : 0) + (active.patience > 25 ? 15 : 0);
      rep = Math.min(100, rep + (colorOK ? 2 : 1)); servedToday++;
      showMsg('收银 +¥' + fee + (colorOK ? ' 颜色完美！' : ' 颜色略有偏差')); YG.good();
      active = null; pstate = 'none'; colorIdx = 0; hud(); return;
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
    orders = []; active = null; pstate = 'none'; colorIdx = 0;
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
    if (t === ST.SHAPE) return [167, 139, 250];
    if (t === ST.BUFF) return [250, 204, 21];
    if (t === ST.COLOR) return [236, 72, 153];
    if (t === ST.LAMP) return [56, 189, 248];
    if (t === ST.DECOR) return [129, 140, 248];
    if (t === ST.CASH) return [74, 222, 128];
    return [34, 197, 94];
  }
  function drawCustomers() {
    orders.forEach(function (o, i) {
      var sx = 300 + (i % 2) * 200 + Math.sin(performance.now() / 720 + i) * 8, gy = 320 + Math.floor(i / 2) * 24, size = 116;
      c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(sx, gy + 2, size * .3, size * .07, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = o.color; c.fillRect(sx - size * .16, gy - size * .62, size * .32, size * .62);
      c.fillStyle = '#ffe0b8'; c.beginPath(); c.arc(sx, gy - size * .72, size * .15, 0, Math.PI * 2); c.fill();
      c.fillStyle = NAILS[o.style].ic; c.font = '20px sans-serif'; c.textAlign = 'center'; c.fillText(NAILS[o.style].ic, sx, gy - size * .95);
      c.fillStyle = o.patience < 18 ? '#f87171' : '#86efac'; c.fillRect(sx - size * .18, gy - size * 1.04, size * .36 * Math.max(0, Math.min(1, o.patience / 74)), 4);
    });
  }
  function draw() {
    var i;
    c.fillStyle = '#0a160f'; c.fillRect(0, 0, W, H / 2);
    c.fillStyle = '#241028'; c.fillRect(0, H / 2, W, H / 2);
    c.strokeStyle = 'rgba(236,72,153,.1)'; c.lineWidth = 1;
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
    c.fillStyle = '#86efac'; c.fillText('口碑 ' + rep, 196, 17); c.fillText('预约 ' + orders.length, 282, 17);
    c.fillText('服务 ' + servedToday, 364, 17); c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 452, 17);
    if (active) {
      var st = STATE_TXT[pstate] || '';
      if (pstate === 'color') st = '甲油' + NAILS[colorIdx].ic + NAILS[colorIdx].n + '（需' + NAILS[active.style].n + '）';
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(12, 42, 520, 26);
      c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.fillText('手上的单：' + st, 20, 55);
    }
    var n = near(), hint = '';
    if (n && running) {
      if (n.type === ST.ORDER) hint = 'E 接客';
      else if (n.type === ST.SHAPE) hint = 'E 修形';
      else if (n.type === ST.BUFF) hint = 'E 打磨';
      else if (n.type === ST.COLOR) hint = 'E 选甲油';
      else if (n.type === ST.LAMP) hint = 'E 烤灯';
      else if (n.type === ST.DECOR) hint = 'E 贴钻装饰';
      else hint = 'E 收银';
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
  orders = []; active = null; pstate = 'none'; colorIdx = 0; px = 6.5; py = 6.5; ang = -Math.PI / 2; msg = ''; msgT = 0;
  hud(); draw();
})();
