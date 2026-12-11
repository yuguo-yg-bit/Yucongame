(function () {
  'use strict';
  var ID = 'sheep-shearing-3d';
  var C = {

    id: ID, mode: 'third', ground: '#6f9c5a', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 14, timeLimit: 75,
    build: function (g) {
      var seed = 1003; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('tree',x,z,{s:1,color:['#1f7a43']}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('fence',x,z,{s:1,color:['#557361']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('barrel',x,z,{s:1,color:['#4a7f5f']}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('cloud',x,z,{value:10,s:0.7+rnd()*(0.85-0.7),color:['#f5f0e2']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc'],speed:1.7,r:0.8,kind:'patrol',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('剪下一团羊毛  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到牧场机械助手  −6'); },
  };
  new M3D.Runner(C);
})();
