(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var pads = Array.prototype.slice.call(document.querySelectorAll('.simon-pad'));
  var seq = [], step = 0, playing = false, accepting = false;

  function lit(i) {
    pads[i].classList.add('lit');
    YG.tone([392, 494, 587, 698][i], .22, 'sine', .09);
    setTimeout(function () { pads[i].classList.remove('lit'); }, 260);
  }
  function playSeq() {
    accepting = false; step = 0;
    $('progress').textContent = '0/' + seq.length;
    var k = 0;
    var iv = setInterval(function () {
      lit(seq[k]); k++;
      if (k >= seq.length) { clearInterval(iv); setTimeout(function () { accepting = true; }, 200); }
    }, 480);
  }
  function next() {
    seq.push(YG.randInt(4));
    $('level').textContent = seq.length;
    $('best').textContent = YG.best('simon_best') || '--';
    playSeq();
  }
  function start() {
    seq = []; playing = true;
    $('overlay').classList.add('hidden');
    YG.best('simon_best', 0);
    setTimeout(next, 350);
  }
  function fail() {
    accepting = false; playing = false;
    YG.bad();
    var isNew = YG.best('simon_best', seq.length);
    $('ovIcon').textContent = '💥'; $('ovTitle').textContent = '记错啦';
    $('ovText').textContent = '你走到了第 ' + seq.length + ' 关' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再试一次';
    $('overlay').classList.remove('hidden');
    $('best').textContent = YG.best('simon_best') || '--';
  }
  pads.forEach(function (p, i) {
    p.addEventListener('pointerdown', function () {
      if (!accepting) return;
      lit(i);
      if (seq[step] !== i) { fail(); return; }
      step++; $('progress').textContent = step + '/' + seq.length;
      if (step >= seq.length) { accepting = false; YG.good(); setTimeout(next, 700); }
    });
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  $('best').textContent = YG.best('simon_best') || '--';
})();
