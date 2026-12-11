(function () {
  'use strict';
  var ID = 'scooter-rush-3d';
  var C = {

    id: ID, mode: 'third', ground: '#3a4652', playerColor: '#a3e635', playerModel: 'character',
    size: 19, start: [0, 13], speed: 5.8, jump: true, camDist: 6.2,
    goal: 20, timeLimit: 85,
    build: function (g) {
      var seed = 5644; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      var dm = ['lamp'], dc = ['#f4c95d'];
      for(i=0;i<12;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      var dm = ['bin'], dc = ['#2c6e4f'];
      for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('coin',x,z,{value:9,color:'#fde047'}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('character',x,z,{color:'#94a3b8',speed:1.8,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡到一枚金币  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到行人  −' + 6); },
  };
  new M3D.Runner(C);
})();
