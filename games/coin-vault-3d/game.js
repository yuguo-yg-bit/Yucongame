(function () {
  'use strict';
  var ID = 'coin-vault-3d';
  var C = {

    id: ID, mode: 'first', ground: '#3a3320', playerColor: '#a3e635', playerModel: 'character',
    size: 15, start: [0, 12], speed: 5.2, jump: false, camDist: 5.8,
    goal: 18, timeLimit: 70,
    build: function (g) {
      var seed = 5222; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 12;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('chest',x,z,{s:1+rnd()*(1.1-1),color:['#8a5a34'][i%1]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*11; z=(rnd()*2-1)*11; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('barrel',x,z,{s:1+rnd()*(1-1),color:['#7a6a3c'][i%1]}); }
      for(i=0;i<26;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('coin',x,z,{value:10,color:['#f4c95d', '#ffe9a8'][i%2]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*11; z=(rnd()*2-1)*11; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#b8a06a'][i%1],speed:1.8,r:0.85,kind:'patrol',bx:Math.min(15,x+6),bz:z+4}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收起一枚金币  +' + it.value); },
    onHit: function (g) { g.addScore(-7); g.showMsg('被机械守卫发现  −7'); },
  };
  new M3D.Runner(C);
})();
