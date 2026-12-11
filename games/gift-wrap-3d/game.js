(function () {
  'use strict';
  var ID = 'gift-wrap-3d';
  var C = {

    id: ID, mode: 'first', ground: '#4a2f3a', playerColor: '#a3e635', playerModel: 'character',
    size: 15, start: [0, 12], speed: 5, jump: false, camDist: 5.6,
    goal: 0, timeLimit: 60,
    build: function (g) {
      var seed = 4666; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 12;
      for(i=0;i<12;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<2.5){i--;continue;} g.prop('chest',x,z,{interact:true,radius:13,name:'目标',s:1.1,value:12,color:['#c1443c', '#2f7a4f', '#c9a45c'][i%3]}); }
    },
    onShoot: function (g) {
      var p=g.player,best=13,t=null,i;
      for(i=0;i<g.props.length;i++){var o=g.props[i];if(!o.interact)continue;var d=Math.hypot(p.x-o.x,p.z-o.z);if(d<best){best=d;t=o;}}
      if(!t){g.showMsg('没有命中目标');return;}
      t.x=(Math.random()*2-1)*(g.C.size-4); t.z=(Math.random()*2-1)*(g.C.size-4);
      var v=t.value||12; g.addScore(v); g.showMsg('礼物打包完成  +'+v);
      if(window.YG)YG.good();
    },
  };
  new M3D.Runner(C);
})();
