
(function () {
  'use strict';
  var ID = 'poker';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0;
  var chips = 1000, round = 1, pot = 0, my = [], cpu = [], turn = 0, myBet = 0, cpuBet = 0;
  var SUITS = ['♠', '♥', '♦', '♣'], RANK = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + chips;
  }
  function finish() {
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '对局结束';
    $('ovText').textContent = '10 局结束，剩余筹码 ¥' + chips + '，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function cardEl(c, face) {
    var d = document.createElement('div');
    if (!face) { d.className = 'pkc back'; d.textContent = '✦'; return d; }
    d.className = 'pkc' + (c.s === 1 || c.s === 2 ? ' red' : '');
    d.textContent = SUITS[c.s] + RANK[c.r];
    return d;
  }
  function paint(face) {
    var a = $('pkMe'), b = $('pkCpu'); a.innerHTML = ''; b.innerHTML = '';
    my.forEach(function (c) { a.appendChild(cardEl(c, true)); });
    cpu.forEach(function (c) { b.appendChild(cardEl(c, !!face)); });
    hud();
  }
  function rank(cards) {
    var rs = cards.map(function (c) { return c.r; }).sort(function (x, y) { return y - x; });
    var ss = cards.map(function (c) { return c.s; });
    var cnt = {}, i, pairs = 0, three = 0, four = 0;
    for (i = 0; i < 5; i++) cnt[rs[i]] = (cnt[rs[i]] || 0) + 1;
    for (var k in cnt) { if (cnt[k] === 4) four++; else if (cnt[k] === 3) three++; else if (cnt[k] === 2) pairs++; }
    var flush = ss.every(function (s) { return s === ss[0]; });
    var uniq = rs.slice().sort(function (x, y) { return x - y; });
    var straight = true;
    for (i = 1; i < 5; i++) if (uniq[i] !== uniq[i - 1] + 1) { straight = false; break; }
    if (straight && uniq[0] === 2 && uniq[4] === 14) straight = true;
    if (straight && flush) return 9;
    if (four) return 8;
    if (three && pairs) return 7;
    if (flush) return 6;
    if (straight) return 5;
    if (three) return 4;
    if (pairs === 2) return 3;
    if (pairs === 1) return 2;
    return 1;
  }
  function showdown() {
    var mr = rank(my), cr = rank(cpu);
    paint(true);
    var win = mr > cr, tie = mr === cr;
    if (tie) { chips += myBet; myBet = 0; $('pkMsg').textContent = '平局，各自收回筹码'; }
    else if (win) { chips += pot; score += 60 + mr * 10; $('pkMsg').textContent = '你赢了！牌型 ' + mr + ' 级，+' + pot; YG.good(); }
    else { score = Math.max(0, score - 10); $('pkMsg').textContent = '你输了，对手牌型 ' + cr + ' 级'; YG.bad(); }
    pot = 0; myBet = 0; cpuBet = 0; turn = 0;
    hud();
    setTimeout(function () {
      if (round >= 10) finish();
      else { round++; deal(); }
    }, 1500);
  }
  function deal() {
    var deck = [];
    for (var s = 0; s < 4; s++) for (var r = 1; r <= 13; r++) deck.push({ s: s, r: r });
    for (var i = deck.length - 1; i > 0; i--) { var j = YG.randInt(i + 1); var t = deck[i]; deck[i] = deck[j]; deck[j] = t; }
    my = deck.slice(0, 5); cpu = deck.slice(5, 10);
    pot = 60; chips = Math.max(0, chips - 30); myBet = 30; cpuBet = 30;
    $('pkMsg').textContent = '第 ' + round + '/10 局 · 底池 ¥' + pot + ' · 你的选择？';
    paint(false);
  }
  function callBet() {
    if (!running || turn) return;
    var need = Math.max(0, cpuBet - myBet);
    if (chips < need) { $('pkMsg').textContent = '筹码不足，只能弃牌'; YG.bad(); return; }
    chips -= need; myBet += need; pot += need;
    var raise = Math.random() < .35 ? 60 : 0;
    if (raise && chips >= raise) { chips -= raise; cpuBet += raise; pot += raise; $('pkMsg').textContent = '跟注！对手加注 ¥' + raise + '，再决定'; YG.click(); }
    else showdown();
  }
  function raiseBet() {
    if (!running || turn) return;
    if (chips < 100) { $('pkMsg').textContent = '筹码不足，无法加注'; YG.bad(); return; }
    chips -= 100; myBet += 100; pot += 100;
    cpuBet = myBet; pot += 0;
    $('pkMsg').textContent = '你加注 ¥100！底池 ¥' + pot + '，亮牌'; YG.click();
    showdown();
  }
  function fold() {
    if (!running || turn) return;
    score = Math.max(0, score - 5); $('pkMsg').textContent = '你弃牌了，损失底注'; YG.bad();
    turn = 1;
    setTimeout(function () {
      if (round >= 10) finish(); else { round++; turn = 0; deal(); }
    }, 1200);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; chips = 1000; round = 1; turn = 0; running = true;
    deal();
  }
  $('pkCall').addEventListener('click', callBet);
  $('pkRaise').addEventListener('click', raiseBet);
  $('pkFold').addEventListener('click', fold);
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === '1') callBet(); else if (e.key === '2') raiseBet(); else if (e.key === '3') fold();
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
