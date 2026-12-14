(function () {
  'use strict';
  var ID = "thorn-garden-3d";
  var C = {
    id: ID,
    mode: "first",
    ground: "#243a26",
    playerColor: "#a3e635",
    size: 18.0,
    start: [0.0, 12.0],
    speed: 5.0,
    jump: false,
    goal: 16,
    timeLimit: 0,
    camDist: 5.6,
    build: function (g) {
      var seed = 52588;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z,sx,sz;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("mushroom",x,z,{s:.8+rnd()*.6,color:"#d94f4f"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("tree",x,z,{s:.8+rnd()*.6}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("fence",x,z,{s:.8+rnd()*.6}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<2.5){i--;continue;} g.item("gem",x,z,{color:["#f472b6", "#a3e635", "#c084fc"][i%3],value:12}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0,z-12)<3.5){i--;continue;} g.enemy("bat",x,z,{color:"#5a3f66",speed:2.1,r:0.8,kind:"patrol",bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集成功  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上障碍  −6'); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
