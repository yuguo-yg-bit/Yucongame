(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var nums = [], solution = '', solved = 0, startAt = 0, tick = 0, hinted = false;

  function perms(a) {
    if (a.length <= 1) return [a.slice()];
    var out = [];
    for (var i = 0; i < a.length; i++) {
      var rest = a.slice(0, i).concat(a.slice(i + 1));
      perms(rest).forEach(function (p) { out.push([a[i]].concat(p)); });
    }
    return out;
  }
  function solve(n) {
    var ops = ['+', '-', '*', '/'];
    var targets = perms(n);
    for (var p = 0; p < targets.length; p++) {
      var a = targets[p][0], b = targets[p][1], c = targets[p][2], d = targets[p][3];
      for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) for (var k = 0; k < 4; k++) {
        var v1, v2, v3, e1, e2, e3;
        v1 = calc(a, b, ops[i]); if (v1 == null) continue; e1 = '(' + a + ops[i] + b + ')';
        v2 = calc(v1, c, ops[j]); if (v2 == null) continue; e2 = '(' + e1 + ops[j] + c + ')';
        v3 = calc(v2, d, ops[k]); if (v3 == null) continue; e3 = '(' + e2 + ops[k] + d + ')';
        if (Math.abs(v3 - 24) < 1e-6) return e3;
        v2 = calc(b, c, ops[j]); if (v2 == null) continue; e2 = '(' + b + ops[j] + c + ')';
        v3 = calc(a, v2, ops[i]); if (v3 == null) continue; e3 = '(' + a + ops[i] + e2 + ')';
        v3 = calc(v3, d, ops[k]); if (v3 == null) continue; e3 = '(' + e3 + ops[k] + d + ')';
        if (Math.abs(v3 - 24) < 1e-6) return e3;
      }
    }
    return '';
  }
  function calc(x, y, op) {
    if (op === '+') return x + y;
    if (op === '-') return x - y;
    if (op === '*') return x * y;
    if (op === '/') return Math.abs(y) < 1e-9 ? null : x / y;
    return null;
  }
  function newProblem() {
    var tries = 0;
    do {
      nums = [1 + YG.randInt(13), 1 + YG.randInt(13), 1 + YG.randInt(13), 1 + YG.randInt(13)];
      solution = solve(nums);
    } while (!solution && ++tries < 120);
    if (!solution) { nums = [4, 6, 2, 3]; solution = '((4*6)*(3-2))'; }
    $('cards').innerHTML = nums.map(function (n) { return '<div class="g24-card">' + n + '</div>'; }).join('');
    $('expr').value = ''; $('msg').textContent = '用 + - * / 和括号，把四个数凑成 24';
    $('msg').style.color = 'var(--lime)';
    $('overlay').classList.add('hidden'); hinted = false;
    startAt = Date.now();
  }
  function check() {
    var s = $('expr').value.replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/');
    if (!/^[\d+\-*/().]+$/.test(s)) { $('msg').textContent = '算式里有非法字符'; $('msg').style.color = '#ff8a8a'; return; }
    var used = (s.match(/\d+/g) || []).map(Number).sort(function (a, b) { return a - b; });
    var want = nums.slice().sort(function (a, b) { return a - b; });
    if (used.length !== 4 || used.some(function (v, i) { return v !== want[i]; })) {
      $('msg').textContent = '必须恰好使用这四个数字各一次'; $('msg').style.color = '#ff8a8a'; return;
    }
    var v;
    try { v = Function('return (' + s + ')')(); } catch (e) { v = NaN; }
    if (typeof v === 'number' && Math.abs(v - 24) < 1e-6) {
      solved++; $('solved').textContent = solved; YG.best('game24_best', solved);
      $('best').textContent = YG.best('game24_best') || '--'; YG.good();
      var sec = Math.round((Date.now() - startAt) / 1000);
      $('ovIcon').textContent = '🧠'; $('ovTitle').textContent = '答对了！';
      $('ovText').textContent = '用时 ' + sec + ' 秒' + (hinted ? '（用了提示）' : '') + '。继续下一题？';
      $('ovAgain').textContent = '下一题';
      $('overlay').classList.remove('hidden');
    } else {
      $('msg').textContent = '结果是 ' + (isFinite(v) ? Math.round(v * 100) / 100 : '无效') + '，再想想';
      $('msg').style.color = '#ffb4a2'; YG.bad();
    }
  }
  $('checkBtn').addEventListener('click', check);
  $('expr').addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
  $('hintBtn').addEventListener('click', function () {
    hinted = true; $('msg').textContent = '提示：' + solution; $('msg').style.color = 'var(--gold)';
  });
  $('skipBtn').addEventListener('click', newProblem);
  $('newBtn').addEventListener('click', function () { solved = 0; $('solved').textContent = 0; newProblem(); });
  $('ovAgain').addEventListener('click', newProblem);
  tick = setInterval(function () {
    if (!startAt) return;
    $('timer').textContent = YG.fmtTime(Math.floor((Date.now() - startAt) / 1000));
  }, 1000);
  newProblem();
})();
