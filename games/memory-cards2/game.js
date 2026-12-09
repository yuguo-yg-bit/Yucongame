(function () {
  'use strict';
  var ID = 'memory-cards2';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var ICONS = ['🍎','🍌','🍇','🍓','🍒','🥝','🍑','🥥','🍍','🍉','🥑','🍐'];
  var R = 3, C = 4, CS = 88, OX = 112, OY = 36;
  var cards = [], first = null, second = null, lock = false, moves = 0, matched = 0, time = 0, level = 1;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = matched + '/' + (R * C / 2);
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '完成');
    $('ovText').textContent = (text || '') + '　得分 ' + score + '　用时 ' + Math.round(time) + 's' + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function reset() {
    var n = R * C / 2, deck = [];
    for (var i = 0; i < n; i++) { deck.push(ICONS[i]); deck.push(ICONS[i]); }
    YG.shuffle(deck);
    cards = deck.map(function (ic) { return { ic: ic, open: false, done: false }; });
    first = null; second = null; lock = false; moves = 0; matched = 0; time = 0;
  }
  function flip(idx) {
    if (!running || lock || cards[idx].open || cards[idx].done) return;
    cards[idx].open = true; YG.click();
    if (!first) { first = idx; return; }
    second = idx; moves++; lock = true;
    if (cards[first].ic === cards[second].ic) {
      setTimeout(function () {
        cards[first].done = true; cards[second].done = true;
        matched++; addScore(30 + Math.max(0, 20 - moves)); YG.good();
        first = null; second = null; lock = false;
        if (matched === R * C / 2) finish('全部配对', '翻牌完成！');
      }, 380);
    } else {
      setTimeout(function () {
        cards[first].open = false; cards[second].open = false;
        score = Math.max(0, score - 5); hud(); YG.bad();
        first = null; second = null; lock = false;
      }, 640);
    }
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) {
      var idx = i * C + j, card = cards[idx];
      var x = OX + j * CS, y = OY + i * CS, cs = CS - 8;
      if (card.done) c.fillStyle = 'rgba(74,222,128,.28)';
      else if (card.open) c.fillStyle = 'rgba(163,230,53,.18)';
      else c.fillStyle = 'linear';
      if (!card.open && !card.done) {
        c.fillStyle = '#16482f'; c.fillRect(x, y, cs, cs);
        c.strokeStyle = 'rgba(74,222,128,.35)'; c.lineWidth = 2; c.strokeRect(x, y, cs, cs);
        c.fillStyle = '#a3e635'; c.font = 'bold 28px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('❓', x + cs / 2, y + cs / 2);
      } else {
        c.fillStyle = card.done ? 'rgba(74,222,128,.28)' : 'rgba(163,230,53,.18)'; c.fillRect(x, y, cs, cs);
        c.strokeStyle = card.done ? '#22c55e' : '#a3e635'; c.lineWidth = 2; c.strokeRect(x, y, cs, cs);
        c.font = 'bold 38px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(card.ic, x + cs / 2, y + cs / 2);
      }
    }
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('步数 ' + moves + ' · 时间 ' + Math.round(time) + 's', W / 2, H - 12);
  }
  function frame(now) {
    if (!running) return;
    var dt = (now - last) / 1000; last = now; time += dt; draw();
    raf = requestAnimationFrame(frame);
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
    var j = Math.floor((x - OX) / CS), i = Math.floor((y - OY) / CS);
    if (i >= 0 && i < R && j >= 0 && j < C) flip(i * C + j);
  });
  reset(); hud(); draw();
})();
