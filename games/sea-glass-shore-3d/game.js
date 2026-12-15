(function () {
  'use strict';
  var ID = "sea-glass-shore-3d";
  var C = {
    id: ID,
    mode: "first",
    ground: "#123540",
    playerColor: "#67e8f9",
    size: 19,
    start: [0, 14],
    speed: 5.2,
    jump: true,
    goal: 18,
    timeLimit: 0,
    fogStart: 30,
    fogEnd: 88,
    build: function (gear) {
      var seed = 1605;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var groups = [["rock","#3f6f7a",10,15,1],["sign","#0e7490",5,15,1],["barrel","#3f7f8f",5,15,1]];
      for (var gi=0; gi<groups.length; gi++) {
        var gp = groups[gi];
        if (gp[2] <= 0) continue;
        for (i=0;i<gp[2];i++){
          x=(rnd()*2-1)*gp[3]; z=(rnd()*2-1)*gp[3];
          if (Math.hypot(x-0,z-14)<3.4) continue;
          gear.prop(gp[0],x,z,{s:gp[4]*(0.8+rnd()*0.5),color:gp[1]});
        }
      }
      var cols = ["#67e8f9","#22d3ee","#a5f3fc"];
      for (i=0;i<30;i++){
        x=(rnd()*2-1)*15; z=(rnd()*2-1)*15;
        if(Math.hypot(x-0,z-14)<2.8){i--;continue;}
        gear.item("gem",x,z,{color:cols[i%cols.length],value:10});
      }
      var es = [["jelly","#c084fc",4,1.5,0.85,"patrol","水母"]];
      for (var ei=0;ei<es.length;ei++){
        var ep=es[ei];
        for(i=0;i<ep[2];i++){
          x=(rnd()*2-1)*15; z=(rnd()*2-1)*15;
          if(Math.hypot(x-0,z-14)<5){i--;continue;}
          gear.enemy(ep[0],x,z,{color:ep[1],speed:ep[3],r:ep[4],kind:ep[5],bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8});
        }
      }
    },
    onPickup: function (gear, it) { gear.addScore(it.value); gear.showMsg('采集海玻璃  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (gear) { gear.addScore(-6); gear.showMsg('撞上水母  −6'); if(window.YG)YG.bad(); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
