/* 图案解锁 · 观察连线顺序并复现九宫格手势 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'pattern-lock';
  var CX = W / 2, CY = 250, R = 62;
  var seq = [], input = [], phase = 'idle', score = 0, level = 1, showCount = 0, down = false;

  function pos(i) { return { x: CX + (i % 3 - 1) * R, y: CY + (Math.floor(i / 3) - 1) * R }; }
  function hud() { $('score').textContent = score; $('extra').textContent = level; $('best').textContent = YG.best(KEY) || '--'; }
  function start() {
    score = 0; level = 1; seq = []; input = []; phase = 'idle';
    $('overlay').classList.add('hidden'); $('ctrl').classList.add('hidden');
    $('hint').textContent = '记住连线顺序，再按同样顺序划出来'; hud(); nextLevel();
  }
  function nextLevel() {
    var n = Math.min(9, 2 + level);
    seq = []; while (seq.length < n) { var v = YG.randInt(9); if (seq.indexOf(v) < 0) seq.push(v); }
    input = []; phase = 'show'; showCount = 0;
    $('hint').textContent = '观察图案…'; draw();
    var iv = setInterval(function () {
      if (phase !== 'show') { clearInterval(iv); return; }
      showCount++; YG.note(seq[showCount - 1]); draw();
      if (showCount >= seq.length) {
        clearInterval(iv);
        setTimeout(function () { if (phase === 'show') { phase = 'input'; input = []; $('hint').textContent = '现在按相同顺序划出'; draw(); } }, 500);
      }
    }, 520);
  }
  function end() {
    phase = 'done';
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = '图案错误';
    $('ovText').textContent = '得分 ' + score + ' · 到达第 ' + level + ' 关' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再试一次'; $('overlay').classList.remove('hidden'); hud(); YG.bad();
  }
  function nodeAt(x, y) {
    for (var i = 0; i < 9; i++) { var p = pos(i); if (Math.hypot(p.x - x, p.y - y) < 30) return i; }
    return -1;
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#86efac'; ctx.font = '17px sans-serif'; ctx.fillText('第 ' + level + ' 关 · ' + seq.length + ' 个点', W / 2, 52);
    ctx.fillStyle = '#8fae9e'; ctx.font = '13px sans-serif';
    ctx.fillText(phase === 'show' ? '记住顺序…' : phase === 'input' ? '已连 ' + input.length + ' / ' + seq.length : '准备开始', W / 2, 82);
    var line = phase === 'show' ? seq.slice(0, showCount) : input;
    if (line.length > 1) {
      ctx.strokeStyle = phase === 'show' ? '#f4c95d' : '#a3e635'; ctx.lineWidth = 4;
      ctx.beginPath();
      line.forEach(function (i, k) { var p = pos(i); k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
      ctx.stroke();
    }
    for (var i = 0; i < 9; i++) {
      var p = pos(i), lit = line.indexOf(i) >= 0;
      ctx.fillStyle = lit ? (phase === 'show' ? '#f4c95d' : '#a3e635') : 'rgba(34,197,94,.16)';
      ctx.beginPath(); ctx.arc(p.x, p.y, 16, 0, 7); ctx.fill();
      ctx.strokeStyle = lit ? '#eafff2' : 'rgba(74,222,128,.4)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = lit ? '#062014' : '#8fae9e'; ctx.font = '12px sans-serif'; ctx.fillText(i + 1, p.x, p.y + 1);
    }
  }
  function handle(x, y) {
    if (phase !== 'input') return;
    var i = nodeAt(x, y);
    if (i < 0 || input.indexOf(i) >= 0) return;
    input.push(i); YG.click();
    if (input[input.length - 1] !== seq[input.length - 1]) { end(); return; }
    if (input.length >= seq.length) { level++; score += 80 + level * 10; YG.good(); hud(); setTimeout(nextLevel, 420); }
    draw();
  }
  function xy(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
  cv.addEventListener('pointerdown', function (e) { down = true; var p = xy(e); handle(p.x, p.y); });
  cv.addEventListener('pointermove', function (e) { if (down) { var p = xy(e); handle(p.x, p.y); } });
  document.addEventListener('pointerup', function () { down = false; });
  // 键盘：数字键 1-9 依次输入
  document.addEventListener('keydown', function (e) { if (/^[1-9]$/.test(e.key)) handleNode(Number(e.key) - 1); });
  function handleNode(i) {
    if (phase !== 'input' || input.indexOf(i) >= 0) return;
    input.push(i); YG.click();
    if (input[input.length - 1] !== seq[input.length - 1]) { end(); return; }
    if (input.length >= seq.length) { level++; score += 80 + level * 10; YG.good(); hud(); setTimeout(nextLevel, 420); }
    draw();
  }
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); draw();
})();
