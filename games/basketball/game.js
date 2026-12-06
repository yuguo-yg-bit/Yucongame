(function () {
  'use strict';
  var ID = 'basketball';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var angle = 55, power = 14, shots = 10, score = 0, over = false;
  var ball = null, hoop = { x: 330, y: 108 }, flying = false, raf = 0, last = 0, msg = '';

  function hud() {
    $('shots').textContent = shots; $('score').textContent = score;
    $('best').textContent = YG.best(ID) || '--';
  }
  function moveHoop() { hoop.x = 210 + Math.random() * 220; }
  function start() {
    score = 0; shots = 10; over = false; flying = false; ball = null; msg = '调整角度与力度，按空格投篮';
    angle = 55; power = 14; moveHoop();
    $('overlay').classList.add('hidden'); hud();
    if (raf) cancelAnimationFrame(raf);
    last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function shoot() {
    if (over || flying || shots <= 0) return;
    var a = angle * Math.PI / 180;
    ball = { x: 62, y: 286, vx: power * Math.cos(a) * .52, vy: -power * Math.sin(a) * .52, scored: false };
    flying = true; shots--; YG.tone(420, .08, 'triangle', .04); hud();
  }
  function adjust(kind, d) {
    if (over) return;
    if (kind === 'angle') angle = Math.max(15, Math.min(80, angle + d));
    else power = Math.max(6, Math.min(24, power + d));
    msg = '角度 ' + angle + '° · 力度 ' + power;
  }
  function update(dt) {
    if (!ball) return;
    ball.x += ball.vx; ball.y += ball.vy; ball.vy += .16;
    if (!ball.scored && ball.vy > 0 && ball.y >= hoop.y && ball.y < hoop.y + 16 &&
        ball.x > hoop.x - 26 && ball.x < hoop.x + 26) {
      ball.scored = true; score += 20; YG.good(); msg = '空心入网 +20！';
    }
    if (ball.y > H + 20 || ball.x > W + 20) {
      if (!ball.scored) { score = Math.max(0, score - 2); msg = '没进，再接再厉'; }
      ball = null; flying = false;
      if (shots <= 0) finish(); else moveHoop();
    }
  }
  function draw() {
    ctx.fillStyle = '#081710'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.03)'; ctx.fillRect(0, 300, W, 60);
    ctx.strokeStyle = 'rgba(74,222,128,.12)'; ctx.beginPath(); ctx.moveTo(0, 300); ctx.lineTo(W, 300); ctx.stroke();
    // hoop
    ctx.strokeStyle = '#f4c95d'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(hoop.x - 30, hoop.y); ctx.lineTo(hoop.x + 30, hoop.y); ctx.stroke();
    ctx.strokeStyle = 'rgba(244,201,93,.6)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(hoop.x - 24, hoop.y + 4); ctx.lineTo(hoop.x - 16, hoop.y + 34);
    ctx.moveTo(hoop.x + 24, hoop.y + 4); ctx.lineTo(hoop.x + 16, hoop.y + 34); ctx.stroke();
    ctx.fillStyle = '#f4c95d'; ctx.fillRect(hoop.x - 3, 0, 6, hoop.y - 4);
    // shooter
    ctx.fillStyle = '#86efac'; ctx.fillRect(48, 280, 28, 26);
    if (ball) {
      ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(ball.x, ball.y, 10, 0, 7); ctx.fill();
      ctx.strokeStyle = '#fed7aa'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(ball.x - 10, ball.y); ctx.lineTo(ball.x + 10, ball.y);
      ctx.moveTo(ball.x, ball.y - 10); ctx.lineTo(ball.x, ball.y + 10); ctx.stroke();
    } else {
      var a = angle * Math.PI / 180;
      ctx.strokeStyle = 'rgba(163,230,53,.5)'; ctx.lineWidth = 1; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(62, 286);
      ctx.lineTo(62 + power * Math.cos(a) * .52 * 30, 286 - power * Math.sin(a) * .52 * 30 + .5 * .16 * 30 * 30);
      ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(62, 286, 10, 0, 7); ctx.fill();
    }
    ctx.fillStyle = '#8fae9e'; ctx.font = '14px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(msg, 12, 24);
  }
  function loop(now) {
    var dt = Math.min(.04, (now - last) / 1000); last = now;
    if (!over) { update(dt); draw(); raf = requestAnimationFrame(loop); }
  }
  function finish() {
    over = true; cancelAnimationFrame(raf);
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '投篮结束';
    $('ovText').textContent = '10 次投篮得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function bind(id, fn) { $(id).addEventListener('pointerdown', function (e) { e.preventDefault(); fn(); }); }
  bind('btnA', function () { adjust('angle', -2); });
  bind('btnB', function () { adjust('angle', 2); });
  bind('btnD', function () { adjust('power', -1); });
  bind('btnU', function () { adjust('power', 1); });
  bind('btnS', shoot);
  document.addEventListener('keydown', function (e) {
    if (over) return;
    if (e.key === 'ArrowLeft') adjust('angle', -2);
    else if (e.key === 'ArrowRight') adjust('angle', 2);
    else if (e.key === 'ArrowUp') adjust('power', 1);
    else if (e.key === 'ArrowDown') adjust('power', -1);
    else if (e.key === ' ') shoot();
    else return;
    e.preventDefault();
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); start();
})();
