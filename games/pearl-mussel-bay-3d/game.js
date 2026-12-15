(function () {
  'use strict';
  var ID = "pearl-mussel-bay-3d";
  var C = {
    id: ID,
    mode: "first",
    ground: "#243a42",
    playerColor: "#e0f2fe",
    size: 20,
    start: [0, 15],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 0,
    fogStart: 30,
    fogEnd: 88,
    build: function (gear) {
      var seed = 67474;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var groups = [["rock","#4a6b72",11,16,1.0], ["chest","#5a7a82",7,14,1.0], ["sign","#3f8a9a",4,14,1.0]];
      for (var gi=0; gi<groups.length; gi++) {
        var gp = groups[gi];
        if (gp[2] <= 0) continue;
        for (i=0;i<gp[2];i++){
          x=(rnd()*2-1)*gp[3]; z=(rnd()*2-1)*gp[3];
          if (Math.hypot(x-0,z-15)<3.4) continue;
          gear.prop(gp[0],x,z,{s:gp[4]*(0.8+rnd()*0.5),color:gp[1]});
        }
      }
      var defs = [["gem","#e0f2fe",10], ["coin","#f8fafc",15]];
      var total = 16 + 6;
      for (i=0;i<total;i++){
        var d = defs[i % defs.length];
        x=(rnd()*2-1)*15; z=(rnd()*2-1)*15;
        if(Math.hypot(x-0,z-15)<2.8){i--;continue;}
        gear.item(d[0],x,z,{color:d[1],value:d[2]});
      }
      var es = [["jelly","#bae6fd",4,1.5,0.85,"patrol"]];
      for (var ei=0;ei<es.length;ei++){
        var ep=es[ei];
        for(i=0;i<ep[2];i++){
          x=(rnd()*2-1)*15; z=(rnd()*2-1)*15;
          if(Math.hypot(x-0,z-15)<5){i--;continue;}
          gear.enemy(ep[0],x,z,{color:ep[1],speed:ep[3],r:ep[4],kind:ep[5],bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8});
        }
      }
    },
    onPickup: function (gear, it) { gear.addScore(it.value); gear.showMsg('拾取  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (gear) { gear.addScore(-6); gear.showMsg('碰到障碍  −6'); if(window.YG)YG.bad(); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
