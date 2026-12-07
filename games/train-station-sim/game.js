(function () {
  'use strict';
  var ID = 'train-station-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 800, H = 480, FOV = Math.PI / 2.4, RAYS = 150;
  var score = 0, running = false, raf = 0, bestAtStart = 0, last = 0;
  var day, cash, rep, dayLeft, spawnT, visitors, msg, msgT, trains, servedToday;
  var px, py, ang, doorOpen, keys = {};
  var DOORS = [3, 6, 9];

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + cash;
  }
  function showMsg(t) { msg = t; msgT = 2.6; }
  function wallAt(x, y) {
    if (x < 0 || y < 0 || x >= 12 || y >= 12) return 1;
    if (y === 11 && x >= 5 && x <= 6) return 0;
    if (x === 0 || y === 0 || x === 11 || y === 11) return 1;
    if (y >= 2 && y <= 3 && x >= 1 && x <= 10) {
      if (y === 3 && (x === 3 || x === 6 || x === 9)) return 3;
      return 2;
    }
    if (x === 9 && y === 9) return 4;
    if (x === 2 && y === 9) return 5;
    return 0;
  }
  function blocked(x, y) {
    return wallAt(Math.floor(x - .22), Math.floor(y)) || wallAt(Math.floor(x + .22), Math.floor(y)) ||
      wallAt(Math.floor(x), Math.floor(y - .22)) || wallAt(Math.floor(x), Math.floor(y + .22));
  }
  function spawnVisitor() {
    var colors = ['#fca5a5', '#93c5fd', '#fcd34d', '#c4b5fd', '#86efac', '#f9a8d4'];
    visitors.push({
      x: 1.5 + Math.random() * 9, y: 5 + Math.random() * 5,
      tx: 1.5 + Math.random() * 9, ty: 5 + Math.random() * 5,
      patience: 26, checked: false, color: colors[YG.randInt(colors.length)], dead: false
    });
  }
  function near() {
    var best = 1.6, obj = null, i, d;
    for (i = 0; i < visitors.length; i++) {
      var v = visitors[i];
      if (v.checked) continue;
      d = Math.hypot(v.x - px, v.y - py);
      if (d < best) { best = d; obj = { type: 'visitor', ref: v }; }
    }
    for (i = 0; i < DOORS.length; i++) {
      d = Math.hypot(px - (DOORS[i] + .5), py - 3.85);
      if (d < 1.9 && d < best) { best = d; obj = { type: 'door' }; }
    }
    d = Math.hypot(px - 9.5, py - 9.5);
    if (d < 1.8 && d < best) { best = d; obj = { type: 'dispatch' }; }
    d = Math.hypot(px - 2.5, py - 9.5);
    if (d < 1.8 && d < best) { best = d; obj = { type: 'ticket' }; }
    return obj;
  }
  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('这里没有可操作的设施'); YG.bad(); return; }
    if (n.type === 'visitor') {
      n.ref.checked = true; n.ref.tx = 5.5; n.ref.ty = 11.6;
      cash += 25; score += 15; servedToday++;
      showMsg('检票完成  +¥25'); YG.good();
    } else if (n.type === 'door') {
      if (!doorOpen) {
        doorOpen = true;
        var num = 2 + YG.randInt(3);
        for (var i = 0; i < num; i++) spawnVisitor();
        showMsg('车门打开，' + num + ' 位旅客下车'); YG.good();
      } else { doorOpen = false; showMsg('车门已关闭，可以发车了'); YG.click(); }
    } else if (n.type === 'dispatch') {
      if (doorOpen) { showMsg('请先关闭车门'); YG.bad(); return; }
      if (servedToday < 2) { showMsg('先为至少 2 位旅客检票再发车'); YG.bad(); return; }
      cash += 180; score += 100; trains++; servedToday = 0;
      showMsg('列车准点发车  +¥180'); YG.good();
      if (trains >= 5) endDay();
    } else {
      cash += 20; score += 8; showMsg('售出车票  +¥20'); YG.good();
    }
    hud();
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
  function updateVisitors(dt) {
    visitors.forEach(function (v) {
      if (!v.checked) {
        v.patience -= dt;
        if (v.patience <= 0) {
          v.dead = true; rep = Math.max(0, rep - 2); showMsg('旅客久等离开，口碑 −2'); YG.bad();
        }
      }
      var dx = v.tx - v.x, dy = v.ty - v.y, d = Math.hypot(dx, dy);
      if (d > .2) { v.x += dx / d * 1.35 * dt; v.y += dy / d * 1.35 * dt; }
      else if (v.checked) v.dead = true;
      else { v.tx = 1.5 + Math.random() * 9; v.ty = 5 + Math.random() * 5; }
    });
    visitors = visitors.filter(function (v) { return !v.dead; });
  }
  function endDay() {
    if (!running) return;
    score += Math.round(rep * .5 + cash * .01 + trains * 10);
    hud();
    if (day >= 30) { finish(); return; }
    day++; dayLeft = 60; trains = 0; servedToday = 0; doorOpen = false;
    showMsg('第 ' + day + ' 天开始，今天有 5 趟列车'); hud();
  }
  function finish() {
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '值班结束';
    $('ovText').textContent = '30 天值班结束！最终得分 ' + score + '，资金 ¥' + cash + '，口碑 ' + rep + '。' + (isNew ? ' 刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true;
    day = 1; cash = 3000; rep = 50; dayLeft = 60; spawnT = 3;
    trains = 0; servedToday = 0; doorOpen = false; visitors = [];
    px = 6.5; py = 5.2; ang = -Math.PI / 2; keys = {};
    msg = ''; msgT = 0; hud();
    spawnVisitor(); spawnVisitor();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    move(dt); updateVisitors(dt);
    dayLeft -= dt; spawnT -= dt; if (msgT > 0) msgT -= dt;
    if (spawnT <= 0) {
      spawnT = 7 + Math.random() * 5;
      if (visitors.length < 6) spawnVisitor();
    }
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
  function drawSprites() {
    var list = visitors.slice().sort(function (a, b) {
      return Math.hypot(b.x - px, b.y - py) - Math.hypot(a.x - px, a.y - py);
    });
    list.forEach(function (v) {
      var dx = v.x - px, dy = v.y - py, dist = Math.hypot(dx, dy);
      if (dist < .35 || dist > 8) return;
      var a = Math.atan2(dy, dx) - ang;
      while (a > Math.PI) a -= Math.PI * 2;
      while (a < -Math.PI) a += Math.PI * 2;
      if (Math.abs(a) > FOV / 2 + .3) return;
      var sx = W / 2 + Math.tan(a) / Math.tan(FOV / 2) * (W / 2);
      var size = Math.min(290, 205 / dist);
      var gy = 240 + 175 / dist;
      var bw = size * .34, bh = size * .72;
      c.fillStyle = 'rgba(0,0,0,.35)';
      c.beginPath(); c.ellipse(sx, gy + 2, bw * .7, size * .08, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = v.checked ? '#86efac' : v.color;
      c.fillRect(sx - bw / 2, gy - bh, bw, bh);
      c.fillStyle = '#ffe0b8';
      c.beginPath(); c.arc(sx, gy - bh - size * .12, size * .17, 0, Math.PI * 2); c.fill();
      if (!v.checked && dist < 2.2) {
        c.fillStyle = '#f4c95d'; c.font = 'bold 13px sans-serif';
        c.textAlign = 'center'; c.fillText('❓待检票', sx, gy - bh - size * .3);
      }
    });
  }
  function draw() {
    var i;
    c.fillStyle = '#08130d'; c.fillRect(0, 0, W, H / 2);
    c.fillStyle = '#122a1c'; c.fillRect(0, H / 2, W, H / 2);
    c.strokeStyle = 'rgba(74,222,128,.12)'; c.lineWidth = 1;
    for (i = 1; i <= 6; i++) {
      var gy = 240 + 180 / i;
      c.beginPath(); c.moveTo(0, gy); c.lineTo(W, gy); c.stroke();
    }
    for (i = -5; i <= 5; i++) {
      c.beginPath(); c.moveTo(400 + i * 26, 240); c.lineTo(400 + i * 300, 480); c.stroke();
    }
    c.fillStyle = 'rgba(163,230,53,.13)';
    for (i = 0; i < 3; i++) c.fillRect(90 + i * 250, 60, 150, 10);

    for (i = 0; i < RAYS; i++) {
      var a = ang - FOV / 2 + (i / RAYS) * FOV;
      var hit = cast(a);
      var h = Math.min(520, (255 / Math.max(hit.d, .18)) * 1.05);
      var shade = Math.max(.3, 1 - hit.d / 9);
      var col;
      if (hit.type === 2) col = [110 + 40 * shade, 120 + 40 * shade, 132 + 40 * shade];
      else if (hit.type === 3) col = [244, 201, 93];
      else if (hit.type === 4) col = [34, 197, 94];
      else if (hit.type === 5) col = [163, 230, 53];
      else col = [22 + 28 * shade, 88 + 60 * shade, 52 + 34 * shade];
      c.fillStyle = 'rgb(' + Math.round(col[0] * shade) + ',' + Math.round(col[1] * shade) + ',' + Math.round(col[2] * shade) + ')';
      c.fillRect(i * (W / RAYS), 240 - h / 2, W / RAYS + 1, h);
      if (hit.type === 2 && h > 40) {
        c.fillStyle = 'rgba(8,24,16,.5)';
        c.fillRect(i * (W / RAYS), 240 - h * .34, W / RAYS + 1, h * .16);
      }
    }
    drawSprites();

    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17);
    c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 108, 17);
    c.fillStyle = '#86efac';
    c.fillText('列车 ' + trains + '/5', 204, 17);
    c.fillText('口碑 ' + rep, 306, 17);
    c.fillText('候车 ' + visitors.length, 396, 17);
    c.fillStyle = '#f4c95d'; c.fillText('本趟检票 ' + servedToday, 486, 17);

    var n = near(), hint = '';
    if (n && running) {
      if (n.type === 'visitor') hint = 'E 检票 +¥25';
      else if (n.type === 'door') hint = doorOpen ? 'E 关闭车门' : 'E 打开车门';
      else if (n.type === 'dispatch') hint = 'E 放行列车 +¥180';
      else hint = 'E 售票 +¥20';
      c.font = 'bold 16px sans-serif'; c.textAlign = 'center';
      var tw = c.measureText(hint).width + 26;
      c.fillStyle = 'rgba(4,20,12,.9)';
      c.fillRect(W / 2 - tw / 2, 440, tw, 30);
      c.fillStyle = '#a3e635'; c.fillText(hint, W / 2, 455);
    }
    if (msgT > 0) {
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(170, 46, 460, 36);
      c.fillStyle = '#f4c95d'; c.font = 'bold 15px sans-serif';
      c.textAlign = 'center'; c.fillText(msg, 400, 64);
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

  cash = 3000; rep = 50; day = 1; dayLeft = 60; trains = 0;
  servedToday = 0; visitors = []; doorOpen = false;
  px = 6.5; py = 5.2; ang = -Math.PI / 2; msg = ''; msgT = 0;
  hud(); draw();
})();
