(function () {
  'use strict';
  /* 珍珠海湾 · 立体场景收集躲避，摄像机随角色移动 */
  var ID = "pearl-bay-3d";
  var C = {
    id: ID,
    mode: "first",
    ground: "#2a5f6b",
    playerColor: "#f0fdfa",
    playerModel: "character",
    size: 17,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    camDist: 6.2,
    startYaw: 0,
    fogStart: 30,
    fogEnd: 92,
    goal: 15,
    timeLimit: 90,
    build: function (g) {
      var seed = 2089;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 13;
      var decor = ["rock", "water", "cloud"];
      for (i = 0; i < 16; i++) {
        x = (rnd() * 2 - 1) * 15; z = (rnd() * 2 - 1) * 15;
        if (Math.hypot(x - sx, z - sz) < 4.5) { continue; }
        g.prop(decor[i % decor.length], x, z, { s: 0.9 + rnd() * 0.6, color: "#f0fdfa" });
      }
      for (i = 0; i < 15; i++) {
        x = (rnd() * 2 - 1) * 14.5; z = (rnd() * 2 - 1) * 14.5;
        if (Math.hypot(x - sx, z - sz) < 4.2) { i--; continue; }
        g.item("gem", x, z, { s: 0.9 + rnd() * 0.5, value: 10, color: "#f0fdfa" });
      }
      for (i = 0; i < 5; i++) {
        x = (rnd() * 2 - 1) * 13; z = (rnd() * 2 - 1) * 13;
        if (Math.hypot(x - sx, z - sz) < 6.5) { i--; continue; }
        g.enemy("jelly", x, z, { color: "#c084fc", speed: 1.7, r: 0.85, kind: "chase", bx: Math.max(-14, Math.min(14, x + 6)), bz: z });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得珍珠海湾物件  +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上障碍  −6"); },
    extraText: function (g) { return g.collected + "/15"; }
  };
  new M3D.Runner(C);
})();
