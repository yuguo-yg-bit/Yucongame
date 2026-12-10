(function () {
  'use strict';
  var ID = 'candy-collect-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a2b40',
    playerColor: '#a3e635',
    size: 18.0,
    start: [0.0, 13.0],
    speed: 5.40,
    jump: true,
    goal: 27,
    timeLimit: 80,
    camDist: 5.6,
    build: function (g) {
      var seed = 149;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      g.item('gem', 0.0, 11.1, { color:'#f472b6', value:8 });
      for(i=0;i<31;i++){
        x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0;
        if(Math.hypot(x-(0.0),z-(13.0))<2.2){i--;continue;}
        g.item('gem',x,z,{color:['#f472b6','#a3e635','#f4c95d'][i%3],value:8});
      }
      for(i=0;i<10;i++){
        x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.0)continue;
        g.prop('mushroom',x,z,{s:.75+rnd()*.7,solid:true,sw:.8,sd:.8,color:'#d94f4f'});
      }

    },

  };
  new M3D.Runner(C);
})();
