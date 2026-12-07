(function () {
  'use strict';
  var ID = 'number-chain';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, raf = 0, timer = 0, bestAtStart = 0;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
  }
  function extra(v) { $('extra').textContent = v; }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf); clearInterval(timer); clearTimeout(timer);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '游戏结束';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function begin() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; hud();
  }

  var next = 1, cur = 0, left = 60, iv = 0;
  function build() {
    var grid = $('chainGrid'); grid.innerHTML = '';
    var a = []; for (var i = 1; i <= 25; i++) a.push(i);
    YG.shuffle(a);
    for (var i = 0; i < 25; i++) {
      var d = document.createElement('div');
      d.className = 'chain-cell'; d.setAttribute('data-i', i); d.textContent = a[i];
      grid.appendChild(d);
    }
    paint();
  }
  function paint() {
    var cells = $('chainGrid').children;
    for (var i = 0; i < cells.length; i++) {
      cells[i].classList.toggle('sel', i === cur);
      cells[i].classList.toggle('done', Number(cells[i].textContent) < next);
    }
    $('chainTip').textContent = '下一个：' + next + '　剩余 ' + left + ' 秒';
  }
  function pick(i) {
    if (!running) return;
    var cell = $('chainGrid').children[i]; if (!cell) return;
    var v = Number(cell.textContent);
    if (v === next) {
      score += 10; next++; YG.good();
      if (next > 25) { clearInterval(iv); finish('25 个数字全部点完！'); return; }
    } else { score = Math.max(0, score - 2); YG.bad(); }
    hud(); paint();
  }
  function start() {
    begin(); next = 1; cur = 0; left = 60; extra(60); build();
    clearInterval(iv);
    iv = setInterval(function () {
      if (!running) return;
      left--; extra(left); paint();
      if (left <= 0) { clearInterval(iv); finish('时间到，点到 ' + next + '。'); }
    }, 1000);
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = e.key;
    if (k === 'ArrowLeft') cur = Math.max(0, cur - 1);
    else if (k === 'ArrowRight') cur = Math.min(24, cur + 1);
    else if (k === 'ArrowUp') cur = Math.max(0, cur - 5);
    else if (k === 'ArrowDown') cur = Math.min(24, cur + 5);
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); pick(cur); return; }
    else return;
    e.preventDefault(); paint();
  });
  $('chainGrid').addEventListener('click', function (e) {
    var cell = e.target.closest('.chain-cell');
    if (cell) pick(Number(cell.getAttribute('data-i')));
  });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
