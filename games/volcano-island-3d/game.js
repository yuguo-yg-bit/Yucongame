(function () {
  'use strict';
  var ID = "volcano-island-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#3a1c16",
    playerColor: "#fb923c",
    size: 18.0,
    start: [0.0, 12.0],
    speed: 5.6,
    jump: true,
    goal: 0,
    timeLimit: 60,
    camDist: 5.6,
    build: function (g) {
      var seed = 60321;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z,sx,sz;
      for(i=0;i<3;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("lava",x,z,{s:.8+rnd()*.6}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("rock",x,z,{s:.8+rnd()*.6,color2:"#5a2c22"}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("cone",x,z,{s:.8+rnd()*.6,color2:"#e2552f"}); }
      for(i=0;i<34;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<2.5){i--;continue;} g.item("gem",x,z,{color:["#fb923c", "#f87171", "#f4c95d"][i%3],value:15}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0,z-12)<3.5){i--;continue;} g.enemy("robot",x,z,{color:"#b85a3a",speed:2.4,r:0.8,kind:"chase",bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾取成功  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上障碍  −6'); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
