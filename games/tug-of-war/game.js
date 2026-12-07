(function () {
  'use strict';
  var ID = 'tug-of-war';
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

  var pos = 0, round = 0, wins = 0, losses = 0, roundT = 0, aiIv = 0, locked = false;
  function paint() { $('tugMark').style.left = (50 + pos / 2) + '%'; }
  function pull() {
    if (!running || locked) return;
    pos -= 5 + Math.random() * 8; pos = Math.max(-100, pos); paint();
    YG.tone(300 + Math.random() * 120, .05, 'triangle', .035);
    check();
  }
  function aiPull() {
    if (!running || locked) return;
    pos += 4 + Math.random() * 7; pos = Math.min(100, pos); paint(); check();
  }
  function check() {
    if (pos <= -100) endRound(true);
    else if (pos >= 100) endRound(false);
  }
  function endRound(win) {
    locked = true; clearInterval(aiIv);
    var sec = Math.max(1, Math.round((Date.now() - roundT) / 1000));
    if (win) { wins++; score += 100 + Math.max(0, 20 - sec) * 5; YG.good(); $('tugMsg').textContent = '第 ' + (round + 1) + ' 局你赢了！用时 ' + sec + ' 秒'; }
    else { losses++; YG.bad(); $('tugMsg').textContent = '第 ' + (round + 1) + ' 局电脑赢了！'; }
    round++; hud();
    if (wins >= 2 || losses >= 2 || round >= 3) {
      setTimeout(function () { finish(wins > losses ? '三局两胜，你赢了！' : '惜败，再接再厉！'); }, 900);
      return;
    }
    extra((round + 1) + '/3');
    setTimeout(function () { newRound(); }, 1000);
  }
  function newRound() {
    pos = 0; locked = false; roundT = Date.now(); paint();
    $('tugMsg').textContent = '第 ' + (round + 1) + ' 局开始，快拉！';
    clearInterval(aiIv); aiIv = setInterval(aiPull, 650);
  }
  function start() {
    begin(); pos = 0; round = 0; wins = 0; losses = 0; locked = false;
    extra('1/3'); paint(); hud(); newRound();
  }
  $('tugBtn').addEventListener('pointerdown', pull);
  window.addEventListener('keydown', function (e) { if (e.code === 'Space') { e.preventDefault(); pull(); } });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
