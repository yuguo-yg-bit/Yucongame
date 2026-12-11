(function () {
  'use strict';
  var ID = 'parcel-run-3d';
  var C = {

    id: ID, mode: 'third', ground: '#3a4652', playerColor: '#fbbf24', playerModel: 'character',
    size: 19, start: [0, 13], speed: 5.4, jump: true, camDist: 6.2,
    goal: 20, timeLimit: 95,
    build: function (g) {
      var seed = 4411; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      var dm = ['shelf'], dc = ['#7a5a3c'];
      for(i=0;i<14;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1.1-1),color:dc[i%dc.length]}); }
      var dm = ['crate'], dc = ['#8a6236'];
      for(i=0;i<12;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:0.9+rnd()*(1.2-0.9),color:dc[i%dc.length]}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('crate',x,z,{value:8,color:'#d9a86c'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:'#6b7f8a',speed:2.2,r:0.9,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('分拣一件包裹  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被叉车撞到  −' + 6); },
  };
  new M3D.Runner(C);
})();
