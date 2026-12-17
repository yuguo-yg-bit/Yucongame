(function () {
  'use strict';
  var ID = 'pomegranate-court-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#33382a',
    playerColor: '#fb7185',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 160,
    camDist: 5.6,
    build: function (g) {
      var seed = 5117;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ['fence', 'tree', 'lamp'];
      var DECOC = ['#557361', '#e05a5a', '#f4c95d'];
      for (i=0;i<20;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.6) { i--; continue; } g.item('balloon', x, z, {value:10, color:'#fda4af'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('bat', x, z, {speed:1.5, r:.72, kind:'patrol', bx:x+6, bz:z+4, color:'#5a3b4c'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采得石榴  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('惊扰了暗影蝠  −6'); }
  };
  new M3D.Runner(C);
})();
