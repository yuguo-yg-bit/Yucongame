(function () {
  'use strict';
  var ID = "cricket-ground-3d";
  var C = {
    id: ID, mode: "third", ground: "#3a6b3a", playerColor: "#fef08a", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0, startYaw: 0,
    fogStart: 30, fogEnd: 92,
    goal: 13, timeLimit: 74,
    build: function (g) {
  var seed=5212; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("sign",-10,-9,{"color": "#ef4444"});
      g.prop("sign",10,-9,{"color": "#ef4444"});
      g.prop("fence",-11,7,{});
      g.prop("fence",11,7,{});
      g.prop("lamp",-9,10,{"color": "#fef08a"});
      g.prop("flag",9,10,{"color": "#ef4444"});
  for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("balloon",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#ef4444"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("bat",x,z,{color:"#5a3f66",speed:1.7,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得板球  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上巡场蝙蝠  −6'); },
  };
  new M3D.Runner(C);
})();
