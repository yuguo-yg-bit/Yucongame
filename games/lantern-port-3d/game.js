(function () {
  'use strict';
  /* 灯笼港湾 · 立体场景收集躲避，摄像机随角色移动 */
  var ID = "lantern-port-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#23324a",
    playerColor: "#fb923c",
    playerModel: "character",
    size: 19,
    start: [0, 14],
    speed: 5.4,
    jump: true,
    camDist: 6.2,
    startYaw: 0,
    fogStart: 30,
    fogEnd: 92,
    goal: 14,
    timeLimit: 90,
    build: function (g) {
      var seed = 2320;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 14;
      var decor = ["lamp","building","crate","fence"];
      var dcol = ["#dc2626","#f59e0b","#ea580c","#1e3a5f"];
      for (i = 0; i < 16; i++) {
        x = (rnd() * 2 - 1) * (19 - 2); z = (rnd() * 2 - 1) * (19 - 2);
        if (Math.hypot(x - sx, z - sz) < 4.5) { continue; }
        g.prop(decor[i % decor.length], x, z, { s: 0.85 + rnd() * 0.8, color: dcol[i % dcol.length] });
      }
      var placed = 0, guard = 0;
      while (placed < 14 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (19 - 2.5); z = (rnd() * 2 - 1) * (19 - 2.5);
        if (Math.hypot(x - sx, z - sz) < 4) continue;
        g.item("lamp", x, z, { s: 0.85 + rnd() * 0.5, value: 10, color: "#fb923c" });
        placed++;
      }
      placed = 0; guard = 0;
      while (placed < 6 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (19 - 4); z = (rnd() * 2 - 1) * (19 - 4);
        if (Math.hypot(x - sx, z - sz) < 6.5) continue;
        g.enemy("bat", x, z, { color: "#1f2937", speed: 1.4 + rnd(), r: 0.8, kind: "patrol", bx: Math.max(-(19 - 2), Math.min(19 - 2, x + 6)), bz: z });
        placed++;
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得花灯  +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上障碍  −6"); },
    extraText: function (g) { return g.collected + "/" + 14; }
  };
  new M3D.Runner(C);
})();
