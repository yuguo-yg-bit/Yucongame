(function () {
  'use strict';
  var ID = "crystal-fjord-3d";
  var C = {
    id: ID,
    mode: "first",
    ground: "#16333a",
    playerColor: "#7dd3fc",
    size: 18.0,
    start: [0.0, 12.0],
    speed: 5.0,
    jump: false,
    goal: 16,
    timeLimit: 0,
    camDist: 5.6,
    build: function (g) {
      var seed = 57139;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z,sx,sz;
      for(i=0;i<3;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("water",x,z,{s:.8+rnd()*.6}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("rock",x,z,{s:.8+rnd()*.6,color2:"#3a5a5a"}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("lamp",x,z,{s:.8+rnd()*.6,color:"#7dd3fc"}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<2.5){i--;continue;} g.item("crystal",x,z,{color:["#7dd3fc", "#4fd1c5", "#a8e0f0"][i%3],value:12}); }
      for(i=0;i<7;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0,z-12)<3.5){i--;continue;} g.enemy("fish",x,z,{color:"#5aa0a8",speed:2.0,r:0.8,kind:"patrol",bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集成功  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上障碍  −6'); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
