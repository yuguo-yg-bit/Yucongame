(function () {
  'use strict';
  var ID = "glacier-peak-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#203b47",
    playerColor: "#a8e0f0",
    size: 19.0,
    start: [0.0, 13.0],
    speed: 5.4,
    jump: true,
    goal: 18,
    timeLimit: 0,
    camDist: 5.6,
    build: function (g) {
      var seed = 51256;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z,sx,sz;
      for(i=0;i<4;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.0)continue; g.prop("ice",x,z,{s:.8+rnd()*.6}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.0)continue; g.prop("pine",x,z,{s:.8+rnd()*.6}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.0)continue; g.prop("rock",x,z,{s:.8+rnd()*.6,color2:"#5a7a8a"}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<2.5){i--;continue;} g.item("crystal",x,z,{color:["#a8e0f0", "#7dd3fc", "#ffffff"][i%3],value:10}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-13)<3.5){i--;continue;} g.enemy("penguin",x,z,{color:undefined,speed:1.8,r:0.8,kind:"patrol",bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集成功  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上障碍  −6'); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
