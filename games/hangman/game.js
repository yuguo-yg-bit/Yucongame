(function () {
  'use strict';
  var ID = 'hangman';
  var $ = function (id) { return document.getElementById(id); };
  var WORDS = [
    { w: 'apple', h: '苹果' }, { w: 'banana', h: '香蕉' }, { w: 'orange', h: '橙子' },
    { w: 'grape', h: '葡萄' }, { w: 'lemon', h: '柠檬' }, { w: 'tiger', h: '老虎' },
    { w: 'lion', h: '狮子' }, { w: 'panda', h: '熊猫' }, { w: 'eagle', h: '老鹰' },
    { w: 'whale', h: '鲸鱼' }, { w: 'river', h: '河流' }, { w: 'ocean', h: '海洋' },
    { w: 'mountain', h: '山脉' }, { w: 'sunshine', h: '阳光' }, { w: 'school', h: '学校' },
    { w: 'friend', h: '朋友' }, { w: 'rocket', h: '火箭' }, { w: 'garden', h: '花园' }
  ];
  var word = '', hint = '', guessed = {}, lives = 6, score = 0, round = 0, over = false;
  var ovAction = start;
  function hud() {
    $('lives').textContent = lives;
    $('score').textContent = score;
    $('best').textContent = YG.best(ID) || '--';
  }
  function renderWord() {
    var html = '';
    for (var i = 0; i < word.length; i++) {
      html += '<span>' + (word[i] === ' ' ? ' ' : (guessed[word[i]] || guessed['_'] ? word[i] : '')) + '</span>';
    }
    $('hmWord').innerHTML = html;
  }
  function renderKeys() {
    var html = '';
    for (var i = 0; i < 26; i++) {
      var ch = String.fromCharCode(65 + i), low = ch.toLowerCase();
      var cls = '';
      if (guessed[low]) cls = word.indexOf(low) >= 0 ? ' hit' : ' miss';
      html += '<button class="' + cls.trim() + '" data-ch="' + low + '"' + (guessed[low] ? ' disabled' : '') + '>' + ch + '</button>';
    }
    $('hmKeys').innerHTML = html;
    Array.prototype.forEach.call($('hmKeys').children, function (el) {
      el.addEventListener('click', function () { guess(el.getAttribute('data-ch')); });
    });
  }
  function renderFig() {
    var stages = ['🟩⬜⬜⬜⬜⬜','🟩🟨⬜⬜⬜⬜','🟩🟨🟨⬜⬜⬜','🟩🟨🟨🟨⬜⬜','🟩🟨🟨🟨🟨⬜','🟩🟨🟨🟨🟨🟨','🟥🟥🟥🟥🟥🟥'];
    $('hmFig').textContent = stages[Math.min(6, 6 - lives)];
  }
  function newRound() {
    var pick = WORDS[YG.randInt(WORDS.length)];
    word = pick.w; hint = pick.h; guessed = {}; lives = 6; round++;
    $('hmHint').textContent = '提示：' + hint + '（' + word.length + ' 个字母）';
    $('overlay').classList.add('hidden');
    renderWord(); renderKeys(); renderFig(); hud();
  }
  function start() { score = 0; round = 0; over = false; newRound(); }
  function guess(ch) {
    if (over || !ch || guessed[ch]) return;
    guessed[ch] = true;
    if (word.indexOf(ch) >= 0) {
      score += 10; YG.note(YG.randInt(8));
      if (word.split('').every(function (c) { return !!guessed[c]; })) {
        score += 100 + lives * 10; YG.good(); hud(); nextRound(); return;
      }
    } else {
      lives--; score = Math.max(0, score - 2); YG.bad();
      if (lives <= 0) { finish(); return; }
    }
    renderWord(); renderKeys(); renderFig(); hud();
  }
  function nextRound() {
    $('ovTitle').textContent = '猜对了！';
    $('ovText').textContent = '答案是 ' + word + '。当前得分 ' + score + '，即将进入下一词。';
    $('ovAgain').textContent = '继续挑战';
    $('overlay').classList.remove('hidden');
    var t = setTimeout(function () { if (!over && ovAction === cont) newRound(); }, 1100);
    function cont() { clearTimeout(t); newRound(); }
    ovAction = cont;
  }
  function finish() {
    over = true;
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '挑战结束';
    $('ovText').textContent = '单词是 ' + word + '（' + hint + '）· 共猜 ' + round + ' 词 · 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; ovAction = start;
    $('overlay').classList.remove('hidden'); hud();
  }
  document.addEventListener('keydown', function (e) {
    if (over || !/^[a-zA-Z]$/.test(e.key)) return;
    guess(e.key.toLowerCase());
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', function () { ovAction(); });
  hud(); start();
})();
