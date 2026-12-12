(function () {
  'use strict';
  var ID = "mushroom-valley-3d";
  var C = {
    id: ID, mode: "first", ground: "#3a5a3a", playerColor: "#c084fc", playerModel: 'character',
    size: 16, start: [0, 12], speed: 5.5, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 80,
    build: function (g) {
  var seed=2107; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=12;
      g.prop("mushroom",-7,-5,{"s": 1.6, "color": "#c084fc"});
      g.prop("mushroom",7,-6,{"s": 1.5, "color": "#f472b6"});
      g.prop("mushroom",0,-10,{"s": 1.7, "color": "#e879f9"});
      g.prop("rock",-9,5,{});
      g.prop("rock",9,4,{});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("tree",x,z,{s:(0.9+rnd()*0.65),color:"#2a6b4a",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*11; z=(rnd()*2-1)*11; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("mushroom",x,z,{value:10,color:"#d94f4f"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("bat",x,z,{color:"#3b2b45",speed:2.2,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采到发光奇菌  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上蝙蝠  −6'); },
  };
  new M3D.Runner(C);
})();
