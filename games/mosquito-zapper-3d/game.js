(function () {
  'use strict';
  var ID = 'mosquito-zapper-3d';
  var C = {

    id: ID, mode: 'first', ground: '#4a6a4a', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 12], speed: 5.2, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 70,
    build: function (g) {
      var seed = 1018; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 12;
      for(i=0;i<6;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('lamp',x,z,{s:1,color:['#f4c95d']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('table',x,z,{s:1,color:['#9a6b40']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('tree',x,z,{s:1,color:['#1f7a43']}); }
      for(i=0;i<2;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('sign',x,z,{s:1,color:['#1f6b45']}); }
      for(i=0;i<32;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('bat',x,z,{value:10,s:0.6+rnd()*(0.75-0.6),color:['#6a6a70']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('jelly',x,z,{color:['#c084fc'],speed:1.6,r:0.7,kind:'chase',bx:Math.max(-15,Math.min(15,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拍掉一只蚊子  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被蚊群团团围住  −6'); },
  };
  new M3D.Runner(C);
})();
