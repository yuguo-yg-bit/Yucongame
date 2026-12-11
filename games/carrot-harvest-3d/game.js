(function () {
  'use strict';
  var ID = 'carrot-harvest-3d';
  var C = {

    id: ID, mode: 'third', ground: '#6b8f4e', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 12], speed: 5.2, jump: true, camDist: 5.8,
    goal: 16, timeLimit: 75,
    build: function (g) {
      var seed = 1005; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 12;
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('tree',x,z,{s:1,color:['#1f7a43']}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('fence',x,z,{s:1,color:['#557361']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('crate',x,z,{s:1,color:['#8a6236']}); }
      for(i=0;i<28;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('cone',x,z,{value:10,s:0.65+rnd()*(0.8-0.65),color:['#f08a2e']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('bat',x,z,{color:['#8a6a4a'],speed:1.5,r:0.6,kind:'chase',bx:Math.max(-15,Math.min(15,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拔出一根胡萝卜  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被偷菜田鼠撞到  −6'); },
  };
  new M3D.Runner(C);
})();
