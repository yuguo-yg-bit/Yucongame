(function () {
  'use strict';
  var ID = 'street-sweeper-3d';
  var C = {
    id: ID, mode: 'third', ground: '#4a4a4a', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: false, camDist: 6.0,
    goal: 18, timeLimit: 85,
    build: function (g) {
  var seed=1077; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<8;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.6){continue;} g.prop('building',x,z,{s:(1.0+rnd()*0.5),color:['#2b6b4a','#3a5a78'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('lamp',x,z,{s:1.0,color:['#3c5a48'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.5){continue;} g.prop('bin',x,z,{s:(0.9+rnd()*0.1),color:['#2c6e4f'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<18;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('crate',x,z,{value:10,color:['#8a6236','#6d8a78'][i%2]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:['#9fb0b6','#b8c8cc'][i%2],speed:1.7,r:0.85,kind:'patrol',bx:Math.max(-13,Math.min(13,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('清理垃圾  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上障碍  −6'); },
  };
  new M3D.Runner(C);
})();
