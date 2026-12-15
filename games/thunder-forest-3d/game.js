(function () {
  'use strict';
  var ID = "thunder-forest-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#22243a",
    playerColor: "#c4b5fd",
    size: 19,
    start: [0, 14],
    speed: 5.6,
    jump: true,
    goal: 16,
    timeLimit: 0,
    fogStart: 24,
    fogEnd: 78,
    build: function (g) {
      var seed = 90743;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var groups = [["pine", "#3a3a6a", 14, 15, 1.05], ["rock", "#4a4a66", 10, 15, 1.0], ["crystal", "#a78bfa", 6, 15, 0.85]];
      for (var gi=0; gi<groups.length; gi++) {
        var gp = groups[gi];
        if (gp[2] <= 0) continue;
        for (i=0;i<gp[2];i++){ x=(rnd()*2-1)*gp[3]; z=(rnd()*2-1)*gp[3]; if(Math.hypot(x-0,z-14)<3.4)continue; g.prop(gp[0],x,z,{s:gp[4]*(0.8+rnd()*0.5),color:gp[1]}); }
      }
      var cols = ["#a78bfa", "#818cf8", "#7dd3fc"];
      for(i=0;i<26;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-14)<2.8){i--;continue;} g.item("crystal",x,z,{color:cols[i%cols.length],value:10}); }
      var es = [["robot", "#9aa0b8", 5, 1.9, "patrol"]];
      for(var ei=0;ei<es.length;ei++){ var ep=es[ei];
        for(i=0;i<ep[2];i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-14)<5){i--;continue;}
          g.enemy(ep[0],x,z,{color:ep[1],speed:ep[3],r:0.85,kind:ep[4],bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8}); }
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集雷能晶  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上机械  −6'); if(window.YG)YG.bad(); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
