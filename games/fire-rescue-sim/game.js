(function () {
  'use strict';
  var ID = 'fire-rescue-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var W = 800, H = 480, FOV = Math.PI / 2.3, RAYS = 160;
  var score = 0, running = false, raf = 0, bestAtStart = 0, last = 0;
  var day, cash, rep, dayLeft, msg, msgT;
  var phase, mission, water, maxWater, px, py, ang, keys = {}, sprayFx;
  var STATION = { ALARM: 2, GEAR: 3, TRUCK: 4 };
  var CITY = ['商业街', '住宅小区', '化工厂', '购物中心', '学校食堂', '仓库区', '老城区', '工业园区'];

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + cash;
  }
  function showMsg(t) { msg = t; msgT = 2.4; }
  function na(a) { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; }

  /* 12x12 场景：消防站三工位贴墙；火场仅四面墙 */
  function wallAt(x, y) {
    if (x < 0 || y < 0 || x >= 12 || y >= 12) return 1;
    if (phase === 'fire') {
      return (x === 0 || y === 0 || x === 11 || y === 11) ? 1 : 0;
    }
    if (x === 0 || y === 0 || x === 11 || y === 11) {
      if (y === 0 && (x === 4 || x === 5)) return STATION.ALARM;
      if (x === 0 && (y === 5 || y === 6)) return STATION.GEAR;
      if (x === 11 && (y === 5 || y === 6)) return STATION.TRUCK;
      return 1;
    }
    return 0;
  }
  function blocked(x, y) {
    return wallAt(Math.floor(x - .22), Math.floor(y)) || wallAt(Math.floor(x + .22), Math.floor(y)) ||
      wallAt(Math.floor(x), Math.floor(y - .22)) || wallAt(Math.floor(x), Math.floor(y + .22));
  }

  function spawnMission() {
    var nf = 3 + Math.min(4, Math.floor(day / 5)) + YG.randInt(2);
    var nv = 1 + Math.min(3, Math.floor(day / 8)) + YG.randInt(2);
    var fires = [], victims = [], i, fx, fy, d;
    for (i = 0; i < nf; i++) {
      do { fx = 1.6 + Math.random() * 8.8; fy = 1.6 + Math.random() * 8.8; d = Math.hypot(fx - 6.5, fy - 9.5); } while (d < 2.5);
      var hp = 70 + day * 2;
      fires.push({ x: fx, y: fy, hp: hp, maxHp: hp, seed: Math.random() * 6 });
    }
    for (i = 0; i < nv; i++) {
      do { fx = 1.6 + Math.random() * 8.8; fy = 1.6 + Math.random() * 8.8; d = Math.hypot(fx - 6.5, fy - 9.5); } while (d < 2.5);
      victims.push({ x: fx, y: fy, rescued: false, patience: 34 });
    }
    mission = {
      place: CITY[YG.randInt(CITY.length)], fires: fires, victims: victims,
      ext: 0, rescued: 0, totalFires: nf, totalVictims: nv, done: false
    };
    showMsg('警情：' + mission.place + ' 起火！' + nf + ' 处火点、' + nv + ' 名被困');
    YG.good(); hud();
  }

  function nearStation() {
    var cands = [
      { type: STATION.ALARM, x: 4.5, y: .95, label: '接警台' },
      { type: STATION.GEAR, x: .95, y: 5.5, label: '装备架' },
      { type: STATION.TRUCK, x: 10.95, y: 5.5, label: '消防车' }
    ];
    var best = 1.9, obj = null, i, d;
    for (i = 0; i < cands.length; i++) {
      d = Math.hypot(px - cands[i].x, py - cands[i].y);
      if (d < best) { best = d; obj = cands[i]; }
    }
    return obj;
  }
  function nearVictim() {
    if (!mission) return null;
    var best = 1.9, obj = null, i, d;
    for (i = 0; i < mission.victims.length; i++) {
      var v = mission.victims[i];
      if (v.rescued) continue;
      d = Math.hypot(px - v.x, py - v.y);
      if (d < best) { best = d; obj = v; }
    }
    return obj;
  }

  function act() {
    if (!running) return;
    if (phase === 'station') {
      var n = nearStation();
      if (!n) { showMsg('这里没有可操作的工位'); YG.bad(); return; }
      if (n.type === STATION.ALARM) {
        if (mission) { showMsg('已有出警任务，赶紧去消防车'); YG.click(); return; }
        spawnMission(); return;
      }
      if (n.type === STATION.GEAR) {
        water = maxWater; showMsg('水已装满 ' + water + '，可以出警了'); YG.good(); return;
      }
      if (n.type === STATION.TRUCK) {
        if (!mission) { showMsg('先到接警台接警'); YG.bad(); return; }
        if (water <= 0) { showMsg('没水了！先去装备架补水'); YG.bad(); return; }
        phase = 'fire'; px = 6.5; py = 9.5; ang = -Math.PI / 2; dayLeft = 55;
        showMsg('抵达 ' + mission.place + '！对准火焰按住 F 喷水'); YG.good(); hud(); return;
      }
    } else {
      var v = nearVictim();
      if (!v) { showMsg('附近没有被困者，靠近再按 E'); YG.bad(); return; }
      v.rescued = true; mission.rescued++; score += 60; cash += 50;
      showMsg('成功救出一人 +60'); YG.good(); hud();
      checkDone();
    }
  }

  function checkDone() {
    if (mission.ext >= mission.totalFires && mission.rescued >= mission.totalVictims && !mission.done) {
      mission.done = true; score += 120; showMsg('现场清理完毕！按 N 收队，额外 +120'); YG.good(); hud();
    }
  }

  function spray(dt) {
    if (!keys.spray || !mission) return;
    sprayFx = .12;
    if (water <= 0) { if (msgT <= 0) showMsg('水用光了！附近没有火可灭就先收队'); return; }
    var found = null, bestD = 1e9, i, diff, d;
    for (i = 0; i < mission.fires.length; i++) {
      var f = mission.fires[i];
      if (f.hp <= 0) continue;
      diff = Math.abs(na(Math.atan2(f.y - py, f.x - px) - ang));
      d = Math.hypot(f.x - px, f.y - py);
      if (diff < .19 && d < 7 && d < bestD) { bestD = d; found = f; }
    }
    water = Math.max(0, water - 9 * dt);
    if (found) {
      found.hp -= 48 * dt;
      if (found.hp <= 0) {
        found.hp = 0; mission.ext++; score += 40; cash += 30;
        showMsg('扑灭一处火点 +40'); YG.good(); hud(); checkDone();
      }
    }
  }

  function move(dt) {
    var f = 0, t = 0;
    if (keys.fwd) f += 1;
    if (keys.back) f -= 1;
    if (keys.right) t += 1;
    if (keys.left) t -= 1;
    ang += t * 2.1 * dt;
    var nx = px + Math.cos(ang) * f * 3 * dt, ny = py + Math.sin(ang) * f * 3 * dt;
    if (!blocked(nx, py)) px = nx;
    if (!blocked(px, ny)) py = ny;
  }

  function update(dt) {
    move(dt);
    spray(dt);
    if (sprayFx > 0) sprayFx -= dt;
    if (msgT > 0) msgT -= dt;
    if (phase === 'fire' && mission) {
      dayLeft -= dt;
      mission.victims.forEach(function (v) {
        if (!v.rescued) v.patience -= dt;
      });
      mission.victims.forEach(function (v) {
        if (!v.rescued && v.patience <= 0) {
          v.rescued = true; rep = Math.max(0, rep - 3);
          showMsg('被困者没等到救援，口碑 −3'); YG.bad();
        }
      });
      if (dayLeft <= 0) settle();
    }
  }

  function settle() {
    if (!running) return;
    if (mission) {
      var leftF = mission.totalFires - mission.ext;
      var leftV = mission.totalVictims - mission.rescued;
      if (leftF > 0 || leftV > 0) {
        rep = Math.max(0, rep - (leftF + leftV) * 2);
        showMsg('有火情未处理完，口碑下降');
      }
      score += Math.max(0, Math.ceil(dayLeft)) * 2 + Math.round(water);
      if (mission.done) { cash += 180 + rep * 2; rep = Math.min(100, rep + 3); }
    }
    cash = Math.max(0, cash - (80 + day * 5));
    hud();
    if (day >= 30) { finish(); return; }
    day++;
    mission = null; phase = 'station'; water = maxWater; dayLeft = 60;
    px = 6.5; py = 6.5; ang = -Math.PI / 2; keys = {};
    showMsg('第 ' + day + ' 天：继续值守，等待警情'); hud();
  }

  function finish() {
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '值勤结束';
    $('ovText').textContent = '30 天值勤结束！最终得分 ' + score + '，资金 ¥' + cash + '，口碑 ' + rep + '。' + (isNew ? ' 刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }

  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true;
    day = 1; cash = 3000; rep = 60; dayLeft = 60; maxWater = 100; water = maxWater;
    mission = null; phase = 'station'; px = 6.5; py = 6.5; ang = -Math.PI / 2;
    keys = {}; msg = ''; msgT = 0; sprayFx = 0; hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }

  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    update(dt); draw();
    raf = requestAnimationFrame(tick);
  }

  function cast(a) {
    var dx = Math.cos(a), dy = Math.sin(a), d = 0, t;
    for (var s = 0; s < 210; s++) {
      d += .04;
      t = wallAt(Math.floor(px + dx * d), Math.floor(py + dy * d));
      if (t) return { d: d, type: t };
    }
    return { d: 8.4, type: 0 };
  }

  function billboard(diff, d, text, scale, baseY) {
    if (Math.abs(diff) > FOV / 2) return null;
    var sx = W / 2 + (diff / (FOV / 2)) * (W / 2);
    var size = Math.max(14, Math.min(150, scale / Math.max(d, .6)));
    var y = baseY + size * .18;
    c.font = Math.round(size) + 'px sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    c.shadowColor = 'rgba(0,0,0,.65)'; c.shadowBlur = 8;
    c.fillText(text, sx, y);
    c.shadowBlur = 0;
    return { x: sx, y: y, size: size };
  }

  function stationColor(t) {
    if (t === STATION.ALARM) return [248, 113, 113];
    if (t === STATION.GEAR) return [163, 230, 53];
    if (t === STATION.TRUCK) return [56, 189, 248];
    return [34, 197, 94];
  }

  function draw() {
    var i;
    var fire = phase === 'fire';
    c.fillStyle = fire ? '#1a0e08' : '#0a160f'; c.fillRect(0, 0, W, H / 2);
    c.fillStyle = fire ? '#2a150c' : '#14291b'; c.fillRect(0, H / 2, W, H / 2);
    c.strokeStyle = fire ? 'rgba(251,146,60,.12)' : 'rgba(74,222,128,.1)'; c.lineWidth = 1;
    for (i = 1; i <= 6; i++) {
      var gy = 240 + 180 / i;
      c.beginPath(); c.moveTo(0, gy); c.lineTo(W, gy); c.stroke();
    }
    for (i = -5; i <= 5; i++) {
      c.beginPath(); c.moveTo(400 + i * 26, 240); c.lineTo(400 + i * 300, 480); c.stroke();
    }

    for (i = 0; i < RAYS; i++) {
      var a = ang - FOV / 2 + (i / RAYS) * FOV;
      var hit = cast(a);
      var h = Math.min(520, (250 / Math.max(hit.d, .18)) * 1.05);
      var shade = Math.max(.3, 1 - hit.d / 9);
      var col = fire ? [180, 92, 46] : stationColor(hit.type);
      c.fillStyle = 'rgb(' + Math.round(col[0] * shade) + ',' + Math.round(col[1] * shade) + ',' + Math.round(col[2] * shade) + ')';
      c.fillRect(i * (W / RAYS), 240 - h / 2, W / RAYS + 1, h);
      if (hit.type && hit.type !== 1 && h > 30) {
        c.fillStyle = 'rgba(8,24,16,.55)';
        c.fillRect(i * (W / RAYS), 240 - h * .3, W / RAYS + 1, h * .18);
      }
    }

    if (!fire) {
      var cands = [
        { t: STATION.ALARM, x: 4.5, y: .95, em: '🚨' },
        { t: STATION.GEAR, x: .95, y: 5.5, em: '🧯' },
        { t: STATION.TRUCK, x: 10.95, y: 5.5, em: '🚒' }
      ];
      cands.forEach(function (s) {
        var diff = na(Math.atan2(s.y - py, s.x - px) - ang);
        var d = Math.hypot(s.x - px, s.y - py);
        billboard(diff, d, s.em, 220, 250);
      });
    } else if (mission) {
      mission.fires.forEach(function (f) {
        if (f.hp <= 0) return;
        var diff = na(Math.atan2(f.y - py, f.x - px) - ang);
        var d = Math.hypot(f.x - px, f.y - py);
        var bob = Math.sin(performance.now() / 160 + f.seed) * 5;
        var p = billboard(diff, d, '🔥', 240, 250 + bob);
        if (p && d < 7) {
          var bw = Math.max(22, p.size * .5);
          c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(p.x - bw / 2, p.y - p.size * .95, bw, 5);
          c.fillStyle = '#f87171'; c.fillRect(p.x - bw / 2, p.y - p.size * .95, bw * Math.max(0, f.hp / f.maxHp), 5);
        }
      });
      mission.victims.forEach(function (v) {
        if (v.rescued) return;
        var diff = na(Math.atan2(v.y - py, v.x - px) - ang);
        var d = Math.hypot(v.x - px, v.y - py);
        var p = billboard(diff, d, '🆘', 175, 258);
        if (p && d < 7) {
          var bw = Math.max(20, p.size * .45);
          c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(p.x - bw / 2, p.y - p.size * .9, bw, 4);
          c.fillStyle = v.patience < 10 ? '#f87171' : '#a3e635';
          c.fillRect(p.x - bw / 2, p.y - p.size * .9, bw * Math.max(0, Math.min(1, v.patience / 34)), 4);
        }
      });
    }

    c.strokeStyle = fire ? 'rgba(255,220,180,.8)' : 'rgba(163,230,53,.8)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(392, 240); c.lineTo(408, 240); c.moveTo(400, 232); c.lineTo(400, 248); c.stroke();
    if (sprayFx > 0) {
      c.fillStyle = 'rgba(125,211,252,.55)';
      for (i = 0; i < 14; i++) {
        var sx = 400 + (Math.random() - .5) * 90, sy = 250 + Math.random() * 90;
        c.beginPath(); c.arc(sx, sy, 2 + Math.random() * 3, 0, Math.PI * 2); c.fill();
      }
    }

    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17);
    c.fillText(fire ? '火场 · ' + (mission ? mission.place : '') : '消防站', 108, 17);
    c.fillStyle = fire ? '#fca5a5' : '#86efac';
    if (fire) {
      c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 268, 17);
      c.fillText('水量 ' + Math.round(water), 372, 17);
      c.fillText('灭火 ' + (mission ? mission.ext + '/' + mission.totalFires : '0/0'), 470, 17);
      c.fillText('救人 ' + (mission ? mission.rescued + '/' + mission.totalVictims : '0/0'), 574, 17);
    } else {
      c.fillText('口碑 ' + rep, 260, 17);
      c.fillText('水量 ' + Math.round(water), 348, 17);
      c.fillText(mission ? '待出警：' + mission.place : '待命中', 440, 17);
    }
    c.fillStyle = '#f4c95d'; c.textAlign = 'right'; c.fillText('现金 ¥' + cash, W - 12, 17);

    var hint = '';
    if (running) {
      if (!fire) {
        var sn = nearStation();
        if (sn) hint = sn.type === STATION.ALARM ? 'E 接警' : sn.type === STATION.GEAR ? 'E 补满水' : 'E 出警';
      } else {
        var v = nearVictim();
        if (v) hint = 'E 救出被困者';
        else if (mission && mission.done) hint = '任务完成，按 N 收队';
        else hint = '对准火焰按住 F 喷水';
      }
    }
    if (hint) {
      c.font = 'bold 15px sans-serif'; c.textAlign = 'center';
      var tw = c.measureText(hint).width + 26;
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(W / 2 - tw / 2, 438, tw, 30);
      c.fillStyle = '#a3e635'; c.fillText(hint, W / 2, 453);
    }
    if (msgT > 0) {
      c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(160, 76, 480, 34);
      c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center';
      c.fillText(msg, 400, 93);
    }
  }

  function bindHold(id, key) {
    var el = $(id);
    el.addEventListener('pointerdown', function (e) { keys[key] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      el.addEventListener(ev, function () { keys[key] = false; });
    });
  }
  bindHold('mLeft', 'left'); bindHold('mRight', 'right');
  bindHold('mFwd', 'fwd'); bindHold('mBack', 'back'); bindHold('mSpray', 'spray');
  $('mAct').addEventListener('click', function () { YG.click(); act(); });
  $('mDay').addEventListener('click', function () { YG.click(); settle(); });
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') { keys.fwd = true; e.preventDefault(); }
    else if (k === 's' || k === 'arrowdown') { keys.back = true; e.preventDefault(); }
    else if (k === 'a' || k === 'arrowleft') { keys.left = true; e.preventDefault(); }
    else if (k === 'd' || k === 'arrowright') { keys.right = true; e.preventDefault(); }
    else if (k === 'e' || k === ' ') { act(); e.preventDefault(); }
    else if (k === 'f') { keys.spray = true; e.preventDefault(); }
    else if (k === 'n') { settle(); e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') keys.fwd = false;
    else if (k === 's' || k === 'arrowdown') keys.back = false;
    else if (k === 'a' || k === 'arrowleft') keys.left = false;
    else if (k === 'd' || k === 'arrowright') keys.right = false;
    else if (k === 'f') keys.spray = false;
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });

  cash = 3000; rep = 60; day = 1; dayLeft = 60; maxWater = 100; water = maxWater;
  mission = null; phase = 'station'; px = 6.5; py = 6.5; ang = -Math.PI / 2;
  msg = ''; msgT = 0; sprayFx = 0;
  hud(); draw();
})();
