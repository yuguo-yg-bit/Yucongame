(function () {
  'use strict';
  var ID = "mossy-cave-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#1c2c22",
    playerColor: "#86efac",
    size: 18,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 0,
    fogStart: 18,
    fogEnd: 62,
    build: function (g) {
      var seed = 201893;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var groups = [["rock", "#4f6a58", 14, 14, 1.0], ["mushroom", "#4ade80", 9, 14, 0.9], ["crystal", "#5eead4", 6, 14, 0.8]];
      for (var gi=0; gi<groups.length; gi++) {
        var gp = groups[gi];
        if (gp[2] <= 0) continue;
        for (i=0;i<gp[2];i++){ x=(rnd()*2-1)*gp[3]; z=(rnd()*2-1)*gp[3]; if(Math.hypot(x-0,z-13)<3.4)continue; g.prop(gp[0],x,z,{s:gp[4]*(0.8+rnd()*0.5),color:gp[1]}); }
      }
      var cols = ["#5eead4", "#86efac", "#a3e635"];
      for(i=0;i<26;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-0,z-13)<2.8){i--;continue;} g.item("gem",x,z,{color:cols[i%cols.length],value:10}); }
      var es = [["robot", "#8a9fb0", 5, 1.7, "patrol"]];
      for(var ei=0;ei<es.length;ei++){ var ep=es[ei];
        for(i=0;i<ep[2];i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-0,z-13)<5){i--;continue;}
          g.enemy(ep[0],x,z,{color:ep[1],speed:ep[3],r:0.85,kind:ep[4],bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8}); }
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集青玉  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上机械  −6'); if(window.YG)YG.bad(); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
