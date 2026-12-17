(function () {
  'use strict';
  var ID = 'opal-lake-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2f6b72',
    playerColor: '#99f6e4',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 170,
    camDist: 5.8,
    build: function (g) {
      var seed = 7757;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["water", "jelly", "rock", "tree", "crystal"];
      var DECOC = ["#3aa7b3", "#c084fc", "#5f6f66", "#2f7a5a", "#5eead4"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('gem', x, z, {value:10, color:'#5eead4'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('jelly', x, z, {speed:1.4, r:0.72, kind:'patrol', bx:x+6, bz:z+4, color:'#c084fc'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得湖心宝珠  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰上发光水母  −6'); }
  };
  new M3D.Runner(C);
})();
