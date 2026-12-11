(function () {
  'use strict';
  var ID = 'parking-guard-3d';
  var C = {

    id: ID, mode: 'third', ground: '#3b4148', playerColor: '#a3e635', playerModel: 'character',
    size: 20, start: [0, 14], speed: 5.2, jump: true, camDist: 5.8,
    goal: 15, timeLimit: 80,
    build: function (g) {
      var seed = 1001; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 14;
      { var o=g.prop('sign',-10,-9,{interact:true,radius:2.9,s:1.15,name:'入口',color:'#1f6b45'}); o.cool=0; }
      { var o=g.prop('sign',10,-9,{interact:true,radius:2.9,s:1.15,name:'出口',color:'#1f6b45'}); o.cool=0; }
      for(i=0;i<12;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('cone',x,z,{s:0.9+rnd()*(1.1-0.9),color:['#e8792e']}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('lamp',x,z,{s:1,color:['#f4c95d']}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<5){continue;} g.prop('car',x,z,{s:1,color:['#4a6b8a', '#8a4a4a']}); }
      for(i=0;i<26;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.6){i--;continue;} g.item('coin',x,z,{value:10,s:1,color:['#f4c95d']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('car',x,z,{color:['#c05a5a'],speed:2.2,r:1.1,kind:'patrol',bx:Math.max(-18,Math.min(18,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收妥一张停车单  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被来往车辆擦碰  −6'); },
  };
  new M3D.Runner(C);
})();
