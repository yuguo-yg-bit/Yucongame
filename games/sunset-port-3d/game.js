(function () {
  'use strict';
  var ID = "sunset-port-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#3d3020",
    playerColor: "#f4c95d",
    size: 19.0,
    start: [0.0, 13.0],
    speed: 5.2,
    jump: false,
    goal: 20,
    timeLimit: 0,
    camDist: 5.6,
    build: function (g) {
      var seed = 50627;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z,sx,sz;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.0)continue; g.prop("barrel",x,z,{s:.8+rnd()*.6,color2:"#8a6236"}); }
      for(i=0;i<7;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.0)continue; g.prop("crate",x,z,{s:.8+rnd()*.6,color2:"#9a6b40"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.0)continue; g.prop("lamp",x,z,{s:.8+rnd()*.6,color:"#f4a261"}); }
      for(i=0;i<26;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<2.5){i--;continue;} g.item("coin",x,z,{color:["#f4c95d", "#ffd9a8"][i%2],value:10}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-13)<3.5){i--;continue;} g.enemy("robot",x,z,{color:"#b09070",speed:1.9,r:0.8,kind:"patrol",bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集成功  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上障碍  −6'); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
