(function () {
  'use strict';
  var ID = 'starfall-desert-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#6a5a3a',
    playerColor: '#fcd34d',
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
      var seed = 3011;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["rock","cone","crystal","barrel"];
      var DECOC = ["#8a7a5a","#e2552f","#7dd3fc","#8a6236"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('star', x, z, {value:10, color:'#fcd34d'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('ufo', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#8a9fb0'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得星陨碎片  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到侦查飞碟  −6'); }
  };
  new M3D.Runner(C);
})();
