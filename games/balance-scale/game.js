(function () {
  'use strict';
  var ID = 'balance-scale';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var score, running, bestAtStart, level, weights, placed, target, msg, msgT;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = level;
  }
  function setup() {
    var pool = [1, 2, 3, 5, 8, 13];
    weights = pool.slice();
    var sum = 0, tries = 0;
    do {
      YG.shuffle(weights);
      var take = 2 + YG.randInt(3);
      sum = 0;
      for (var i = 0; i < take; i++) sum += weights[i];
      tries++;
    } while (tries < 60 && (sum < 8 || sum > 28));
    target = sum; placed = {};
    msg = '配出 ' + target + ' kg'; msgT = 1.5;
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; level = 1; setup(); hud(); draw();
  }
  function finish() {
    if (!running) return;
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '挑战结束';
    $('ovText').textContent = '通过 ' + (level - 1) + ' 关　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再来一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function current() {
    var s = 0;
    for (var i = 0; i < weights.length; i++) if (placed[i]) s += weights[i];
    return s;
  }
  function toggle(i) {
    if (!running) return;
    placed[i] = !placed[i]; YG.click();
    var s = current();
    if (s === target) {
      var used = 0; for (var k in placed) if (placed[k]) used++;
      score += 30 + (5 - used) * 8; level++; hud(); YG.good();
      msg = '平衡！下一关'; msgT = 1.2;
      setTimeout(function () { if (running) setup(); }, 900);
    } else { msg = s < target ? ('还差 ' + (target - s) + ' kg') : ('超了 ' + (s - target) + ' kg'); msgT = 1; }
    draw();
  }
  function tick() {
    if (!running) return;
    if (msgT > 0) msgT -= .016;
    draw(); requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#8fae9e'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(W / 2, 60); c.lineTo(W / 2, 250); c.stroke();
    c.beginPath(); c.moveTo(120, 250); c.lineTo(520, 250); c.stroke();
    c.fillStyle = '#a3e635'; c.beginPath(); c.moveTo(W / 2, 250); c.lineTo(W / 2 - 18, 285); c.lineTo(W / 2 + 18, 285); c.closePath(); c.fill();
    var s = current(), tilt = Math.max(-.18, Math.min(.18, (target - s) / target * .3));
    c.save(); c.translate(W / 2, 250); c.rotate(tilt);
    c.strokeStyle = '#8fae9e'; c.lineWidth = 4; c.beginPath(); c.moveTo(-190, 0); c.lineTo(190, 0); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.06)'; c.fillRect(-150, 0, 120, 6); c.fillRect(30, 0, 120, 6);
    c.restore();
    c.fillStyle = '#86efac'; c.font = 'bold 15px sans-serif'; c.textAlign = 'center';
    c.fillText('左侧放置砝码', 180, 290);
    c.fillText('目标 ' + target + ' kg', 470, 290);
    c.fillStyle = '#f4c95d'; c.font = 'bold 34px sans-serif';
    c.fillText(s + ' / ' + target + ' kg', W / 2, 120);
    var bw = 88, gap = 12, total = weights.length * bw + (weights.length - 1) * gap, x0 = (W - total) / 2;
    for (var i = 0; i < weights.length; i++) {
      var x = x0 + i * (bw + gap);
      c.fillStyle = placed[i] ? 'rgba(163,230,53,.3)' : 'rgba(255,255,255,.05)';
      c.fillRect(x, 330, bw, 90);
      c.strokeStyle = placed[i] ? '#a3e635' : 'rgba(74,222,128,.3)'; c.lineWidth = 2; c.strokeRect(x, 330, bw, 90);
      c.fillStyle = placed[i] ? '#a3e635' : '#e9f7ef'; c.font = 'bold 30px sans-serif';
      c.fillText(weights[i], x + bw / 2, 385);
      c.font = '11px sans-serif'; c.fillStyle = '#8fae9e'; c.fillText((i + 1) + ' kg键', x + bw / 2, 408);
    }
    if (msgT > 0) { c.fillStyle = '#facc15'; c.font = 'bold 16px sans-serif'; c.fillText(msg, W / 2, 320); }
  }
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) / r.width * W, my = (e.clientY - r.top) / r.height * H;
    var bw = 88, gap = 12, total = weights.length * bw + (weights.length - 1) * gap, x0 = (W - total) / 2;
    if (my >= 330 && my <= 420) for (var i = 0; i < weights.length; i++) { var x = x0 + i * (bw + gap); if (mx >= x && mx <= x + bw) { toggle(i); break; } }
    e.preventDefault();
  });
  window.addEventListener('keydown', function (e) {
    if (e.key >= '1' && e.key <= '6') toggle(Number(e.key) - 1);
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; level = 1; setup(); hud(); draw(); requestAnimationFrame(tick);
})();