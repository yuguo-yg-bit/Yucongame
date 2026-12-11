(function () {
  'use strict';
  var ID = 'pyramid-tomb-3d';
  var C = {

    id: ID, mode: 'first', ground: '#8a6a3a', playerColor: '#f4c95d', playerModel: 'character',
    size: 18, start: [0, 12], speed: 5, jump: true, camDist: 5.8,
    goal: 16, timeLimit: 85,
    build: function (g) {
      var seed = 4000; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 12;
      var dm = ['rock'], dc = ['#c9a45c', '#b08a48'];
      for(i=0;i<14;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:0.9+rnd()*(1.4-0.9),color:dc[i%dc.length]}); }
      var dm = ['chest'], dc = ['#8a5a34'];
      for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1.2-1),color:dc[i%dc.length]}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('gem',x,z,{value:12,color:'#f4c95d'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:'#b8a06a',speed:1.6,r:0.85,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('取走一件文物  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被木乃伊守卫撞到  −' + 6); },
  };
  new M3D.Runner(C);
})();
