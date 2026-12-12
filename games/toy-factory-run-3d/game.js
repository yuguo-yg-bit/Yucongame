(function () {
  'use strict';
  var ID = "toy-factory-run-3d";
  var C = {
    id: ID, mode: "first", ground: "#3a3a5a", playerColor: "#a3e635", playerModel: 'character',
    size: 16, start: [0, 12], speed: 5.6, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 80,
    build: function (g) {
  var seed=2104; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=12;
      g.prop("machine",-7,-6,{"color": "#427a5c"});
      g.prop("machine",7,-7,{"color": "#5c7a9a"});
      g.prop("machine",0,-11,{});
      g.prop("shelf",-9,4,{});
      g.prop("shelf",9,3,{});
      g.prop("flag",0,-8,{"color": "#a3e635"});
  for(i=0;i<10;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("barrel",x,z,{s:(0.9+rnd()*0.65),color:"#7d8f95",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*11; z=(rnd()*2-1)*11; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("coin",x,z,{value:10,color:"#f4c95d"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("robot",x,z,{color:"#7d8f95",speed:2.4,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('回收能量零件  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被机器人撞到  −6'); },
  };
  new M3D.Runner(C);
})();
