(function () {
  'use strict';
  var ID = 'seaside-cliff-3d';
  var C = {
    id: ID, mode: 'first', ground: '#c2b280', playerColor: '#38bdf8', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.600000, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 92,
    build: function (g) {
  var seed=4313; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<14;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(1.15+rnd()*0.4),color:'#b0a080',ry:rnd()*6.28}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('flag',x,z,{s:(1.00+rnd()*0.4),color:'#38bdf8',ry:rnd()*6.28}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('water',x,z,{s:(1.00+rnd()*0.4),color:'#2b8fb3',ry:rnd()*6.28}); }
  for(i=0;i<24;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:10+(i%3)*2,color:['#38bdf8','#fda4af','#f4c95d'][i%3]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('jelly',x,z,{color:'#a78bfa',speed:2.0,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集海星晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
