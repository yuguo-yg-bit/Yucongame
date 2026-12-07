
(function () {
  'use strict';
  var ID = 'elevator-sim';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0, timer = 0;
  var FLOORS = 6, floor = 1, doorOpen = false, moving = false, pax = [], delivered = 0, spawnT = 0, pid = 0;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = delivered;
  }
  function finish() {
    running = false; clearInterval(timer);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '调度结束';
    $('ovText').textContent = '共送达 ' + delivered + ' 位乘客，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function paint() {
    var s = $('elShaft'); s.innerHTML = '';
    for (var f = FLOORS; f >= 1; f--) {
      var d = document.createElement('div');
      d.className = 'el-floor' + (f === floor ? ' cur' : '');
      d.innerHTML = '<span class="el-num">' + f + 'F</span><div class="el-car">' + (f === floor ? (doorOpen ? '🚪' : '🛗') : '') + '</div>';
      var w = document.createElement('div'); w.className = 'el-wait';
      pax.forEach(function (p) {
        if (p.floor === f && !p.in) {
          var e = document.createElement('span'); e.className = 'el-pax'; e.textContent = p.to + 'F ' + p.pat;
          w.appendChild(e);
        }
      });
      d.appendChild(w); s.appendChild(d);
    }
    hud();
  }
  function go(f) {
    if (!running || moving) return;
    if (f === floor) { toggleDoor(); return; }
    moving = true; doorOpen = false;
    $('elMsg').textContent = '电梯运行中 → ' + f + 'F';
    YG.click(); paint();
    setTimeout(function () {
      floor = f; moving = false;
      $('elMsg').textContent = '到达 ' + f + 'F';
      YG.tone(520, .1, 'sine', .05);
      paint();
    }, 450);
  }
  function toggleDoor() {
    if (!running || moving) return;
    doorOpen = !doorOpen; YG.click();
    if (doorOpen) {
      var aboard = 0;
      pax.forEach(function (p) {
        if (p.floor === floor && !p.in) { p.in = true; p.toFloor = p.to; aboard++; }
      });
      var dropped = pax.filter(function (p) { return p.in && p.toFloor === floor; });
      if (dropped.length) {
        dropped.forEach(function (p) { p.done = true; delivered++; score += 20 + Math.min(10, p.pat); });
        YG.good(); $('elMsg').textContent = '送达 ' + dropped.length + ' 人 +' + (dropped.length * 20);
      } else if (aboard) { $('elMsg').textContent = aboard + ' 人上梯，送他们去目标楼层'; }
      else $('elMsg').textContent = '门开了，没人上下';
      pax = pax.filter(function (p) { return !p.done; });
      paint();
    } else { $('elMsg').textContent = '门已关闭'; paint(); }
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; delivered = 0; running = true;
    floor = 1; doorOpen = false; moving = false; pax = []; pid = 0; spawnT = 1;
    $('elMsg').textContent = '调度电梯，接送乘客'; paint();
    clearInterval(timer);
    timer = setInterval(function () {
      if (!running) return;
      spawnT--;
      if (spawnT <= 0) {
        spawnT = 5;
        if (pax.length < 7) {
          var f = 1 + YG.randInt(FLOORS), to = 1 + YG.randInt(FLOORS);
          if (to === f) to = to % FLOORS + 1;
          pax.push({ id: ++pid, floor: f, to: to, pat: 20, in: false });
          paint();
        }
      }
      var left = false;
      pax.forEach(function (p) {
        if (!p.in) { p.pat -= 1; if (p.pat <= 0) { left = true; score = Math.max(0, score - 10); } }
      });
      if (left) {
        pax = pax.filter(function (p) { return p.pat > 0 || p.in; });
        YG.bad(); $('elMsg').textContent = '有乘客等不及离开了 −10'; paint();
      }
      if (score < 0) { finish(); return; }
    }, 1000);
  }
  var ctrl = $('elCtrl');
  for (var i = 1; i <= FLOORS; i++) (function (f) { var b = document.createElement('button'); b.textContent = f + 'F'; b.addEventListener('click', function () { go(f); }); ctrl.appendChild(b); })(i);
  $('elDoor').addEventListener('click', toggleDoor);
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key >= '1' && e.key <= '6') { go(parseInt(e.key, 10)); e.preventDefault(); }
    else if (e.key === ' ') { toggleDoor(); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
