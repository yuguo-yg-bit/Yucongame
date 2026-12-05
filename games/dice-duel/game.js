(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var my = 0, cpu = 0, round = 0, wins = 0, rolling = false;
  var PIPS = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  try { wins = JSON.parse(localStorage.getItem('yg_dice_wins') || '0') || 0; } catch (e) {}
  function hud() { $('myScore').textContent = my; $('cpuScore').textContent = cpu; $('best').textContent = wins; }
  function end(win) {
    if (win) { wins++; try { localStorage.setItem('yg_dice_wins', String(wins)); } catch (e) {} }
    $('ovIcon').textContent = win ? '🏆' : '😵';
    $('ovTitle').textContent = win ? '你赢了！' : '电脑获胜';
    $('ovText').textContent = '最终比分 ' + my + ' : ' + cpu + '，再来一局？';
    $('ovAgain').textContent = '再来一局'; $('overlay').classList.remove('hidden'); hud(); YG.tone(win ? 660 : 180, .3, win ? 'sine' : 'sawtooth', .08);
  }
  function roll() {
    if (rolling) return;
    rolling = true; $('msg').textContent = '骰子滚动中…';
    var n = 0;
    var iv = setInterval(function () {
      $('myDie').textContent = PIPS[1 + YG.randInt(6)];
      $('cpuDie').textContent = PIPS[1 + YG.randInt(6)];
      if (++n < 10) return;
      clearInterval(iv);
      var a = 1 + YG.randInt(6), b = 1 + YG.randInt(6);
      $('myDie').textContent = PIPS[a]; $('cpuDie').textContent = PIPS[b];
      round++;
      if (a > b) { my++; $('msg').textContent = '这局你赢！'; YG.good(); }
      else if (a < b) { cpu++; $('msg').textContent = '这局电脑赢'; YG.bad(); }
      else { $('msg').textContent = '平局，重掷'; }
      rolling = false; hud();
      if (my >= 2 || cpu >= 2) setTimeout(function () { end(my > cpu); }, 500);
    }, 70);
  }
  function reset() { my = 0; cpu = 0; round = 0; rolling = false; $('msg').textContent = '点「掷骰子」开始对局'; $('overlay').classList.add('hidden'); hud(); }
  $('rollBtn').addEventListener('click', roll);
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);
  hud();
})();
