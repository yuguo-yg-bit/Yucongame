(function () {
  'use strict';
  /* 观星海湾 · 立体场景收集躲避，摄像机随角色移动 */
  var ID = "stargazer-bay-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#26385c",
    playerColor: "#fcd34d",
    playerModel: "character",
    size: 17,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    camDist: 6.2,
    startYaw: 0,
    fogStart: 30,
    fogEnd: 92,
    goal: 15,
    timeLimit: 105,
    build: function (g) {
      var seed = 5217;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 13;
      var decor = ["rock", "lamp", "tree"];
      var dcol = ["#5f6f66", "#facc15", "#1f7a43"];
      for (i = 0; i < 16; i++) {
        x = (rnd() * 2 - 1) * 15; z = (rnd() * 2 - 1) * 15;
        if (Math.hypot(x - sx, z - sz) < 4.5) continue;
        g.prop(decor[i % decor.length], x, z, { s: 0.8 + rnd() * 0.7, color: dcol[i % dcol.length] });
      }
      for (i = 0; i < 15; i++) {
        x = (rnd() * 2 - 1) * 14.5; z = (rnd() * 2 - 1) * 14.5;
        if (Math.hypot(x - sx, z - sz) < 4.2) { i--; continue; }
        g.item("star", x, z, { s: 0.85 + rnd() * 0.5, value: 10, color: "#fcd34d" });
      }
      for (i = 0; i < 5; i++) {
        x = (rnd() * 2 - 1) * 13; z = (rnd() * 2 - 1) * 13;
        if (Math.hypot(x - sx, z - sz) < 6.5) { i--; continue; }
        g.enemy("jelly", x, z, { color: "#c084fc", speed: 1.6, r: 0.85, kind: "chase", bx: Math.max(-14, Math.min(14, x + 6)), bz: z });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得海星辉  +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上水母  −6"); },
    extraText: function (g) { return g.collected + "/15"; }
  };
  new M3D.Runner(C);
})();
