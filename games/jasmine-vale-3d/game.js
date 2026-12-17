(function () {
  'use strict';
  var ID = 'jasmine-vale-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#303a2a',
    playerColor: '#fef9c3',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 18,
    timeLimit: 170,
    camDist: 5.6,
    build: function (g) {
      var seed = 5107;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ['tree', 'mushroom', 'lamp'];
      var DECOC = ['#6b8a4a', '#fef9c3', '#f4c95d'];
      for (i=0;i<20;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<18;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.6) { i--; continue; } g.item('coin', x, z, {value:10, color:'#fef08a'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('bat', x, z, {speed:1.5, r:.72, kind:'patrol', bx:x+6, bz:z+4, color:'#4a5b3c'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采得茉莉花  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('惊扰了夜蝠  −6'); }
  };
  new M3D.Runner(C);
})();
