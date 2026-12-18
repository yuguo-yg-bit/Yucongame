(function () {
  'use strict';
  var ID = 'mushroom-vale-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a4a2a',
    playerColor: '#fca5a5',
    size: 20,
    start: [0, 13],
    speed: 5.3,
    jump: true,
    goal: 16,
    timeLimit: 175,
    camDist: 5.6,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 1911;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["mushroom","tree","rock","crystal"];
      var DECOC = ["#d94f4f","#1f7a43","#5f6f66","#7dd3fc"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('mushroom', x, z, {value:10, color:'#d94f4f'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('bat', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#5a3f66'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得荧光菇  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到洞穴蝠  −6'); }
  };
  new M3D.Runner(C);
})();
