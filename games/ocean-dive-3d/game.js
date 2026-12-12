(function () {
  'use strict';
  var ID = "ocean-dive-3d";
  var C = {
    id: ID, mode: "first", ground: "#123f52", playerColor: "#67e8f9", playerModel: 'character',
    size: 17, start: [0, 13], speed: 5.4, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 80,
    build: function (g) {
  var seed=2112; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
      g.prop("water",-6,-5,{"w": 10, "d": 8, "color": "#1d6b86"});
      g.prop("water",7,4,{"w": 8, "d": 6, "color": "#2b8fb3"});
      g.prop("fish",-8,6,{"color": "#f4a261"});
      g.prop("fish",8,-7,{"color": "#fbbf24"});
      g.prop("crystal",0,-10,{"color": "#7dd3fc"});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("rock",x,z,{s:(0.9+rnd()*0.65),color:"#4a5a4a",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("coin",x,z,{value:10,color:"#f0f8ff"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("jelly",x,z,{color:"#c084fc",speed:1.8,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('打捞深海珍珠  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被水母蜇到  −6'); },
  };
  new M3D.Runner(C);
})();
