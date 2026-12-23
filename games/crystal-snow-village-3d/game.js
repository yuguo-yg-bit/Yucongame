(function () {
  'use strict';
  var LAST = 0, COMBO = 0;
  var C = {
  "id": "crystal-snow-village-3d",
  "mode": "second",
  "ground": "#dbeafe",
  "playerColor": "#a3e635",
  "size": 20,
  "start": [
    0,
    15
  ],
  "speed": 5.5,
  "jump": true,
  "goal": 18,
  "timeLimit": 150,
  "camDist": 5.8,
  "camHeight": 3.6,
  "fogStart": 28,
  "fogEnd": 92,
  "build": function (gs) {
      var seed = 4808;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0;
      var i, x, z;
      var props = ["building", "pine", "lamp", "tree", "ice"];
      var cols = ["#e8f2e8", "#2f6b52", "#f4c95d", "#4d8766", "#a8e0f0"];
      for (i = 0; i < 24; i++) {
        x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
        if (Math.hypot(x - 0, z - 15) < 4) continue;
        gs.prop(props[i % props.length], x, z, { s: 0.72 + rnd() * 0.62, color: cols[i % cols.length] });
      }
      for (i = 0; i < 3; i++) {
        x = (i - 1) * 9; z = 2 + (i % 2) * 3;
        var p = gs.prop('portal', x, z, { s: 1.05, color: "#bae6fd", interact: true, radius: 2.8, name: "雪铃脉冲" });
        p.lastT = -9999;
      }
      for (i = 0; i < 18; i++) {
        x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
        if (Math.hypot(x - 0, z - 15) < 3.0) { i--; continue; }
        gs.item("star", x, z, { value: 10, color: "#bae6fd", kind: "雪晶" });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * 16; z = (rnd() * 2 - 1) * 16;
        if (Math.hypot(x - 0, z - 15) < 3.5) { i--; continue; }
        gs.item("coin", x, z, { value: 25, color: "#f4c95d", kind: "金币" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x - 0, z - 15) < 4.6) { i--; continue; }
        gs.enemy("penguin", x, z, {
          speed: 1.4 + rnd() * 0.9, r: 0.74, kind: (i % 2 ? 'chase' : 'patrol'),
          bx: Math.max(-20, Math.min(20, x + (rnd() * 2 - 1) * 9)),
          bz: Math.max(-20, Math.min(20, z + (rnd() * 2 - 1) * 9)),
          color: "#26333c"
        });
      }
    },
  "onStart": function (gs) { LAST = 0; COMBO = 0; gs.C.speed = 5.5; },
  "onHit": function (gs) { COMBO = 0; gs.addScore(-8); gs.showMsg('碰到小镇企鹅 −8，连击中断'); },
  "onPickup": function (gs, it) {
      var now = performance.now();
      COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
      LAST = now;
      var mul = (gs.doubleUntil && now < gs.doubleUntil) ? 2 : 1;
      var bonus = Math.min(COMBO - 1, 5) * 3;
      var pts = (it.value + bonus) * mul;
      gs.addScore(pts);
      gs.showMsg('拾得' + (it.kind || '宝物') + ' +' + pts + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
    },
  "onInteract": function (gs, o) {
      var now = performance.now();
      if (o.lastT && now - o.lastT < 8000) { gs.showMsg('能力充能中…'); return; }
      o.lastT = now; gs.enemies.forEach(function (e) {
        var dx = e.x - o.x, dz = e.z - o.z, d = Math.hypot(dx, dz) || 1;
        if (d < 12) { e.x += dx / d * 4.2; e.z += dz / d * 4.2; }
      });
      gs.addScore(20); gs.showMsg('⚡ 雪铃脉冲 释放 +20，周围敌人被震退');
    },
  "update": function (gs, dt) {
      var now = performance.now();
      if (gs.frozenUntil && now > gs.frozenUntil) { gs.enemies.forEach(function (e) { e.frozen = false; }); gs.frozenUntil = 0; }
    },
  "extraText": function (gs) {
      var now = performance.now();
      var tag = (gs.boostUntil && now < gs.boostUntil) ? ' · 疾行' :
        ((gs.doubleUntil && now < gs.doubleUntil) ? ' · 双倍' :
        ((gs.frozenUntil && now < gs.frozenUntil) ? ' · 定敌' : ''));
      return gs.collected + '/18 · 连击 x' + Math.max(1, COMBO) + tag + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
};
  window.__runner = new M3D.Runner(C);
})();
