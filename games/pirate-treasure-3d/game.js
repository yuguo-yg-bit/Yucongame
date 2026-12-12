(function () {
  'use strict';
  var ID = "pirate-treasure-3d";
  var C = {
    id: ID, mode: "third", ground: "#2f4a4a", playerColor: "#f4c95d", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=2108; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("chest",-7,-6,{});
      g.prop("chest",8,-7,{});
      g.prop("flag",0,-10,{"color": "#1f2937"});
      g.prop("flag",-9,5,{"color": "#b91c1c"});
      g.prop("water",6,4,{"w": 9, "d": 7, "color": "#1d6b86"});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("barrel",x,z,{s:(0.9+rnd()*0.65),color:"#8a6236",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("coin",x,z,{value:10,color:"#f4c95d"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("bat",x,z,{color:"#3b2b45",speed:2.0,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('打捞海盗金币  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被海鸟俯冲撞到  −6'); },
  };
  new M3D.Runner(C);
})();
