(function () {
  'use strict';
  var ID = 'slot-machine';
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

  var SYM = ['🍒', '🍋', '⭐', '7️⃣', '💎', '🔔'];
  var VAL = [20, 20, 30, 100, 50, 20];
  var chips = 20, reels = [0, 1, 2], spinning = false;
  function paint() { for (var i = 0; i < 3; i++) $('reel' + i).textContent = SYM[reels[i]]; }
  function spin() {
    if (!running || spinning || chips <= 0) return;
    chips--; extra(chips); spinning = true; YG.click();
    var n = 0;
    var iv = setInterval(function () {
      n++;
      for (var i = 0; i < 3; i++) if (n < 8 + i * 4) reels[i] = YG.randInt(6);
      paint();
      if (n >= 16) {
        clearInterval(iv);
        for (var i = 0; i < 3; i++) reels[i] = YG.randInt(6);
        paint(); spinning = false;
        var a = reels[0], b = reels[1], cc = reels[2], gain = 0, msg;
        if (a === b && b === cc) { gain = VAL[a]; msg = '三重同款！'; }
        else if (a === b || b === cc || a === cc) { gain = 10; msg = '一对同款 +10'; }
        else msg = '没中奖，再来一次';
        score += gain; hud();
        $('slotMsg').textContent = msg + (gain ? ' 🎉' : '');
        if (gain) YG.good(); else YG.bad();
        if (chips <= 0) setTimeout(function () { finish('筹码用尽。'); }, 650);
      }
    }, 90);
  }
  function start() {
    begin(); chips = 20; extra(20); spinning = false;
    $('slotMsg').textContent = '三同赢大奖，两同 +10 分'; paint(); hud();
  }
  window.addEventListener('keydown', function (e) { if (e.code === 'Space') { e.preventDefault(); spin(); } });
  $('spinBtn').addEventListener('click', spin);

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
