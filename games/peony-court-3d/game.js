(function () {
  'use strict';
  var ID = 'peony-court-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#372938',
    playerColor: '#f9a8c4',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: false,
    goal: 16,
    timeLimit: 150,
    camDist: 5.6,
    build: function (g) {
      var seed = 4222;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "lamp", "rock"];
      var DECOC = ["#2f7a43", "#f4c95d", "#6b7f66"];
      for (i=0;i<20;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.6) { i--; continue; } g.item('balloon', x, z, {value:10, color:'#f472b6'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('bat', x, z, {speed:1.5, r:.72, kind:'patrol', bx:x+6, bz:z+4, color:'#5a3f66'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采得牡丹花  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被夜蝠撞到  −6'); }
  };
  new M3D.Runner(C);
})();
