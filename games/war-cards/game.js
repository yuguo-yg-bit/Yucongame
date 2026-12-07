(function () {
  'use strict';
  var ID = 'war-cards';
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

  var FACE = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  var deck = [], rounds = 0, pCards = 0, aiCards = 0;
  function build() {
    deck = [];
    for (var i = 0; i < 52; i++) deck.push(i % 13 + 1);
    YG.shuffle(deck);
  }
  function show(el, v) { el.innerHTML = FACE[v - 1] + '<small>' + (v > 10 ? '大牌' : '点数 ' + v) + '</small>'; }
  function reveal() {
    if (!running || deck.length < 2) return;
    var a = deck.pop(), b = deck.pop(), pot = 2, wars = 0;
    while (a === b && wars < 3 && deck.length >= 8) {
      wars++; pot += 4;
      for (var i = 0; i < 4; i++) deck.pop();
      a = deck.pop(); b = deck.pop(); pot += 2;
    }
    var msg;
    if (a > b) { pCards += pot; score += pot; YG.good(); msg = '你赢下 ' + pot + ' 张' + (wars ? '（战争 ' + wars + ' 次）' : ''); }
    else if (a < b) { aiCards += pot; YG.bad(); msg = '电脑赢下 ' + pot + ' 张' + (wars ? '（战争 ' + wars + ' 次）' : ''); }
    else { var half = Math.floor(pot / 2); pCards += half; score += half; msg = '战争未分胜负，各取一半'; }
    show($('warP'), a); show($('warA'), b);
    $('warMsg').textContent = msg + '　·　你 ' + pCards + ' 张 / 电脑 ' + aiCards + ' 张';
    rounds++; extra(rounds); hud();
    if (deck.length < 2) setTimeout(function () { finish('牌堆见底，你共赢得 ' + pCards + ' 张牌。'); }, 700);
  }
  function start() {
    begin(); build(); rounds = 0; pCards = 0; aiCards = 0; extra(0);
    $('warP').innerHTML = '?<small>你的牌</small>'; $('warA').innerHTML = '?<small>电脑的牌</small>';
    $('warMsg').textContent = '点翻牌开始'; hud();
  }
  $('warBtn').addEventListener('click', reveal);
  window.addEventListener('keydown', function (e) { if (e.code === 'Space') { e.preventDefault(); reveal(); } });

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
