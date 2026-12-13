(function () {
  'use strict';
  var ID = "mooncake-festival-3d";
  var C = {
    id: ID, mode: "third", ground: "#2a2244", playerColor: "#fbbf24", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=5404; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("balloon",-9,-6,{"color":"#ef4444"});
      g.prop("balloon",9,5,{"color":"#f59e0b"});
      g.prop("balloon",-8,7,{"color":"#facc15"});
      g.prop("lamp",0,-9,{"color":"#fbbf24"});
      g.prop("lamp",8,-6,{"color":"#fbbf24"});
      g.prop("lamp",-10,2,{"color":"#fbbf24"});
      g.prop("sign",10,8,{"color":"#7c3aed"});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("star",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#fde68a"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<7.0){i--;continue;} g.enemy("bat",x,z,{color:"#7c3aed",speed:1.9,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得灯月  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上蝙蝠  −6'); },
  };
  new M3D.Runner(C);
})();
