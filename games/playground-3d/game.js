(function () {
  'use strict';
  var ID = 'playground-3d';
  var C = {
    id: ID, mode: 'third', ground: '#3a6a4a', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: true, camDist: 6.0,
    goal: 20, timeLimit: 80,
    build: function (g) {
  var seed=1155; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<4;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('slide',x,z,{s:1.0,color:['#e07a5f'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<3;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('wheel',x,z,{s:1.0,color:['#a3e635'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('fence',x,z,{s:1.0,color:['#6d8a78'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<20;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('balloon',x,z,{value:10,color:['#f472b6','#f4c95d','#7dd3fc'][i%3]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('penguin',x,z,{color:['#26333c'][i%1],speed:1.5,r:0.85,kind:'patrol',bx:Math.max(-13,Math.min(13,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集气球  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上小企鹅  −6'); },
  };
  new M3D.Runner(C);
})();
