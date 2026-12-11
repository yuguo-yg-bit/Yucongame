(function () {
  'use strict';
  var ID = 'tree-planting-3d';
  var C = {

    id: ID, mode: 'third', ground: '#4a7a3c', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 16, timeLimit: 80,
    build: function (g) {
      var seed = 1004; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('tree',x,z,{s:1,color:['#1f7a43']}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('pine',x,z,{s:1,color:['#14663a']}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('rock',x,z,{s:1,color:['#5f6f66']}); }
      for(i=0;i<27;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('cone',x,z,{value:10,s:0.7+rnd()*(0.85-0.7),color:['#2e9e56', '#3cb371']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#9fb0b6'],speed:1.6,r:0.8,kind:'chase',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('种下一棵树苗  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到割草机器人  −6'); },
  };
  new M3D.Runner(C);
})();
