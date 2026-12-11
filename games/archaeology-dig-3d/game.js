(function () {
  'use strict';
  var ID = 'archaeology-dig-3d';
  var C = {

    id: ID, mode: 'first', ground: '#a07a4a', playerColor: '#f4c95d', playerModel: 'character',
    size: 17, start: [0, 11], speed: 4.8, jump: true, camDist: 5.5,
    goal: 15, timeLimit: 80,
    build: function (g) {
      var seed = 4548; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 11;
      var dm = ['rock'], dc = ['#7a6a52', '#8f7a5c'];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:0.9+rnd()*(1.3-0.9),color:dc[i%dc.length]}); }
      var dm = ['crate'], dc = ['#8a6236'];
      for(i=0;i<6;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<19;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('gem',x,z,{value:12,color:'#7dd3fc'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('rock',x,z,{color:'#6b5a44',speed:1.4,r:0.9,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('挖出一件化石  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被落石砸到  −' + 6); },
  };
  new M3D.Runner(C);
})();
