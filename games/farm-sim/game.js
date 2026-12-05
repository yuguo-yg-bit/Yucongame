/* 农场物语 · 种植 / 浇水 / 收获经营模拟 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var CROPS = [
    { name: '小麦', icon: '🌾', cost: 10, days: 2, sell: 28, level: 1 },
    { name: '玉米', icon: '🌽', cost: 22, days: 3, sell: 62, level: 1 },
    { name: '草莓', icon: '🍓', cost: 40, days: 4, sell: 110, level: 2 }
  ];
  var MAX_DAY = 30;
  var S = {}, cursor = 0;

  function reset(started) {
    S = {
      coins: 120, rep: 0, day: 1, harvests: 0, level: 1, sel: 0,
      irrigation: false, greenhouse: false, weather: '晴天',
      plots: [], over: false, started: !!started
    };
    for (var i = 0; i < 25; i++) S.plots.push({ crop: -1, grow: 0, water: false });
    cursor = 0;
    $('overlay').classList.add('hidden');
    if (started) $('startOverlay').classList.add('hidden');
    else $('startOverlay').classList.remove('hidden');
    $('simLog').innerHTML = '';
    log('🌱 <b>农场就绪</b>：120 金币、25 块田。选种子后点田地播种，成熟后再点一次收获。');
    render();
  }

  function log(html) {
    var el = $('simLog');
    el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 26) el.removeChild(el.lastChild);
  }
  function warn(msg) { log('<span class="warn">⚠ ' + msg + '</span>'); YG.bad(); }

  function score() {
    return Math.max(0, S.coins + S.rep * 4 + S.harvests * 12 +
      (S.irrigation ? 100 : 0) + (S.greenhouse ? 150 : 0) + (S.level - 1) * 80);
  }

  function finish(title, text, good) {
    if (S.over) return;
    S.over = true;
    var sc = score();
    var isNew = YG.best('farm_best', sc);
    $('ovTitle').textContent = title;
    $('ovText').textContent = text + ' 最终得分 ' + sc + '（收获 ' + S.harvests + ' 次，声望 ' + S.rep + '）' + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
    good ? YG.good() : YG.bad();
    render();
  }

  function checkLevel() {
    var next = S.level === 1 && S.rep >= 12 ? 2 : (S.level === 2 && S.rep >= 32 ? 3 : 0);
    if (!next) return;
    S.level = next;
    log('⭐ 农场升到 <b>' + S.level + ' 级</b>' + (next === 2 ? '，草莓种子已解锁！' : '，土地更值钱了！'));
    YG.good();
  }

  function render() {
    $('coins').textContent = '¥' + S.coins;
    $('day').textContent = S.day + '/' + MAX_DAY;
    $('rep').textContent = S.rep;
    $('best').textContent = YG.best('farm_best') || 0;

    var seeds = $('seedBar').children;
    for (var i = 0; i < seeds.length; i++) {
      var locked = CROPS[i].level > S.level;
      seeds[i].classList.toggle('sel', i === S.sel);
      seeds[i].classList.toggle('locked', locked);
      seeds[i].title = locked ? '需要农场 ' + CROPS[i].level + ' 级' : CROPS[i].name;
    }

    $('farmGrid').innerHTML = S.plots.map(function (p, i) {
      var c = p.crop >= 0 ? CROPS[p.crop] : null;
      var ready = c && p.grow >= c.days;
      var icon = c ? c.icon : '⬛';
      var label = c ? (ready ? '可收获 +¥' + c.sell : '生长 ' + p.grow + '/' + c.days) : '空地';
      return '<div class="plot' + (ready ? ' ready' : '') + (i === cursor ? ' cursor' : '') +
        '" data-i="' + i + '" title="' + label + '">' + icon +
        '<span class="g">' + label + '</span>' + (p.water ? '<span class="w">💧</span>' : '') + '</div>';
    }).join('');

    $('status').innerHTML = '当前种子：<b>' + CROPS[S.sel].name + '</b> · 天气：<b>' + S.weather +
      '</b> · 农场等级 <b>' + S.level + '</b> · 灌溉 <b>' + (S.irrigation ? '已建' : '未建') +
      '</b> · 大棚 <b>' + (S.greenhouse ? '已建' : '未建') + '</b>';
    $('upIrr').classList.toggle('owned', S.irrigation);
    $('upIrr').textContent = S.irrigation ? '💧 灌溉已建成' : '💧 灌溉 ¥260 (I)';
    $('upGreen').classList.toggle('owned', S.greenhouse);
    $('upGreen').textContent = S.greenhouse ? '🏡 大棚已建成' : '🏡 大棚 ¥480 (G)';
  }

  function select(i) {
    if (!S.started || S.over) return;
    if (CROPS[i].level > S.level) return warn('该种子需要农场 ' + CROPS[i].level + ' 级');
    S.sel = i; YG.click(); render();
  }

  function act(i) {
    if (!S.started || S.over) return;
    cursor = i;
    var p = S.plots[i];
    if (p.crop < 0) {
      var c = CROPS[S.sel];
      if (c.level > S.level) return warn('该种子需要农场 ' + c.level + ' 级');
      if (S.coins < c.cost) return warn('金币不足，需要 ¥' + c.cost);
      S.coins -= c.cost;
      p.crop = S.sel; p.grow = 0; p.water = false;
      log('🌱 播下 <b>' + c.name + '</b>，花费 ¥' + c.cost + '，约 ' + c.days + ' 天成熟。');
      YG.click();
    } else if (p.grow >= CROPS[p.crop].days) {
      var ripe = CROPS[p.crop];
      var gain = ripe.sell + (S.weather === '丰收' ? 12 : 0);
      S.coins += gain; S.rep += 2; S.harvests++;
      log('🌾 收获 <b>' + ripe.name + '</b>，卖出 ¥' + gain + '，声望 +2');
      YG.good();
      p.crop = -1; p.grow = 0; p.water = false;
      checkLevel();
    } else {
      if (p.water) return warn('这块田今天已经浇过水了');
      p.water = true;
      log('💧 给 <b>' + CROPS[p.crop].name + '</b> 浇了水，今夜继续生长。');
      YG.tone(520, .08, 'sine', .04);
    }
    render();
  }

  function nextDay() {
    if (!S.started || S.over) return;
    S.day++;
    var weathers = ['晴天', '晴天', '雨天', '干旱', '丰收'];
    S.weather = weathers[YG.randInt(weathers.length)];
    var planted = 0;
    for (var i = 0; i < S.plots.length; i++) if (S.plots[i].crop >= 0) planted++;
    var upkeep = 8 + planted + (S.irrigation ? 12 : 0) + (S.greenhouse ? 15 : 0);
    S.coins -= upkeep;
    var grown = 0;
    S.plots.forEach(function (p) {
      if (p.crop < 0) return;
      var wet = p.water || S.irrigation || S.weather === '雨天' || S.weather === '丰收';
      if (wet) { p.grow += 1 + (S.greenhouse ? 1 : 0); grown++; }
      p.water = false;
    });
    log('📅 <b>第 ' + S.day + ' 天</b> · ' + S.weather + '：' + grown + ' 块地生长，维护支出 ¥' + upkeep);
    if (S.coins < 0) {
      finish('资金断裂', '农场无力支付维护费，第 ' + S.day + ' 天被迫转让。', false);
      return;
    }
    if (S.day > MAX_DAY) {
      var win = S.coins >= 1000 && S.level >= 2;
      finish(win ? '丰收大亨！' : '这一季结束了',
        win ? '你把荒地做成了远近闻名的示范农场！' : '一季耕耘告一段落，下一季可以试试更早升级大棚。', win);
      return;
    }
    render();
  }

  function upgrade(kind) {
    if (!S.started || S.over) return;
    if (kind === 'irrigation') {
      if (S.irrigation) return warn('灌溉系统已经建成');
      if (S.coins < 260) return warn('金币不足 ¥260');
      S.coins -= 260; S.irrigation = true;
      log('💧 <b>灌溉系统</b>建成，每天自动浇水（维护 ¥12/天）');
    } else {
      if (S.greenhouse) return warn('恒温大棚已经建成');
      if (S.coins < 480) return warn('金币不足 ¥480');
      S.coins -= 480; S.greenhouse = true;
      log('🏡 <b>恒温大棚</b>落成，浇水时每天多长 1 天（维护 ¥15/天）');
    }
    YG.good(); render();
  }

  $('seedBar').addEventListener('click', function (e) {
    var b = e.target.closest('[data-seed]');
    if (b) select(Number(b.getAttribute('data-seed')));
  });
  $('farmGrid').addEventListener('click', function (e) {
    var c = e.target.closest('[data-i]');
    if (c) act(Number(c.getAttribute('data-i')));
  });
  $('nextBtn').addEventListener('click', nextDay);
  $('upIrr').addEventListener('click', function () { upgrade('irrigation'); });
  $('upGreen').addEventListener('click', function () { upgrade('greenhouse'); });
  $('startBtn').addEventListener('click', function () { reset(true); YG.click(); });
  $('newBtn').addEventListener('click', function () { reset(true); YG.click(); });
  $('ovAgain').addEventListener('click', function () { reset(true); YG.click(); });

  document.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'r' || k === 'R') { reset(true); return; }
    if (!S.started || S.over) return;
    if (k >= '1' && k <= '3') { select(Number(k) - 1); e.preventDefault(); return; }
    if (k === 'ArrowLeft') { cursor = Math.max(0, cursor - 1); render(); e.preventDefault(); }
    else if (k === 'ArrowRight') { cursor = Math.min(24, cursor + 1); render(); e.preventDefault(); }
    else if (k === 'ArrowUp') { cursor = Math.max(0, cursor - 5); render(); e.preventDefault(); }
    else if (k === 'ArrowDown') { cursor = Math.min(24, cursor + 5); render(); e.preventDefault(); }
    else if (k === ' ' || k === 'Enter') { act(cursor); e.preventDefault(); }
    else if (k === 'n' || k === 'N') nextDay();
    else if (k === 'i' || k === 'I') upgrade('irrigation');
    else if (k === 'g' || k === 'G') upgrade('greenhouse');
  });

  reset(false);
})();
