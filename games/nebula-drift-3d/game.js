(function () {
  'use strict';
  var ID = "nebula-drift-3d";
  var C = {
    id: ID,
    mode: "first",
    ground: "#1a1b3a",
    playerColor: "#c084fc",
    size: 17.0,
    start: [0.0, 12.0],
    speed: 5.2,
    jump: false,
    goal: 0,
    timeLimit: 60,
    camDist: 5.6,
    build: function (g) {
      var seed = 52144;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z,sx,sz;
      for(i=0;i<2;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("portal",x,z,{s:.8+rnd()*.6,color2:"#7dd3fc"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("crystal",x,z,{s:.8+rnd()*.6,color:"#c084fc"}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0,z-12)<3.0)continue; g.prop("lamp",x,z,{s:.8+rnd()*.6,color:"#a78bfa"}); }
      g.prop("ufo",2.2,10.2,{interact:true,radius:12,name:"目标",s:1.1,value:15,color:"#8a9fb0"});
      for(i=0;i<11;i++){ x=(rnd()*2-1)*14.0; z=(rnd()*2-1)*14.0; if(Math.hypot(x-0,z-12)<2.5){i--;continue;} g.prop("ufo",x,z,{interact:true,radius:12,name:"目标",s:1.1,value:15,color:["#8a9fb0", "#a78bfa", "#7dd3fc"][i%3]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*14.0; z=(rnd()*2-1)*14.0; if(Math.hypot(x-0,z-12)<2.5){i--;continue;} g.item("coin",x,z,{value:8}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*14.0; z=(rnd()*2-1)*14.0; if(Math.hypot(x-0,z-12)<3.5){i--;continue;} g.enemy("robot",x,z,{color:"#8a9fb0",speed:2.0,r:0.8,kind:"patrol",bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8}); }
    },
    update: function (g, dt) {
      var now=performance.now();
      g.props.forEach(function(o){ if(!o.interact)return; o.x+=Math.sin(now/720+o.z)*dt*1.3; o.x=Math.max(-g.C.size+2,Math.min(g.C.size-2,o.x)); });
    },
    onShoot: function (g) {
      var p=g.player,best=12,t=null,i;
      for(i=0;i<g.props.length;i++){var o=g.props[i];if(!o.interact)continue;var d=Math.hypot(p.x-o.x,p.z-o.z);if(d<best){best=d;t=o;}}
      if(!t){g.showMsg('未命中，靠近目标再射击');return;}
      t.x=(Math.random()*2-1)*(g.C.size-4); t.z=(Math.random()*2-1)*(g.C.size-4);
      var v=t.value||15; g.addScore(v); g.showMsg('命中目标  +'+v); if(window.YG)YG.good();
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得金币  +'+it.value); if(window.YG)YG.good(); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上障碍  −6'); },
  };
  window.__YGAME = new M3D.Runner(C);
})();
