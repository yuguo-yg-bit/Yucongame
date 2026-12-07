(function () {
  'use strict';
  var ID = 'aquarium-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var CELL = 40, W = 20, H = 13;
  var score = 0, running = false, raf = 0, bestAtStart = 0, last = 0;
  var day, cash, rep, giftStock, dayLeft, spawnT, visitors, msg, msgT, px, py, dir;
  var keys = {};
  var TANKS = [];

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + cash;
  }
  function showMsg(t) { msg = t; msgT = 2.4; }
  function freshTanks() {
    return [
      { x: 4, y: 2, w: 3, h: 2, hunger: 30, dirty: 20, fish: ['🐠', '🐟', '🐡'] },
      { x: 10, y: 2, w: 3, h: 2, hunger: 55, dirty: 15, fish: ['🐢', '🐠'] },
      { x: 16, y: 2, w: 3, h: 2, hunger: 25, dirty: 45, fish: ['🐟', '🐡', '🐠'] }
    ];
  }
  function solid(x, y) {
    if (x < 1.3 || y < 1.3 || x > W - 1.3 || y > H - 1.3) return true;
    var i;
    for (i = 0; i < TANKS.length; i++) {
      var t = TANKS[i];
      if (x > t.x - .35 && x < t.x + t.w + .35 && y > t.y - .35 && y < t.y + t.h + .35) return true;
    }
    if (x > 1.6 && x < 4.4 && y > 8.6 && y < 10.4) return true;
    if (x > 14.6 && x < 17.4 && y > 8.6 && y < 10.4) return true;
    return false;
  }
  function near() {
    var best = 2.7, obj = null, d, i;
    for (i = 0; i < TANKS.length; i++) {
      var t = TANKS[i];
      d = Math.hypot(px - (t.x + t.w / 2), py - (t.y + t.h / 2));
      if (d < best) { best = d; obj = { type: 'tank', ref: t }; }
    }
    d = Math.hypot(px - 3, py - 9.5);
    if (d < best) { best = d; obj = { type: 'ticket' }; }
    d = Math.hypot(px - 16, py - 9.5);
    if (d < best) { best = d; obj = { type: 'gift' }; }
    return obj;
  }
  function spawn() {
    var t = TANKS[YG.randInt(TANKS.length)];
    var colors = ['#fca5a5', '#93c5fd', '#fcd34d', '#c4b5fd', '#f9a8d4'];
    visitors.push({
      x: 4 + Math.random() * 2, y: 11.5, phase: 'tank', target: t,
      tx: t.x + t.w / 2, ty: t.y + t.h + .8, wait: 0, happy: 100,
      color: colors[YG.randInt(colors.length)], dead: false
    });
  }
  function act() {
    if (!running) return;
    var n = near();
    if (!n) { showMsg('附近没有可操作的设施'); YG.bad(); return; }
    if (n.type === 'tank') {
      var t = n.ref;
      if (t.hunger > 25) {
        t.hunger = Math.max(0, t.hunger - 70); cash = Math.max(0, cash - 15);
        score += 10; showMsg('喂食完成  −¥15'); YG.good();
      } else if (t.dirty > 15) {
        t.dirty = Math.max(0, t.dirty - 70); score += 12; showMsg('刷洗缸壁完成'); YG.good();
      } else { showMsg('这个鱼缸状态很好，先忙别的'); YG.click(); }
    } else if (n.type === 'ticket') {
      cash += 30; score += 8; if (visitors.length < 9) spawn();
      showMsg('售出一张门票  +¥30'); YG.good();
    } else {
      if (cash >= 20) {
        cash -= 20; giftStock += 5; score += 5; showMsg('礼品店补货 5 件  −¥20'); YG.good();
      } else { showMsg('资金不足，补不了货'); YG.bad(); }
    }
    hud();
  }
  function move(dt) {
    var vx = 0, vy = 0;
    if (keys.left) vx -= 1;
    if (keys.right) vx += 1;
    if (keys.up) vy -= 1;
    if (keys.down) vy += 1;
    if (!vx && !vy) return;
    var l = Math.hypot(vx, vy); vx = vx / l * 6.5 * dt; vy = vy / l * 6.5 * dt;
    dir = Math.atan2(vy, vx);
    if (!solid(px + vx, py)) px += vx;
    if (!solid(px, py + vy)) py += vy;
  }
  function updateVisitors(dt) {
    visitors.forEach(function (v) {
      if (v.phase === 'wait' || v.phase === 'shopwait') {
        v.wait -= dt;
        if (v.wait <= 0) {
          if (v.phase === 'wait') {
            v.happy = Math.max(5, Math.round(100 - (v.target.hunger * .55 + v.target.dirty * .55)));
            if (v.happy < 45) rep = Math.max(0, rep - 1);
            v.phase = 'shop'; v.tx = 16; v.ty = 10.6;
          } else {
            if (giftStock > 0) { giftStock--; cash += 45; score += 12; showMsg('游客买了纪念品  +¥45'); }
            v.phase = 'exit'; v.tx = 5; v.ty = 11.6;
          }
        }
        return;
      }
      var dx = v.tx - v.x, dy = v.ty - v.y, d = Math.hypot(dx, dy);
      if (d < .3) {
        if (v.phase === 'tank') { v.phase = 'wait'; v.wait = 3; }
        else if (v.phase === 'shop') { v.phase = 'shopwait'; v.wait = 1.4; }
        else v.dead = true;
      } else { v.x += dx / d * 2 * dt; v.y += dy / d * 2 * dt; }
    });
    visitors = visitors.filter(function (v) {
      if (v.dead) { rep = Math.max(0, Math.min(100, rep + (v.happy >= 70 ? 1 : -1))); return false; }
      return true;
    });
  }
  function endDay() {
    if (!running) return;
    score += Math.round(cash * .01 + rep * .5 + 20);
    hud();
    if (day >= 30) { finish(); return; }
    day++;
    cash = Math.max(0, cash - 120);
    TANKS.forEach(function (t) { t.hunger = Math.min(100, t.hunger + 10); t.dirty = Math.min(100, t.dirty + 8); });
    dayLeft = 60;
    showMsg('第 ' + day + ' 天：租金 −¥120，记得照顾鱼缸');
    hud();
  }
  function finish() {
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '经营结束';
    $('ovText').textContent = '30 天经营结束！最终得分 ' + score + '，资金 ¥' + cash + '，口碑 ' + rep + '。' + (isNew ? ' 刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true;
    day = 1; cash = 2000; rep = 50; giftStock = 10; dayLeft = 60; spawnT = 1;
    visitors = []; TANKS = freshTanks(); px = 4.6; py = 10.2; dir = 0;
    msg = ''; msgT = 0; keys = {}; hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    move(dt); updateVisitors(dt);
    TANKS.forEach(function (t) { t.hunger = Math.min(100, t.hunger + dt * 1.1); t.dirty = Math.min(100, t.dirty + dt * .85); });
    dayLeft -= dt; spawnT -= dt; if (msgT > 0) msgT -= dt;
    if (spawnT <= 0) { spawnT = 1.6 + Math.random() * 1.2; if (visitors.length < 9) spawn(); }
    if (dayLeft <= 0) endDay();
    draw();
    raf = requestAnimationFrame(tick);
  }

  function rr(x, y, w, h, r, fill) {
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
    if (fill) c.fill(); else c.stroke();
  }
  function bar(x, y, w, h, p, color) {
    c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(x, y, w, h);
    c.fillStyle = color; c.fillRect(x, y, w * Math.max(0, Math.min(1, p)), h);
  }
  function person(x, y, color, facing) {
    var sx = x * CELL, sy = y * CELL;
    c.fillStyle = 'rgba(0,0,0,.32)';
    c.beginPath(); c.ellipse(sx, sy + 14, 12, 5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = color;
    rr(sx - 9, sy - 16, 18, 24, 7, true);
    c.fillStyle = '#ffe0b8';
    c.beginPath(); c.arc(sx, sy - 20, 8, 0, Math.PI * 2); c.fill();
    if (facing !== undefined) {
      c.fillStyle = '#a3e635';
      c.beginPath(); c.arc(sx + Math.cos(facing) * 12, sy - 18 + Math.sin(facing) * 5, 3, 0, Math.PI * 2); c.fill();
    }
  }
  function drawDesk(x, y, w, h, color, label) {
    c.fillStyle = 'rgba(0,0,0,.35)'; rr(x + 4, y + 8, w - 8, h - 6, 8, true);
    c.fillStyle = color; rr(x + 3, y + 2, w - 6, h - 8, 8, true);
    c.fillStyle = 'rgba(4,20,12,.65)'; c.font = 'bold 13px sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(label, x + w / 2, y + h / 2 - 2);
  }
  function draw() {
    var x, y, i, t;
    c.fillStyle = '#0a1c13'; c.fillRect(0, 0, 800, 520);
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      c.fillStyle = (x + y) % 2 ? '#102a1c' : '#0e2519';
      c.fillRect(x * CELL, y * CELL, CELL, CELL);
    }
    c.strokeStyle = 'rgba(74,222,128,.35)'; c.lineWidth = 2;
    c.strokeRect(CELL, CELL, (W - 2) * CELL, (H - 2) * CELL);

    for (i = 0; i < TANKS.length; i++) {
      t = TANKS[i];
      var tx = t.x * CELL, ty = t.y * CELL, tw = t.w * CELL, th = t.h * CELL;
      c.fillStyle = 'rgba(0,0,0,.4)'; rr(tx + 6, ty + 10, tw - 12, th - 10, 10, true);
      c.fillStyle = '#0c3a52'; rr(tx + 3, ty + 3, tw - 6, th - 6, 10, true);
      c.strokeStyle = t.hunger > 65 || t.dirty > 65 ? '#f87171' : '#38bdf8';
      c.lineWidth = 2; rr(tx + 3, ty + 3, tw - 6, th - 6, 10, false);
      c.fillStyle = 'rgba(56,189,248,.16)'; c.fillRect(tx + 8, ty + 8, tw - 16, th - 16);
      c.font = '21px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (var k = 0; k < t.fish.length; k++) {
        var fx = tx + 26 + k * 32 + Math.sin(performance.now() / 620 + i + k) * 9;
        var fy = ty + th / 2 + Math.cos(performance.now() / 480 + k) * 9;
        c.fillText(t.fish[k], fx, fy);
      }
      bar(tx + 7, ty + th + 3, tw - 14, 4, t.hunger / 100, '#f87171');
      bar(tx + 7, ty + th + 9, tw - 14, 4, t.dirty / 100, '#c084fc');
    }
    drawDesk(80, 360, 120, 40, '#f4c95d', '🎟 售票台');
    drawDesk(600, 360, 120, 40, '#c084fc', '🎁 礼品店');

    visitors.forEach(function (v) { person(v.x, v.y, v.color); });
    person(px, py, '#a3e635', dir);

    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, 800, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('第 ' + day + '/30 天', 12, 17);
    c.fillText('剩余 ' + Math.max(0, Math.ceil(dayLeft)) + 's', 108, 17);
    c.fillStyle = '#86efac';
    c.fillText('口碑 ' + rep, 204, 17);
    c.fillText('游客 ' + visitors.length, 294, 17);
    c.fillText('礼品 ' + giftStock, 384, 17);
    c.fillStyle = '#f4c95d'; c.fillText('现金 ¥' + cash, 474, 17);

    var n = near(), hint = '';
    if (n && running) {
      if (n.type === 'tank') hint = n.ref.hunger > 25 ? 'E 喂食' : (n.ref.dirty > 15 ? 'E 刷洗' : '状态良好');
      else if (n.type === 'ticket') hint = 'E 售票 +¥30';
      else hint = 'E 补货 −¥20';
      c.fillStyle = 'rgba(4,20,12,.9)';
      var tw2 = c.measureText(hint).width + 20;
      rr(px * CELL - tw2 / 2, py * CELL - 52, tw2, 24, 8, true);
      c.fillStyle = '#a3e635'; c.textAlign = 'center'; c.fillText(hint, px * CELL, py * CELL - 40);
    }
    if (msgT > 0) {
      c.fillStyle = 'rgba(4,20,12,.9)'; rr(180, 462, 440, 40, 10, true);
      c.fillStyle = '#f4c95d'; c.textAlign = 'center'; c.font = 'bold 15px sans-serif';
      c.fillText(msg, 400, 482);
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
  bindHold('mFwd', 'up'); bindHold('mBack', 'down');
  $('mAct').addEventListener('click', function () { YG.click(); act(); });
  $('mDay').addEventListener('click', function () { YG.click(); endDay(); });
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') { keys.up = true; e.preventDefault(); }
    else if (k === 's' || k === 'arrowdown') { keys.down = true; e.preventDefault(); }
    else if (k === 'a' || k === 'arrowleft') { keys.left = true; e.preventDefault(); }
    else if (k === 'd' || k === 'arrowright') { keys.right = true; e.preventDefault(); }
    else if (k === 'e' || k === ' ') { act(); e.preventDefault(); }
    else if (k === 'n') { endDay(); e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') keys.up = false;
    else if (k === 's' || k === 'arrowdown') keys.down = false;
    else if (k === 'a' || k === 'arrowleft') keys.left = false;
    else if (k === 'd' || k === 'arrowright') keys.right = false;
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });

  cash = 2000; rep = 50; giftStock = 10; day = 1; dayLeft = 60;
  visitors = []; TANKS = freshTanks(); px = 4.6; py = 10.2; msg = ''; msgT = 0;
  hud(); draw();
})();
