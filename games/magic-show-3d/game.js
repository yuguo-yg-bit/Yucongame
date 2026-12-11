(function () {
  'use strict';
  var ID = 'magic-show-3d';
  var C = {

    id: ID, mode: 'first', ground: '#3a2352', playerColor: '#c084fc', playerModel: 'character',
    size: 17, start: [0, 11], speed: 4.8, jump: true, camDist: 5.5,
    goal: 16, timeLimit: 80,
    build: function (g) {
      var seed = 6329; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 11;
      var dm = ['ring'], dc = ['#a3e635'];
      for(i=0;i<8;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      var dm = ['chest'], dc = ['#8a5a34'];
      for(i=0;i<6;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1.1-1),color:dc[i%dc.length]}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('star',x,z,{value:12,color:'#fde047'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('ufo',x,z,{color:'#8a6fb0',speed:1.8,r:0.9,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收下一颗星光  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到旋转机关  −' + 6); },
  };
  new M3D.Runner(C);
})();
