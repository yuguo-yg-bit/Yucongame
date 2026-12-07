(function () {
  'use strict';
  var ID = 'color-drop';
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

  var cv = $('cv'), c = cv.getContext('2d');
  var COL = ['#ef4444', '#22c55e', '#3b82f6'];
  var NAM = ['红', '绿', '蓝'];
  var sel = 0, color = 0, y = 40, left = 30, locked = false, last = 0;
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 640, 480);
    for (var i = 0; i < 3; i++) {
      var x = 110 + i * 170;
      c.fillStyle = COL[i]; c.globalAlpha = i === sel ? 1 : .45;
      c.fillRect(x, 400, 130, 58); c.globalAlpha = 1;
      c.strokeStyle = i === sel ? '#f4c95d' : 'rgba(255,255,255,.25)'; c.lineWidth = i === sel ? 3 : 1;
      c.strokeRect(x, 400, 130, 58);
      c.fillStyle = '#04150d'; c.font = 'bold 17px sans-serif'; c.textAlign = 'center';
      c.fillText(NAM[i] + '筐', x + 65, 436);
    }
    c.beginPath(); c.arc(175 + color * 170, y, 20, 0, Math.PI * 2);
    c.fillStyle = COL[color]; c.fill(); c.strokeStyle = '#eafff2'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#8fae9e'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('剩余 ' + left + ' 块　·　接对 ' + Math.max(0, score / 10 | 0), 14, 26);
  }
  function nextBlock() {
    if (left <= 0) { finish('30 块全部落下。'); return; }
    color = YG.randInt(3); y = 40; locked = false;
  }
  function resolve() {
    locked = true;
    if (sel === color) { score += 10; YG.good(); }
    else { score = Math.max(0, score - 5); YG.bad(); }
    left--; extra(left); hud();
    setTimeout(nextBlock, 300);
  }
  function loop(t) {
    if (!running) return;
    var dt = Math.min(50, t - last); last = t;
    if (!locked) {
      y += 4.0 * dt / 16;
      if (y >= 388) resolve();
    }
    draw(); raf = requestAnimationFrame(loop);
  }
  function setSel(i) { sel = (i + 3) % 3; YG.click(); draw(); }
  function start() {
    begin(); sel = 0; color = YG.randInt(3); y = 40; left = 30;
    locked = false; extra(30); hud(); last = performance.now(); loop(last);
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowLeft') setSel(sel - 1);
    else if (e.key === 'ArrowRight') setSel(sel + 1);
    else { var k = parseInt(e.key, 10); if (k >= 1 && k <= 3) setSel(k - 1); else return; }
    e.preventDefault();
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * 640;
    if (x < 240) setSel(0); else if (x < 410) setSel(1); else setSel(2);
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
