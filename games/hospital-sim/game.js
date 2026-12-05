(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var S = {}, timer = 0;

  function fresh() {
    S = { money: 500, level: 1, fame: 0, doctors: 1, lab: false, er: false, day: 1, over: false };
    $('overlay').classList.add('hidden');
    $('simLog').innerHTML = '<div>🏥 <b>诊所开业</b>：一位医生，几间诊室，一切从零开始。</div>';
    hud(); clearInterval(timer); timer = setInterval(tick, 4000);
  }
  function hud() {
    $('money').textContent = '¥' + S.money; $('level').textContent = S.level; $('fame').textContent = S.fame;
    $('best').textContent = YG.best('hospital_best') || 1;
  }
  function log(html) {
    var el = $('simLog'); el.innerHTML = '<div>' + html + '</div>' + el.innerHTML;
    if (el.children.length > 30) el.removeChild(el.lastChild);
  }
  function fail(reason) {
    S.over = true; clearInterval(timer);
    var score = S.level * 1000 + S.fame;
    var isNew = YG.best('hospital_best', score);
    $('ovTitle').textContent = '医院停业'; $('ovText').textContent = reason + ' 坚持到第 ' + S.day + ' 天，等级 ' + S.level + '，声望 ' + S.fame + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '重新开业'; $('overlay').classList.remove('hidden'); YG.bad();
  }
  function win() {
    S.over = true; clearInterval(timer);
    var score = S.level * 1000 + S.fame;
    var isNew = YG.best('hospital_best', score);
    $('ovTitle').textContent = '三甲名院！'; $('ovText').textContent = '你把小诊所做成了区域中心医院！声望 ' + S.fame + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再开一家'; $('overlay').classList.remove('hidden'); YG.good();
  }
  function tick() {
    if (S.over) return;
    S.day++;
    var income = S.doctors * 12 + (S.lab ? 18 : 0) + (S.er ? 32 : 0) + S.level * 8;
    var cost = S.doctors * 5 + S.level * 9 + (S.lab ? 6 : 0) + (S.er ? 12 : 0);
    var patients = 2 + Math.floor(S.fame / 12) + YG.randInt(3);
    var bonus = Math.max(0, patients - 4) * 4;
    S.money += income + bonus - cost;
    S.fame += Math.max(1, Math.floor(S.doctors / 2));
    log('📅 <b>第 ' + S.day + ' 天</b>：接诊 ' + patients + ' 人，收入 ¥' + (income + bonus) + '，支出 ¥' + cost);
    if (S.money < 0) { fail('资金链断裂，医院被迫停业。'); return; }
    if (S.level >= 5 && S.fame >= 120) { win(); return; }
    hud();
  }
  var ACT = {
    clinic: function () {
      var gain = 12 + S.doctors * 5 + S.level * 3 + (S.lab ? 8 : 0) + (S.er ? 15 : 0);
      S.money += gain; S.fame += 2; YG.tone(620, .1, 'sine', .05);
      log('🩺 门诊接诊，收入 <b>¥' + gain + '</b>，声望 +2');
    },
    hire: function () {
      if (S.money < 150) return no('资金不足 ¥150');
      S.money -= 150; S.doctors++; YG.good();
      log('👨‍⚕️ 招募医生，现有 <b>' + S.doctors + ' 位</b>');
    },
    lab: function () {
      if (S.lab) return no('检验科已建成');
      if (S.money < 300) return no('资金不足 ¥300');
      S.money -= 300; S.lab = true; YG.good();
      log('🧪 <b>检验科</b>建成，门诊收入提升');
    },
    er: function () {
      if (S.er) return no('急诊中心已建成');
      if (S.money < 600) return no('资金不足 ¥600');
      S.money -= 600; S.er = true; YG.good();
      log('🚑 <b>急诊中心</b>落成，高风险高回报');
    },
    upgrade: function () {
      var cost = 800 * S.level;
      if (S.fame < S.level * 15) return no('声望不足（需 ' + (S.level * 15) + '）');
      if (S.money < cost) return no('资金不足 ¥' + cost);
      S.money -= cost; S.level++; YG.good();
      log('🏢 医院升级到 <b>' + S.level + ' 级</b>！');
      if (S.level >= 5 && S.fame >= 120) win();
    },
    ad: function () {
      if (S.money < 100) return no('资金不足 ¥100');
      S.money -= 100; S.fame += 10; YG.click();
      log('📢 宣传推广，声望 <b>+10</b>');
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
