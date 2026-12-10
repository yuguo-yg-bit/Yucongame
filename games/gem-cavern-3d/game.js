(function () {
  'use strict';
  var ID = 'gem-cavern-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1b2c26',
    playerColor: '#a3e635',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.40,
    jump: true,
    goal: 18,
    timeLimit: 120,
    camDist: 5.6,
    build: function (g) {
      var seed = 11;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      g.item('gem', 0.0, 11.1, { color:'#38bdf8', value:10 });
      for(i=0;i<21;i++){
        x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0;
        if(Math.hypot(x-(0.0),z-(13.0))<2.2){i--;continue;}
        g.item('gem',x,z,{color:['#38bdf8','#a3e635','#f4c95d'][i%3],value:10});
      }
      for(i=0;i<14;i++){
        x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.0)continue;
        g.prop('rock',x,z,{s:.75+rnd()*.7,solid:true,sw:.8,sd:.8,color:'#566a60'});
      }
      for(i=0;i<6;i++){
        x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.5){i--;continue;}
        g.enemy('bat',x,z,{color:'#6b4a78',speed:1.70,r:0.7,kind:'patrol',bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8});
      }

    },

  };
  new M3D.Runner(C);
})();
