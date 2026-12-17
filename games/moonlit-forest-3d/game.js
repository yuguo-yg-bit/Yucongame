(function () {
  'use strict';
  var ID = 'moonlit-forest-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1c2740',
    playerColor: '#c4b5fd',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.8,
    build: function (g) {
      var seed = 2211;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["pine", "rock", "crystal", "mushroom", "tree"];
      var DECOC = ["#24405a", "#4a5568", "#a5b4fc", "#8e5a8e", "#2f5d4a"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('star', x, z, {value:10, color:'#fde68a'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('bat', x, z, {speed:1.7, r:0.72, kind:'chase', bx:x+6, bz:z+4, color:'#6b4a7a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得月光星辉  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('惊扰夜行蝠  −6'); }
  };
  new M3D.Runner(C);
})();
