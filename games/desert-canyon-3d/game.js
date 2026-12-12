(function () {
  'use strict';
  var ID = "desert-canyon-3d";
  var C = {
    id: ID, mode: "third", ground: "#7a6240", playerColor: "#f4c95d", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.3, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=2106; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("cone",-8,-5,{});
      g.prop("cone",8,-6,{});
      g.prop("cone",-7,6,{});
      g.prop("tree",6,7,{"color": "#4a6b3a", "color2": "#5a7a44"});
      g.prop("sign",0,-9,{"color": "#a08a5a"});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("rock",x,z,{s:(0.9+rnd()*0.65),color:"#8a6236",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("gem",x,z,{value:10,color:"#7dd3fc"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("robot",x,z,{color:"#a08a5a",speed:2.2,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得沙漠水晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被机械蝎撞到  −6'); },
  };
  new M3D.Runner(C);
})();
