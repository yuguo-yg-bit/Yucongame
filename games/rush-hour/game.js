(function () {
  'use strict';
  var ID = 'rush-hour';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, raf = 0, timer = 0, bestAtStart = 0;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
  }
  function extra(v) { $('extra').textContent = v; }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf); clearInterval(timer); clearTimeout(timer);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '游戏结束';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function begin() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; hud();
  }

  var LEVELS = [
    [{x:1,y:2,len:2,d:'h',red:1}, {x:3,y:2,len:2,d:'v'}, {x:4,y:1,len:2,d:'h'}, {x:1,y:4,len:2,d:'h'}],
    [{x:0,y:3,len:2,d:'h',red:1}, {x:2,y:2,len:2,d:'v'}, {x:3,y:3,len:2,d:'v'}, {x:4,y:4,len:2,d:'h'}],
    [{x:0,y:2,len:2,d:'h',red:1}, {x:2,y:1,len:3,d:'v'}, {x:3,y:2,len:2,d:'v'}, {x:4,y:1,len:2,d:'h'}, {x:4,y:3,len:2,d:'h'}]
  ];
  var cv = $('cv'), c = cv.getContext('2d');
  var cars = [], lvl = 0, sel = 0, moves = 0, t0 = 0;
  var CS = 62, OX = 121, OY = 60;
  function cells(car) {
    var a = [];
    for (var i = 0; i < car.len; i++) a.push(car.d === 'h' ? [car.x + i, car.y] : [car.x, car.y + i]);
    return a;
  }
  function free(car, dx, dy) {
    var occ = {};
    cars.forEach(function (o, i) {
      if (i === sel) return;
      cells(o).forEach(function (p) { occ[p[0] + ',' + p[1]] = 1; });
    });
    var test = {x: car.x + dx, y: car.y + dy, len: car.len, d: car.d};
    var cs = cells(test);
    for (var i = 0; i < cs.length; i++) {
      if (cs[i][0] < 0 || cs[i][0] > 5 || cs[i][1] < 0 || cs[i][1] > 5) return false;
      if (occ[cs[i][0] + ',' + cs[i][1]]) return false;
    }
    return true;
  }
  function shift(dx, dy) {
    if (!running) return;
    var car = cars[sel]; if (!car) return;
    if ((car.d === 'h' && dy !== 0) || (car.d === 'v' && dx !== 0)) return;
    if (!free(car, dx, dy)) { YG.bad(); return; }
    car.x += dx; car.y += dy; moves++; extra(moves); YG.click(); draw();
    if (car.red && car.x + car.len >= 6) {
      var bonus = Math.max(10, 600 - moves * 12 - Math.floor((Date.now() - t0) / 1000) * 8);
      score += bonus; hud(); draw();
      if (lvl >= LEVELS.length - 1) { finish('三关全部通关！'); return; }
      setTimeout(function () { lvl++; load(); }, 700);
    }
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 640, 480);
    c.strokeStyle = 'rgba(74,222,128,.14)'; c.lineWidth = 1;
    for (var i = 0; i <= 6; i++) {
      c.beginPath(); c.moveTo(OX + i * CS, OY); c.lineTo(OX + i * CS, OY + 6 * CS); c.stroke();
      c.beginPath(); c.moveTo(OX, OY + i * CS); c.lineTo(OX + 6 * CS, OY + i * CS); c.stroke();
    }
    c.fillStyle = '#f4c95d'; c.fillRect(OX + 6 * CS, OY + cars[0].y * CS + 8, 26, CS - 16);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.textAlign = 'center'; c.fillText('出口', OX + 6 * CS + 13, OY - 10);
    cars.forEach(function (car, i) {
      var x = OX + car.x * CS, y = OY + car.y * CS;
      var w = car.d === 'h' ? car.len * CS - 6 : CS - 6;
      var h = car.d === 'v' ? car.len * CS - 6 : CS - 6;
      c.fillStyle = car.red ? '#ef4444' : (i % 2 ? '#2563eb' : '#22c55e');
      if (i === sel) c.strokeStyle = '#f4c95d'; else c.strokeStyle = 'rgba(255,255,255,.25)';
      c.lineWidth = i === sel ? 3 : 1;
      c.beginPath(); c.roundRect(x + 3, y + 3, w, h, 10); c.fill(); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.75)'; c.font = '11px sans-serif'; c.textAlign = 'center';
      c.fillText(String(i + 1), x + w / 2 + 3, y + h / 2 + 4);
    });
    c.fillStyle = '#8fae9e'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('关卡 ' + (lvl + 1) + '/3　选中第 ' + (sel + 1) + ' 辆车', 14, 26);
  }
  function load() {
    cars = LEVELS[lvl].map(function (o) { return {x: o.x, y: o.y, len: o.len, d: o.d, red: !!o.red}; });
    sel = 0; moves = 0; extra(0); t0 = Date.now(); draw(); hud();
  }
  function start() { begin(); lvl = 0; load(); }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = parseInt(e.key, 10);
    if (k >= 1 && k <= cars.length) { sel = k - 1; draw(); return; }
    if (e.key === 'ArrowLeft') shift(-1, 0);
    else if (e.key === 'ArrowRight') shift(1, 0);
    else if (e.key === 'ArrowUp') shift(0, -1);
    else if (e.key === 'ArrowDown') shift(0, 1);
    else return;
    e.preventDefault();
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * 640, y = (e.clientY - r.top) / r.height * 480;
    var gx = Math.floor((x - OX) / CS), gy = Math.floor((y - OY) / CS);
    for (var i = 0; i < cars.length; i++) {
      var hit = cells(cars[i]).some(function (p) { return p[0] === gx && p[1] === gy; });
      if (hit) { sel = i; YG.click(); draw(); break; }
    }
  });
  $('rLeft').addEventListener('click', function () { shift(-1, 0); });
  $('rRight').addEventListener('click', function () { shift(1, 0); });
  $('rUp').addEventListener('click', function () { shift(0, -1); });
  $('rDown').addEventListener('click', function () { shift(0, 1); });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
