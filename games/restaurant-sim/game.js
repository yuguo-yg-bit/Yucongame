(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var S = {}, timer = 0;

  function fresh() {
    S = { money: 300, level: 1, fame: 0, chefs: 1, steak: false, dessert: false, day: 1, over: false };
    $('overlay').classList.add('hidden');
    $('simLog').innerHTML = '<div>🍜 <b>小店开张</b>：一口锅，一位厨师，等着第一位客人。</div>';
    hud(); clearInterval(timer); timer = setInterval(tick, 4000);
  }
  function hud() {
    $('money').textContent = '¥' + S.money; $('level').textContent = S.level; $('fame').textContent = S.fame;
    $('best').textContent = YG.best('restaurant_best') || 1;
  }
  function log(html) {
    var el = $('simLog'); el.innerHTML = '<div>' + html + '</div>' + el.innerHTML;
    if (el.children.length > 30) el.removeChild(el.lastChild);
  }
  function fail(reason) {
    S.over = true; clearInterval(timer);
    var score = S.level * 1000 + S.fame;
    var isNew = YG.best('restaurant_best', score);
    $('ovTitle').textContent = '餐厅歇业'; $('ovText').textContent = reason + ' 经营到第 ' + S.day + ' 天，星级 ' + S.level + '，人气 ' + S.fame + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '重新开业'; $('overlay').classList.remove('hidden'); YG.bad();
  }
  function win() {
    S.over = true; clearInterval(timer);
    var score = S.level * 1000 + S.fame;
    var isNew = YG.best('restaurant_best', score);
    $('ovTitle').textContent = '米其林三星！'; $('ovText').textContent = '你的小馆成了城中传奇！人气 ' + S.fame + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再开一家'; $('overlay').classList.remove('hidden'); YG.good();
  }
  function tick() {
    if (S.over) return;
    S.day++;
    var guests = 2 + Math.floor(S.fame / 10) + YG.randInt(3);
    var income = guests * (10 + S.level * 4 + (S.steak ? 12 : 0) + (S.dessert ? 7 : 0));
    var cost = S.chefs * 6 + S.level * 10 + (S.steak ? 8 : 0) + (S.dessert ? 5 : 0);
    S.money += income - cost;
    S.fame += Math.max(1, guests - 2);
    log('📅 <b>第 ' + S.day + ' 天</b>：接待 ' + guests + ' 位食客，收入 ¥' + income + '，支出 ¥' + cost);
    if (S.money < 0) { fail('资金周转不灵，餐厅被迫关门。'); return; }
    if (S.level >= 5 && S.fame >= 150) { win(); return; }
    hud();
  }
  var ACT = {
    noodle: function () {
      var gain = 12 + S.level * 3 + S.chefs * 2;
      S.money += gain; S.fame += 1; YG.tone(560, .1, 'sine', .05);
      log('🍜 卖出一碗面，收入 <b>¥' + gain + '</b>');
    },
    steak: function () {
      if (S.steak) return no('招牌牛排已研发');
      if (S.money < 200) return no('资金不足 ¥200');
      S.money -= 200; S.steak = true; YG.good();
      log('🥩 <b>招牌牛排</b>上线，客单价提升');
    },
    dessert: function () {
      if (S.dessert) return no('甜品台已建成');
      if (S.money < 260) return no('资金不足 ¥260');
      S.money -= 260; S.dessert = true; YG.good();
      log('🍰 <b>甜品台</b>开放，人气上涨');
    },
    chef: function () {
      if (S.money < 180) return no('资金不足 ¥180');
      S.money -= 180; S.chefs++; YG.good();
      log('👨‍🍳 招募厨师，现有 <b>' + S.chefs + ' 位</b>');
    },
    upgrade: function () {
      var cost = 700 * S.level;
      if (S.fame < S.level * 18) return no('人气不足（需 ' + (S.level * 18) + '）');
      if (S.money < cost) return no('资金不足 ¥' + cost);
      S.money -= cost; S.level++; YG.good();
      log('⭐ 餐厅升到 <b>' + S.level + ' 星</b>！');
      if (S.level >= 5 && S.fame >= 150) win();
    },
    ad: function () {
      if (S.money < 100) return no('资金不足 ¥100');
      S.money -= 100; S.fame += 12; YG.click();
      log('📣 线上推广，人气 <b>+12</b>');
    }
  };
  function no(msg) { $('simLog').insertAdjacentHTML('afterbegin', '<div style="color:#ff9a9a">⚠ ' + msg + '</div>'); YG.bad(); }
  $('simGrid').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b || S.over) return;
    ACT[b.dataset.act](); hud();
  });
  $('newBtn').addEventListener('click', fresh);
  $('ovAgain').addEventListener('click', fresh);
  fresh();
})();
