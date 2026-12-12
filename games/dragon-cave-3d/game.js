(function () {
  'use strict';
  var ID = "dragon-cave-3d";
  var C = {
    id: ID, mode: "third", ground: "#5a2f2f", playerColor: "#f87171", playerModel: 'character',
    size: 17, start: [0, 13], speed: 5.3, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 80,
    build: function (g) {
  var seed=2111; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
      g.prop("lava",-5,-5,{"w": 7, "d": 6, "color": "#e2552f"});
      g.prop("lava",6,4,{"w": 6, "d": 5, "color": "#c2410c"});
      g.prop("crystal",-9,6,{"color": "#fbbf24"});
      g.prop("crystal",9,-6,{"color": "#fbbf24"});
      g.prop("chest",0,-10,{});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("rock",x,z,{s:(0.9+rnd()*0.65),color:"#4a3a3a",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("gem",x,z,{value:10,color:"#fbbf24"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("ufo",x,z,{color:"#e05a5a",speed:2.4,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得炽热宝石  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被火球击中  −6'); },
  };
  new M3D.Runner(C);
})();
