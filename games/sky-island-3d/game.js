(function () {
  'use strict';
  var ID = "sky-island-3d";
  var C = {
    id: ID, mode: "third", ground: "#3a6b4a", playerColor: "#f4c95d", playerModel: 'character',
    size: 17, start: [0, 13], speed: 5.4, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 80,
    build: function (g) {
  var seed=2102; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
      g.prop("cloud",-7,-6,{});
      g.prop("cloud",8,-5,{});
      g.prop("cloud",0,-12,{});
      g.prop("portal",0,-8,{"color": "#7dd3fc"});
      g.prop("flag",-9,5,{"color": "#f4c95d"});
      g.prop("flag",9,-2,{"color": "#f4c95d"});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("tree",x,z,{s:(0.9+rnd()*0.65),color:"#2a6b4a",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("star",x,z,{value:10,color:"#f4c95d"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("bat",x,z,{color:"#5a3f66",speed:2.2,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得星辰  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上蝙蝠  −6'); },
  };
  new M3D.Runner(C);
})();
