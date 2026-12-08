(function () {
  'use strict';
  var ID = 'barbershop-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var CELL = 40, W = 20, H = 13;
  var score = 0, running = false, raf = 0, bestAtStart = 0, last = 0;
  var day, cash, rep, dayLeft, spawnT, servedToday, msg, msgT;
  var customers = [], tool = null, px, py, dir, keys = {};

  var STATIONS = [
    { type: 'wash', cx: 4.5, cy: 3, bx: 3, by: 2, bw: 3, bh: 2, label: '🫧 洗发台', color: '#38bdf8' },
    { type: 'cut',  cx: 10.5, cy: 3, bx: 9, by: 2, bw: 3, bh: 2, label: '✂️ 剪发台', color: '#f4c95d' },
    { type: 'dye',  cx: 16.5, cy: 3, bx: 15, by: 2, bw: 3, bh: 2, label: '🎨 染发台', color: '#c084fc' }
  ];
  var SEATS = [{ x: 3, y: 6.5 }, { x: 7, y: 6.5 }, { x: 11, y: 6.5 }, { x: 15, y: 6.5 }];
  var NEEDS = [
    { t: 'wash', ic: '🫧', name: '洗发' },
    { t: 'cut',  ic: '✂️', name: '剪发' },
    { t: 'dye',  ic: '🎨', name: '染发' }
  ];
  var TOOLNAME = { wash: '洗发水', cut: '剪刀', dye: '染剂' };
  var TOOLIC = { wash: '🫧', cut: '✂️', dye: '🎨' };

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + cash;
  }
  function showMsg(t) { msg = t; msgT = 2.4; }

  function solid(x, y) {
    if (x < 1.2 || y < 1.2 || x > W - 1.2 || y > H - 1.2) return true;
    var i, s;
    for (i = 0; i < STATIONS.length; i++) {
      s = STATIONS[i];
      if (x > s.bx - .35 && x < s.bx + s.bw + .35 && y > s.by - .35 && y < s.by + s.bh + .35) return true;
    }
    return false;
  }

  function seatTaken(idx) {
    for (var i = 0; i < customers.length; i++) {
      if (!customers[i].dead && customers[i].seat === idx) return true;
    }
    return false;
  }
  function spawnCustomer() {
    var free = [];
    for (var i = 0; i < SEATS.length; i++) if (!seatTaken(i)) free.push(i);
    if (!free.length) return;
    var seat = free[YG.randInt(free.length)];
    var pool = NEEDS.slice();
    YG.shuffle(pool);
    var n = 2 + YG.randInt(2);
    var needs = pool.slice(0, n);
    var colors = ['#fca5a5', '#93c5fd', '#fcd34d', '#c4b5fd', '#f9a8d4', '#fdba74'];
    customers.push({
      seat: seat, x: 10, y: 11.6, tx: SEATS[seat].x, ty: SEATS[seat].y,
      needs: needs, idx: 0, canPay: false, entering: true,
      patience: 46, color: colors[YG.randInt(colors.length)],
      fee: 40 + needs.length * 20, dead: false
    });
  }

  function near() {
    var best = 2.6, obj = null, i, d;
    for (i = 0; i < STATIONS.length; i++) {
      var s = STATIONS[i];
      d = Math.hypot(px - s.cx, py - (s.by + s.bh + .4));
      if (d < best) { best = d; obj = { type: 'station', ref: s }; }
    }
    for (i = 0; i < customers.length; i++) {
      var cu = customers[i];
      if (cu.dead || cu.entering) continue;
      d = Math.hypot(px - cu.x, py - cu.y);
      if (d < 1.9 && d < best) { best = d; obj = { type: 'customer', ref: cu }; }
    }
    return obj;
  }

  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('附近没有可操作的工位或顾客'); YG.bad(); return; }
    if (n.type === 'station') {
      tool = n.ref.type;
      showMsg('拿起工具：' + TOOLNAME[tool] + '，去顾客那里服务');
      YG.good();
    } else {
      var cu = n.ref;
      if (cu.canPay) {
        cash += cu.fee; score += 30 + cu.fee / 2; rep = Math.min(100, rep + 1);
        servedToday++; cu.dead = true; tool = null;
        showMsg('结账完成  +¥' + cu.fee); YG.good();
      } else if (!tool) {
        showMsg('先去工位取「' + cu.needs[cu.idx].name + '」工具'); YG.bad();
      } else if (tool === cu.needs[cu.idx].t) {
        cu.idx++; cu.patience = Math.min(60, cu.patience + 10);
        score += 15; tool = null;
        if (cu.idx >= cu.needs.length) { cu.canPay = true; showMsg('服务完成，去收银吧'); }
        else showMsg('完成一步：' + cu.needs[cu.idx - 1].name);
        YG.good();
      } else {
        showMsg('工具不对，这位顾客需要「' + cu.needs[cu.idx].name + '」'); YG.bad();
      }
    }
    hud();
  }

  function move(dt) {
    var vx = 0, vy = 0;
    if (keys.left) vx -= 1;
    if (keys.right) vx += 1;
    if (keys.up) vy -= 1;
    if (keys.down) vy += 1;
    if (!vx && !vy) return;
    var l = Math.hypot(vx, vy); vx = vx / l * 6.2 * dt; vy = vy / l * 6.2 * dt;
    dir = Math.atan2(vy, vx);
    if (!solid(px + vx, py)) px += vx;
    if (!solid(px, py + vy)) py += vy;
  }
  function updateCustomers(dt) {
    customers.forEach(function (cu) {
      if (cu.entering) {
        var dx = cu.tx - cu.x, dy = cu.ty - cu.y, d = Math.hypot(dx, dy);
        if (d < .2) cu.entering = false;
        else { cu.x += dx / d * 2.2 * dt; cu.y += dy / d * 2.2 * dt; }
        return;
      }
      cu.patience -= dt;
      if (cu.patience <= 0) {
        cu.dead = true; rep = Math.max(0, rep - 2);
        showMsg('顾客等不及离开了，口碑 −2'); YG.bad();
      }
    });
    customers = customers.filter(function (cu) { return !cu.dead; });
  }
  function endDay() {
    if (!running) return;
    score += Math.round(rep * .4 + cash * .01 + servedToday * 8);
    hud();
    if (day >= 30) { finish(); return; }
    day++;
    cash = Math.max(0, cash - (90 + day * 6));
    dayLeft = 60; servedToday = 0; tool = null; customers = [];
    showMsg('第 ' + day + ' 天：店租已付，新的一天开始'); hud();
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
    day = 1; cash = 1500; rep = 55; dayLeft = 60; spawnT = 1.2; servedToday = 0;
    customers = []; tool = null; px = 10; py = 10.4; dir = -Math.PI / 2;
    msg = ''; msgT = 0; keys = {}; hud();
    spawnCustomer(); spawnCustomer();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    move(dt); updateCustomers(dt);
    dayLeft -= dt; spawnT -= dt; if (msgT > 0) msgT -= dt;
    if (spawnT <= 0) { spawnT = 4.5 + Math.random() * 3; if (customers.length < 4) spawnCustomer(); }
    if (dayLeft <= 0) endDay();
    draw();
    raf = requestAnimationFrame(tick);
  }

  function rr(x, y, w, h, r, fill) {
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
    if (fill) c.fill(); else c.stroke();
  }
  function bar(x, y, w, h, p, color) {
    c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(x, y, w, h);
    c.fillStyle = color; c.fillRect(x, y, w * Math.max(0, Math.min(1, p)), h);
  }
  function person(x, y, color, facing) {
    var sx = x * CELL, sy = y * CELL;
    c.fillStyle = 'rgba(0,0,0,.3)';
    c.beginPath(); c.ellipse(sx, sy + 13, 11, 4, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = color; rr(sx - 9, sy - 15, 18, 23, 7, true);
    c.fillStyle = '#ffe0b8';
    c.beginPath(); c.arc(sx, sy - 19, 8, 0, Math.PI * 2); c.fill();
    if (facing !== undefined) {
      c.fillStyle = '#a3e635';
      c.beginPath(); c.arc(sx + Math.cos(facing) * 12, sy - 17 + Math.sin(facing) * 5, 3, 0, Math.PI * 2); c.fill();
    }
  }
  function draw() {
    var x, y, i;
    c.fillStyle = '#0a1c13'; c.fillRect(0, 0, 800, 520);
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      c.fillStyle = (x + y) % 2 ? '#102a1c' : '#0e2519';
      c.fillRect(x * CELL, y * CELL, CELL, CELL);
    }
    c.strokeStyle = 'rgba(74,222,128,.35)'; c.lineWidth = 2;
    c.strokeRect(CELL, CELL, (W - 2) * CELL, (H - 2) * CELL);

    for (i = 0; i < STATIONS.length; i++) {
      var s = STATIONS[i];
      var bx = s.bx * CELL, by = s.by * CELL, bw = s.bw * CELL, bh = s.bh * CELL;
      c.fillStyle = 'rgba(0,0,0,.35)'; rr(bx + 5, by + 9, bw - 10, bh - 8, 10, true);
      c.fillStyle = s.color; rr(bx + 4, by + 3, bw - 8, bh - 10, 10, true);
      c.fillStyle = 'rgba(4,20,12,.72)'; c.font = 'bold 14px sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(s.label, bx + bw / 2, by + bh / 2 - 1);
    }

    for (i = 0; i < SEATS.length; i++) {
      var sx = SEATS[i].x * CELL, sy = SEATS[i].y * CELL;
      c.fillStyle = 'rgba(0,0,0,.3)'; rr(sx - 16, sy - 10, 32, 24, 8, true);
      c.strokeStyle = 'rgba(163,230,53,.5)'; c.lineWidth = 2; rr(sx - 16, sy - 10, 32, 24, 8, false);
    }

    customers.forEach(function (cu) {
      person(cu.x, cu.y, cu.color);
      var sx = cu.x * CELL, sy = cu.y * CELL;
      var ic = cu.canPay ? '💰' : cu.needs[cu.idx].ic;
      c.font = '20px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(ic, sx, sy - 40);
      if (!cu.canPay) bar(sx - 16, sy + 16, 32, 4, cu.patience / 60, cu.patience < 14 ? '#f87171' : '#a3e635');
    });
    person(px, py, '#a3e635', dir);

    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, 800, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17);
    c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 104, 17);
    c.fillStyle = '#86efac';
    c.fillText('口碑 ' + rep, 196, 17);
    c.fillText('今日服务 ' + servedToday, 280, 17);
    c.fillText('顾客 ' + customers.length, 400, 17);
    c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 476, 17);
    if (tool) {
      c.fillStyle = '#c084fc'; c.fillText('手持 ' + TOOLIC[tool] + TOOLNAME[tool], 610, 17);
    }

    var n = near(), hint = '';
    if (n && running) {
      if (n.type === 'station') hint = 'E 取工具：' + TOOLNAME[n.ref.type];
      else {
        var cu = n.ref;
        hint = cu.canPay ? 'E 结账 +¥' + cu.fee : (tool ? 'E 服务：' + cu.needs[cu.idx].name : '先取「' + cu.needs[cu.idx].name + '」工具');
      }
      c.font = 'bold 14px sans-serif'; c.textAlign = 'center';
      var tw = c.measureText(hint).width + 22;
      rr(px * CELL - tw / 2, py * CELL - 52, tw, 24, 8, true);
      c.fillStyle = '#a3e635'; c.fillText(hint, px * CELL, py * CELL - 40);
    }
    if (msgT > 0) {
      c.fillStyle = 'rgba(4,20,12,.9)'; rr(150, 462, 500, 40, 10, true);
      c.fillStyle = '#f4c95d'; c.textAlign = 'center'; c.font = 'bold 15px sans-serif';
      c.fillText(msg, 400, 482);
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
  bindHold('mFwd', 'up'); bindHold('mBack', 'down');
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

  cash = 1500; rep = 55; day = 1; dayLeft = 60; servedToday = 0;
  customers = []; tool = null; px = 10; py = 10.4; dir = -Math.PI / 2; msg = ''; msgT = 0;
  hud(); draw();
})();
