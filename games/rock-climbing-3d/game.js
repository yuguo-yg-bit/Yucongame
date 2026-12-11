(function () {
  'use strict';
  var ID = 'rock-climbing-3d';
  var C = {

    id: ID, mode: 'third', ground: '#6b6a62', playerColor: '#f472b6', playerModel: 'character',
    size: 18, start: [0, 12], speed: 4.8, jump: true, camDist: 6,
    goal: 16, timeLimit: 90,
    build: function (g) {
      var seed = 5507; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 12;
      var dm = ['rock'], dc = ['#6b6a62', '#7a7a72'];
      for(i=0;i<20;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1.5-1),color:dc[i%dc.length]}); }
      var dm = ['flag'], dc = ['#a3e635'];
      for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('gem',x,z,{value:11,color:'#38bdf8'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('rock',x,z,{color:'#5a5a52',speed:1.8,r:0.9,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('抓稳一个岩点  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被滚石擦到  −' + 6); },
  };
  new M3D.Runner(C);
})();
