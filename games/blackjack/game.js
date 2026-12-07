(function () {
  'use strict';
  var ID = 'blackjack';
  var $ = function (id) { return document.getElementById(id); };
  var SUITS = ['♠', '♥', '♦', '♣'];
  var LABELS = { 11: 'A', 12: 'J', 13: 'Q', 14: 'K' };
  var chips = 100, bet = 10, deck = [], player = [], dealer = [], phase = 'idle';

  function mkDeck() {
    var d = [];
    for (var s = 0; s < 4; s++) for (var v = 2; v <= 14; v++) d.push({ s: s, v: v });
    for (var i = d.length - 1; i > 0; i--) { var j = YG.randInt(i + 1); var t = d[i]; d[i] = d[j]; d[j] = t; }
    return d;
  }
  function draw() { if (!deck.length) deck = mkDeck(); return deck.pop(); }
  function value(hand) {
    var sum = 0, aces = 0;
    for (var i = 0; i < hand.length; i++) {
      if (hand[i].v === 14) { aces++; sum += 11; }
      else sum += Math.min(10, hand[i].v);
    }
    while (sum > 21 && aces > 0) { sum -= 10; aces--; }
    return sum;
  }
  function cardHTML(c, hidden) {
    if (hidden) return '<div class="bj-card back">?</div>';
    var red = c.s === 1 || c.s === 2;
    return '<div class="bj-card' + (red ? ' red' : '') + '">' + (LABELS[c.v] || c.v) + SUITS[c.s] + '</div>';
  }
  function render() {
    var dh = '', ph = '';
    for (var i = 0; i < dealer.length; i++) dh += cardHTML(dealer[i], phase === 'playing' && i === 1);
    for (var j = 0; j < player.length; j++) ph += cardHTML(player[j], false);
    $('bjDealer').innerHTML = dh;
    $('bjPlayer').innerHTML = ph;
  }
  function hud() {
    $('score').textContent = chips;
    $('extra').textContent = bet;
    $('betVal').textContent = bet;
    $('best').textContent = YG.best(ID) || '--';
  }
  function msg(t) { $('bjMsg').textContent = t; }

  function settle(kind, mult) {
    phase = 'done';
    if (mult > 0) chips += Math.floor(bet * mult);
    YG.best(ID, chips);
    var t = kind === 'win' ? '你赢了！+' + Math.floor(bet * mult) : kind === 'push' ? '平局，退回下注' : '爆牌 / 庄家更大，输了 ' + bet;
    msg(t + ' · 当前筹码 ' + chips);
    if (kind === 'win') YG.good(); else if (kind === 'lose') YG.bad(); else YG.click();
    hud(); render();
  }

  function deal() {
    if (phase === 'playing') { msg('先完成当前这一轮'); return; }
    if (chips <= 0) { chips = 100; msg('筹码见底，重新补充 100 筹码'); }
    if (bet > chips) bet = Math.max(5, chips - (chips % 5));
    if (bet < 5) bet = 5;
    chips -= bet;
    deck = mkDeck(); player = [draw(), draw()]; dealer = [draw(), draw()];
    hud();
    var pv = value(player), dv = value(dealer);
    if (pv === 21 && dv === 21) { phase = 'done'; settle('push', 1); return; }
    if (pv === 21) { phase = 'done'; settle('win', 2.5); return; }
    phase = 'playing';
    msg('你的点数 ' + pv + ' · 要牌还是停牌？');
    render();
  }

  function hit() {
    if (phase !== 'playing') { msg('先点「发牌」开始一轮'); return; }
    player.push(draw());
    var v = value(player);
    if (v > 21) { settle('lose', 0); return; }
    if (v === 21) { stand(); return; }
    msg('你的点数 ' + v + ' · 继续要牌还是停牌？');
    render();
  }

  function stand() {
    if (phase !== 'playing') { msg('先点「发牌」开始一轮'); return; }
    while (value(dealer) < 17) dealer.push(draw());
    var pv = value(player), dv = value(dealer);
    if (dv > 21 || pv > dv) settle('win', 2);
    else if (dv === pv) settle('push', 1);
    else settle('lose', 0);
  }

  function adjust(delta) {
    bet = Math.max(5, Math.min(100, chips, bet + delta));
    hud();
  }

  function restart() {
    chips = 100; bet = 10; deck = []; player = []; dealer = []; phase = 'idle';
    $('bjDealer').innerHTML = ''; $('bjPlayer').innerHTML = '';
    msg('筹码 100，点「发牌」开始');
    hud();
  }

  $('ovAgain').addEventListener('click', function () {
    $('overlay').classList.add('hidden');
    restart();
    deal();
  });
  $('dealBtn').addEventListener('click', deal);
  $('hitBtn').addEventListener('click', hit);
  $('standBtn').addEventListener('click', stand);
  $('newBtn').addEventListener('click', restart);
  $('betUp').addEventListener('click', function () { adjust(5); });
  $('betDown').addEventListener('click', function () { adjust(-5); });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'h' || e.key === 'H') hit();
    else if (e.key === 's' || e.key === 'S') stand();
    else if (e.key === 'Enter') deal();
    else if (e.key === '+' || e.key === '=') adjust(5);
    else if (e.key === '-') adjust(-5);
  });

  restart();
})();
