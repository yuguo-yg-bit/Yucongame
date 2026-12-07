/* 猜词达人 · 五字母单词六次机会，颜色反馈 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d');
  var KEY = 'wordle';
  var WORDS = ['APPLE','TABLE','CHAIR','WATER','HOUSE','LIGHT','MUSIC','NIGHT','WORLD','PHONE','PLANT','RIVER','STONE','BRAIN','CANDY','FRUIT','GRAPE','HONEY','JUICE','SMILE','TRAIN','CLOUD','BEACH','MAGIC','PEACE','SPACE','SHEEP','MOUSE','MOUTH','SOUND','HEART','WHALE','TIGER','BREAD','SWEET','GREEN','BLACK','WHITE','STORY','DREAM','FLAME','BRAVE','DANCE','EAGLE','GHOST','HAPPY','TOUCH','IDEAL'];
  var KB1 = 'QWERTYUIOP', KB2 = 'ASDFGHJKL', KB3 = 'ZXCVBNM';
  var answer = '', guess = '', row = 0, done = false, score = 0;
  var colors = {}, keyColors = {}, msg = '';
  var CELL = 52, GAP = 6, GX = (cv.width - (5 * CELL + 4 * GAP)) / 2, GY = 18;
  var KW = 40, KG = 4, KY1 = 396, KY2 = 444, KY3 = 492, KH = 42;

  function hud() { $('score').textContent = score; $('extra').textContent = done ? '0' : (6 - row); $('best').textContent = YG.best(KEY) || '--'; }
  function pick() { answer = WORDS[YG.randInt(WORDS.length)]; }
  function start() {
    pick(); guess = ''; row = 0; done = false; score = 0; colors = {}; keyColors = {}; msg = '输入五个字母开始猜词';
    $('overlay').classList.add('hidden'); $('ctrl').classList.add('hidden');
    $('hint').textContent = '绿=位置正确 · 黄=字母存在 · 灰=不存在'; hud(); draw();
  }
  function end(win) {
    done = true;
    score = win ? 600 + (6 - row) * 100 : Math.max(0, 100 - row * 10);
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = win ? '猜中了！' : '机会用尽';
    $('ovText').textContent = '答案 ' + answer + ' · 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再来一局'; $('overlay').classList.remove('hidden'); hud();
    win ? YG.good() : YG.bad();
  }
  function submit() {
    if (done || guess.length !== 5) { msg = '需要输入五个字母'; draw(); return; }
    var g = guess.split(''), a = answer.split(''), res = new Array(5).fill('gray');
    var left = {};
    a.forEach(function (ch, i) { if (g[i] !== ch) left[ch] = (left[ch] || 0) + 1; });
    g.forEach(function (ch, i) { if (ch === a[i]) res[i] = 'green'; });
    g.forEach(function (ch, i) {
      if (res[i] === 'green') return;
      if (left[ch] > 0) { res[i] = 'yellow'; left[ch]--; }
    });
    colors[row] = res;
    g.forEach(function (ch, i) {
      var rank = { gray: 0, yellow: 1, green: 2 };
      if (!keyColors[ch] || rank[res[i]] > rank[keyColors[ch]]) keyColors[ch] = res[i];
    });
    if (g.join('') === answer) { draw(); setTimeout(function () { end(true); }, 320); return; }
    row++; guess = ''; msg = '';
    if (row >= 6) { draw(); setTimeout(function () { end(false); }, 320); return; }
    YG.click(); hud(); draw();
  }
  function type(ch) {
    if (done) return;
    ch = String(ch).toUpperCase();
    if (ch === 'ENTER') { submit(); return; }
    if (ch === 'BACKSPACE' || ch === 'DEL') { guess = guess.slice(0, -1); msg = ''; draw(); return; }
    if (/^[A-Z]$/.test(ch) && guess.length < 5) { guess += ch; msg = ''; YG.click(); draw(); }
  }
  function cellStyle(s) {
    if (s === 'green') return ['#22c55e', '#eafff2'];
    if (s === 'yellow') return ['#b5891f', '#fff6d8'];
    if (s === 'gray') return ['#27362e', '#c7d8cd'];
    return ['rgba(255,255,255,.035)', '#e9f7ef'];
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (var r = 0; r < 6; r++) {
      for (var c = 0; c < 5; c++) {
        var x = GX + c * (CELL + GAP), y = GY + r * (CELL + GAP);
        var isCurrent = r === row && !done;
        var ch = colors[r] ? (submittedRows[r] ? submittedRows[r][c] : '') : (isCurrent ? (guess[c] || '') : '');
        var st = colors[r] ? colors[r][c] : (isCurrent && guess[c] ? 'current' : null);
        var col = cellStyle(st);
        ctx.fillStyle = col[0]; ctx.fillRect(x, y, CELL, CELL);
        ctx.strokeStyle = st === 'current' ? 'rgba(163,230,53,.7)' : 'rgba(74,222,128,.18)';
        ctx.lineWidth = st === 'current' ? 2 : 1; ctx.strokeRect(x + .5, y + .5, CELL - 1, CELL - 1);
        if (ch) { ctx.fillStyle = col[1]; ctx.font = 'bold 26px sans-serif'; ctx.fillText(ch, x + CELL / 2, y + CELL / 2 + 1); }
      }
    }
    ctx.fillStyle = '#8fae9e'; ctx.font = '13px sans-serif';
    ctx.fillText(msg, cv.width / 2, 370);
    var rows = [KB1, KB2, KB3 + '↵⌫'];
    var yoffs = [KY1, KY2, KY3];
    rows.forEach(function (r, ri) {
      var startX = (cv.width - (r.length * KW + (r.length - 1) * KG)) / 2;
      for (var i = 0; i < r.length; i++) {
        var ch = r[i], x = startX + i * (KW + KG), y = yoffs[ri];
        var st = ch === '↵' || ch === '⌫' ? null : keyColors[ch];
        var col = cellStyle(st);
        ctx.fillStyle = ch === '↵' || ch === '⌫' ? '#1d4d35' : col[0];
        ctx.fillRect(x, y, KW, KH);
        ctx.strokeStyle = 'rgba(74,222,128,.16)'; ctx.lineWidth = 1; ctx.strokeRect(x + .5, y + .5, KW - 1, KH - 1);
        ctx.fillStyle = ch === '↵' || ch === '⌫' ? '#a3e635' : col[1];
        ctx.font = 'bold 15px sans-serif'; ctx.fillText(ch === '↵' ? 'OK' : ch === '⌫' ? 'DEL' : ch, x + KW / 2, y + KH / 2 + 1);
      }
    });
  }
  var submittedRows = [];
  // 保存提交过的行字母
  var origSubmit = submit;
  submit = function () {
    if (guess.length === 5) submittedRows[row] = guess.split('');
    origSubmit();
  };
  function startReset() { submittedRows = []; start(); }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { type('ENTER'); e.preventDefault(); }
    else if (e.key === 'Backspace') { type('BACKSPACE'); e.preventDefault(); }
    else if (/^[a-zA-Z]$/.test(e.key)) type(e.key);
  });
  cv.addEventListener('click', function (e) {
    var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * cv.width, y = (e.clientY - r.top) / r.height * cv.height;
    var rows = [KB1, KB2, KB3 + '↵⌫'], yoffs = [KY1, KY2, KY3];
    for (var ri = 0; ri < 3; ri++) {
      var s = rows[ri], startX = (cv.width - (s.length * KW + (s.length - 1) * KG)) / 2;
      if (y >= yoffs[ri] && y < yoffs[ri] + KH) {
        for (var i = 0; i < s.length; i++) {
          if (x >= startX + i * (KW + KG) && x <= startX + i * (KW + KG) + KW) {
            var ch = s[i]; type(ch === '↵' ? 'ENTER' : ch === '⌫' ? 'BACKSPACE' : ch); return;
          }
        }
      }
    }
  });
  $('newBtn').addEventListener('click', startReset); $('ovAgain').addEventListener('click', startReset);
  pick(); hud(); draw();
})();
