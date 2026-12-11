(function () {
  'use strict';
  var ID = 'elevator-repair-3d';
  var C = {

    id: ID, mode: 'third', ground: '#5a6470', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 14, timeLimit: 75,
    build: function (g) {
      var seed = 1019; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('machine',x,z,{s:1,color:['#427a5c']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<5){continue;} g.prop('building',x,z,{s:1,color:['#3a6b7a']}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('crate',x,z,{s:1,color:['#8a6236']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('sign',x,z,{s:1,color:['#1f6b45']}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('gem',x,z,{value:10,s:0.75+rnd()*(0.9-0.75),color:['#a8c8d8']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('robot',x,z,{color:['#e05a5a'],speed:1.6,r:0.8,kind:'patrol',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收好一件维修零件  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到运行的电梯  −6'); },
  };
  new M3D.Runner(C);
})();
