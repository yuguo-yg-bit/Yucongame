(function () {
  'use strict';
  var ID = 'school-canteen-3d';
  var C = {

    id: ID, mode: 'first', ground: '#b8a888', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 12], speed: 5.2, jump: true, camDist: 5.8,
    goal: 14, timeLimit: 75,
    build: function (g) {
      var seed = 1002; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 12;
      { var o=g.prop('counter',-6,-6,{interact:true,radius:2.9,s:1.15,name:'打饭窗口',color:'#2f6a4a'}); o.cool=0; }
      { var o=g.prop('counter',6,-6,{interact:true,radius:2.9,s:1.15,name:'打饭窗口',color:'#2f6a4a'}); o.cool=0; }
      { var o=g.prop('sink',0,-10,{interact:true,radius:2.9,s:1.15,name:'餐具回收',color:'#6d8a78'}); o.cool=0; }
      for(i=0;i<7;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('table',x,z,{s:1,color:['#9a6b40']}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('chair',x,z,{s:1,color:['#3f8a5c']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('bin',x,z,{s:1,color:['#2c6e4f']}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('chest',x,z,{value:10,s:0.8+rnd()*(0.9-0.8),color:['#f0c060', '#e0a050']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('character',x,z,{color:['#7ac0e8', '#e8a0a0'],speed:1.9,r:0.7,kind:'chase',bx:Math.max(-14,Math.min(14,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('端走一份餐盘  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到奔跑的同学  −6'); },
  };
  new M3D.Runner(C);
})();
