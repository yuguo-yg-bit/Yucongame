(function () {
  'use strict';
  var ID = 'emerald-reef-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#0b4f52',
    playerColor: '#5eead4',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 180,
    camDist: 5.6,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 2103;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = [["water","#0e7490"], ["crystal","#34d399"], ["rock","#134e4a"]];
      for (i=0;i<24;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length][0], x, z, {s:0.8+rnd()*0.6, color:DECO[i%DECO.length][1]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('chest', x, z, {value:10, color:'#2dd4bf'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('fish', x, z, {speed:1.6, r:0.72, kind:i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#fb7185'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得珍珠贝  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到机械海马  −6'); }
  };
  new M3D.Runner(C);
})();
