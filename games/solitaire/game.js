
(function () {
  'use strict';
  var ID = 'solitaire';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, bestAtStart = 0;
  var tab = [], found = [], stock = [], waste = [], sel = null, selFrom = null;
  var SUITS = ['♠', '♥', '♦', '♣'], RANK = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = found.reduce(function (a, f) { return a + f.length; }, 0) + '/52';
  }
  function finish(win) {
    if (!running) return;
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = win ? '🎉 全部归位！' : (isNew ? '🎉 新纪录！' : '游戏结束');
    $('ovText').textContent = (win ? '你完成了整副牌！' : '没有可走的牌了。') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function card(c) {
    var d = document.createElement('div');
    d.className = 'sol-card' + (c.s === 1 || c.s === 2 ? ' red' : '') + (sel && sel === c ? ' sel' : '');
    if (!c.up) { d.className += ' back'; d.textContent = '✦'; }
    else { d.innerHTML = '<small>' + SUITS[c.s] + '</small>' + RANK[c.r] + '<small>' + SUITS[c.s] + '</small>'; }
    return d;
  }
  function paint() {
    var box = $('sCols'); box.innerHTML = '';
    tab.forEach(function (col, ci) {
      var d = document.createElement('div'); d.className = 'sol-col'; d.setAttribute('data-ci', ci);
      col.forEach(function (c) {
        var el = card(c);
        el.addEventListener('click', function (e) { e.stopPropagation(); pick(ci, c); });
        d.appendChild(el);
      });
      box.appendChild(d);
    });
    var st = $('sStock'); st.textContent = stock.length ? '牌堆\n' + stock.length : '重洗';
    var wst = $('sWaste');
    wst.innerHTML = '';
    if (waste.length) {
      var e = card(waste[waste.length - 1]); e.style.margin = '0'; e.style.width = '60px';
      e.addEventListener('click', function () { sel = waste[waste.length - 1]; selFrom = { t: 'w' }; paint(); });
      wst.appendChild(e);
    } else wst.textContent = '废牌';
    var fs = $('sFounds'); fs.innerHTML = '';
    found.forEach(function (f, i) {
      var d = document.createElement('div'); d.className = 'sol-task';
      d.textContent = f.length ? SUITS[i] + RANK[f[f.length - 1].r] : SUITS[i];
      (function (fi) { d.addEventListener('click', function () { toFound(fi); }); })(i);
      fs.appendChild(d);
    });
    hud();
  }
  function pick(ci, c) {
    if (!running) return;
    var col = tab[ci], idx = col.indexOf(c);
    if (idx < 0) return;
    if (!c.up) { $('sMsg').textContent = '这张牌还没翻开'; YG.bad(); return; }
    var seq = col.slice(idx);
    var ok = true;
    for (var i = 1; i < seq.length; i++) {
      if (!seq[i].up || seq[i - 1].r !== seq[i].r + 1 || (seq[i - 1].s % 2) === (seq[i].s % 2)) { ok = false; break; }
    }
    sel = ok ? c : null; selFrom = ok ? { t: 'c', i: ci } : null;
    $('sMsg').textContent = ok ? '选中 ' + RANK[c.r] + SUITS[c.s] : '这段牌不能整体移动';
    paint();
  }
  function take() {
    if (!sel || !selFrom) return false;
    var arr, idx;
    if (selFrom.t === 'w') { arr = waste; idx = arr.indexOf(sel); }
    else { arr = tab[selFrom.i]; idx = arr.indexOf(sel); }
    if (idx < 0 || idx !== arr.length - (selFrom.t === 'c' ? arr.filter(function (x) { return x.up; }).length : 1)) return true;
    arr.splice(idx);
    return false;
  }
  function clearSel() { sel = null; selFrom = null; }
  function toCol(ci) {
    if (!running || !sel || !selFrom) return;
    var dst = tab[ci], top = dst[dst.length - 1];
    var ok = !top ? sel.r === 13 : (top.up && top.r === sel.r + 1 && (top.s % 2) !== (sel.s % 2));
    if (!ok) { $('sMsg').textContent = '这里放不下'; YG.bad(); return; }
    if (selFrom.t === 'c' && selFrom.i === ci) return;
    var seqArr = selFrom.t === 'w' ? waste : tab[selFrom.i];
    var seq = seqArr.splice(seqArr.indexOf(sel));
    if (selFrom.t === 'w' && waste.length && !sel.up) { }
    dst.push.apply(dst, seq);
    score += selFrom.t === 'w' ? 5 : 0;
    flipTop(selFrom.i);
    clearSel(); YG.click(); paint();
    checkWin();
  }
  function flipTop(ci) {
    if (ci == null || !tab[ci].length) return;
    var t = tab[ci][tab[ci].length - 1];
    if (!t.up) { t.up = true; score += 5; $('sMsg').textContent = '翻开一张暗牌 +5'; YG.good(); }
  }
  function toFound(fi) {
    if (!running || !sel || !selFrom) return;
    if (sel.r !== found[fi].length + 1 || sel.s !== fi) { $('sMsg').textContent = '底座放不了这张'; YG.bad(); return; }
    if (selFrom.t === 'c') {
      var arr = tab[selFrom.i];
      if (arr[arr.length - 1] !== sel) { $('sMsg').textContent = '只能移动最上面的牌'; YG.bad(); return; }
      arr.pop(); flipTop(selFrom.i);
    } else { waste.pop(); }
    found[fi].push(sel); score += 10;
    clearSel(); YG.good(); $('sMsg').textContent = '归位成功 +10'; paint(); checkWin();
  }
  function drawStock() {
    if (!running) return;
    if (!stock.length) {
      stock = waste.reverse().map(function (c) { c.up = false; return c; }); waste = [];
      $('sMsg').textContent = '废牌已洗回牌堆';
    } else {
      var c = stock.pop(); c.up = true; waste.push(c);
    }
    clearSel(); YG.click(); paint();
  }
  function checkWin() {
    if (found.reduce(function (a, f) { return a + f.length; }, 0) === 52) finish(true);
    else {
      var can = stock.length || waste.length > 1;
      for (var i = 0; i < 7; i++) if (tab[i].length) can = true;
      if (!can) finish(false);
    }
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true;
    var deck = [];
    for (var s = 0; s < 4; s++) for (var r = 1; r <= 13; r++) deck.push({ s: s, r: r, up: false });
    for (var i = deck.length - 1; i > 0; i--) { var j = YG.randInt(i + 1); var t = deck[i]; deck[i] = deck[j]; deck[j] = t; }
    tab = []; found = [[], [], [], []]; waste = []; sel = null; selFrom = null;
    for (var col = 0; col < 7; col++) {
      var arr = [];
      for (var k = 0; k <= col; k++) arr.push(deck.pop());
      if (arr.length) arr[arr.length - 1].up = true;
      tab.push(arr);
    }
    stock = deck; $('sMsg').textContent = '把牌全部归位吧！';
    $('sStock').onclick = drawStock;
    Array.prototype.forEach.call($('sCols').children, function () {});
    paint();
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = e.key;
    if (k === ' ') { drawStock(); e.preventDefault(); }
    else if (k >= '1' && k <= '7') { pick(parseInt(k, 10) - 1, tab[parseInt(k, 10) - 1][tab[parseInt(k, 10) - 1].length - 1]); e.preventDefault(); }
    else if (k === 'ArrowUp') { if (sel) toFound(sel.s); e.preventDefault(); }
    else if (k === 'ArrowLeft' || k === 'ArrowRight') {
      var cur = selFrom && selFrom.t === 'c' ? selFrom.i : 0;
      var ni = k === 'ArrowRight' ? Math.min(6, cur + 1) : Math.max(0, cur - 1);
      if (tab[ni].length) pick(ni, tab[ni][tab[ni].length - 1]);
      e.preventDefault();
    } else if (k === 'Enter' && sel) { toFound(sel.s); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
