(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var holes = [], score = 0, hits = 0, left = 30, playing = false, timer = 0, spawn = 0, current = -1;

  for (var i = 0; i < 9; i++) {
    var h = document.createElement('div');
    h.className = 'hole'; h.dataset.i = i;
    h.innerHTML = '<span class="critter">🦔</span>';
    $('whackGrid').appendChild(h); holes.push(h);
  }
  function updateHud() {
    $('score').textContent = score; $('hits').textContent = hits;
    $('best').textContent = YG.best('whack_best') || '--';
  }
  function clearActive() {
    holes.forEach(function (h) { h.classList.remove('up', 'bad'); });
    current = -1;
  }
  function pop() {
    if (!playing) return;
    clearActive();
    var i = YG.randInt(9);
    var bad = Math.random() < .18;
    holes[i].querySelector('.critter').textContent = bad ? '🐰' : '🐹';
    holes[i].classList.add('up');
    if (bad) holes[i].classList.add('bad');
    current = i;
    spawn = setTimeout(pop, 620 + Math.random() * 520);
  }
  function whack(e) {
    if (!playing) return;
    var h = e.target.closest('.hole'); if (!h) return;
    var i = +h.dataset.i;
    if (i !== current) { YG.tone(160, .1, 'sawtooth', .04); return; }
    var bad = h.classList.contains('bad');
    h.querySelector('.critter').textContent = bad ? '💥' : '⭐';
    if (bad) { score = Math.max(0, score - 15); YG.bad(); }
    else { score += 10; hits++; YG.good(); }
    h.classList.remove('up', 'bad'); current = -1;
    updateHud();
  }
  function end() {
    playing = false; clearTimeout(timer); clearTimeout(spawn); clearActive();
    var isNew = YG.best('whack_best', score);
    $('ovTitle').textContent = '时间到！';
    $('ovText').textContent = '得分 ' + score + '，命中 ' + hits + ' 次' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); updateHud();
  }
  function start() {
    score = 0; hits = 0; left = 30; playing = true;
    $('overlay').classList.add('hidden'); updateHud(); pop();
    timer = setInterval(function () {
      left--;
      if (left <= 0) end();
    }, 1000);
  }
  $('whackGrid').addEventListener('pointerdown', whack);
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  updateHud();
})();
