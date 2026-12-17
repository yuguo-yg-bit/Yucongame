(function () {
  'use strict';
  var ID = 'space-elevator-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#1b2440',
    playerColor: '#93c5fd',
    size: 20,
    start: [0, 13],
    speed: 5.3,
    jump: true,
    goal: 16,
    timeLimit: 170,
    camDist: 5.6,
    build: function (g) {
      var seed = 10079;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["rocket", "crystal", "lamp", "building", "rock"];
      var DECOC = ["#e8efe8", "#7dd3fc", "#f4c95d", "#4a5a7a", "#5f6f88"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('star', x, z, {value:10, color:'#93c5fd'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('ufo', x, z, {speed:1.7, r:0.72, kind:'patrol', bx:x+6, bz:z+4, color:'#8a9fb0'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集轨道星尘  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被维护无人机撞到  −6'); }
  };
  new M3D.Runner(C);
})();
