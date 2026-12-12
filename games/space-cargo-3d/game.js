(function () {
  'use strict';
  var ID = "space-cargo-3d";
  var C = {
    id: ID, mode: "first", ground: "#1f2f5a", playerColor: "#67e8f9", playerModel: 'character',
    size: 17, start: [0, 13], speed: 5.5, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 12, timeLimit: 80,
    build: function (g) {
  var seed=2109; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
      g.prop("rocket",-7,-6,{"color": "#e8efe8"});
      g.prop("rocket",7,-7,{"color": "#dbeafe"});
      g.prop("ring",0,-10,{"color": "#7dd3fc"});
      g.prop("machine",9,4,{});
      g.prop("lamp",-9,4,{"color": "#67e8f9"});
  for(i=0;i<12;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("crystal",x,z,{s:(0.9+rnd()*0.65),color:"#7dd3fc",ry:rnd()*6.28}); }
  for(i=0;i<17;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item("gem",x,z,{value:10,color:"#a78bfa"}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("ufo",x,z,{color:"#8a9fb0",speed:2.2,r:0.85,kind:"chase",bx:x+6,bz:z}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('回收能量晶体  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被飞碟撞到  −6'); },
  };
  new M3D.Runner(C);
})();
