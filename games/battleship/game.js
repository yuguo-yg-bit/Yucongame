(function () {
  'use strict';
  var ID = 'battleship';
  var $ = function (id) { return document.getElementById(id); };
  var gridEl = $('seaGrid');
  var N = 6, SIZE = N * N, AMMO = 20;
  var ships = [], owner = {}, state = [], hits = 0, ammo = AMMO, sunk = 0;
  var cursor = 0, running = false;

  function hud() {
    $('hits').textContent = hits; $('ammo').textContent = ammo;
    $('sunk').textContent = sunk + '/3'; $('best').textContent = YG.best(ID) || '--';
  }
  function place() {
    ships = []; owner = {}; state = []; hits = 0; ammo = AMMO; sunk = 0; cursor = 0;
    for (var i = 0; i < SIZE; i++) state[i] = 0;
    var lens = [3, 2, 2];
    for (var s = 0; s < lens.length; s++) {
      var len = lens[s], done = false, tries = 0;
      while (!done && tries++ < 300) {
        var horiz = Math.random() < .5;
        var r = horiz ? YG.randInt(N) : YG.randInt(N - len + 1);
        var c = horiz ? YG.randInt(N - len + 1) : YG.randInt(N);
        var cells = [], ok = true;
        for (var k = 0; k < len; k++) {
          var idx = (r + (horiz ? 0 : k)) * N + (c + (horiz ? k : 0));
          if (owner[idx] !== undefined) { ok = false; break; }
          cells.push(idx);
        }
        if (!ok) continue;
        for (k = 0; k < cells.length; k++) owner[cells[k]] = s;
        ships.push({ cells: cells, hits: 0 });
        done = true;
      }
    }
  }
  function render() {
    gridEl.innerHTML = '';
    for (var i = 0; i < SIZE; i++) {
      var d = document.createElement('div');
      var st = state[i], ch = st === 0 ? '' : (st === 1 ? '·' : (st === 3 ? '🚢' : '💥'));
      d.className = 'sea-cell' + (st === 1 ? ' miss' : '') + (st === 2 ? ' hit' : '') + (st === 3 ? ' sunk' : '') + (i === cursor && running ? ' sel' : '');
      d.textContent = ch; d.setAttribute('data-i', i);
      gridEl.appendChild(d);
    }
  }
  function start() {
    place(); running = true;
    $('overlay').classList.add('hidden'); render(); hud();
  }
  function end(win) {
    running = false;
    var score = hits * 100 + ammo * 50 + (win ? 500 : 0);
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = win ? '舰队全灭！' : '炮弹耗尽';
    $('ovText').textContent = '命中 ' + hits + ' · 击沉 ' + sunk + '/3 · 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再战一局';
    $('overlay').classList.remove('hidden'); hud();
  }
  function fire(i) {
    if (!running || state[i] !== 0) return;
    cursor = i; ammo--;
    var s = owner[i];
    if (s === undefined) { state[i] = 1; YG.tone(220, .09, 'triangle', .04); }
    else {
      state[i] = 2; hits++; ships[s].hits++;
      YG.good();
      if (ships[s].hits === ships[s].cells.length) {
        sunk++;
        for (var k = 0; k < ships[s].cells.length; k++) state[ships[s].cells[k]] = 3;
        YG.tone(880, .18, 'sine', .07);
      }
    }
    render(); hud();
    if (sunk === 3) end(true);
    else if (ammo <= 0) end(false);
  }
  gridEl.addEventListener('click', function (e) {
    var cell = e.target.closest('.sea-cell');
    if (cell) fire(Number(cell.getAttribute('data-i')));
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var r = Math.floor(cursor / N), c = cursor % N;
    if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(N - 1, r + 1);
    else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(N - 1, c + 1);
    else if (e.key === ' ') { fire(cursor); e.preventDefault(); return; }
    else return;
    cursor = r * N + c; e.preventDefault(); render();
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  place(); render(); hud();
})();
