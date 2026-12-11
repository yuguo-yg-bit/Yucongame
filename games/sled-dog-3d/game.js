(function () {
  'use strict';
  var ID = 'sled-dog-3d';
  var C = {

    id: ID, mode: 'third', ground: '#dfeaf0', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 14, timeLimit: 75,
    build: function (g) {
      var seed = 1010; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('pine',x,z,{s:1,color:['#14663a']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('ice',x,z,{s:4,color:['#a8e0f0']}); }
      for(i=0;i<2;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('flag',x,z,{s:1,color:['#a3e635']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('rock',x,z,{s:1,color:['#8a9aa5']}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('star',x,z,{value:10,s:0.8+rnd()*(0.9-0.8),color:['#f4c95d']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('penguin',x,z,{color:['#26333c'],speed:1.7,r:0.7,kind:'chase',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾起一枚雪橇铃  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到调皮的企鹅  −6'); },
  };
  new M3D.Runner(C);
})();
