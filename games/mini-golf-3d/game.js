(function () {
  'use strict';
  var ID = "mini-golf-3d";
  var C = {
    id: ID, mode: "third", ground: "#2f6b3f", playerColor: "#86efac", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0, startYaw: 0,
    fogStart: 30, fogEnd: 92,
    goal: 13, timeLimit: 76,
    build: function (g) {
  var seed=5219; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("flag",-10,-9,{"color": "#ef4444"});
      g.prop("flag",10,-9,{"color": "#ef4444"});
      g.prop("cone",-8,7,{});
      g.prop("cone",8,7,{});
      g.prop("rock",-10,10,{});
      g.prop("lamp",10,9,{"color": "#86efac"});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("balloon",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#f8fafc"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("penguin",x,z,{color:"#26333c",speed:1.7,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得高尔夫球  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上看场企鹅  −6'); },
  };
  new M3D.Runner(C);
})();
