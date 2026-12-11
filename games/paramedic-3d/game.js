(function () {
  'use strict';
  var ID = 'paramedic-3d';
  var C = {

    id: ID, mode: 'third', ground: '#4a5a5e', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 15, timeLimit: 75,
    build: function (g) {
      var seed = 1011; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<5){continue;} g.prop('building',x,z,{s:1,color:['#3a6b7a']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<5){continue;} g.prop('car',x,z,{s:1,color:['#e8e8e0']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('sign',x,z,{s:1,color:['#e05a5a']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('lamp',x,z,{s:1,color:['#f4c95d']}); }
      for(i=0;i<26;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('chest',x,z,{value:10,s:0.8+rnd()*(0.9-0.8),color:['#e05a5a']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('character',x,z,{color:['#c0c8d0'],speed:1.9,r:0.7,kind:'chase',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('取到一个急救箱  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到慌乱的人群  −6'); },
  };
  new M3D.Runner(C);
})();
