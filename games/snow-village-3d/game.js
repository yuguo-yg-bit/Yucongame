(function () {
  'use strict';
  var ID = "snow-village-3d";
  var C = {
    id: ID, mode: "third", ground: "#3a5a6b", playerColor: "#e8f2e8", playerModel: 'character',
    size: 18, start: [0, 14], speed: 5.2, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 85,
    build: function (g) {
  var seed=2105; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
      g.prop("building",-8,-6,{"color": "#c8d8d0"});
      g.prop("building",8,-6,{"color": "#dbe8e0"});
      g.prop("building",0,-12,{"color": "#b8c9bd"});
      g.prop("lamp",-5,2,{"color": "#f4c95d"});
      g.prop("lamp",5,3,{"color": "#f4c95d"});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("pine",x,z,{s:(0.9+rnd()*0.65),color:"#2a5a4a",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("chest",x,z,{value:10,color:"#c084fc"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("penguin",x,z,{color:"#26333c",speed:1.8,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集节日礼物  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被企鹅撞到  −6'); },
  };
  new M3D.Runner(C);
})();
