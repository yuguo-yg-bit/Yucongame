
(function () {
  'use strict';
  var ID = 'word-chain';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0;
  var DICT = ['apple','elephant','tiger','rabbit','table','eleven','night','green','nest','turtle','egg','goat','tower','river','red','dog','cat','car','tree','ear','rat','top','pen','new','wolf','fish','hat','ten','orange','eagle','earth','hour','rose','engine','gold','duck','king','kitten','north','sun','silver','rain','ice','cream','metal','lion','noise','end','desk','key','yellow','window','water','rocket','tiger','plane','energy','yard','dream','magic','circle','ocean','nature','bridge','garden','friend','story'];
  var chain = [], used = {}, input = '', last = '';
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = chain.length;
  }
  function finish() {
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '接龙结束';
    $('ovText').textContent = '接出 ' + chain.length + ' 个单词，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function paint() {
    var ch = $('wcChain'); ch.innerHTML = '';
    chain.forEach(function (w) { var d = document.createElement('span'); d.className = 'wc-word'; d.textContent = w; ch.appendChild(d); });
    $('wcInput').textContent = (input || '_') + (last ? '   ← 接 ' + last.toUpperCase() : '');
    hud();
  }
  function type(c) { if (!running) return; if (input.length < 14) { input += c; YG.click(); paint(); } }
  function del() { input = input.slice(0, -1); paint(); }
  function submit() {
    if (!running || !input) return;
    var w = input.toLowerCase();
    if (used[w]) { $('wcMsg').textContent = '这个单词用过了'; YG.bad(); input = ''; paint(); return; }
    if (DICT.indexOf(w) < 0) { $('wcMsg').textContent = '词库里没有这个单词'; YG.bad(); input = ''; paint(); return; }
    if (last && w[0] !== last) { $('wcMsg').textContent = '要用 ' + last.toUpperCase() + ' 开头'; YG.bad(); input = ''; paint(); return; }
    used[w] = true; chain.push(w); last = w[w.length - 1];
    score += 10 + w.length * 2; input = '';
    YG.good(); $('wcMsg').textContent = '接得漂亮！下一个用 ' + last.toUpperCase() + ' 开头'; paint();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true;
    chain = []; used = {}; input = '';
    var w = DICT[YG.randInt(DICT.length)];
    chain.push(w); used[w] = true; last = w[w.length - 1];
    $('wcMsg').textContent = '用 ' + last.toUpperCase() + ' 开头接下一个单词'; paint();
  }
  var keys = 'abcdefghijklmnopqrstuvwxyz';
  var kb = $('wcKeys');
  for (var i = 0; i < keys.length; i++) (function (c) {
    var b = document.createElement('button'); b.textContent = c.toUpperCase();
    b.addEventListener('click', function () { type(c); }); kb.appendChild(b);
  })(keys[i]);
  $('wcDel').addEventListener('click', del);
  $('wcOk').addEventListener('click', submit);
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = e.key.toLowerCase();
    if (/^[a-z]$/.test(k)) { type(k); e.preventDefault(); }
    else if (e.key === 'Backspace') { del(); e.preventDefault(); }
    else if (e.key === 'Enter') { submit(); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
