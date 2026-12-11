(function () {
  'use strict';
  var ID = 'excavator-site-3d';
  var C = {

    id: ID, mode: 'third', ground: '#8a7a52', playerColor: '#fbbf24', playerModel: 'character',
    size: 19, start: [0, 13], speed: 4.8, jump: true, camDist: 6.8,
    goal: 16, timeLimit: 95,
    build: function (g) {
      var seed = 4822; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      var dm = ['cone'], dc = ['#ff8c42'];
      for(i=0;i<14;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1.2-1),color:dc[i%dc.length]}); }
      var dm = ['barrel'], dc = ['#d97706'];
      for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('rock',x,z,{value:10,color:'#9ca3af'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:'#b45309',speed:1.9,r:0.95,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('挖走一方土石  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上工程车  −' + 6); },
  };
  new M3D.Runner(C);
})();
