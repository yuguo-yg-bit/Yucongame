(function () {
  'use strict';
  var ID = "apple-grove-run-3d";
  var C = {
    id: ID, mode: "third", ground: "#3a5a2f", playerColor: "#a3e635", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=2114; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("fence",-8,-4,{});
      g.prop("fence",8,-4,{});
      g.prop("fence",-8,6,{});
      g.prop("fence",8,6,{});
      g.prop("barrel",0,-10,{});
      g.prop("sign",0,-8,{"color": "#a3e635"});
  for(i=0;i<14;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("tree",x,z,{s:(0.9+rnd()*0.65),color:"#2a6b4a",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("balloon",x,z,{value:10,color:"#ef4444"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("bat",x,z,{color:"#3b2b45",speed:2.0,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('摘到红苹果  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被蝙蝠撞到  −6'); },
  };
  new M3D.Runner(C);
})();
