(function () {
  'use strict';
  var ID = 'jade-creek-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#2f6b4a',
    playerColor: '#86efac',
    size: 20,
    start: [0, 13],
    speed: 5.3,
    jump: true,
    goal: 16,
    timeLimit: 170,
    camDist: 5.6,
    build: function (g) {
      var seed = 8863;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "pine", "water", "rock", "cone"];
      var DECOC = ["#2f8f5a", "#1f6b45", "#3aa7b3", "#5f6f66", "#a3e635"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('gem', x, z, {value:10, color:'#86efac'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.6, r:0.72, kind:'patrol', bx:x+6, bz:z+4, color:'#4a8f6a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采得碧玉  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上竹林精灵  −6'); }
  };
  new M3D.Runner(C);
})();
