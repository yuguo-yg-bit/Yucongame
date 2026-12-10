(function () {
  'use strict';
  var ID = 'drone-delivery-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#243244',
    playerColor: '#38bdf8',
    size: 20,
    start: [0, 14],
    speed: 6.4,
    jump: false,
    goal: 14,
    timeLimit: 130,
    camDist: 5.6,
    
    build: function (g) {
      var seed = 502; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<12;i++){ x=(rnd()*2-1)*19.0; z=(rnd()*2-1)*19.0; if(Math.hypot(x,z-14)<3.4){continue;} g.prop('building',x,z,{color:['#2b6b4a','#2b5a7a','#4a3a6a'][i%3],h:2.5+rnd()*3.5}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x,z-13)<3){continue;} g.prop('balloon',x,z,{color:['#f472b6','#38bdf8','#f4c95d'][i%3],y:2.0}); }
      for(i=0;i<14;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x,z-13)<2.8){i--;continue;} g.item('chest',x,z,{value:12}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4){i--;continue;} g.enemy('ufo',x,z,{speed:1.7,r:.8,kind:'patrol',bx:x+7,bz:z+5,color:'#67e8f9'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('送达包裹  +' + it.value); },
    onHit: function (g) { g.addScore(-5); g.showMsg('撞上无人机  −5'); },

  };
  new M3D.Runner(C);
})();
