(function () {
  'use strict';
  var ID = "coral-reef-city-3d";
  var CFG = {"mode": "first", "ground": "#123a52", "pc": "#f472b6", "size": 20, "goal": 16, "seed": 83001, "groups": [["crystal", "#38bdf8", 12, 16, 1.0], ["rock", "#3a6a72", 10, 16, 1.1], ["mushroom", "#f472b6", 8, 16, 0.9], ["lamp", "#7dd3fc", 5, 15, 1.0]], "defs": [["gem", "#fda4af", 15], ["coin", "#f4c95d", 10]], "es": [["jelly", "#c084fc", 3, 1.5, 0.85, "patrol"]]};
  var C = {
    id: ID, mode: CFG.mode, ground: CFG.ground, playerColor: CFG.pc,
    size: CFG.size, start: [0, CFG.size - 5], speed: 5.2, jump: true,
    goal: CFG.goal, timeLimit: 0, fogStart: 30, fogEnd: 88,
    build: function (g) {
      var seed = CFG.seed;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z, gi, gp, ei, ep, d, total = CFG.goal + 6;
      for (gi=0; gi<CFG.groups.length; gi++) {
        gp = CFG.groups[gi];
        for (i=0;i<gp[2];i++){
          x=(rnd()*2-1)*gp[3]; z=(rnd()*2-1)*gp[3];
          if (Math.hypot(x-0,z-(CFG.size-5))<3.4) continue;
          g.prop(gp[0],x,z,{s:gp[4]*(0.8+rnd()*0.5),color:gp[1]});
        }
      }
      for (i=0;i<total;i++){
        d = CFG.defs[i % CFG.defs.length];
        x=(rnd()*2-1)*(CFG.size-5); z=(rnd()*2-1)*(CFG.size-5);
        if(Math.hypot(x-0,z-(CFG.size-5))<2.8){i--;continue;}
        g.item(d[0],x,z,{color:d[1],value:d[2]});
      }
      for (ei=0;ei<CFG.es.length;ei++){
        ep=CFG.es[ei];
        for(i=0;i<ep[2];i++){
          x=(rnd()*2-1)*(CFG.size-5); z=(rnd()*2-1)*(CFG.size-5);
          if(Math.hypot(x-0,z-(CFG.size-5))<5){i--;continue;}
          g.enemy(ep[0],x,z,{color:ep[1],speed:ep[3],r:ep[4],kind:ep[5],bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8});
        }
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾取  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); if(window.YG)YG.bad(); }
  };
  window.__YGAME = new M3D.Runner(C);
})();
