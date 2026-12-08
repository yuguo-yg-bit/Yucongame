(function () {
  'use strict';
  var ID = 'dental-clinic-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 800, H = 480, FOV = Math.PI / 2.3, RAYS = 160;
  var score = 0, running = false, raf = 0, bestAtStart = 0, last = 0;
  var day, cash, rep, dayLeft, spawnT, servedToday, msg, msgT;
  var px, py, ang, keys = {};
  var patients = [], active = null, tool = null;

  var ITEMS = [
    { t: 'check', ic: '🔍', name: '口腔检查', tool: 'probe' },
    { t: 'clean', ic: '🪥', name: '洗牙', tool: 'cleaner' },
    { t: 'fill', ic: '🪛', name: '补牙', tool: 'drill' },
    { t: 'pull', ic: '🦷', name: '拔牙', tool: 'forceps' }
  ];
  var TOOLS = {
    probe: { ic: '🔍', name: '探针' },
    cleaner: { ic: '🪥', name: '洁牙机' },
    drill: { ic: '🪛', name: '补牙钻' },
    forceps: { ic: '🦷', name: '拔牙钳' }
  };
  var TOOL_KEYS = ['probe', 'cleaner', 'drill', 'forceps'];
  var STATION = { RECEPT: 2, TOOL: 3, CHAIR: 4, PAY: 5 };

  function itemOf(t) {
    for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].t === t) return ITEMS[i];
    return ITEMS[0];
  }
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + cash;
  }
  function showMsg(t) { msg = t; msgT = 2.6; }

  /* 12x12 诊所：外墙 + 四个工位贴墙 */
  function wallAt(x, y) {
    if (x < 0 || y < 0 || x >= 12 || y >= 12) return 1;
    if (x === 0 || y === 0 || x === 11 || y === 11) {
      if (y === 0 && (x === 4 || x === 5)) return STATION.RECEPT;
      if (x === 0 && (y === 5 || y === 6)) return STATION.TOOL;
      if (x === 11 && (y === 5 || y === 6)) return STATION.CHAIR;
      if (y === 11 && (x === 5 || x === 6)) return STATION.PAY;
      return 1;
    }
    return 0;
  }
  function blocked(x, y) {
    return wallAt(Math.floor(x - .22), Math.floor(y)) || wallAt(Math.floor(x + .22), Math.floor(y)) ||
      wallAt(Math.floor(x), Math.floor(y - .22)) || wallAt(Math.floor(x), Math.floor(y + .22));
  }

  function spawnPatient() {
    var pool = ITEMS.slice(); YG.shuffle(pool);
    var n = 2 + YG.randInt(2);
    var needs = pool.slice(0, n).map(function (it) { return it.t; });
    var colors = ['#fca5a5', '#93c5fd', '#fcd34d', '#c4b5fd', '#f9a8d4', '#fdba74'];
    patients.push({ needs: needs, patience: 70, color: colors[YG.randInt(colors.length)] });
  }
  function near() {
    var cands = [
      { type: STATION.RECEPT, x: 4.5, y: .95, label: '接诊台' },
      { type: STATION.TOOL, x: .95, y: 5.5, label: '器械台' },
      { type: STATION.CHAIR, x: 10.95, y: 5.5, label: '治疗椅' },
      { type: STATION.PAY, x: 5.5, y: 10.95, label: '收银台' }
    ];
    var bestD = 1.9, obj = null, i, d;
    for (i = 0; i < cands.length; i++) {
      d = Math.hypot(px - cands[i].x, py - cands[i].y);
      if (d < bestD) { bestD = d; obj = cands[i]; }
    }
    return obj;
  }
  function accept() {
    if (active) { showMsg('先看完手上的病人'); YG.bad(); return; }
    if (!patients.length) { showMsg('候诊区暂时没人'); YG.bad(); return; }
    active = patients.shift();
    active.idx = 0; active.pain = 0; active.done = false;
    tool = null; score += 5;
    var names = active.needs.map(function (t) { return itemOf(t).name; });
    showMsg('接诊：需要 ' + names.join('、')); YG.good(); hud();
  }
  function takeTool() {
    if (!active) { showMsg('先到接诊台接一位病人'); YG.bad(); return; }
    if (active.done) { showMsg('治疗已完成，去收银台结账'); YG.click(); return; }
    var t = TOOL_KEYS[YG.randInt(TOOL_KEYS.length)];
    tool = t;
    var want = itemOf(active.needs[active.idx]).tool;
    if (t === want) {
      score += 2;
      showMsg('拿到 ' + TOOLS[t].ic + TOOLS[t].name + '，去治疗椅'); YG.good();
    } else {
      score = Math.max(0, score - 2);
      showMsg('拿错了！当前需要 ' + TOOLS[want].ic + TOOLS[want].name + '，再来一次'); YG.bad();
    }
    hud();
  }
  function treat() {
    if (!active) { showMsg('还没有接诊的病人'); YG.bad(); return; }
    if (active.done) { showMsg('已经治好了，去收银台吧'); YG.click(); return; }
    if (!tool) { showMsg('先去器械台拿器械'); YG.bad(); return; }
    var need = itemOf(active.needs[active.idx]);
    if (tool !== need.tool) {
      score = Math.max(0, score - 2);
      showMsg('器械不对！这位病人现在需要 ' + need.ic + need.name); YG.bad(); hud(); return;
    }
    active.idx++;
    active.pain = Math.min(100, active.pain + 14);
    score += 16; tool = null;
    if (active.idx >= active.needs.length) {
      active.done = true;
      showMsg('治疗完成！去收银台结账');
    } else {
      showMsg('完成 ' + need.ic + need.name + '（' + active.idx + '/' + active.needs.length + '）');
    }
    YG.good(); hud();
  }
  function checkout() {
    if (!active || !active.done) { showMsg('还没有治完的病人可结账'); YG.bad(); return; }
    var fee = 80 + active.needs.length * 30;
    var bonus = active.patience > 25 ? 20 : 0;
    var penalty = Math.round(active.pain / 8);
    cash += fee;
    score += Math.max(5, 40 + bonus - penalty);
    rep = Math.min(100, rep + 1); servedToday++;
    showMsg('结账完成  +¥' + fee); YG.good();
    active = null; tool = null; hud();
  }
  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('这里没有可操作的工位'); YG.bad(); return; }
    if (n.type === STATION.RECEPT) accept();
    else if (n.type === STATION.TOOL) takeTool();
    else if (n.type === STATION.CHAIR) treat();
    else checkout();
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
    patients.forEach(function (p) { p.patience -= dt; });
    var before = patients.length;
    patients = patients.filter(function (p) {
      if (p.patience <= 0) { rep = Math.max(0, rep - 2); showMsg('候诊病人等不及走了，口碑 −2'); YG.bad(); return false; }
      return true;
    });
    if (active && !active.done) {
      active.patience -= dt * .5;
      if (active.patience <= 0) {
        active = null; tool = null; rep = Math.max(0, rep - 2);
        showMsg('病人等不及离开，口碑 −2'); YG.bad();
      }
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
    dayLeft = 60; servedToday = 0; patients = []; active = null; tool = null;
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
    patients = []; active = null; tool = null;
    px = 6.5; py = 6.5; ang = -Math.PI / 2; keys = {};
    msg = ''; msgT = 0; hud();
    spawnPatient(); spawnPatient();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    move(dt); update(dt);
    dayLeft -= dt; spawnT -= dt; if (msgT > 0) msgT -= dt;
    if (spawnT <= 0) { spawnT = 6 + Math.random() * 4; if (patients.length < 4) spawnPatient(); }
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
  function drawWaiting() {
    patients.forEach(function (p, i) {
      var sx = 300 + (i % 2) * 200 + Math.sin(performance.now() / 800 + i) * 6;
      var gy = 322 + Math.floor(i / 2) * 24;
      var sz = 100;
      c.fillStyle = 'rgba(0,0,0,.32)';
      c.beginPath(); c.ellipse(sx, gy + 2, sz * .32, sz * .07, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = p.color; c.fillRect(sx - sz * .18, gy - sz * .6, sz * .36, sz * .6);
      c.fillStyle = '#ffe0b8';
      c.beginPath(); c.arc(sx, gy - sz * .7, sz * .15, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f4c95d'; c.font = 'bold 13px sans-serif'; c.textAlign = 'center';
      c.fillText('🦷 候诊', sx, gy - sz * .92);
      c.fillStyle = p.patience < 16 ? '#f87171' : '#86efac';
      c.fillRect(sx - sz * .18, gy - sz * 1.0, sz * .36 * Math.max(0, Math.min(1, p.patience / 70)), 4);
    });
    if (active) {
      c.fillStyle = 'rgba(8,24,16,.82)'; c.fillRect(258, 250, 284, 62);
      c.strokeStyle = '#a3e635'; c.lineWidth = 2; c.strokeRect(258, 250, 284, 62);
      c.fillStyle = '#a3e635'; c.font = 'bold 13px sans-serif'; c.textAlign = 'left';
      c.fillText('🪑 治疗椅上的病人', 268, 268);
      var text = active.done ? '已治好，去收银台' : ('下一步：' + itemOf(active.needs[active.idx]).ic + itemOf(active.needs[active.idx]).name);
      c.fillStyle = '#f4c95d'; c.fillText(text, 268, 290);
    }
  }
  function stationColor(t) {
    if (t === STATION.RECEPT) return [244, 201, 93];
    if (t === STATION.TOOL) return [56, 189, 248];
    if (t === STATION.CHAIR) return [192, 132, 252];
    if (t === STATION.PAY) return [163, 230, 53];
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
    drawWaiting();

    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17);
    c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 104, 17);
    c.fillStyle = '#86efac';
    c.fillText('口碑 ' + rep, 196, 17);
    c.fillText('候诊 ' + patients.length, 282, 17);
    c.fillText('治愈 ' + servedToday, 364, 17);
    c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 452, 17);

    if (tool) {
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(12, 42, 260, 26);
      c.fillStyle = '#7dd3fc'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left';
      c.fillText('手持器械：' + TOOLS[tool].ic + TOOLS[tool].name, 20, 55);
    }
    if (active && !active.done) {
      var need = itemOf(active.needs[active.idx]);
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(284, 42, 320, 26);
      c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left';
      c.fillText('病历：需 ' + need.ic + need.name + ' · 不适 ' + active.pain, 292, 55);
    }
    var n = near(), hint = '';
    if (n && running) {
      if (n.type === STATION.RECEPT) hint = 'E 接诊下一位';
      else if (n.type === STATION.TOOL) hint = 'E 拿一件器械';
      else if (n.type === STATION.CHAIR) hint = 'E 做一项治疗';
      else hint = 'E 收银结账';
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
  patients = []; active = null; tool = null;
  px = 6.5; py = 6.5; ang = -Math.PI / 2; msg = ''; msgT = 0;
  hud(); draw();
})();
