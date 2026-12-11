(function () {
  'use strict';
  var ID = 'data-center-tycoon-3d';
  var C = {

    id: ID, mode: 'third', ground: '#2f3a46', playerColor: '#60a5fa', playerModel: 'character',
    size: 22, start: [0, 14], speed: 5, jump: true, camDist: 6.4,
    build: function (g) {
      var seed = 6111; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 14;
      function st(model,x,z,name,color){ var o=g.prop(model,x,z,{interact:true,radius:2.9,s:1.15,name:name,color:color}); o.cool=0; return o; }
      st('machine',-8,-6,'机柜上架','#427a5c');
      st('machine',-4,-9,'散热调控','#3b82f6');
      st('barrel',0,-10,'电力扩容','#f4c95d');
      st('robot',4,-9,'网络安全','#e05a5a');
      st('counter',8,-6,'客户服务','#2f6a4a');
      st('shelf',0,-2,'云计算调度','#8a5ac0');
      for(i=0;i<12;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('crate',x,z,{s:0.9+rnd()*(1.2-0.9),color:['#4a6b8a', '#3a5a78'][i%2]}); }
      for(i=0;i<9;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('barrel',x,z,{s:1+rnd()*(1-1),color:['#3f7f5f'][i%1]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#e05a5a', '#9fb0b6'][i%2],speed:1.2,r:0.7,kind:'patrol',bx:Math.min(22,x+5),bz:z+3}); }
    },
    sim: { days: 12, dayLength: 60, cash: 1800, rent: 150, rep: 50 },
    extraText: function (g) { return '¥' + g.cash; },
    update: function (g, dt) { g.props.forEach(function(o){ if(o.cool>0) o.cool-=dt; }); },
    onInteract: function (g, o) {
      var map = {
        '机柜上架':[48,9,3,'机柜上架完成'],
        '散热调控':[40,8,3,'散热调优完成'],
        '电力扩容':[55,10,4,'电力扩容完成'],
        '网络安全':[62,11,4,'安全加固完成'],
        '客户服务':[45,9,3,'客户服务完成'],
        '云计算调度':[78,14,5,'云计算调度完成']
      };
      var d = map[o.name]; if (!d) { g.showMsg('这里暂时无法操作'); return; }
      if (o.cool > 0) { g.showMsg(o.name + '冷却中 ' + Math.ceil(o.cool) + 's'); return; }
      o.cool = d[2];
      g.cash += d[0]; g.addScore(d[1]); g.rep = Math.min(100, g.rep + 1);
      g.showMsg(d[3] + '  +¥' + d[0] + '  +' + d[1] + '分');
      if (window.YG) YG.good();
    },
    onHit: function (g) { g.showMsg('注意来往人员，小心碰撞'); },
    onDayEnd: function (g) { var b=Math.round(g.cash*0.03+g.rep*0.6); g.addScore(b); g.showMsg('今日结算 +'+b+'分'); },
    onNewDay: function (g) { g.props.forEach(function(o){ o.cool=0; }); },
  };
  new M3D.Runner(C);
})();
