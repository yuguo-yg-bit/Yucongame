(function () {
  'use strict';
  var ID = 'ufo-invasion-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#242f3a',
    playerColor: '#a3e635',
    size: 17.0,
    start: [0.0, 12.0],
    speed: 5.00,
    jump: false,
    goal: 0,
    timeLimit: 75,
    camDist: 5.6,
    build: function (g) {
      var seed = 139;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      g.prop('ufo',2.2,10.2,{interact:true,radius:12,name:'目标',s:1.1,value:15});
      for(i=0;i<9;i++){
        x=(rnd()*2-1)*14.0; z=(rnd()*2-1)*14.0;
        if(Math.hypot(x-(0.0),z-(12.0))<2.5){i--;continue;}
        g.prop('ufo',x,z,{interact:true,radius:12,name:'目标',s:1.1,value:15,color:'#8a9fb0'});
      }

    },
    update: function (g, dt) {
      var now=performance.now();
      g.props.forEach(function(o){ if(!o.interact)return; o.x+=Math.sin(now/680+o.z)*dt*1.6; o.x=Math.max(-g.C.size+2,Math.min(g.C.size-2,o.x)); });
    },
    onShoot: function (g) {
      var p=g.player,best=12,t=null,i;
      for(i=0;i<g.props.length;i++){var o=g.props[i];if(!o.interact)continue;var d=Math.hypot(p.x-o.x,p.z-o.z);if(d<best){best=d;t=o;}}
      if(!t){g.showMsg('没有命中目标');return;}
      t.x=(Math.random()*2-1)*(g.C.size-4); t.z=(Math.random()*2-1)*(g.C.size-4);
      var v=t.value||12; g.addScore(v); g.showMsg('命中目标  +'+v);
      if(window.YG)YG.good();
    },

  };
  new M3D.Runner(C);
})();
