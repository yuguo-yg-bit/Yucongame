(function () {
  'use strict';
  var ID = 'pet-grooming-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 800, H = 480;
  var score, running, raf, last, bestAtStart, day, cash, rep, dayLeft, spawnT, servedToday, msg, msgT;
  var px, py, keys = {};
  var queue, active, stage, washLeft, dryLeft, styleLeft, wrong;
  var PETS = [{ n: '小狗', ic: '🐶' }, { n: '小猫', ic: '🐱' }, { n: '兔子', ic: '🐰' }, { n: '小狗', ic: '🐕' }];
  // 工位（俯视房间坐标）
  var STATIONS = [
    { id: 'reception', name: '接待台', x: 110, y: 90, color: '#f4c95d' },
    { id: 'wash', name: '洗澡池', x: 110, y: 390, color: '#60a5fa' },
    { id: 'dry', name: '吹干台', x: 690, y: 390, color: '#c084fc' },
    { id: 'style', name: '造型台', x: 690, y: 90, color: '#f472b6' },
    { id: 'counter', name: '收银台', x: 400, y: 60, color: '#a3e635' }
  ];
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + cash;
  }
  function showMsg(t) { msg = t; msgT = 2.4; }
  function spawnPet() {
    var p = PETS[YG.randInt(PETS.length)];
    queue.push({ ic: p.ic, n: p.n, patience: 62, color: ['#fca5a5', '#93c5fd', '#fcd34d', '#c4b5fd'][YG.randInt(4)] });
  }
  function nearStation() {
    var best = 62, obj = null, d;
    for (var i = 0; i < STATIONS.length; i++) {
      d = Math.hypot(px - STATIONS[i].x, py - STATIONS[i].y);
      if (d < best) { best = d; obj = STATIONS[i]; }
    }
    return obj;
  }
  function act() {
    if (!running) return;
    var s = nearStation();
    if (!s) { showMsg('走到工位旁再按交互'); YG.bad(); return; }
    if (s.id === 'reception') {
      if (active) { showMsg('手上还有一只宠物'); YG.bad(); return; }
      if (!queue.length) { showMsg('暂时没有客人上门'); YG.bad(); return; }
      active = queue.shift(); stage = 'toWash'; wrong = 0;
      score += 5; showMsg('接待 ' + active.ic + '，先带去洗澡池'); YG.good(); hud(); return;
    }
    if (s.id === 'wash') {
      if (!active || stage !== 'toWash') { showMsg(active ? '还没到洗澡环节' : '先在接待台接宠'); YG.bad(); return; }
      stage = 'washing'; washLeft = 3; showMsg('给水 ' + active.ic + ' 洗澡，等 3 秒'); YG.good(); return;
    }
    if (s.id === 'dry') {
      if (!active || stage !== 'toDry') { showMsg('先洗完澡再吹干'); YG.bad(); return; }
      stage = 'drying'; dryLeft = 3; showMsg('吹干毛发，等 3 秒'); YG.good(); return;
    }
    if (s.id === 'style') {
      if (!active || stage !== 'toStyle') { showMsg('先吹干再做造型'); YG.bad(); return; }
      stage = 'styling'; styleLeft = 3; showMsg('修剪造型，等 3 秒'); YG.good(); return;
    }
    if (s.id === 'counter') {
      if (!active || stage !== 'toCounter') { showMsg('美容完成后再来收银'); YG.bad(); return; }
      var fee = 60 + YG.randInt(30);
      cash += fee; score += 45 + (active.patience > 25 ? 20 : 0);
      rep = Math.min(100, rep + 1); servedToday++;
      showMsg('交付 ' + active.ic + ' +¥' + fee); YG.good();
      active = null; stage = 'none'; hud(); return;
    }
  }
  function move(dt) {
    var dx = 0, dy = 0;
    if (keys.left) dx -= 1; if (keys.right) dx += 1;
    if (keys.up) dy -= 1; if (keys.down) dy += 1;
    if (dx && dy) { dx *= .707; dy *= .707; }
    px = Math.max(28, Math.min(W - 28, px + dx * 210 * dt));
    py = Math.max(28, Math.min(H - 28, py + dy * 210 * dt));
  }
  function update(dt) {
    queue.forEach(function (q) { q.patience -= dt; });
    queue = queue.filter(function (q) {
      if (q.patience <= 0) { rep = Math.max(0, rep - 2); showMsg('客人等不及走了，口碑 −2'); YG.bad(); return false; }
      return true;
    });
    if (stage === 'washing') { washLeft -= dt; if (washLeft <= 0) { stage = 'toDry'; showMsg('洗好了，去吹干台'); YG.good(); } }
    if (stage === 'drying') { dryLeft -= dt; if (dryLeft <= 0) { stage = 'toStyle'; showMsg('吹干了，去造型台'); YG.good(); } }
    if (stage === 'styling') { styleLeft -= dt; if (styleLeft <= 0) { stage = 'toCounter'; showMsg('造型完成，去收银台交付'); YG.good(); } }
    if (active) active.patience -= dt * .35;
    if (active && active.patience <= 0) { active = null; stage = 'none'; rep = Math.max(0, rep - 2); showMsg('客人等太久走了，口碑 −2'); YG.bad(); }
  }
  function endDay() {
    if (!running) return;
    score += Math.round(rep * .4 + cash * .01 + servedToday * 8); hud();
    if (day >= 30) { finish(); return; }
    day++; cash = Math.max(0, cash - (100 + day * 6)); dayLeft = 60; servedToday = 0;
    queue = []; active = null; stage = 'none';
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
    queue = []; active = null; stage = 'none'; wrong = 0;
    px = 400; py = 240; keys = {}; msg = ''; msgT = 0; hud();
    spawnPet(); spawnPet(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    move(dt); update(dt);
    dayLeft -= dt; spawnT -= dt; if (msgT > 0) msgT -= dt;
    if (spawnT <= 0) { spawnT = 7 + Math.random() * 4; if (queue.length < 4) spawnPet(); }
    if (dayLeft <= 0) endDay();
    draw(); raf = requestAnimationFrame(tick);
  }
  function stageLabel() {
    if (stage === 'toWash') return '带去洗澡池';
    if (stage === 'washing') return '洗澡中 ' + Math.max(0, Math.ceil(washLeft)) + 's';
    if (stage === 'toDry') return '带去吹干台';
    if (stage === 'drying') return '吹干中 ' + Math.max(0, Math.ceil(dryLeft)) + 's';
    if (stage === 'toStyle') return '带去造型台';
    if (stage === 'styling') return '造型中 ' + Math.max(0, Math.ceil(styleLeft)) + 's';
    if (stage === 'toCounter') return '带去收银台交付';
    return '';
  }
  function draw() {
    c.fillStyle = '#0d1f16'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(74,222,128,.08)'; c.lineWidth = 1;
    for (var i = 0; i < W; i += 40) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); }
    for (var j = 0; j < H; j += 40) { c.beginPath(); c.moveTo(0, j); c.lineTo(W, j); c.stroke(); }
    c.strokeStyle = 'rgba(74,222,128,.35)'; c.lineWidth = 3; c.strokeRect(18, 18, W - 36, H - 36);
    STATIONS.forEach(function (s) {
      var activeStation = active && (
        (s.id === 'wash' && stage === 'toWash') ||
        (s.id === 'dry' && stage === 'toDry') ||
        (s.id === 'style' && stage === 'toStyle') ||
        (s.id === 'counter' && stage === 'toCounter'));
      c.fillStyle = activeStation ? hexA(s.color, .45) : hexA(s.color, .18);
      c.fillRect(s.x - 55, s.y - 38, 110, 76);
      c.strokeStyle = activeStation ? s.color : hexA(s.color, .6); c.lineWidth = activeStation ? 4 : 2;
      c.strokeRect(s.x - 55, s.y - 38, 110, 76);
      c.fillStyle = s.color; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.fillText(s.name, s.x, s.y + 4);
    });
    queue.forEach(function (q, i) {
      var qx = 260 + (i % 4) * 90, qy = 200 + Math.floor(i / 4) * 40;
      c.fillStyle = q.color; c.beginPath(); c.arc(qx, qy, 20, 0, Math.PI * 2); c.fill();
      c.font = '22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(q.ic, qx, qy + 1);
      c.fillStyle = q.patience < 18 ? '#f87171' : '#86efac'; c.fillRect(qx - 18, qy - 28, 36 * Math.max(0, Math.min(1, q.patience / 62)), 4);
      c.textBaseline = 'alphabetic';
    });
    if (active) {
      var ax = px, ay = py - 34;
      c.font = '26px sans-serif'; c.textAlign = 'center'; c.fillText(active.ic, ax, ay);
      c.fillStyle = '#a3e635'; c.font = 'bold 12px sans-serif'; c.fillText(stageLabel(), ax, ay - 22);
    }
    var nearS = nearStation();
    c.fillStyle = '#a3e635'; c.beginPath(); c.arc(px, py, 15, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#04150d'; c.beginPath(); c.arc(px, py, 6, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17); c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 104, 17);
    c.fillStyle = '#86efac'; c.fillText('口碑 ' + rep, 196, 17); c.fillText('等位 ' + queue.length, 282, 17);
    c.fillText('完成 ' + servedToday, 364, 17); c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 452, 17);
    if (nearS && running) {
      c.font = 'bold 16px sans-serif'; c.textAlign = 'center';
      var tw = c.measureText('E ' + nearS.name).width + 26;
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(W / 2 - tw / 2, 438, tw, 30);
      c.fillStyle = '#a3e635'; c.fillText('E ' + nearS.name, W / 2, 453);
    }
    if (msgT > 0) { c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(170, 70, 460, 34); c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.fillText(msg, 400, 87); }
  }
  function hexA(hex, a) {
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }
  function bindHold(id, key) {
    var el = $(id);
    el.addEventListener('pointerdown', function (e) { keys[key] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { el.addEventListener(ev, function () { keys[key] = false; }); });
  }
  bindHold('mLeft', 'left'); bindHold('mRight', 'right'); bindHold('mFwd', 'up'); bindHold('mBack', 'down');
  $('mAct').addEventListener('click', function () { YG.click(); act(); });
  $('mDay').addEventListener('click', function () { YG.click(); endDay(); });
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') { keys.up = true; e.preventDefault(); }
    else if (k === 's' || k === 'arrowdown') { keys.down = true; e.preventDefault(); }
    else if (k === 'a' || k === 'arrowleft') { keys.left = true; e.preventDefault(); }
    else if (k === 'd' || k === 'arrowright') { keys.right = true; e.preventDefault(); }
    else if (k === 'e' || k === ' ') { act(); e.preventDefault(); }
    else if (k === 'n') { endDay(); e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') keys.up = false;
    else if (k === 's' || k === 'arrowdown') keys.down = false;
    else if (k === 'a' || k === 'arrowleft') keys.left = false;
    else if (k === 'd' || k === 'arrowright') keys.right = false;
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  cash = 2000; rep = 55; day = 1; dayLeft = 60; servedToday = 0;
  queue = []; active = null; stage = 'none'; px = 400; py = 240; msg = ''; msgT = 0;
  hud(); draw();
})();