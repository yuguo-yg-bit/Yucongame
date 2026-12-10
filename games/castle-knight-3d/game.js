(function () {
  'use strict';
  var ID = 'castle-knight-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2c332a',
    playerColor: '#a3e635',
    size: 19.0,
    start: [0.0, 13.0],
    speed: 5.40,
    jump: true,
    goal: 15,
    timeLimit: 100,
    camDist: 5.6,
    build: function (g) {
      var seed = 151;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      g.item('flag', 0.0, 11.1, { color:'#a3e635', value:10 });
      for(i=0;i<17;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<2.2){i--;continue;}
        g.item('flag',x,z,{color:'#a3e635',value:10});
      }
      for(i=0;i<7;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.0)continue;
        g.prop('building',x,z,{s:.75+rnd()*.7,solid:true,sw:.8,sd:.8,color:'#3c5b47'});
      }
      for(i=0;i<5;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.5){i--;continue;}
        g.enemy('robot',x,z,{color:'#7d8f95',speed:1.70,r:0.8,kind:'patrol',bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8});
      }

    },

  };
  new M3D.Runner(C);
})();
