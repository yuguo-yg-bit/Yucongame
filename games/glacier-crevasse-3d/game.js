(function () {
  'use strict';
  var ID = "glacier-crevasse-3d";
  var C = {
    id: ID, mode: "first", ground: "#173a4a", playerColor: "#67e8f9", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 11, timeLimit: 85,
    build: function (g) {
  var seed=6010; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("ice",0,0,{"w":22,"d":22,"color":"#a8e0f0"});
      g.prop("rock",-9,-6,{"s":1.3});
      g.prop("rock",9,6,{"s":1.2});
      g.prop("crystal",-10,7,{"color":"#7dd3fc"});
      g.prop("crystal",10,-8,{"color":"#bae6fd"});
      g.prop("flag",0,-10,{"color":"#67e8f9"});
  for(i=0;i<16;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.item("crystal",x,z,{s:(0.9+rnd()*0.5),value:10,color:"#a8e0f0"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<7.0){i--;continue;} g.enemy("penguin",x,z,{color:"#26333c",speed:1.6,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集冰晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上企鹅  −6'); },
  };
  new M3D.Runner(C);
})();
