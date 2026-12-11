(function () {
  'use strict';
  var ID = 'crosswalk-guard-3d';
  var C = {
    id: ID, mode: 'first', ground: '#3a4a4a', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.2, jump: false, camDist: 5.8,
    goal: 18, timeLimit: 80,
    build: function (g) {
  var seed=1099; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<6;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('sign',x,z,{s:1.0,color:['#1f6b45'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('lamp',x,z,{s:1.0,color:['#3c5a48'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('car',x,z,{s:1.0,color:['#e05a5a','#5a8ae0'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<18;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:10,color:['#a3e635','#f4c95d'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:['#9fb0b6'][i%1],speed:1.6,r:0.85,kind:'patrol',bx:Math.max(-13,Math.min(13,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('护送行人  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被车辆碰到  −6'); },
  };
  new M3D.Runner(C);
})();
