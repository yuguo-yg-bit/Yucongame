(function () {
  'use strict';
  var ID = "crystal-lake-3d";
  var C = {
    id: ID,
    mode: "first",
    ground: "#17323a",
    playerColor: "#7dd3fc",
    size: 19,
    start: [0, 14],
    speed: 5.2,
    jump: false,
    goal: 17,
    timeLimit: 0,
    fogStart: 24,
    fogEnd: 78,
    build: function (g) {
      var seed = 151373;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var groups = [["water", "#2b8fb3", 0, 15, 0], ["crystal", "#7dd3fc", 10, 15, 0.85], ["tree", "#1f7a43", 8, 15, 0.95]];
      for (var gi=0; gi<groups.length; gi++) {
        var gp = groups[gi];
        if (gp[2] <= 0) continue;
        for (i=0;i<gp[2];i++){ x=(rnd()*2-1)*gp[3]; z=(rnd()*2-1)*gp[3]; if(Math.hypot(x-0,z-14)<3.4)continue; g.prop(gp[0],x,z,{s:gp[4]*(0.8+rnd()*0.5),color:gp[1]}); }
      }
      var cols = ["#7dd3fc", "#38bdf8", "#c084fc"];
      for(i=0;i<27;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-14)<2.8){i--;continue;} g.item("crystal",x,z,{color:cols[i%cols.length],value:10}); }
      var es = [["fish", "#f4a261", 5, 1.6, "patrol"]];
      for(var ei=0;ei<es.length;ei++){ var ep=es[ei];
        for(i=0;i<ep[2];i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-14)<5){i--;continue;}
          g.enemy(ep[0],x,z,{color:ep[1],speed:ep[3],r:0.85,kind:ep[4],bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8}); }
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集晶簇  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上鱼群  −6'); if(window.YG)YG.bad(); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
