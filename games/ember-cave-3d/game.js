(function () {
  'use strict';
  var ID = "ember-cave-3d";
  var C = {
    id: ID,
    mode: "first",
    ground: "#2b2018",
    playerColor: "#f4c95d",
    size: 18.0,
    start: [0.0, 12.0],
    speed: 5.2,
    jump: false,
    goal: 18,
    timeLimit: 0,
    camDist: 5.6,
    build: function (g) {
      var seed = 43634;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z,sx,sz;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("rock",x,z,{s:.8+rnd()*.6,color2:"#5a4a3a"}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("crystal",x,z,{s:.8+rnd()*.6,color:"#f87171"}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("lamp",x,z,{s:.8+rnd()*.6,color:"#fb923c"}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<2.5){i--;continue;} g.item("coin",x,z,{color:["#f4c95d", "#fb923c"][i%2],value:10}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0,z-12)<3.5){i--;continue;} g.enemy("bat",x,z,{color:"#7a4a3a",speed:2.2,r:0.8,kind:"patrol",bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集成功  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上障碍  −6'); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
