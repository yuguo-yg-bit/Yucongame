(function () {
  'use strict';
  var ID = 'breakfast-stall-3d';
  var C = {

    id: ID, mode: 'first', ground: '#b8a888', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 11], speed: 5.2, jump: true, camDist: 5.8,
    goal: 14, timeLimit: 70,
    build: function (g) {
      var seed = 1014; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 11;
      for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('counter',x,z,{s:1,color:['#2f6a4a']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('oven',x,z,{s:1,color:['#5b6f64']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('table',x,z,{s:1,color:['#9a6b40']}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('chair',x,z,{s:1,color:['#3f8a5c']}); }
      for(i=0;i<2;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('sign',x,z,{s:1,color:['#1f6b45']}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('barrel',x,z,{value:10,s:0.7+rnd()*(0.8-0.7),color:['#f0d8a8']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('character',x,z,{color:['#8ab0d8'],speed:2,r:0.7,kind:'chase',bx:Math.max(-14,Math.min(14,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('端起一份早点  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到赶路的上班族  −6'); },
  };
  new M3D.Runner(C);
})();
