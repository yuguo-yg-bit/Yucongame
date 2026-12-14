(function () {
  'use strict';
  /* 红宝石峡谷 · 立体场景收集躲避，摄像机随角色移动，第二视角 */
  var ID = "ruby-canyon-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#6a3a3a",
    playerColor: "#fca5a5",
    playerModel: "character",
    size: 17,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    camDist: 6.2,
    startYaw: 0,
    fogStart: 30,
    fogEnd: 92,
    goal: 16,
    timeLimit: 120,
    build: function (g) {
      var seed = 1008;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 13;
      var deco = ["rock","lava","crystal"];
      var dcol = ["#7a4a4a","#e2552f","#fb7185"];
      for (i = 0; i < 18; i++) {
        x = (rnd() * 2 - 1) * 15; z = (rnd() * 2 - 1) * 15;
        if (Math.hypot(x - sx, z - sz) < 4.2) continue;
        g.prop(deco[i % deco.length], x, z, { s: 0.7 + rnd() * 0.8, color: dcol[i % dcol.length] });
      }
      for (i = 0; i < 4; i++) {
        var fx = [-10, 10, -10, 10][i], fz = [-10, -10, 10, 10][i];
        g.prop("portal", fx, fz, { s: 0.9, color: "#fca5a5" });
      }
      for (i = 0; i < 16; i++) {
        x = (rnd() * 2 - 1) * 14.6; z = (rnd() * 2 - 1) * 14.6;
        if (Math.hypot(x - sx, z - sz) < 4.3) { i--; continue; }
        g.item("gem", x, z, { s: 0.85 + rnd() * 0.5, value: 10, color: "#e11d48" });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * 13; z = (rnd() * 2 - 1) * 13;
        if (Math.hypot(x - sx, z - sz) < 6.6) { i--; continue; }
        g.enemy("robot", x, z, { color: "#b94a4a", speed: 1.9 + rnd() * 0.4, r: 0.85, kind: "patrol", bx: Math.max(-14, Math.min(14, x + 6)), bz: z });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得 +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上障碍  −6"); },
    extraText: function (g) { return g.collected + "/16"; }
  };
  new M3D.Runner(C);
})();
