(function () {
  'use strict';
  var ID = 'lollipop-grove-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3b2f40',
    playerColor: '#f9a8d4',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: false,
    goal: 16,
    timeLimit: 150,
    camDist: 5.6,
    build: function (g) {
      var seed = 4703;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "mushroom", "lamp"];
      var DECOC = ["#8a5a7a", "#d94f4f", "#f4c95d"];
      for (i=0;i<20;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.6) { i--; continue; } g.item('cone', x, z, {value:10, color:'#f472b6'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.5, r:.72, kind:'patrol', bx:x+6, bz:z+4, color:'#7a5a7a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收得棒棒糖  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上巡逻机甲  −6'); }
  };
  new M3D.Runner(C);
})();
