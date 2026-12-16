(function () {
  'use strict';
  var ID = "potion-atelier-3d";
  var CFG = {"mode": "first", "ground": "#2f1f42", "pc": "#f0abfc", "size": 20, "goal": 16, "seed": 83005, "groups": [["shelf", "#7a5a8a", 8, 15, 1.0], ["counter", "#5a3f6a", 5, 15, 1.0], ["barrel", "#6a4a7a", 6, 16, 0.9], ["crystal", "#d8b4fe", 7, 16, 0.9]], "defs": [["gem", "#f0abfc", 15], ["star", "#f5d0fe", 12]], "es": [["bat", "#5a3f66", 3, 1.7, 0.8, "patrol"]]};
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
