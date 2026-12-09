(function () {
  'use strict';
  var ID = 'bomb-defuse';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var COLORS = ['#f87171', '#7dd3fc', '#a3e635', '#f4c95d', '#c4b5fd', '#f472b6'];
  var NAMES = ['红', '蓝', '绿', '黄', '紫', '粉'];
  var seq = [], idx = 0, wires = [], score = 0, level = 1, timeLeft = 12, running = false, raf, last, flashT = 0, showSeq = true;

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = seq.length - idx; $('best').textContent = YG.best(ID) || '--'; }
  function gen() {
    wires = []; for (var i = 0; i < 6; i++) wires.push(YG.randInt(6));
    seq = []; for (var j = 0; j < Math.min(3 + level, 8); j++) seq.push(YG.randInt(6));
    idx = 0; timeLeft = 12; showSeq = true; flashT = 0;
  }
  function start() { score = 0; level = 1; gen(); running = true; $('overlay').classList.add('hidden'); hud(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '通过 ' + (level - 1) + ' 关，得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function cut(i) {
    if (!running || showSeq) return;
    if (wires[i] === seq[idx]) {
      idx++; score += 30 + level * 5; YG.good();
      wires[i] = -1;
      if (idx >= seq.length) { score += 150; level++; gen(); }
      hud();
    } else { end('剪错线，爆炸了！'); YG.bad(); }
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (showSeq) {
      flashT += dt;
      if (flashT > 2.2) { showSeq = false; timeLeft = 12; }
    } else {
      timeLeft -= dt; if (timeLeft <= 0) { end('超时，爆炸了！'); return; }
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#7a2410'; c.beginPath(); c.arc(W / 2, 200, 70, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f4c95d'; c.font = '48px sans-serif'; c.textAlign = 'center'; c.fillText('💣', W / 2, 218);
    for (var i = 0; i < 6; i++) {
      var x = 90 + i * 125;
      c.strokeStyle = wires[i] >= 0 ? COLORS[wires[i]] : '#2a2a2a';
      c.lineWidth = wires[i] >= 0 ? 12 : 6;
      c.beginPath(); c.moveTo(x, 300); c.lineTo(x, 430); c.stroke();
      c.fillStyle = wires[i] >= 0 ? '#eafff2' : '#444';
      c.beginPath(); c.arc(x, 300, 10, 0, Math.PI * 2); c.fill();
      c.fillStyle = wires[i] >= 0 ? COLORS[wires[i]] : '#444';
      c.font = '14px sans-serif'; c.textAlign = 'center'; c.fillText(NAMES[Math.max(0, wires[i])], x, 456);
    }
    if (showSeq) {
      var step = Math.floor(flashT / .45);
      var show = seq[Math.min(step, seq.length - 1)];
      c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(W / 2 - 200, 40, 400, 44);
      c.fillStyle = '#f4c95d'; c.font = '18px sans-serif'; c.textAlign = 'center';
      c.fillText('记住顺序：第 ' + Math.min(step + 1, seq.length) + ' 根是 ' + NAMES[show] + ' 线', W / 2, 68);
      c.strokeStyle = COLORS[show]; c.lineWidth = 4; c.beginPath(); c.moveTo(W / 2 - 40, 80); c.lineTo(W / 2 + 40, 80); c.stroke();
    } else {
      c.fillStyle = '#86efac'; c.font = '18px sans-serif'; c.textAlign = 'center';
      c.fillText('按提示顺序剪线！下一个：' + (idx < seq.length ? NAMES[seq[idx]] + '线' : '完成'), W / 2, 60);
      c.fillStyle = timeLeft < 4 ? '#f87171' : '#f4c95d'; c.font = '16px sans-serif';
      c.fillText('剩余 ' + timeLeft.toFixed(1) + 's', W / 2, 86);
    }
  }
  window.addEventListener('keydown', function (e) {
    if (e.key >= '1' && e.key <= '6') cut(Number(e.key) - 1);
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width);
    for (var i = 0; i < 6; i++) { if (Math.abs(mx - (90 + i * 125)) < 60) { cut(i); break; } }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
