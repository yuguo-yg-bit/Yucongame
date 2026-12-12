(function () {
  'use strict';
  var ID = "coral-garden-3d";
  var C = {
    id: ID, mode: "third", ground: "#123f52", playerColor: "#67e8f9", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=2101; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("water",-5,-4,{"w": 9, "d": 7, "color": "#1d6b86"});
      g.prop("water",6,3,{"w": 8, "d": 6, "color": "#2b8fb3"});
      g.prop("rock",-9,6,{"s": 1.3});
      g.prop("rock",10,-7,{"s": 1.2});
      g.prop("flag",0,-9,{"color": "#67e8f9"});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("crystal",x,z,{s:(0.9+rnd()*0.65),color:"#7dd3fc",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("gem",x,z,{value:10,color:"#f0f8ff"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("jelly",x,z,{color:"#c084fc",speed:1.8,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得海底珍珠  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被水母蜇到  −6'); },
  };
  new M3D.Runner(C);
})();
