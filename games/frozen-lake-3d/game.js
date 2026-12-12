(function () {
  'use strict';
  var ID = "frozen-lake-3d";
  var C = {
    id: ID, mode: "third", ground: "#2f4a5a", playerColor: "#a8e0f0", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.5, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=2117; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("ice",-5,-4,{"w": 10, "d": 8, "color": "#a8e0f0"});
      g.prop("ice",6,4,{"w": 8, "d": 7, "color": "#bae6fd"});
      g.prop("pine",-9,6,{});
      g.prop("pine",9,-6,{});
      g.prop("rock",0,-11,{});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("crystal",x,z,{s:(0.9+rnd()*0.65),color:"#a8e0f0",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("gem",x,z,{value:10,color:"#bae6fd"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("penguin",x,z,{color:"#26333c",speed:1.8,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集透亮冰晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被企鹅撞到  −6'); },
  };
  new M3D.Runner(C);
})();
