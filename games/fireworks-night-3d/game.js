(function () {
  'use strict';
  var ID = "fireworks-night-3d";
  var C = {
    id: ID, mode: "first", ground: "#1c2c5a", playerColor: "#fde047", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0, startYaw: 0,
    fogStart: 30, fogEnd: 92,
    goal: 16, timeLimit: 80,
    build: function (g) {
  var seed=5217; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("rocket",-10,-9,{});
      g.prop("rocket",10,-9,{});
      g.prop("lamp",-8,8,{"color": "#fde047"});
      g.prop("lamp",8,8,{"color": "#f472b6"});
      g.prop("ring",0,-12,{"color": "#fbbf24"});
      g.prop("cloud",11,7,{});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("star",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#fbbf24"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("ufo",x,z,{color:"#8a9fb0",speed:1.7,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得烟火星  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上夜空飞碟  −6'); },
  };
  new M3D.Runner(C);
})();
