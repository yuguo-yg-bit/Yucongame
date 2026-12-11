(function () {
  'use strict';
  var ID = 'trash-sort-3d';
  var C = {

    id: ID, mode: 'first', ground: '#4a5a48', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 12], speed: 5.2, jump: true, camDist: 5.8,
    goal: 15, timeLimit: 75,
    build: function (g) {
      var seed = 1012; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 12;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('bin',x,z,{s:1,color:['#2c6e4f', '#3b82f6', '#e0a458']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('machine',x,z,{s:1,color:['#427a5c']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('counter',x,z,{s:1,color:['#2f6a4a']}); }
      for(i=0;i<26;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('crate',x,z,{value:10,s:0.7+rnd()*(0.85-0.7),color:['#8a6236', '#6d8a78']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('robot',x,z,{color:['#9fb0b6'],speed:1.7,r:0.8,kind:'patrol',bx:Math.max(-15,Math.min(15,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('完成一件回收物  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到分拣机器人  −6'); },
  };
  new M3D.Runner(C);
})();
