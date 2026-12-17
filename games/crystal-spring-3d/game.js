(function () {
  'use strict';
  var ID = 'crystal-spring-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#27513f',
    playerColor: '#a3e635',
    size: 20,
    start: [0, 13],
    speed: 5.3,
    jump: true,
    goal: 16,
    timeLimit: 170,
    camDist: 5.6,
    build: function (g) {
      var seed = 1103;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "pine", "crystal", "rock", "mushroom"];
      var DECOC = ["#2f7a4a", "#1f6b45", "#7dd3fc", "#5f6f66", "#d94f4f"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('crystal', x, z, {value:10, color:'#7dd3fc'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.6, r:0.72, kind:'patrol', bx:x+6, bz:z+4, color:'#5a8f6a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采得春泉水晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上机械蜂  −6'); }
  };
  new M3D.Runner(C);
})();
