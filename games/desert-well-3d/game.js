(function () {
  'use strict';
  var ID = 'desert-well-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#4a3b26',
    playerColor: '#fcd34d',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 14,
    timeLimit: 170,
    camDist: 5.6,
    fogStart: 30,
    fogEnd: 96,
    build: function (g) {
      var seed = 5377;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = [["rock","#9a7a4a"],["crate","#8a6236"],["barrel","#7a5a3a"]];
      var half = 18.5, sz = 13;
      for (i = 0; i < 26; i++) {
        x = (rnd() * 2 - 1) * half; z = (rnd() * 2 - 1) * half;
        if (Math.hypot(x, z - sz) < 3.4) continue;
        var d = DECO[i % DECO.length];
        g.prop(d[0], x, z, { s: 0.8 + rnd() * 0.6, color: d[1] });
      }
      for (i = 0; i < 14; i++) {
        x = (rnd() * 2 - 1) * (half - 0.8); z = (rnd() * 2 - 1) * (half - 0.8);
        if (Math.hypot(x, z - sz) < 2.8) { i--; continue; }
        g.item('gem', x, z, { value: 10, color: '#7dd3fc' });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * (half - 1.2); z = (rnd() * 2 - 1) * (half - 1.2);
        if (Math.hypot(x, z - sz) < 4.2) { i--; continue; }
        g.enemy('ufo', x, z, { speed: 1.6, r: 0.72, kind: (i % 2 ? 'chase' : 'patrol'), bx: x + 6, bz: z + 4, color: '#9a8a5a' });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得湛蓝水钻  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上沙暴飞碟  −6'); }
  };
  new M3D.Runner(C);
})();
