(function () {
  'use strict';
  var ID = 'ghost-mansion-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#232028',
    playerColor: '#c084fc',
    size: 18.0,
    start: [0.0, 12.0],
    speed: 5.0,
    jump: false,
    goal: 0,
    timeLimit: 60,
    camDist: 5.6,
    build: function (g) {
      var seed = 1211;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0.0,z-12.0)<3.2){continue;} g.prop('building',x,z,{"color": "#3a3446", "h": 4.5}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0.0,z-12.0)<3.2){continue;} g.prop('fence',x,z,{}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0.0,z-12.0)<3.2){continue;} g.prop('lamp',x,z,{"color": "#c084fc"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0.0,z-12.0)<3.2){continue;} g.prop('pine',x,z,{"color": "#4a4a4a"}); }
      for(i=0;i<12;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0.0,z-12.0)<2.6){i--;continue;} g.prop('balloon',x,z,{interact:true,radius:14,name:'目标',s:1.1,value:10,color:["#c084fc", "#a855f7", "#e0b0ff"][i%3]}); }
    },
    update: function (g, dt) {
      var now=performance.now();
      g.props.forEach(function(o){ if(!o.interact)return; o.x+=Math.sin(now/720+o.z)*dt*1.3; o.x=Math.max(-g.C.size+2,Math.min(g.C.size-2,o.x)); });
    },
    onShoot: function (g) {
      var p=g.player,best=14,t=null,i;
      for(i=0;i<g.props.length;i++){var o=g.props[i];if(!o.interact)continue;var d=Math.hypot(p.x-o.x,p.z-o.z);if(d<best){best=d;t=o;}}
      if(!t){g.showMsg('未命中，靠近目标再射击');return;}
      t.x=(Math.random()*2-1)*(g.C.size-3); t.z=(Math.random()*2-1)*(g.C.size-3);
      var v=t.value||10; g.addScore(v); g.showMsg('驱散幽灵  +'+v);
      if(window.YG)YG.good();
    },
  };
  new M3D.Runner(C);
})();
