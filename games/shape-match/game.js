
(function () {
  'use strict';
  var ID = 'shape-match';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0, t0 = 0;
  var cards = [], open = [], steps = 0, matched = 0, lock = false, cur = 0;
  var SHAPES = ['🌟','🌙','☀️','❄️','🍀','🔥','💧','⚡'];
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = steps;
  }
  function finish() {
    running = false;
    var secs = Math.round((Date.now() - t0) / 1000);
    score += Math.max(20, 260 - (steps - 8) * 8 - secs);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '全部配对！';
    $('ovText').textContent = '用了 ' + steps + ' 步、' + secs + ' 秒完成配对，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function paint() {
    var g = $('smGrid'); g.innerHTML = '';
    cards.forEach(function (c, i) {
      var d = document.createElement('div');
      d.className = 'sm-card' + ((c.flip || c.matched) ? ' flip' : '') + (c.matched ? ' matched' : '') + (i === cur ? ' cur' : '');
      d.innerHTML = '<div class="face">' + (c.matched ? c.s : '✦') + '</div><div class="face front">' + c.s + '</div>';
      d.addEventListener('click', function () { tap(i); });
      g.appendChild(d);
    });
    hud();
  }
  function tap(i) {
    if (!running || lock || cards[i].flip || cards[i].matched) return;
    cur = i; cards[i].flip = true; YG.click();
    if (open.length === 0) { open = [i]; paint(); return; }
    open.push(i); steps++;
    var a = cards[open[0]], b = cards[i];
    if (a.s === b.s) {
      a.matched = b.matched = true; matched++;
      YG.good(); $('smMsg').textContent = '配对成功！';
      open = [];
      if (matched === 8) { paint(); finish(); return; }
    } else {
      lock = true; YG.bad(); $('smMsg').textContent = '不一样，再试试';
      setTimeout(function () {
        a.flip = false; b.flip = false; open = []; lock = false; paint();
      }, 750);
    }
    paint();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; t0 = Date.now();
    steps = 0; matched = 0; open = []; lock = false; cur = 0;
    var deck = [];
    SHAPES.forEach(function (s) { deck.push({ s: s, flip: false, matched: false }); deck.push({ s: s, flip: false, matched: false }); });
    for (var i = deck.length - 1; i > 0; i--) { var j = YG.randInt(i + 1); var t = deck[i]; deck[i] = deck[j]; deck[j] = t; }
    cards = deck; $('smMsg').textContent = '点开两张，找出相同的图形'; paint();
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowRight') { cur = Math.min(15, cur + 1); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { cur = Math.max(0, cur - 1); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { cur = Math.min(15, cur + 4); paint(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { cur = Math.max(0, cur - 4); paint(); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter') { tap(cur); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
