(function () {
  'use strict';
  var ID = 'tailor-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 800, H = 480;
  var score, running, raf, last, bestAtStart, day, cash, rep, dayLeft, servedToday, msg, msgT;
  var px, py, keys = {};
  var orders, active, pstate, fabricIdx, cutOK, stitchT, fixT;
  // 工位俯视坐标
  var COLORS = ['#f87171', '#60a5fa', '#4ade80', '#fbbf24', '#c084fc'];
  var FABRIC = [{ n: '棉布', ic: '🧵' }, { n: '丝绸', ic: '✨' }, { n: '毛呢', ic: '🧶' }, { n: '亚麻', ic: '🌾' }];
  var STATIONS = [
    { id: 1, x: 110, y: 90, label: '接单量体', ic: '📏' },
    { id: 2, x: 400, y: 90, label: '布料架', ic: '🧶' },
    { id: 3, x: 690, y: 90, label: '裁剪台', ic: '✂️' },
    { id: 4, x: 690, y: 380, label: '缝纫机', ic: '🪡' },
    { id: 5, x: 400, y: 380, label: '试衣间', ic: '👗' },
    { id: 6, x: 110, y: 380, label: '收银台', ic: '💰' }
  ];
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + cash;
  }
  function showMsg(t) { msg = t; msgT = 2.6; }
  function spawnOrder() {
    var fabric = YG.randInt(FABRIC.length);
    var color = YG.randInt(COLORS.length);
    orders.push({ fabric: fabric, color: color, patience: 74, state: ['#fca5a5', '#93c5fd', '#fcd34d', '#c4b5fd'][YG.randInt(4)] });
  }
  function near() {
    var best = 62, obj = null, d;
    for (var i = 0; i < STATIONS.length; i++) { d = Math.hypot(px - STATIONS[i].x, py - STATIONS[i].y); if (d < best) { best = d; obj = STATIONS[i]; } }
    return obj;
  }
  function acceptOrder() {
    if (!orders.length) { showMsg('暂时没有客人上门'); YG.bad(); return; }
    active = orders.shift(); pstate = 'need-fabric'; cutOK = false; stitchT = 0; fixT = 0;
    score += 6; showMsg('接单：' + FABRIC[active.fabric].n + '、' + ['红色', '蓝色', '绿色', '金色', '紫色'][active.color] + '，去布料架选料'); YG.good(); hud();
  }
  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('走到工位旁再按 E 交互'); YG.bad(); return; }
    if (n.id === 1) { acceptOrder(); return; }
    if (n.id === 2) {
      if (!active || (pstate !== 'need-fabric' && pstate !== 'fabric-got')) { showMsg('先接单量体'); YG.bad(); return; }
      fabricIdx = active.fabric; pstate = 'fabric-got'; score += 4;
      showMsg('选好' + FABRIC[fabricIdx].n + '，去裁剪台裁布'); YG.good(); hud(); return;
    }
    if (n.id === 3) {
      if (!active || pstate !== 'fabric-got') { showMsg('先去布料架选料'); YG.bad(); return; }
      cutOK = Math.random() < .7;
      if (cutOK) { pstate = 'cut'; score += 8; showMsg('裁好了，去缝纫机缝制'); YG.good(); }
      else { score = Math.max(0, score - 2); showMsg('裁歪了！再裁一次'); YG.bad(); }
      hud(); return;
    }
    if (n.id === 4) {
      if (!active || pstate !== 'cut') { showMsg('先去裁剪台裁布'); YG.bad(); return; }
      if (pstate === 'cut') { pstate = 'stitching'; stitchT = 3; showMsg('缝制中，等 3 秒'); YG.good(); return; }
      showMsg('再等一下'); YG.click(); return;
    }
    if (n.id === 5) {
      if (!active) { showMsg('还没有要试穿的衣服'); YG.bad(); return; }
      if (pstate === 'stitched') { pstate = 'fitting'; fixT = 0; showMsg('试穿中：看合不合身，做微调'); YG.good(); return; }
      if (pstate === 'fitting') {
        var perfect = fixT >= 1.5;
        pstate = 'ready'; score += perfect ? 12 : 6;
        showMsg(perfect ? '版型完美，去收银台交付' : '简单改好了，去收银台交付'); YG.good(); hud(); return;
      }
      showMsg('先去缝纫机缝制'); YG.bad(); return;
    }
    if (n.id === 6) {
      if (!active || pstate !== 'ready') { showMsg('还没有做好的成衣'); YG.bad(); return; }
      var fee = 70 + (active.color === 3 ? 30 : 0);
      cash += fee; score += 48 + (active.patience > 25 ? 18 : 0);
      rep = Math.min(100, rep + 2); servedToday++;
      showMsg('交付成功 +¥' + fee); YG.good();
      active = null; pstate = 'none'; hud(); return;
    }
  }
  function move(dt) {
    var dx = 0, dy = 0;
    if (keys.fwd) dy -= 1; if (keys.back) dy += 1;
    if (keys.left) dx -= 1; if (keys.right) dx += 1;
    if (dx || dy) { var l = Math.hypot(dx, dy); px += dx / l * 180 * dt; py += dy / l * 180 * dt; }
    px = Math.max(30, Math.min(W - 30, px)); py = Math.max(30, Math.min(H - 30, py));
  }
  function update(dt) {
    orders.forEach(function (o) { o.patience -= dt; });
    orders = orders.filter(function (o) {
      if (o.patience <= 0) { rep = Math.max(0, rep - 3); showMsg('客人等不及走了，口碑 −3'); YG.bad(); return false; }
      return true;
    });
    if (active) active.patience -= dt * .35;
    if (active && active.patience <= 0) { active = null; pstate = 'none'; rep = Math.max(0, rep - 3); showMsg('手上的客人走了，口碑 −3'); YG.bad(); }
    if (active && pstate === 'stitching') { stitchT -= dt; if (stitchT <= 0) { pstate = 'stitched'; showMsg('缝好了，去试衣间试穿'); YG.good(); } }
    if (active && pstate === 'fitting') fixT += dt;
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
    orders = []; active = null; pstate = 'none'; stitchT = 0; fixT = 0;
    px = 400; py = 240; keys = {}; msg = ''; msgT = 0; hud();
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
  function draw() {
    c.fillStyle = '#0e1f16'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(74,222,128,.08)'; c.lineWidth = 1;
    for (var g = 0; g < W; g += 40) { c.beginPath(); c.moveTo(g, 0); c.lineTo(g, H); c.stroke(); }
    for (var g2 = 0; g2 < H; g2 += 40) { c.beginPath(); c.moveTo(0, g2); c.lineTo(W, g2); c.stroke(); }
    // 工作台
    STATIONS.forEach(function (s) {
      var hot = near() && near().id === s.id;
      c.fillStyle = hot ? 'rgba(163,230,53,.22)' : 'rgba(34,197,94,.1)';
      c.fillRect(s.x - 44, s.y - 34, 88, 68);
      c.strokeStyle = hot ? '#a3e635' : 'rgba(74,222,128,.35)'; c.lineWidth = 2; c.strokeRect(s.x - 44, s.y - 34, 88, 68);
      c.font = '26px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s.ic, s.x, s.y - 6);
      c.fillStyle = '#86efac'; c.font = 'bold 12px sans-serif'; c.fillText(s.label, s.x, s.y + 22);
    });
    // 排队客人
    orders.forEach(function (o, i) {
      var ox = 30 + i * 46, oy = 150;
      c.fillStyle = o.state; c.fillRect(ox - 14, oy - 14, 28, 28);
      c.fillStyle = '#ffe0b8'; c.beginPath(); c.arc(ox, oy - 20, 9, 0, Math.PI * 2); c.fill();
      c.fillStyle = o.patience < 20 ? '#f87171' : '#86efac'; c.fillRect(ox - 14, oy + 18, 28 * Math.max(0, Math.min(1, o.patience / 74)), 3);
    });
    // 玩家(裁缝)
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(px, py + 14, 16, 6, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#a3e635'; c.beginPath(); c.arc(px, py, 15, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#0a1710'; c.font = 'bold 15px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('✂', px, py + 1);
    // HUD
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17); c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 104, 17);
    c.fillStyle = '#86efac'; c.fillText('口碑 ' + rep, 196, 17); c.fillText('客人 ' + orders.length, 282, 17);
    c.fillText('交付 ' + servedToday, 364, 17); c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 452, 17);
    if (active) {
      var st = pstate === 'need-fabric' ? '去布料架选' + FABRIC[active.fabric].n : pstate === 'fabric-got' ? '去裁剪台裁布'
        : pstate === 'cut' ? '去缝纫机缝制' : pstate === 'stitching' ? ('缝制中 ' + Math.max(0, Math.ceil(stitchT)) + 's')
        : pstate === 'stitched' ? '去试衣间试穿' : pstate === 'fitting' ? 'E 做微调并确认' : '去收银台交付';
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(12, 42, 520, 26);
      c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.fillText('手上的单：' + st, 20, 55);
    }
    var n = near();
    if (n && running) {
      var hint = 'E 交互 · ' + n.label;
      c.font = 'bold 16px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      var tw = c.measureText(hint).width + 26;
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(W / 2 - tw / 2, H - 40, tw, 30);
      c.fillStyle = '#a3e635'; c.fillText(hint, W / 2, H - 20);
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
  orders = []; active = null; pstate = 'none'; px = 400; py = 240; msg = ''; msgT = 0;
  hud(); draw();
})();
