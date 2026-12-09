(function () {
  'use strict';
  var ID = 'vet-clinic-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 800, H = 480, FOV = Math.PI / 2.3, RAYS = 150;
  var score, running, raf, last, bestAtStart, day, cash, rep, dayLeft, servedToday, msg, msgT;
  var px, py, ang, keys = {};
  var pets, active, pstate, toolIdx, tempOK, retries;
  var ST = { RECV: 1, TEMP: 2, TOOL: 3, TREAT: 4, MED: 5, CHECKOUT: 6 };
  var PETS = [{ n:'小狗',ic:'🐶'},{n:'小猫',ic:'🐱'},{n:'兔子',ic:'🐰'},{n:'鹦鹉',ic:'🦜'}];
  var TOOLS = ['🩺 听诊器','💉 注射器','🩹 绷带','🔧 器械'];
  var STATIONS = [
    { type: ST.RECV, x: 4.5, y: .95, label: '接诊台', ic: '📋' },
    { type: ST.TEMP, x: .95, y: 4.5, label: '体温计', ic: '🌡️' },
    { type: ST.TOOL, x: 10.95, y: 4.5, label: '器械架', ic: '🧰' },
    { type: ST.TREAT, x: 6.5, y: 10.95, label: '治疗台', ic: '🛏️' },
    { type: ST.MED, x: 2.5, y: 10.95, label: '药房', ic: '💊' },
    { type: ST.CHECKOUT, x: 9.5, y: 10.95, label: '收银台', ic: '💰' }
  ];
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
      if (y === 0 && (x === 4 || x === 5)) return ST.RECV;
      if (x === 0 && (y === 4 || y === 5)) return ST.TEMP;
      if (x === 11 && (y === 4 || y === 5)) return ST.TOOL;
      if (y === 11 && (x === 6 || x === 7)) return ST.TREAT;
      if (y === 11 && (x === 2 || x === 3)) return ST.MED;
      if (y === 11 && (x === 9 || x === 10)) return ST.CHECKOUT;
      return 1;
    }
    return 0;
  }
  function blocked(x, y) {
    return wallAt(Math.floor(x - .22), Math.floor(y)) || wallAt(Math.floor(x + .22), Math.floor(y)) ||
      wallAt(Math.floor(x), Math.floor(y - .22)) || wallAt(Math.floor(x), Math.floor(y + .22));
  }
  function spawnPet() {
    var pet = PETS[YG.randInt(PETS.length)];
    pets.push({ pet: pet, needTool: YG.randInt(TOOLS.length), needTemp: 2 + YG.randInt(2), patience: 72, color: ['#fca5a5','#93c5fd','#fcd34d','#c4b5fd'][YG.randInt(4)] });
  }
  function near() { var best = 1.9, obj = null, d; for (var i = 0; i < STATIONS.length; i++) { d = Math.hypot(px - STATIONS[i].x, py - STATIONS[i].y); if (d < best) { best = d; obj = STATIONS[i]; } } return obj; }
  function acceptPet() {
    if (!pets.length) { showMsg('暂时没有预约'); YG.bad(); return; }
    active = pets.shift(); pstate = 'need-temp'; retries = 0; tempOK = false; toolIdx = -1;
    score += 6; showMsg('接诊：' + active.pet.ic + active.pet.n + '，体温' + active.needTemp + '级，需要' + TOOLS[active.needTool]); YG.good(); hud();
  }
  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('这里没有可操作的设备'); YG.bad(); return; }
    if (n.type === ST.RECV) { acceptPet(); return; }
    if (n.type === ST.TEMP) {
      if (!active || (pstate !== 'need-temp' && pstate !== 'temp-done')) { showMsg('先接诊'); YG.bad(); return; }
      tempOK = Math.random() < .7;
      pstate = 'temp-done'; score += 4;
      showMsg(tempOK ? '体温正常，去器械架取工具' : '体温偏高，复测一次'); YG.good(); hud(); return;
    }
    if (n.type === ST.TOOL) {
      if (!active || (pstate !== 'temp-done' && pstate !== 'tool-got')) { showMsg('先量体温'); YG.bad(); return; }
      toolIdx = active.needTool; pstate = 'tool-got'; showMsg('取到 ' + TOOLS[toolIdx] + '，去治疗台'); YG.click(); hud(); return;
    }
    if (n.type === ST.TREAT) {
      if (!active) { showMsg('还没有要治的宠物'); YG.bad(); return; }
      if (pstate !== 'tool-got' && pstate !== 'treating') { showMsg('先量体温、取工具'); YG.bad(); return; }
      if (toolIdx !== active.needTool) { score = Math.max(0, score - 3); showMsg('工具不对，治疗失败'); YG.bad(); hud(); return; }
      var ok = Math.random() < .68;
      if (ok) { pstate = 'treated'; score += 8; showMsg('治疗成功！去药房拿药'); YG.good(); }
      else { retries++; score = Math.max(0, score - 2); showMsg('手抖了，再治一次'); YG.bad(); }
      hud(); return;
    }
    if (n.type === ST.MED) {
      if (!active || pstate !== 'treated') { showMsg('还没有治好的宠物'); YG.bad(); return; }
      pstate = 'medicated'; score += 10; showMsg('喂好药了，去收银台结账'); YG.good(); hud(); return;
    }
    if (n.type === ST.CHECKOUT) {
      if (!active || pstate !== 'medicated') { showMsg('还没有看完的宠物'); YG.bad(); return; }
      var fee = 70 + (tempOK ? 25 : 0) - retries * 6;
      cash += fee; score += 45 + (tempOK ? 25 : 0) - retries * 4 + (active.patience > 25 ? 15 : 0);
      rep = Math.min(100, rep + (tempOK ? 2 : 1)); servedToday++;
      showMsg('结账 +¥' + fee + (tempOK ? ' 完美诊疗！' : '')); YG.good();
      active = null; pstate = 'none'; retries = 0; hud(); return;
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
    pets.forEach(function (o) { o.patience -= dt; });
    pets = pets.filter(function (o) {
      if (o.patience <= 0) { rep = Math.max(0, rep - 3); showMsg('主人等不及带走了，口碑 −3'); YG.bad(); return false; }
      return true;
    });
    if (active) active.patience -= dt * .35;
    if (active && active.patience <= 0) { active = null; pstate = 'none'; rep = Math.max(0, rep - 3); showMsg('宠物主人离开了，口碑 −3'); YG.bad(); }
  }
  function endDay() {
    if (!running) return;
    score += Math.round(rep * .4 + cash * .01 + servedToday * 8); hud();
    if (day >= 30) { finish(); return; }
    day++; cash = Math.max(0, cash - (110 + day * 7)); dayLeft = 62; servedToday = 0;
    pets = []; active = null; pstate = 'none';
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
    pets = []; active = null; pstate = 'none'; retries = 0; toolIdx = -1;
    px = 6.5; py = 6.5; ang = -Math.PI / 2; keys = {}; msg = ''; msgT = 0; hud();
    spawnPet(); spawnPet(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    move(dt); update(dt); dayLeft -= dt; if (msgT > 0) msgT -= dt;
    if (Math.random() < dt * .5 && pets.length < 4) spawnPet();
    if (dayLeft <= 0) endDay();
    draw(); raf = requestAnimationFrame(tick);
  }
  function cast(a) {
    var dx = Math.cos(a), dy = Math.sin(a), d = 0;
    for (var s = 0; s < 210; s++) { d += .04; var t = wallAt(Math.floor(px + dx * d), Math.floor(py + dy * d)); if (t) return { d: d, type: t }; }
    return { d: 8.4, type: 0 };
  }
  function stationColor(t) {
    if (t === ST.RECV) return [244, 201, 93];
    if (t === ST.TEMP) return [167, 139, 250];
    if (t === ST.TOOL) return [250, 204, 21];
    if (t === ST.TREAT) return [56, 189, 248];
    if (t === ST.MED) return [129, 140, 248];
    if (t === ST.CHECKOUT) return [74, 222, 128];
    return [34, 197, 94];
  }
  function drawPets() {
    pets.forEach(function (o, i) {
      var sx = 300 + (i % 2) * 200 + Math.sin(performance.now() / 720 + i) * 8, gy = 320 + Math.floor(i / 2) * 24, size = 110;
      c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(sx, gy + 2, size * .3, size * .07, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = o.color; c.fillRect(sx - size * .16, gy - size * .62, size * .32, size * .62);
      c.fillStyle = '#ffe0b8'; c.beginPath(); c.arc(sx, gy - size * .72, size * .15, 0, Math.PI * 2); c.fill();
      c.font = '20px sans-serif'; c.textAlign = 'center'; c.fillText(o.pet.ic, sx, gy - size * .95);
      c.fillStyle = o.patience < 18 ? '#f87171' : '#86efac'; c.fillRect(sx - size * .18, gy - size * 1.04, size * .36 * Math.max(0, Math.min(1, o.patience / 72)), 4);
    });
  }
  function draw() {
    var i;
    c.fillStyle = '#0a160f'; c.fillRect(0, 0, W, H / 2);
    c.fillStyle = '#14291b'; c.fillRect(0, H / 2, W, H / 2);
    c.strokeStyle = 'rgba(74,222,128,.1)'; c.lineWidth = 1;
    for (i = 1; i <= 6; i++) { c.beginPath(); c.moveTo(0, 240 + 180 / i); c.stroke(); }
    for (i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(400 + i * 26, 240); c.lineTo(400 + i * 300, 480); c.stroke(); }
    for (i = 0; i < RAYS; i++) {
      var a = ang - FOV / 2 + (i / RAYS) * FOV, hit = cast(a);
      var h = Math.min(520, (250 / Math.max(hit.d, .18)) * 1.05), shade = Math.max(.3, 1 - hit.d / 9), col = stationColor(hit.type);
      c.fillStyle = 'rgb(' + Math.round(col[0] * shade) + ',' + Math.round(col[1] * shade) + ',' + Math.round(col[2] * shade) + ')';
      c.fillRect(i * (W / RAYS), 240 - h / 2, W / RAYS + 1, h);
      if (hit.type && hit.type !== 1 && h > 30) { c.fillStyle = 'rgba(8,24,16,.5)'; c.fillRect(i * (W / RAYS), 240 - h * .3, W / RAYS + 1, h * .18); }
    }
    drawPets();
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17); c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 104, 17);
    c.fillStyle = '#86efac'; c.fillText('口碑 ' + rep, 196, 17); c.fillText('候诊 ' + pets.length, 282, 17);
    c.fillText('诊疗 ' + servedToday, 364, 17); c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 452, 17);
    if (active) {
      var st = pstate === 'need-temp' ? '去体温计量温' : pstate === 'temp-done' ? '去器械架取' + TOOLS[active.needTool]
        : pstate === 'tool-got' ? '去治疗台治疗' : pstate === 'treated' ? '去药房喂药' : '去收银台结账';
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(12, 42, 520, 26);
      c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.fillText('接诊中：' + st, 20, 55);
    }
    var n = near(), hint = '';
    if (n && running) {
      if (n.type === ST.RECV) hint = 'E 接诊'; else if (n.type === ST.TEMP) hint = 'E 量体温';
      else if (n.type === ST.TOOL) hint = 'E 取工具'; else if (n.type === ST.TREAT) hint = 'E 治疗';
      else if (n.type === ST.MED) hint = 'E 喂药'; else hint = 'E 结账';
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
    ['pointerup','pointercancel','pointerleave'].forEach(function (ev) { el.addEventListener(ev, function () { keys[key] = false; }); });
  }
  bindHold('mLeft','left'); bindHold('mRight','right'); bindHold('mFwd','fwd'); bindHold('mBack','back');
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
  pets = []; active = null; pstate = 'none'; px = 6.5; py = 6.5; ang = -Math.PI / 2; msg = ''; msgT = 0;
  hud(); draw();
})();
