(function () {
  'use strict';
  var ID = 'traffic-light';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, round = 0, phase = 'idle', greenAt = 0, over = false, seq = 0, timers = [];

  function hud() {
    $('score').textContent = score; $('round').textContent = round;
    $('best').textContent = YG.best(ID) || '--';
  }
  function later(fn, ms) {
    var s = seq;
    var t = setTimeout(function () { if (s === seq && !over) fn(); }, ms);
    timers.push(t); return t;
  }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function lamps(red, green) {
    $('tlRed').classList.toggle('on', red);
    $('tlGreen').classList.toggle('on', green);
  }
  function start() {
    clearTimers(); seq++; score = 0; round = 0; over = false; phase = 'idle';
    lamps(false, false);
    $('tlHint').textContent = '准备开始…红灯亮起后耐心等待';
    $('overlay').classList.add('hidden'); hud();
    later(function () { nextRound(); }, 700);
  }
  function nextRound() {
    if (over) return;
    round++;
    phase = 'red'; lamps(true, false);
    $('tlHint').textContent = '第 ' + round + ' / 10 回合 · 红灯！千万别拍';
    hud();
    var wait = 1200 + Math.random() * 2400;
    later(function () {
      phase = 'green'; greenAt = performance.now(); lamps(false, true);
      $('tlHint').textContent = '绿灯！！立刻拍下！';
      YG.tone(880, .1, 'sine', .05);
    }, wait);
  }
  function tap() {
    if (over) return;
    if (phase === 'red') {
      score = Math.max(0, score - 30); YG.bad();
      $('tlHint').textContent = '抢跑！−30 分，本回合作废';
      phase = 'wait'; lamps(false, false); hud();
      later(function () { if (round >= 10) finish(); else nextRound(); }, 900);
      return;
    }
    if (phase === 'green') {
      var ms = Math.round(performance.now() - greenAt);
      var gain = Math.max(10, 500 - ms);
      score += gain; phase = 'wait'; lamps(false, false); YG.good();
      $('tlHint').textContent = '反应 ' + ms + ' ms · +' + gain + ' 分';
      hud();
      later(function () { if (round >= 10) finish(); else nextRound(); }, 900);
      return;
    }
    if (phase === 'idle') {
      phase = 'wait';
      $('tlHint').textContent = '还没开始，请稍候';
    }
  }
  function finish() {
    over = true; clearTimers(); seq++; phase = 'done'; lamps(false, false);
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '测试完成';
    $('ovText').textContent = '10 回合总得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  $('tlTap').addEventListener('pointerdown', function (e) { e.preventDefault(); tap(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tap(); }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); start();
})();
