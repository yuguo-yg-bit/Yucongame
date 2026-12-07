(function () {
  'use strict';
  var ID = 'rock-paper-scissors';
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

  var CH = ['✊', '✌️', '🖐️'], NM = ['石头', '剪刀', '布'], rounds = 10;
  function play(i) {
    if (!running || rounds <= 0) return;
    var ai = YG.randInt(3); rounds--; extra(rounds);
    var res = i === ai ? '平局' : ((i + 1) % 3 === ai ? '你赢了' : '你输了');
    if (res === '你赢了') { score += 10; YG.good(); }
    else if (res === '你输了') { score = Math.max(0, score - 5); YG.bad(); }
    else YG.click();
    $('rpsVs').textContent = '电脑 ' + CH[ai] + ' ' + NM[ai] + '　·　你 ' + CH[i] + ' ' + NM[i];
    $('rpsResult').textContent = res;
    $('rpsResult').style.color = res === '你赢了' ? 'var(--lime)' : (res === '你输了' ? '#ff7b7b' : 'var(--muted)');
    hud();
    if (rounds <= 0) setTimeout(function () { finish('十局战罢。'); }, 550);
  }
  function start() {
    begin(); rounds = 10; extra(10);
    $('rpsVs').textContent = '电脑：？　你：？';
    $('rpsResult').textContent = '—'; $('rpsResult').style.color = 'var(--text)';
  }
  Array.prototype.forEach.call(document.querySelectorAll('.rps-btn'), function (b) {
    b.addEventListener('click', function () { play(Number(b.getAttribute('data-i'))); });
  });
  window.addEventListener('keydown', function (e) { var k = parseInt(e.key, 10); if (k >= 1 && k <= 3) play(k - 1); });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
