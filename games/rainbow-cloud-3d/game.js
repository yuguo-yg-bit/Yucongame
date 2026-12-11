(function () {
  'use strict';
  var ID = 'rainbow-cloud-3d';
  var C = {

    id: ID, mode: 'third', ground: '#7db4d8', playerColor: '#fbbf24', playerModel: 'rocket',
    size: 20, start: [0, 14], speed: 5.8, jump: true, camDist: 6.4,
    goal: 20, timeLimit: 90,
    build: function (g) {
      var seed = 5233; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 14;
      var dm = ['cloud'], dc = ['#e0f2fe'];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1.4-1),color:dc[i%dc.length]}); }
      var dm = ['star'], dc = ['#fde047'];
      for(i=0;i<8;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('balloon',x,z,{value:9,color:'#f472b6'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('ufo',x,z,{color:'#8a9fb0',speed:2,r:1,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('接住一颗光球  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被飞碟撞散  −' + 6); },
  };
  new M3D.Runner(C);
})();
