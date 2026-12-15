(function () {
  'use strict';
  var ID = "neon-city-3d";
  var C = {
    id: ID,
    mode: "first",
    ground: "#141a2e",
    playerColor: "#22d3ee",
    size: 19,
    start: [0, 14],
    speed: 5.4,
    jump: false,
    goal: 16,
    timeLimit: 0,
    fogStart: 26,
    fogEnd: 78,
    build: function (g) {
      var seed = 12011;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var groups = [["building", "#263a6b", 10, 15, 0.9], ["lamp", "#22d3ee", 9, 15, 1.0]];
      for (var gi=0; gi<groups.length; gi++) {
        var gp = groups[gi];
        if (gp[2] <= 0) continue;
        for (i=0;i<gp[2];i++){ x=(rnd()*2-1)*gp[3]; z=(rnd()*2-1)*gp[3]; if(Math.hypot(x-0,z-14)<3.4)continue; g.prop(gp[0],x,z,{s:gp[4]*(0.8+rnd()*0.5),color:gp[1]}); }
      }
      var cols = ["#fde047", "#f472b6"];
      for(i=0;i<26;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-14)<2.8){i--;continue;} g.item("coin",x,z,{color:cols[i%cols.length],value:10}); }
      var es = [["ufo", "#8a9fb0", 5, 1.7, "patrol"]];
      for(var ei=0;ei<es.length;ei++){ var ep=es[ei];
        for(i=0;i<ep[2];i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-14)<5){i--;continue;}
          g.enemy(ep[0],x,z,{color:ep[1],speed:ep[3],r:0.85,kind:ep[4],bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8}); }
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾取金币  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上飞碟  −6'); if(window.YG)YG.bad(); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
