(function () {
  'use strict';
  var LAST = 0, COMBO = 0, FREEZE_UNTIL = 0, BASE_SPEED = 5.6;
  var C = {"id": "quartz-cloud-observatory-walk-3d", "mode": "first", "ground": "#2f3b5c", "playerColor": "#bae6fd", "size": 20, "start": [0, 15], "speed": 5.6, "jump": true, "goal": 17, "timeLimit": 140, "camDist": 5.8, "camHeight": 3.6, "fogStart": 28, "fogEnd": 92, "ability": "freeze"};
  C.build = function (gs) {
    var seed = 41015;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    LAST = 0; COMBO = 0; FREEZE_UNTIL = 0;
    gs.C.speed = BASE_SPEED;
    gs.doubleUntil = 0; gs.boostUntil = 0; gs.shockUntil = 0;
    var props = ["rocket", "ring", "portal", "lamp", "rock"], cols = ["#38bdf8", "#c084fc", "#e0f2fe", "#fde68a", "#64748b"], i, x, z;
    // 场景中央主题地标与四周方位景致
    gs.prop('rocket', 0, 0, { s: 1.85, color: '#38bdf8' });
    for (i = 0; i < 12; i++) {
      var ang = (i / 12) * Math.PI * 2;
      gs.prop(props[i % props.length], Math.cos(ang) * 17.6, Math.sin(ang) * 17.6,
        { s: 0.78 + rnd() * 0.48, color: cols[i % cols.length], ry: ang });
    }
    for (i = 0; i < 18; i++) {
      x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
      if (Math.hypot(x, z - 15) < 4.2 || Math.hypot(x, z) < 3.4) continue;
      gs.prop(props[i % props.length], x, z, { s: 0.66 + rnd() * 0.55, color: cols[i % cols.length], ry: rnd() * 6.28 });
    }
    for (i = 0; i < 3; i++) {
      x = (i - 1) * 9; z = 2 + (i % 2) * 3;
      var p = gs.prop('portal', x, z, { s: 1.05, color: '#38bdf8', interact: true, radius: 2.8, name: '定住敌人' });
      p.lastT = -9999;
    }
    for (i = 0; i < 17; i++) {
      x = (rnd() * 2 - 1) * 17.2; z = (rnd() * 2 - 1) * 17.2;
      if (Math.hypot(x, z - 15) < 3.2 || Math.hypot(x, z) < 2.2) { i--; continue; }
      gs.item('crystal', x, z, { value: 10, color: '#38bdf8', kind: '云晶星核' });
    }
    for (i = 0; i < 6; i++) {
      x = (rnd() * 2 - 1) * 16; z = (rnd() * 2 - 1) * 16;
      if (Math.hypot(x, z - 15) < 3.6 || Math.hypot(x, z) < 2.4) { i--; continue; }
      gs.item('coin', x, z, { value: 25, color: '#f4c95d', kind: '金币' });
    }
    for (i = 0; i < 7; i++) {
      x = (rnd() * 2 - 1) * 16.5; z = (rnd() * 2 - 1) * 16.5;
      if (Math.hypot(x, z - 15) < 4.8 || Math.hypot(x, z) < 3.2) { i--; continue; }
      gs.enemy('bat', x, z, {
        speed: 1.3 + rnd() * 0.9, r: 0.74, kind: 'patrol',
        bx: Math.max(-19, Math.min(19, x + (rnd() * 2 - 1) * 9)),
        bz: Math.max(-19, Math.min(19, z + (rnd() * 2 - 1) * 9)),
        color: '#38bdf8'
      });
    }
  };

  C.onStart = function (gs) { LAST = 0; COMBO = 0; FREEZE_UNTIL = 0; gs.C.speed = BASE_SPEED; };
  C.onPickup = function (gs, it) {
    var now = performance.now();
    COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
    LAST = now;
    var mul = (gs.doubleUntil && now < gs.doubleUntil) ? 2 : 1;
    var bonus = Math.min(COMBO - 1, 5) * 3;
    var pts = (it.value + bonus) * mul;
    gs.addScore(pts);
    gs.showMsg('拾得' + (it.kind || '宝物') + ' +' + pts + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
  };
  C.onInteract = function (gs, o) {
    var now = performance.now();
    if (o.lastT && now - o.lastT < 8000) { gs.showMsg('能力充能中…'); return; }
    o.lastT = now;
    gs.addScore(20);
    if (C.ability === 'double') {
      gs.doubleUntil = now + 8000;
      gs.showMsg('✨ ' + o.name + ' 激活 +20，8 秒双倍得分');
    } else if (C.ability === 'boost') {
      gs.boostUntil = now + 8000; gs.C.speed = BASE_SPEED * 1.65;
      gs.showMsg('⚡ ' + o.name + ' 激活 +20，8 秒疾行加速');
    } else if (C.ability === 'freeze') {
      FREEZE_UNTIL = now + 8000;
      gs.showMsg('❄ ' + o.name + ' 激活 +20，8 秒定住游荡敌人');
    } else {
      gs.shockUntil = now + 5000;
      gs.enemies.forEach(function (e) {
        var dx = e.x - gs.player.x, dz = e.z - gs.player.z, d = Math.hypot(dx, dz) || 1;
        if (d < 11) { e.x += dx / d * 5.5; e.z += dz / d * 5.5; }
      });
      gs.showMsg('💥 ' + o.name + ' 激活 +20，震退周围敌人');
    }
  };
  C.update = function (gs, dt) {
    var now = performance.now();
    if (gs.boostUntil && now > gs.boostUntil) { gs.boostUntil = 0; gs.C.speed = BASE_SPEED; }
    var frozen = !!(FREEZE_UNTIL && now < FREEZE_UNTIL);
    gs.enemies.forEach(function (e) { e.frozen = frozen; });
  };
  C.extraText = function (gs) {
    var now = performance.now();
    var tag = (gs.boostUntil && now < gs.boostUntil) ? ' · 疾行' :
      ((gs.doubleUntil && now < gs.doubleUntil) ? ' · 双倍' :
      ((FREEZE_UNTIL && now < FREEZE_UNTIL) ? ' · 定敌' :
      ((gs.shockUntil && now < gs.shockUntil) ? ' · 震荡' : '')));
    return gs.collected + '/17 · 连击 x' + Math.max(1, COMBO) + tag + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
  };
  window.__runner = new M3D.Runner(C);
})();
