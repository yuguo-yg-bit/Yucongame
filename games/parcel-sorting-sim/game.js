(function () {
  'use strict';
  var ID = 'parcel-sorting-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var CELL = 40, W = 20, H = 13;
  var score = 0, running = false, raf = 0, bestAtStart = 0, last = 0;
  var day, cash, rep, dayLeft, inboxT, sentToday, correctToday, wrongToday, msg, msgT;
  var px, py, dir, keys = {};
  var inbox, carrying, truck;
  var bins = { A: 0, B: 0, C: 0, D: 0 };

  var IN = { bx: 1, by: 1, bw: 4, bh: 2, ix: 3, iy: 3.5, label: '🚚 卸货区', color: '#f4c95d' };
  var SCAN = { bx: 8, by: 1, bw: 4, bh: 2, ix: 10, iy: 3.5, label: '📷 扫描台', color: '#7dd3fc' };
  var BINS = [
    { d: 'A', name: '北区', bx: 2, by: 5, bw: 3, bh: 2, ix: 3.5, iy: 6, color: '#f87171' },
    { d: 'B', name: '南区', bx: 6, by: 5, bw: 3, bh: 2, ix: 7.5, iy: 6, color: '#60a5fa' },
    { d: 'C', name: '东区', bx: 11, by: 5, bw: 3, bh: 2, ix: 12.5, iy: 6, color: '#fcd34d' },
    { d: 'D', name: '西区', bx: 15, by: 5, bw: 3, bh: 2, ix: 16.5, iy: 6, color: '#c084fc' }
  ];
  var LOAD = { bx: 2, by: 10, bw: 4, bh: 2, ix: 4, iy: 9.5, label: '📥 装车区', color: '#a3e635' };
  var DISPATCH = { bx: 14, by: 10, bw: 4, bh: 2, ix: 16, iy: 9.5, label: '📋 调度台', color: '#4ade80' };
  var ALL = [IN, SCAN, LOAD, DISPATCH];
  var NEAR_ALL = [IN, SCAN].concat(BINS, [LOAD, DISPATCH]);

  function binOf(d) {
    for (var i = 0; i < BINS.length; i++) if (BINS[i].d === d) return BINS[i];
    return BINS[0];
  }
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + cash;
  }
  function showMsg(t) { msg = t; msgT = 2.6; }

  function solid(x, y) {
    if (x < 1.2 || y < 1.2 || x > W - 1.2 || y > H - 1.2) return true;
    for (var i = 0; i < ALL.length; i++) {
      var s = ALL[i];
      if (x > s.bx - .35 && x < s.bx + s.bw + .35 && y > s.by - .35 && y < s.by + s.bh + .35) return true;
    }
    return false;
  }
  function near() {
    var best = 2.0, obj = null, i, d;
    for (i = 0; i < NEAR_ALL.length; i++) {
      d = Math.hypot(px - NEAR_ALL[i].ix, py - NEAR_ALL[i].iy);
      if (d < best) { best = d; obj = NEAR_ALL[i]; }
    }
    return obj;
  }
  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('附近没有可操作的位置'); YG.bad(); return; }

    if (n === IN) {
      if (carrying) { showMsg('手上已经有一件包裹了'); YG.bad(); return; }
      if (inbox <= 0) { showMsg('暂时没有待卸的包裹'); YG.bad(); return; }
      inbox--; carrying = { dest: null, scanned: false }; score += 3;
      showMsg('取到一件包裹，去扫描台扫码'); YG.good();
    } else if (n === SCAN) {
      if (!carrying) { showMsg('先去卸货区取一件包裹'); YG.bad(); return; }
      if (carrying.scanned) { showMsg('这件已经扫过码了'); YG.click(); return; }
      var b = BINS[YG.randInt(BINS.length)];
      carrying.dest = b.d; carrying.scanned = true; score += 3;
      showMsg('扫码完成：送往' + b.name + '（' + b.d + ' 区）'); YG.good();
    } else if (n.d) {
      if (!carrying) { showMsg('手上没有包裹'); YG.bad(); return; }
      if (!carrying.scanned) { showMsg('先去扫描台扫码'); YG.bad(); return; }
      if (carrying.dest === n.d) {
        bins[n.d]++; score += 12; correctToday++;
        showMsg('投放正确！' + n.name + ' +12 分'); YG.good();
      } else {
        score = Math.max(0, score - 6); wrongToday++; rep = Math.max(0, rep - 1);
        showMsg('投错格口了！这件该去 ' + binOf(carrying.dest).name + '，口碑 −1'); YG.bad();
      }
      carrying = null;
    } else if (n === LOAD) {
      var total = bins.A + bins.B + bins.C + bins.D;
      if (total <= 0) { showMsg('格口里还没有包裹'); YG.bad(); return; }
      truck += total; bins = { A: 0, B: 0, C: 0, D: 0 }; score += 5;
      showMsg('装车 ' + total + ' 件，去调度台发车'); YG.good();
    } else if (n === DISPATCH) {
      if (truck <= 0) { showMsg('车上还没有包裹'); YG.bad(); return; }
      var rate = correctToday + wrongToday > 0 ? correctToday / (correctToday + wrongToday) : 1;
      var fee = Math.round(truck * 24 * rate);
      cash += fee; score += truck * 6 + Math.round(rate * 30);
      if (rate >= .8) rep = Math.min(100, rep + 1);
      sentToday++; truck = 0;
      showMsg('发车成功！运费 ¥' + fee + '，准确率 ' + Math.round(rate * 100) + '%'); YG.good();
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
    var l = Math.hypot(vx, vy);
    vx = vx / l * 6.2 * dt; vy = vy / l * 6.2 * dt;
    dir = Math.atan2(vy, vx);
    if (!solid(px + vx, py)) px += vx;
    if (!solid(px, py + vy)) py += vy;
  }
  function endDay() {
    if (!running) return;
    score += Math.round(rep * .4 + cash * .01 + sentToday * 8);
    hud();
    if (day >= 30) { finish(); return; }
    day++;
    cash = Math.max(0, cash - (100 + day * 6));
    dayLeft = 60; inbox = 6; inboxT = 5; carrying = null; truck = 0;
    bins = { A: 0, B: 0, C: 0, D: 0 };
    sentToday = 0; correctToday = 0; wrongToday = 0;
    showMsg('第 ' + day + ' 天：场地费已付，新的一天开始'); hud();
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
    day = 1; cash = 2000; rep = 55; dayLeft = 60; inboxT = 5;
    inbox = 6; carrying = null; truck = 0;
    bins = { A: 0, B: 0, C: 0, D: 0 };
    sentToday = 0; correctToday = 0; wrongToday = 0;
    px = 10; py = 9.5; dir = -Math.PI / 2; keys = {};
    msg = ''; msgT = 0; hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    move(dt);
    dayLeft -= dt; inboxT -= dt; if (msgT > 0) msgT -= dt;
    if (inboxT <= 0) { inboxT = 5; if (inbox < 12) inbox++; }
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
  function person(x, y, color, facing) {
    var sx = x * CELL, sy = y * CELL;
    c.fillStyle = 'rgba(0,0,0,.3)';
    c.beginPath(); c.ellipse(sx, sy + 13, 11, 4, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = color; rr(sx - 9, sy - 15, 18, 23, 7, true);
    c.fillStyle = '#ffe0b8';
    c.beginPath(); c.arc(sx, sy - 19, 8, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#a3e635';
    c.beginPath(); c.arc(sx + Math.cos(facing) * 12, sy - 17 + Math.sin(facing) * 5, 3, 0, Math.PI * 2); c.fill();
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

    for (i = 0; i < ALL.length; i++) {
      var s = ALL[i];
      var bx = s.bx * CELL, by = s.by * CELL, bw = s.bw * CELL, bh = s.bh * CELL;
      c.fillStyle = 'rgba(0,0,0,.35)'; rr(bx + 5, by + 9, bw - 10, bh - 8, 10, true);
      c.fillStyle = s.color; rr(bx + 4, by + 3, bw - 8, bh - 10, 10, true);
      c.fillStyle = 'rgba(4,20,12,.78)'; c.font = 'bold 13px sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (s.d) {
        c.fillText(s.d + ' 区 · ' + s.name, bx + bw / 2, by + bh / 2 - 8);
        c.font = 'bold 14px sans-serif';
        c.fillText('存 ' + bins[s.d] + ' 件', bx + bw / 2, by + bh / 2 + 12);
      } else {
        c.fillText(s.label, bx + bw / 2, by + bh / 2);
      }
    }

    c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#f4c95d';
    c.fillText('待卸 ' + inbox + ' 件', IN.ix * CELL, (IN.iy + .1) * CELL);
    if (truck > 0) {
      c.fillStyle = '#a3e635';
      c.fillText('车上 ' + truck + ' 件', LOAD.ix * CELL, (LOAD.iy - .1) * CELL);
    }

    person(px, py, '#a3e635', dir);
    if (carrying) {
      var b = binOf(carrying.dest || 'A');
      var col = carrying.scanned ? b.color : '#94a3b8';
      c.fillStyle = col; rr(px * CELL - 12, py * CELL - 50, 24, 20, 5, true);
      c.fillStyle = 'rgba(4,20,12,.85)'; c.font = 'bold 12px sans-serif'; c.textAlign = 'center';
      c.fillText(carrying.scanned ? carrying.dest : '?', px * CELL, py * CELL - 40);
    }

    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, 800, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17);
    c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 104, 17);
    c.fillStyle = '#86efac';
    c.fillText('口碑 ' + rep, 196, 17);
    c.fillText('发车 ' + sentToday, 280, 17);
    c.fillText('正确 ' + correctToday + ' / 错 ' + wrongToday, 360, 17);
    c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 520, 17);

    var n = near(), hint = '';
    if (n && running) {
      if (n === IN) hint = 'E 取一件包裹';
      else if (n === SCAN) hint = 'E 扫码';
      else if (n.d) hint = 'E 投进 ' + n.name + ' 格口';
      else if (n === LOAD) hint = 'E 把格口包裹装车';
      else hint = 'E 发车结算';
      c.font = 'bold 14px sans-serif'; c.textAlign = 'center';
      var tw = c.measureText(hint).width + 22;
      rr(px * CELL - tw / 2, py * CELL - (carrying ? 78 : 52), tw, 24, 8, true);
      c.fillStyle = '#a3e635'; c.fillText(hint, px * CELL, py * CELL - (carrying ? 66 : 40));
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

  cash = 2000; rep = 55; day = 1; dayLeft = 60;
  inbox = 6; carrying = null; truck = 0;
  bins = { A: 0, B: 0, C: 0, D: 0 };
  sentToday = 0; correctToday = 0; wrongToday = 0;
  px = 10; py = 9.5; dir = -Math.PI / 2; msg = ''; msgT = 0;
  hud(); draw();
})();
