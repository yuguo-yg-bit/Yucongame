(function () {
  'use strict';
  var ID = 'math-rush';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, combo = 0, time = 60, answer = 0, opts = [], over = false, timer = 0;

  function hud() {
    $('score').textContent = score; $('time').textContent = time;
    $('best').textContent = YG.best(ID) || '--';
    $('mrCombo').textContent = combo > 1 ? '🔥 连击 ×' + combo + '（每题 +' + (10 + combo * 2) + '）' : '连续答对可触发连击加成';
  }
  function question() {
    var a = 2 + YG.randInt(18), b = 2 + YG.randInt(12), op = YG.randInt(3);
    var q;
    if (op === 0) { answer = a + b; q = a + ' + ' + b; }
    else if (op === 1) { if (a < b) { var t = a; a = b; b = t; } answer = a - b; q = a + ' − ' + b; }
    else { answer = a * b; q = a + ' × ' + b; }
    opts = [answer];
    while (opts.length < 4) {
      var d = answer + (YG.randInt(11) - 5) * (1 + YG.randInt(3));
      if (d < 0 || opts.indexOf(d) >= 0) continue;
      opts.push(d);
    }
    YG.shuffle(opts);
    $('mrQ').textContent = q + ' = ?';
    var html = '';
    opts.forEach(function (v, i) { html += '<button data-v="' + v + '">' + (i + 1) + '. ' + v + '</button>'; });
    $('mrAns').innerHTML = html;
    Array.prototype.forEach.call($('mrAns').children, function (el) {
      el.addEventListener('click', function () { pick(Number(el.getAttribute('data-v'))); });
    });
  }
  function start() {
    score = 0; combo = 0; time = 60; over = false;
    $('overlay').classList.add('hidden');
    clearInterval(timer);
    timer = setInterval(function () {
      if (over) return;
      time--; hud();
      if (time <= 0) finish();
    }, 1000);
    question(); hud();
  }
  function pick(v) {
    if (over) return;
    if (v === answer) {
      combo++; score += 10 + combo * 2; YG.note(combo);
      if (combo > 0 && combo % 5 === 0) YG.good();
    } else {
      combo = 0; score = Math.max(0, score - 5); YG.bad();
    }
    hud(); question();
  }
  function finish() {
    over = true; clearInterval(timer);
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '时间到！';
    $('ovText').textContent = '60 秒得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  document.addEventListener('keydown', function (e) {
    if (over) return;
    if (['1','2','3','4'].indexOf(e.key) >= 0) {
      var i = Number(e.key) - 1;
      if (opts[i] !== undefined) pick(opts[i]);
      e.preventDefault();
    }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); start();
})();
