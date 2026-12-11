(function () {
  'use strict';
  var ID = 'forklift-driver-3d';
  var C = {

    id: ID, mode: 'third', ground: '#46505a', playerColor: '#fbbf24', playerModel: 'character',
    size: 19, start: [0, 13], speed: 5, jump: true, camDist: 6.6,
    goal: 16, timeLimit: 90,
    build: function (g) {
      var seed = 4685; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      var dm = ['shelf'], dc = ['#5a6b7a'];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1.1-1),color:dc[i%dc.length]}); }
      var dm = ['barrel'], dc = ['#3f7f5f'];
      for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('crate',x,z,{value:11,color:'#e0a458'}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:'#8a9fb0',speed:1.8,r:1,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('叉起一箱货物  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到货架  −' + 6); },
  };
  new M3D.Runner(C);
})();
