(function () {
  'use strict';
  var ID = 'veggie-market-3d';
  var C = {

    id: ID, mode: 'third', ground: '#8a7a5e', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 12], speed: 5.2, jump: true, camDist: 5.8,
    goal: 15, timeLimit: 75,
    build: function (g) {
      var seed = 1013; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 12;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('counter',x,z,{s:1,color:['#2f6a4a']}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('crate',x,z,{s:1,color:['#8a6236']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('sign',x,z,{s:1,color:['#1f6b45']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('lamp',x,z,{s:1,color:['#f4c95d']}); }
      for(i=0;i<26;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('mushroom',x,z,{value:10,s:0.75+rnd()*(0.9-0.75),color:['#d94f4f', '#e0a458', '#6fa832']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc'],speed:2,r:0.8,kind:'patrol',bx:Math.max(-15,Math.min(15,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('挑起一份新鲜蔬菜  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被购物推车擦碰  −6'); },
  };
  new M3D.Runner(C);
})();
