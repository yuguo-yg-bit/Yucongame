(function () {
  'use strict';
  var ID = 'rainbow-clouds-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#6a5a72',
    playerColor: '#f0abfc',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 160,
    camDist: 5.6,
    build: function (g) {
      var seed = 6108;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["cloud", "balloon", "star"];
      var DECOC = ["#fbcfe8", "#f4c95d", "#a3e635"];
      for (i=0;i<20;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.6) { i--; continue; } g.item('star', x, z, {value:10, color:'#f0abfc'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('jelly', x, z, {speed:1.5, r:.72, kind:'patrol', bx:x+6, bz:z+4, color:'#9a7ab0'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('获得虹光  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上风精灵  −6'); }
  };
  new M3D.Runner(C);
})();
