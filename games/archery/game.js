/* 射箭高手 · 移动靶 + 风力修正 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'archery';
  var N = 10, score = 0, hits = 0, round = 0, target = { x: W / 2, y: 180, dir: 1 }, wind = 0, arrow = null, running = false, scoreThis = 0;

  function hud() { $('score').textContent = score; $('extra').textContent = hits; $('best').textContent = YG.best(KEY) || '--'; }
  function start() {
    score = 0; hits = 0; round = 0; arrow = null; running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.remove('hidden');
    $('hint').textContent = '看准靶心和风向 · 按确定键射箭'; hud(); nextRound();
  }
  function nextRound() {
    round++; target.x = W / 2; target.y = 150 + Math.random() * 90; target.dir = Math.random() < .5 ? 1 : -1;
    wind = (Math.random() - .5) * 2.4; scoreThis = 0; draw();
  }
  function end() {
    running = false;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = '射箭结束';
    $('ovText').textContent = '得分 ' + score + ' · 命中 ' + hits + '/' + N + ' 箭' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再来一轮'; $('overlay').classList.remove('hidden'); hud(); YG.good();
  }
  function shoot() {
    if (!running || arrow) return;
    arrow = { x: W / 2, y: H - 40, vy: -620, vx: wind * 26 };
    YG.click(); draw();
  }
  function update(dt) {
    target.x += target.dir * (52 + round * 5) * dt;
    if (target.x < 70) { target.x = 70; target.dir = 1; }
    if (target.x > W - 70) { target.x = W - 70; target.dir = -1; }
    if (!arrow) return;
    arrow.y += arrow.vy * dt; arrow.x += arrow.vx * dt;
    if (arrow.y <= target.y + 6) {
      var dist = Math.abs(arrow.x - target.x);
      if (dist < 14) { scoreThis = 10; hits++; YG.good(); }
      else if (dist < 30) { scoreThis = 6; hits++; YG.click(); }
      else if (dist < 52) { scoreThis = 3; YG.click(); }
      else { scoreThis = 0; YG.bad(); }
      score += scoreThis; hud();
      arrow = null;
      if (round >= N) { end(); return; }
      setTimeout(function () { if (running) nextRound(); }, 500);
    }
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(163,230,53,.05)'; for (var y = 0; y < H; y += 34) ctx.fillRect(0, y, W, 1);
    // 靶
    var rings = [['#f87171', 50], ['#f4c95d', 40], ['#22c55e', 30], ['#a3e635', 20], ['#eafff2', 10]];
    rings.forEach(function (r) {
      ctx.fillStyle = r[0]; ctx.beginPath(); ctx.arc(target.x, target.y, r[1], 0, 7); ctx.fill();
    });
    // 支架
    ctx.strokeStyle = '#6b8f78'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(target.x, target.y); ctx.lineTo(target.x, H - 46); ctx.stroke();
    // 弓箭手
    ctx.fillStyle = '#22c55e'; ctx.fillRect(W / 2 - 16, H - 52, 32, 34);
    ctx.fillStyle = '#a3e635'; ctx.beginPath(); ctx.arc(W / 2, H - 60, 12, 0, 7); ctx.fill();
    if (arrow) {
      ctx.strokeStyle = '#eafff2'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(arrow.x, arrow.y); ctx.lineTo(arrow.x - arrow.vx * .025, arrow.y + 18); ctx.stroke();
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#86efac'; ctx.font = '15px sans-serif';
    ctx.fillText('风 ' + (wind > .2 ? '→ ' + Math.abs(wind).toFixed(1) : wind < -.2 ? '← ' + Math.abs(wind).toFixed(1) : '无风'), W / 2, 34);
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.fillText('第 ' + Math.min(N, round) + ' / ' + N + ' 箭', 12, 24);
    if (scoreThis && !arrow) { ctx.fillStyle = '#fde047'; ctx.font = 'bold 20px sans-serif'; ctx.fillText('+' + scoreThis, target.x, target.y - 70); }
  }
  var raf = 0, last = 0;
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (running) update(dt); draw();
  }
  document.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { shoot(); e.preventDefault(); } });
  cv.addEventListener('pointerdown', shoot);
  $('ctrl').addEventListener('click', function (e) { var b = e.target.closest('[data-key="a"]'); if (b) shoot(); });
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); draw(); last = performance.now(); raf = requestAnimationFrame(loop);
})();
