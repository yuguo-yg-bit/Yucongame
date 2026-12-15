(function () {
  'use strict';
  var ID = "fluorite-mine-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#241a35",
    playerColor: "#c4b5fd",
    size: 19,
    start: [0, 14],
    speed: 5.2,
    jump: true,
    goal: 18,
    timeLimit: 0,
    fogStart: 30,
    fogEnd: 88,
    build: function (gear) {
      var seed = 1706;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var groups = [["crystal","#7c3aed",10,15,1],["rock","#4a3a5a",9,15,1],["barrel","#6d5a3c",5,15,1]];
      for (var gi=0; gi<groups.length; gi++) {
        var gp = groups[gi];
        if (gp[2] <= 0) continue;
        for (i=0;i<gp[2];i++){
          x=(rnd()*2-1)*gp[3]; z=(rnd()*2-1)*gp[3];
          if (Math.hypot(x-0,z-14)<3.4) continue;
          gear.prop(gp[0],x,z,{s:gp[4]*(0.8+rnd()*0.5),color:gp[1]});
        }
      }
      var cols = ["#a855f7","#8b5cf6","#c4b5fd"];
      for (i=0;i<30;i++){
        x=(rnd()*2-1)*15; z=(rnd()*2-1)*15;
        if(Math.hypot(x-0,z-14)<2.8){i--;continue;}
        gear.item("crystal",x,z,{color:cols[i%cols.length],value:10});
      }
      var es = [["robot","#9aa8ad",4,1.5,0.85,"patrol","矿工机器人"]];
      for (var ei=0;ei<es.length;ei++){
        var ep=es[ei];
        for(i=0;i<ep[2];i++){
          x=(rnd()*2-1)*15; z=(rnd()*2-1)*15;
          if(Math.hypot(x-0,z-14)<5){i--;continue;}
          gear.enemy(ep[0],x,z,{color:ep[1],speed:ep[3],r:ep[4],kind:ep[5],bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8});
        }
      }
    },
    onPickup: function (gear, it) { gear.addScore(it.value); gear.showMsg('采集萤石  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (gear) { gear.addScore(-6); gear.showMsg('撞上矿工机器人  −6'); if(window.YG)YG.bad(); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
