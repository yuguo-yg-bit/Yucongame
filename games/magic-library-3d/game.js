(function () {
  'use strict';
  var ID = "magic-library-3d";
  var C = {
    id: ID, mode: "first", ground: "#3a2f5a", playerColor: "#c084fc", playerModel: 'character',
    size: 16, start: [0, 12], speed: 5.4, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=2116; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=12;
      g.prop("table",-7,-5,{});
      g.prop("table",7,-6,{});
      g.prop("lamp",-6,5,{"color": "#c084fc"});
      g.prop("lamp",6,5,{"color": "#c084fc"});
      g.prop("sign",0,-10,{"color": "#a78bfa"});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("shelf",x,z,{s:(0.9+rnd()*0.65),color:"#7a5a3c",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*11; z=(rnd()*2-1)*11; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("gem",x,z,{value:10,color:"#a78bfa"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("bat",x,z,{color:"#3b2b45",speed:2.0,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集魔法典籍  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被书页蝙蝠撞到  −6'); },
  };
  new M3D.Runner(C);
})();
