(function () {
  'use strict';
  var ID = "tennis-court-3d";
  var C = {
    id: ID, mode: "third", ground: "#2f6b4f", playerColor: "#d9f99d", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0, startYaw: 0,
    fogStart: 30, fogEnd: 92,
    goal: 14, timeLimit: 78,
    build: function (g) {
  var seed=5204; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("fence",-11,-9,{});
      g.prop("fence",11,-9,{});
      g.prop("fence",-11,9,{});
      g.prop("fence",11,9,{});
      g.prop("sign",0,-12,{"color": "#d9f99d"});
      g.prop("lamp",10,10,{"color": "#d9f99d"});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("balloon",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#d9f99d"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("bat",x,z,{color:"#5a3f66",speed:1.7,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得网球  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上巡场蝙蝠  −6'); },
  };
  new M3D.Runner(C);
})();
