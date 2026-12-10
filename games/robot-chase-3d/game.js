(function () {
  'use strict';
  var ID = 'robot-chase-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2c3a2e',
    playerColor: '#a3e635',
    size: 19.0,
    start: [0.0, 13.0],
    speed: 5.40,
    jump: true,
    goal: 22,
    timeLimit: 90,
    camDist: 5.6,
    build: function (g) {
      var seed = 101;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      g.item('crate', 0.0, 11.1, { color:'#c69a5c', value:10 });
      for(i=0;i<27;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<2.2){i--;continue;}
        g.item('crate',x,z,{color:'#c69a5c',value:10});
      }
      for(i=0;i<8;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.0)continue;
        g.prop('barrel',x,z,{s:.75+rnd()*.7,solid:true,sw:.8,sd:.8,color:'#4a6b58'});
      }
      for(i=0;i<7;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.5){i--;continue;}
        g.enemy('robot',x,z,{color:'#7d8f95',speed:2.50,r:0.8,kind:'chase',bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8});
      }

    },

  };
  new M3D.Runner(C);
})();
