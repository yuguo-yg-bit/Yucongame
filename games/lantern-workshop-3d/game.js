(function () {
  'use strict';
  var ID = 'lantern-workshop-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#6a3a2a',
    playerColor: '#fca5a5',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 170,
    camDist: 5.6,
    build: function (g) {
      var seed = 13397;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["lamp", "crate", "barrel", "sign", "table"];
      var DECOC = ["#f87171", "#7a6a4a", "#8a6236", "#f4c95d", "#6a4a3a"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('balloon', x, z, {value:10, color:'#f87171'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.6, r:0.72, kind:'patrol', bx:x+6, bz:z+4, color:'#a86a4a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('点亮花灯  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上机械小童  −6'); }
  };
  new M3D.Runner(C);
})();
