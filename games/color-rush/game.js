(function () {
  'use strict';
  var ID = 'color-rush';
  var $ = function (id) { return document.getElementById(id); };
  var gridEl = $('colorGrid');
  var COLORS = [
    { n: '红色', c: '#ef4444' }, { n: '绿色', c: '#22c55e' },
    { n: '蓝色', c: '#3b82f6' }, { n: '黄色', c: '#eab308' }
  ];
  var target = 0, score = 0, left = 30, running = false, timer = 0, tick = 0, switchT = 1000;

  function build() {
    gridEl.innerHTML = '';
    for (var i = 0; i < 16; i++) {
      var d = document.createElement('div');
      d.className = 'color-cell';
      d.setAttribute('data-i', i);
      d.setAttribute('data-key', String(i % 4 + 1));
      gridEl.appendChild(d);
    }
  }
  function paint() {
    var cells = gridEl.children;
    for (var i = 0; i < cells.length; i++) {
      var k = YG.randInt(4);
      cells[i].setAttribute('data-c', k);
      cells[i].style.background = COLORS[k].c;
    }
  }
  function newTarget() {
    target = YG.randInt(4);
    $('targetName').textContent = COLORS[target].n;
    paint();
    switchT = Math.max(340, 1150 - (30 - left) * 26);
  }
  function hud() {
    $('score').textContent = score; $('time').textContent = left;
    $('best').textContent = YG.best(ID) || '--';
  }
  function start() {
    score = 0; left = 30; running = true;
    $('overlay').classList.add('hidden');
    build(); newTarget(); hud();
    clearInterval(timer); clearInterval(tick);
    timer = setInterval(function () { left--; hud(); if (left <= 0) end(); }, 1000);
    tick = setInterval(function () { if (!running) return; switchT -= 100; if (switchT <= 0) newTarget(); }, 100);
  }
  function end() {
    running = false; clearInterval(timer); clearInterval(tick);
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '时间到！';
    $('ovText').textContent = '得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function hit(i) {
    if (!running) return;
    var cells = gridEl.children;
    if (!cells[i]) return;
    var k = Number(cells[i].getAttribute('data-c'));
    if (k === target) { score += 10; YG.good(); }
    else { score = Math.max(0, score - 5); YG.bad(); }
    hud(); newTarget();
  }
  gridEl.addEventListener('click', function (e) {
    var cell = e.target.closest('.color-cell');
    if (cell) hit(Number(cell.getAttribute('data-i')));
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = parseInt(e.key, 10);
    if (k >= 1 && k <= 4) {
      var cells = gridEl.children;
      for (var i = 0; i < cells.length; i++) {
        if (Number(cells[i].getAttribute('data-c')) === k - 1) { hit(i); break; }
      }
    }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  build(); newTarget(); hud();
})();
