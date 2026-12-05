(function () {
  'use strict';
  var ID = 'type-rush';
  var $ = function (id) { return document.getElementById(id); };
  var field = $('wordField'), input = $('typeInput');
  var WORDS = ['apple', 'brave', 'cloud', 'dragon', 'eagle', 'forest', 'garden', 'happy', 'island', 'jungle',
    'knight', 'lemon', 'magic', 'night', 'ocean', 'panda', 'queen', 'river', 'sunny', 'tiger',
    'unicorn', 'violet', 'water', 'yellow', 'zebra', 'bridge', 'candle', 'dolphin', 'engine', 'flower',
    'galaxy', 'hammer', 'igloo', 'jacket', 'kitten', 'ladder', 'meteor', 'nature', 'orange', 'planet',
    'quartz', 'rocket', 'silver', 'temple', 'winter', 'youth', 'zephyr', 'meadow', 'copper', 'crystal'];
  var words = [], score = 0, combo = 0, left = 90, running = false, timer = 0, raf = 0, last = 0, spawnT = 0, speed = 14;

  function hud() {
    $('score').textContent = score; $('combo').textContent = combo;
    $('time').textContent = left; $('best').textContent = YG.best(ID) || '--';
  }
  function renderWords() {
    var nodes = field.querySelectorAll('.word-item');
    for (var i = 0; i < nodes.length; i++) nodes[i].parentNode.removeChild(nodes[i]);
    var v = input.value.trim().toLowerCase();
    for (var j = 0; j < words.length; j++) {
      var it = words[j], node = document.createElement('div');
      node.className = 'word-item' + (v === it.w ? ' hot' : '');
      node.textContent = it.w;
      node.style.top = it.y + 'px';
      field.appendChild(node);
    }
  }
  function start() {
    words = []; score = 0; combo = 0; left = 90; running = true; spawnT = 200; speed = 14;
    input.value = ''; $('overlay').classList.add('hidden'); hud(); renderWords();
    try { input.focus(); } catch (e) {}
    last = performance.now();
    clearInterval(timer);
    timer = setInterval(function () { left--; hud(); if (left <= 0) end(); }, 1000);
  }
  function end() {
    running = false; clearInterval(timer);
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '时间到！';
    $('ovText').textContent = '得分 ' + score + ' · 最高连击 ' + combo + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (!running) return;
    spawnT -= dt * 1000;
    if (spawnT <= 0) {
      words.push({ w: WORDS[YG.randInt(WORDS.length)], y: -32 });
      spawnT = Math.max(430, 1350 - (90 - left) * 9);
      speed = 14 + (90 - left) * .38;
    }
    for (var i = words.length - 1; i >= 0; i--) {
      words[i].y += speed * dt;
      if (words[i].y > 336) { words.splice(i, 1); combo = 0; hud(); }
    }
    renderWords();
  }
  input.addEventListener('input', function () {
    if (!running) return;
    var v = input.value.trim().toLowerCase();
    renderWords();
    if (!v) return;
    for (var i = 0; i < words.length; i++) {
      if (words[i].w === v) {
        var it = words[i];
        var pts = Math.round(10 + (336 - it.y) / 14) * (1 + Math.min(combo, 10));
        words.splice(i, 1); score += pts; combo++;
        YG.good(); input.value = ''; hud(); renderWords(); return;
      }
    }
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); input.value = ''; renderWords(); }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
