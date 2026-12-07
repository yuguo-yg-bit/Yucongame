(function () {
  'use strict';
  var ID = 'lunar-lander';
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
  var TERRAIN = [40, 40, 150, 150, 250, 250, 360, 360, 430, 430, 320, 320, 200, 200];
  var x = 320, y = 40, vx = 0, vy = 0, fuel = 100, landed = 0, lives = 3, thrust = false, left = false, right = false, busy = false;
  function ground(px) { var i = Math.max(0, Math.min(TERRAIN.length - 1, Math.floor(px / 640 * TERRAIN.length))); return 480 - TERRAIN[i]; }
  function isPad(px) {
    var i = Math.floor(px / 640 * TERRAIN.length);
    return (i === 0 || i === 3 || i === 6 || i === 8);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 640, 480);
    c.fillStyle = '#123521'; c.beginPath(); c.moveTo(0, 480);
    for (var i = 0; i < TERRAIN.length; i++) c.lineTo(i * 640 / TERRAIN.length, 480 - TERRAIN[i]);
    c.lineTo(640, 480); c.closePath(); c.fill();
    c.strokeStyle = '#86efac'; c.lineWidth = 2; c.stroke();
    c.beginPath(); c.moveTo(x, y - 12); c.lineTo(x - 11, y + 12); c.lineTo(x + 11, y + 12); c.closePath();
    c.fillStyle = '#d1d5db'; c.fill(); c.strokeStyle = '#04150d'; c.stroke();
    c.fillStyle = '#a3e635'; c.fillRect(x - 7, y + 7, 14, 7);
    if (thrust && fuel > 0) {
      c.fillStyle = '#f4c95d'; c.beginPath(); c.moveTo(x - 6, y + 14); c.lineTo(x, y + 32 + Math.random() * 12); c.lineTo(x + 6, y + 14); c.closePath(); c.fill();
    }
    c.fillStyle = '#8fae9e'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('燃料 ' + Math.round(fuel) + '　速度 ' + Math.sqrt(vx * vx + vy * vy).toFixed(2), 14, 26);
    c.textAlign = 'right'; c.fillText('成功 ' + landed + '/3　机会 ' + lives, 626, 26);
  }
  function reset() {
    x = 60 + Math.random() * 520; y = 36; vx = (Math.random() - .5) * 1.2;
    vy = 0; fuel = 100; thrust = left = right = false; busy = false;
  }
  function land(ok) {
    busy = true;
    if (ok) {
      var gain = 100 + Math.round(fuel * 2 - Math.abs(vy) * 40);
      score += Math.max(30, gain); landed++; extra(landed + '/3'); hud(); YG.good();
      if (landed >= 3) { draw(); setTimeout(function () { finish('三次着陆全部成功！'); }, 400); return; }
      setTimeout(reset, 700);
    } else {
      lives--; YG.bad();
      if (lives <= 0) { draw(); setTimeout(function () { finish('登月舱耗尽，成功着陆 ' + landed + ' 次。'); }, 400); return; }
      setTimeout(reset, 700);
    }
  }
  function loop() {
    if (!running) return;
    if (!busy) {
      vy += .055;
      if (thrust && fuel > 0) { vy -= .14; fuel -= .55; }
      if (left) vx -= .035;
      if (right) vx += .035;
      vx *= .995;
      x = Math.max(16, Math.min(624, x + vx));
      y += vy;
      if (y >= ground(x) - 10) {
        y = ground(x) - 10;
        if (Math.abs(vy) < 1.1 && Math.abs(vx) < .8 && isPad(x)) land(true);
        else land(false);
      }
    }
    draw(); raf = requestAnimationFrame(loop);
  }
  function start() {
    begin(); landed = 0; lives = 3; extra('0/3'); hud(); reset(); loop();
  }
  function key(e, down) {
    if (!running) return;
    if (e.key === 'ArrowUp') thrust = down;
    else if (e.key === 'ArrowLeft') left = down;
    else if (e.key === 'ArrowRight') right = down;
    else return;
    e.preventDefault();
  }
  window.addEventListener('keydown', function (e) { key(e, true); });
  window.addEventListener('keyup', function (e) { key(e, false); });
  function hold(id, name) {
    var el = $(id);
    el.addEventListener('pointerdown', function (e) { e.preventDefault(); if (running) { if (name === 'thrust') thrust = true; else if (name === 'left') left = true; else right = true; } });
    el.addEventListener('pointerup', function () { if (name === 'thrust') thrust = false; else if (name === 'left') left = false; else right = false; });
    el.addEventListener('pointerleave', function () { if (name === 'thrust') thrust = false; else if (name === 'left') left = false; else right = false; });
  }
  hold('lUp', 'thrust'); hold('lLeft', 'left'); hold('lRight', 'right');

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
