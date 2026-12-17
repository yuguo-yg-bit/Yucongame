(function () {
  'use strict';
  var ID = 'snow-globe-village-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#8aa8bd',
    playerColor: '#fef3c7',
    size: 20,
    start: [0, 13],
    speed: 5.1,
    jump: true,
    goal: 16,
    timeLimit: 175,
    camDist: 5.8,
    build: function (g) {
      var seed = 19037;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["ice", "penguin", "pine", "building", "cloud"];
      var DECOC = ["#dbeafe", "#26333c", "#2f5f5a", "#7a8fa8", "#e0f2fe"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('star', x, z, {value:10, color:'#e0f2fe'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('penguin', x, z, {speed:1.5, r:0.72, kind:'patrol', bx:x+6, bz:z+4, color:'#bcd4e6'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集雪花星片  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被机械雪人砸中  −6'); }
  };
  new M3D.Runner(C);
})();
