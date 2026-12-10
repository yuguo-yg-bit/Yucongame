(function () {
  'use strict';
  var ID = 'star-observatory-3d';
  var C = {
    id: ID, mode: 'first', ground: '#1f1f3a', playerColor: '#c4b5fd',
    size: 18, start: [0, 12], speed: 5.0, jump: false,
    goal: 0, timeLimit: 60, camDist: 5.6,
    build: function (g) {
      var seed = 3851; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#4338ca", "#6d28d9", "#a78bfa", "#4c1d95"], dm = ["building", "lamp", "sign", "crate"];
      for(i=0;i<14;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-0,z-12)<3.2){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length]}); }
      var tc = ["#fde047", "#a78bfa", "#7dd3fc"];
      for(i=0;i<12;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-0,z-12)<3){i--;continue;} g.prop('star',x,z,{interact:true,radius:14,name:'目标',s:1.1,value:12,color:tc[i%tc.length]}); }
    },
    update: function (g, dt) {
      var now = performance.now();
      g.props.forEach(function (o) { if (!o.interact) return; o.x += Math.sin(now/720 + o.z) * dt * 1.3; o.x = Math.max(-g.C.size+2, Math.min(g.C.size-2, o.x)); });
    },
    onShoot: function (g) {
      var p=g.player,best=14,t=null,i;
      for(i=0;i<g.props.length;i++){ var o=g.props[i]; if(!o.interact)continue; var d=Math.hypot(p.x-o.x,p.z-o.z); if(d<best){best=d;t=o;} }
      if(!t){ g.showMsg('没有锁定星星，靠近再观测'); return; }
      t.x=(Math.random()*2-1)*(g.C.size-3); t.z=(Math.random()*2-1)*(g.C.size-3);
      var v=t.value||10; g.addScore(v); g.showMsg('观测到一颗亮星  +'+v);
      if(window.YG) YG.good();
    },
  };
  new M3D.Runner(C);
})();
