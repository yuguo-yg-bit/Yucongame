(function () {
  'use strict';
  var ID = 'beehive-tower-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#7a6a2a',
    playerColor: '#fde68a',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 170,
    camDist: 5.6,
    build: function (g) {
      var seed = 18929;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["cone", "balloon", "crate", "tree", "lamp"];
      var DECOC = ["#f4c95d", "#fbbf24", "#7a6a4a", "#2f8f5a", "#f4c95d"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('coin', x, z, {value:10, color:'#fbbf24'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.7, r:0.72, kind:'patrol', bx:x+6, bz:z+4, color:'#c09a3a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集蜂蜜金币  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被守卫蜂蜇到  −6'); }
  };
  new M3D.Runner(C);
})();
