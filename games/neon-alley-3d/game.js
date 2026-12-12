(function () {
  'use strict';
  var ID = "neon-alley-3d";
  var C = {
    id: ID, mode: "first", ground: "#2a2a4a", playerColor: "#22d3ee", playerModel: 'character',
    size: 16, start: [0, 12], speed: 5.5, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 80,
    build: function (g) {
  var seed=2115; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=12;
      g.prop("building",-7,-6,{"color": "#2b3a5a"});
      g.prop("building",7,-7,{"color": "#3a2b5a"});
      g.prop("building",-8,6,{"color": "#2b4a5a"});
      g.prop("sign",0,-10,{"color": "#22d3ee"});
      g.prop("machine",8,4,{});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("lamp",x,z,{s:(0.9+rnd()*0.65),color:"#f472b6",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*11; z=(rnd()*2-1)*11; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("star",x,z,{value:10,color:"#22d3ee"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("robot",x,z,{color:"#7d8f95",speed:2.2,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集霓虹灯芯  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被安保机器人撞到  −6'); },
  };
  new M3D.Runner(C);
})();
