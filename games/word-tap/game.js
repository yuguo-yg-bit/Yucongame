(function () {
  'use strict';
  var ID = 'word-tap';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var WORDS = ['CAT', 'DOG', 'SUN', 'STAR', 'FISH', 'BIRD', 'TREE', 'MOON', 'BLUE', 'GREEN', 'RIVER', 'CLOUD', 'LION', 'BEAR'];
  var letters = [], word = '', idx = 0, score = 0, combo = 0, timeLeft = 60, running = false, raf, last;

  function genLetters() {
    var pool = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    letters = [];
    for (var i = 0; i < 16; i++) letters.push(pool[YG.randInt(pool.length)]);
    for (var j = 0; j < word.length; j++) letters[j] = word[j];
    YG.shuffle(letters);
  }
  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = Math.max(0, Math.ceil(timeLeft)); $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; combo = 0; timeLeft = 60; nextWord(); running = true;
    $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function nextWord() { word = WORDS[YG.randInt(WORDS.length)]; idx = 0; genLetters(); }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function tap(i) {
    if (!running) return;
    if (letters[i] === word[idx]) {
      idx++; score += 15 + combo * 2; combo++; YG.good();
      if (idx >= word.length) { score += 80; nextWord(); }
      hud(); draw();
    } else { combo = 0; score = Math.max(0, score - 5); YG.bad(); hud(); }
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    timeLeft -= dt; if (timeLeft <= 0) { end('时间到了！'); return; }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#86efac'; c.font = '17px sans-serif'; c.textAlign = 'left';
    c.fillText('按顺序点出：', 40, 44);
    c.font = 'bold 34px sans-serif'; c.fillStyle = '#a3e635'; c.textAlign = 'left';
    var shown = '';
    for (var k = 0; k < word.length; k++) shown += (k < idx ? word[k] : '_') + ' ';
    c.fillText(shown, 190, 48);
    for (var i = 0; i < letters.length; i++) {
      var col = i % 8, row = Math.floor(i / 8), x = 90 + col * 80, y = 110 + row * 82;
      c.fillStyle = '#1c4a30'; c.fillRect(x, y, 66, 66);
      c.strokeStyle = 'rgba(74,222,128,.4)'; c.lineWidth = 1; c.strokeRect(x, y, 66, 66);
      c.fillStyle = '#eafff2'; c.font = 'bold 32px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(letters[i], x + 33, y + 34);
    }
    c.textBaseline = 'alphabetic';
    c.fillStyle = '#f4c95d'; c.font = '14px sans-serif'; c.textAlign = 'right'; c.fillText('剩余 ' + Math.max(0, Math.ceil(timeLeft)) + 's · 连击 ' + combo, W - 30, 44);
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = e.key.toUpperCase();
    for (var i = 0; i < letters.length; i++) if (letters[i] === k) { tap(i); break; }
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
    for (var i = 0; i < letters.length; i++) {
      var col = i % 8, row = Math.floor(i / 8), x = 90 + col * 80, y = 110 + row * 82;
      if (mx >= x && mx <= x + 66 && my >= y && my <= y + 66) { tap(i); break; }
    }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
