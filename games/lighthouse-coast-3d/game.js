(function () {
  'use strict';
  /* 灯塔海岸 · 立体场景收集躲避，摄像机随角色移动 */
  var ID = "lighthouse-coast-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#2a5a6b",
    playerColor: "#f8fafc",
    playerModel: "character",
    size: 17,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    camDist: 6.2,
    startYaw: 0,
    fogStart: 30,
    fogEnd: 92,
    goal: 14,
    timeLimit: 105,
    build: function (g) {
      var seed = 6701;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 13;
      var decor = ["rock","barrel","fence","lamp"];
      var dcol = ["#5f6f66","#8a6236","#557361","#f4c95d"];
      for (i = 0; i < 18; i++) {
        x = (rnd() * 2 - 1) * 15.2; z = (rnd() * 2 - 1) * 15.2;
        if (Math.hypot(x - sx, z - sz) < 4.6) continue;
        g.prop(decor[i % decor.length], x, z, { s: 0.75 + rnd() * 0.8, color: dcol[i % dcol.length] });
      }
      var fx = [-10, 10, -10, 10], fz = [-10, -10, 10, 10];
      for (i = 0; i < 4; i++) g.prop("building", fx[i], fz[i], { s: 1.4, color: "#e2e8f0" });
      for (i = 0; i < 14; i++) {
        x = (rnd() * 2 - 1) * 14.6; z = (rnd() * 2 - 1) * 14.6;
        if (Math.hypot(x - sx, z - sz) < 4.3) { i--; continue; }
        g.item("gem", x, z, { s: 0.85 + rnd() * 0.5, value: 10, color: "#67e8f9" });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * 13; z = (rnd() * 2 - 1) * 13;
        if (Math.hypot(x - sx, z - sz) < 6.6) { i--; continue; }
        g.enemy("jelly", x, z, { color: "#c084fc", speed: 1.5 + rnd() * 0.5, r: 0.85, kind: "patrol", bx: Math.max(-14, Math.min(14, x + 6)), bz: z });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得海螺  +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上水母  −6"); },
    extraText: function (g) { return g.collected + "/14"; }
  };
  new M3D.Runner(C);
})();
