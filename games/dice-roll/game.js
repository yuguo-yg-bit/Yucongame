(function () {
  'use strict';
  var ID = 'dice-roll';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var chips = 100, round = 0, streak = 0, d1 = 0, d2 = 0, rolling = false, rollT = 0, choice = 0; // 0选 1大 2小

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + chips;
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '结束');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function reset() { chips = 100; round = 0; streak = 0; d1 = 1; d2 = 1; rolling = false; choice = 0; }
  function roll() {
    if (!running || rolling) return;
    rolling = true; rollT = .7; YG.click();
  }
  function resolve() {
    rolling = false;
    d1 = 1 + YG.randInt(6); d2 = 1 + YG.randInt(6);
    var sum = d1 + d2, big = sum >= 7;
    var win = (choice === 1 && big) || (choice === 2 && !big);
    if (win) {
      streak++; var gain = 20 * streak; chips += gain; addScore(gain); YG.good();
    } else {
      streak = 0; chips -= 20; YG.bad();
    }
    round++;
    if (chips <= 0) finish('筹码输光', '撑了 ' + round + ' 局');
    else if (round >= 20) finish('二十局结束', '剩余筹码 ¥' + chips);
  }
  function drawDie(cx, cy, v, rolling) {
    c.fillStyle = rolling ? '#16482f' : '#eafff2';
    c.fillRect(cx - 42, cy - 42, 84, 84);
    c.strokeStyle = '#a3e635'; c.lineWidth = 2; c.strokeRect(cx - 42, cy - 42, 84, 84);
    if (!rolling) {
      var pips = {
        1: [[0,0]], 2: [[-18,-18],[18,18]], 3: [[-18,-18],[0,0],[18,18]],
        4: [[-18,-18],[18,-18],[-18,18],[18,18]],
        5: [[-18,-18],[18,-18],[0,0],[-18,18],[18,18]],
        6: [[-18,-18],[18,-18],[-18,0],[18,0],[-18,18],[18,18]]
      };
      c.fillStyle = '#0a1710';
      pips[v].forEach(function (p) { c.beginPath(); c.arc(cx + p[0], cy + p[1], 7, 0, Math.PI * 2); c.fill(); });
    } else { c.fillStyle = '#a3e635'; c.font = '30px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', cx, cy); }
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#8fae9e'; c.font = '13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('选大(7-12) 或 小(2-6)，猜对赢筹码，连胜翻倍', W / 2, 28);
    drawDie(W / 2 - 60, 160, d1, rolling);
    drawDie(W / 2 + 60, 160, d2, rolling);
    // 选择按钮
    var opts = [{ n:'大', v:1, col:'#f87171' }, { n:'小', v:2, col:'#60a5fa' }];
    opts.forEach(function (o, i) {
      var bx = W / 2 - 100 + i * 110, by = 280;
      c.fillStyle = choice === o.v ? o.col : 'rgba(255,255,255,.07)';
      c.fillRect(bx, by, 90, 42);
      c.strokeStyle = o.col; c.lineWidth = 2; c.strokeRect(bx, by, 90, 42);
      c.fillStyle = choice === o.v ? '#fff' : o.col; c.font = 'bold 18px sans-serif'; c.fillText(o.n, bx + 45, by + 21);
    });
    c.fillStyle = '#a3e635'; c.fillRect(W / 2 - 50, 346, 100, 42);
    c.fillStyle = '#062014'; c.font = 'bold 16px sans-serif'; c.fillText('掷骰', W / 2, 367);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif';
    c.fillText('第 ' + round + '/20 局 · 连胜 ' + streak + ' · 筹码 ¥' + chips, W / 2, 410);
  }
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (rolling) { rollT -= dt; if (rollT <= 0) resolve(); }
    draw(); raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; reset(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    if (y >= 280 && y <= 322) {
      var i = Math.floor((x - (W / 2 - 100)) / 110);
      if (i === 0) choice = 1; else if (i === 1) choice = 2;
      YG.click();
    } else if (y >= 346 && y <= 388) roll();
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === '1') choice = 1;
    else if (e.key === '2') choice = 2;
    else if (e.code === 'Space') roll();
  });
  reset(); hud(); draw();
})();
