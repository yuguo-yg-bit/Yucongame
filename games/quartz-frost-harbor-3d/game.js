(function () {
  'use strict';
  var LAST = 0, COMBO = 0, FREEZE_UNTIL = 0, BASE_SPEED = 5.6;
  var C = {"id": "quartz-frost-harbor-3d", "mode": "first", "ground": "#3b5566", "playerColor": "#e0f2fe", "size": 20, "start": [0, 15], "speed": 5.6, "jump": true, "goal": 18, "timeLimit": 145, "camDist": 5.8, "camHeight": 3.6, "fogStart": 28, "fogEnd": 92, "ability": "shock"};
  C.build = function (gs) {
    var seed = 27708;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    LAST = 0; COMBO = 0; FREEZE_UNTIL = 0;
    gs.C.speed = BASE_SPEED;
    gs.doubleUntil = 0; gs.boostUntil = 0; gs.shockUntil = 0;
    var props = ["crate", "lamp", "barrel", "sign", "fence"], cols = ["#0369a1", "#7dd3fc", "#e0f2fe", "#64748b", "#bae6fd"], i, x, z;
    gs.prop('wheel', -10, -10, { s: 1.7, color: '#7dd3fc' });
    gs.prop('slide', 11, -8, { s: 1.8, color: '#7dd3fc' });
    for (i = 0; i < 20; i++) {
      var ang = (i / 20) * Math.PI * 2;
      gs.prop(props[i % props.length], Math.cos(ang) * 18.2, Math.sin(ang) * 18.2,
        { s: 0.75 + rnd() * 0.45, color: cols[i % cols.length] });
    }
    for (i = 0; i < 16; i++) {
      x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
      if (Math.hypot(x, z - 15) < 4.2) continue;
      gs.prop(props[i % props.length], x, z, { s: 0.68 + rnd() * 0.56, color: cols[i % cols.length] });
    }
    for (i = 0; i < 3; i++) {
      x = (i - 1) * 9; z = 2 + (i % 2) * 3;
      var p = gs.prop('portal', x, z, { s: 1.05, color: '#7dd3fc', interact: true, radius: 2.8, name: '霜港脉冲' });
      p.lastT = -9999;
    }
    for (i = 0; i < 18; i++) {
      x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
      if (Math.hypot(x, z - 15) < 3.2) { i--; continue; }
      gs.item('crystal', x, z, { value: 10, color: '#7dd3fc', kind: '石英霜棱' });
    }
    for (i = 0; i < 6; i++) {
      x = (rnd() * 2 - 1) * 16; z = (rnd() * 2 - 1) * 16;
      if (Math.hypot(x, z - 15) < 3.6) { i--; continue; }
      gs.item('coin', x, z, { value: 25, color: '#f4c95d', kind: '金币' });
    }
    for (i = 0; i < 7; i++) {
      x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
      if (Math.hypot(x, z - 15) < 4.8) { i--; continue; }
      gs.enemy('penguin', x, z, {
        speed: 1.3 + rnd() * 0.9, r: 0.74, kind: 'patrol',
        bx: Math.max(-20, Math.min(20, x + (rnd() * 2 - 1) * 9)),
        bz: Math.max(-20, Math.min(20, z + (rnd() * 2 - 1) * 9)),
        color: '#7dd3fc'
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
    return gs.collected + '/18 · 连击 x' + Math.max(1, COMBO) + tag + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
  };
  window.__runner = new M3D.Runner(C);
})();
