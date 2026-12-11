(function () {
  'use strict';
  var ID = 'sunflower-field-3d';
  var C = {
    id: ID, mode: 'third', ground: '#4a6b2f', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: true, camDist: 6.0,
    goal: 20, timeLimit: 80,
    build: function (g) {
  var seed=1066; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(0.9+rnd()*0.3),color:['#2f8a4a'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('fence',x,z,{s:1.0,color:['#6d8a78'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.5){continue;} g.prop('crate',x,z,{s:(0.9+rnd()*0.2),color:['#8a6236'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<20;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:10,color:['#f4c95d','#ffe9a8'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc'][i%1],speed:1.6,r:0.85,kind:'patrol',bx:Math.max(-13,Math.min(13,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('摘下向日葵  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上稻草人  −6'); },
  };
  new M3D.Runner(C);
})();
