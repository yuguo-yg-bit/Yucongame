(function () {
  'use strict';
  var ID = 'rime-woods-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#26343a',
    playerColor: '#bae6fd',
    size: 20,
    start: [0, 13],
    speed: 5.3,
    jump: true,
    goal: 16,
    timeLimit: 175,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 86,
    build: function (g) {
      var seed = 3117;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["pine", "ice", "rock"];
      var DECOC = ["#1a5a4a", "#a8e0f0", "#5f6f66"];
      for (i=0;i<24;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('crystal', x, z, {value:10, color:'#bae6fd'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('penguin', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#26333c'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得雾凇晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到雪林企鹅  −6'); }
  };
  new M3D.Runner(C);
})();
