(function () {
  'use strict';
  var ID = 'dairy-farm-3d';
  var C = {

    id: ID, mode: 'third', ground: '#4a7a3a', playerColor: '#f8fafc', playerModel: 'character',
    size: 19, start: [0, 13], speed: 5, jump: true, camDist: 6,
    goal: 16, timeLimit: 90,
    build: function (g) {
      var seed = 4274; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      var dm = ['barrel'], dc = ['#f0eee6', '#8a7a5a'];
      for(i=0;i<10;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1.2-1),color:dc[i%dc.length]}); }
      var dm = ['fence'], dc = ['#7a5a3c'];
      for(i=0;i<10;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('balloon',x,z,{value:10,color:'#e0f2fe'}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('character',x,z,{color:'#8a3a3a',speed:2,r:0.9,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收好一瓶鲜奶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被公牛顶到  −' + 6); },
  };
  new M3D.Runner(C);
})();
