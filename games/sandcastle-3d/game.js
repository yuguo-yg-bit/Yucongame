(function () {
  'use strict';
  var ID = 'sandcastle-3d';
  var C = {

    id: ID, mode: 'third', ground: '#e0c891', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 12], speed: 5.2, jump: true, camDist: 5.8,
    goal: 14, timeLimit: 70,
    build: function (g) {
      var seed = 1008; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 12;
      for(i=0;i<6;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('rock',x,z,{s:1,color:['#c8b088']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('flag',x,z,{s:1,color:['#a3e635']}); }
      for(i=0;i<2;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('water',x,z,{s:3,color:['#2b8fb3']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('cone',x,z,{s:1,color:['#e8792e']}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('barrel',x,z,{value:10,s:0.7+rnd()*(0.8-0.7),color:['#e8b96a', '#f0cf8a']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('bat',x,z,{color:['#e8e8e0'],speed:1.7,r:0.6,kind:'patrol',bx:Math.max(-15,Math.min(15,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集一桶细沙  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被捣乱的海鸥撞到  −6'); },
  };
  new M3D.Runner(C);
})();
