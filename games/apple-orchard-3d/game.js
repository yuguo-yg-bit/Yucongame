(function () {
  'use strict';
  var ID = 'apple-orchard-3d';
  var C = {

    id: ID, mode: 'third', ground: '#3a6b34', playerColor: '#ef4444', playerModel: 'character',
    size: 18, start: [0, 12], speed: 5, jump: true, camDist: 6,
    goal: 18, timeLimit: 90,
    build: function (g) {
      var seed = 5918; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 12;
      var dm = ['tree'], dc = ['#1f7a43', '#259254'];
      for(i=0;i<20;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:0.9+rnd()*(1.3-0.9),color:dc[i%dc.length]}); }
      var dm = ['fence'], dc = ['#7a5a3c'];
      for(i=0;i<8;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('balloon',x,z,{value:10,color:'#ef4444'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('character',x,z,{color:'#c69a5c',speed:1.5,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('摘下一个苹果  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到稻草人  −' + 6); },
  };
  new M3D.Runner(C);
})();
