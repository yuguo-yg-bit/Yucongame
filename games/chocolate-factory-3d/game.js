(function () {
  'use strict';
  var ID = 'chocolate-factory-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a2a22',
    playerColor: '#f4c95d',
    size: 22.0,
    start: [0.0, 14.0],
    speed: 5.0,
    jump: false,
    goal: 0,
    timeLimit: 0,
    camDist: 6.4,
    build: function (g) {
      var i,a,st,x,z;
      var seed = 3011;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      st=function(model,x,z,name,color){var o=g.prop(model,x,z,{interact:true,radius:2.9,s:1.1,name:name,color:color});o.cool=0;return o;};
      st('crate',-10,14,'采购可可豆','#8a6236');
      st('machine',0,15,'研磨精炼','#427a5c');
      st('oven',10,14,'浇筑成型','#6a4a3a');
      st('cashier',-12,4,'冷却包装','#2f6a4a');
      st('sink',12,4,'品质质检','#6d8a78');
      st('counter',0,-14,'发货出库','#2f6a4a');
      for(i=0;i<12;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('machine',x,z,{"color": "#6a4a3a"}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('barrel',x,z,{"color": "#8a6236"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('shelf',x,z,{}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('oven',x,z,{}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('lamp',x,z,{"color": "#f4c95d"}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('building',x,z,{"color": "#5a3a2a", "h": 3.2}); }
      for(i=0;i<8;i++){var a=i/8*Math.PI*2; g.enemy('character',Math.cos(a)*9.6,Math.sin(a)*8.0,{color:["#f4c95d", "#f472b6", "#a3e635"][i%3],speed:1.1,r:.6,kind:'patrol',bx:Math.cos(a+1.5)*12.0,bz:Math.sin(a+1.5)*10.4}); }
    },
    sim: { days: 12, dayLength: 60, cash: 1300, rent: 90, rep: 50 },
    extraText: function (g) { return '¥'+g.cash; },
    update: function (g, dt) {
      g.props.forEach(function(o){ if(o.cool>0) o.cool-=dt; });
    },
    onInteract: function (g, o) {
      var cash=0,pt=0,msg='';
      if(o.name==='采购可可豆'){if(o.cool>0){g.showMsg('采购可可豆冷却中 '+Math.ceil(o.cool)+'s');return;}cash=50;pt=8;o.cool=0;msg='采购一批可可豆';}
      else if(o.name==='研磨精炼'){if(o.cool>0){g.showMsg('研磨精炼冷却中 '+Math.ceil(o.cool)+'s');return;}cash=85;pt=13;o.cool=6;msg='完成一轮研磨精炼';}
      else if(o.name==='浇筑成型'){if(o.cool>0){g.showMsg('浇筑成型冷却中 '+Math.ceil(o.cool)+'s');return;}cash=90;pt=14;o.cool=7;msg='浇筑一批巧克力';}
      else if(o.name==='冷却包装'){if(o.cool>0){g.showMsg('冷却包装冷却中 '+Math.ceil(o.cool)+'s');return;}cash=70;pt=11;o.cool=5;msg='包装一批巧克力';}
      else if(o.name==='品质质检'){if(o.cool>0){g.showMsg('品质质检冷却中 '+Math.ceil(o.cool)+'s');return;}cash=45;pt=9;o.cool=4;msg='完成品质质检';}
      else if(o.name==='发货出库'){if(o.cool>0){g.showMsg('发货出库冷却中 '+Math.ceil(o.cool)+'s');return;}cash=100;pt=16;o.cool=8;msg='发出一批订单';}
      else { cash=20;pt=4;msg='日常维护'; }
      g.cash+=cash; g.addScore(pt); g.rep=Math.min(100,g.rep+1);
      g.showMsg(msg+'  +¥'+cash+'  +'+pt+'分');
      if(window.YG)YG.good();
    },
    onHit: function (g) { g.showMsg('注意来往人员，注意安全'); },
    onDayEnd: function (g) {
      var bonus=Math.round(g.cash*.03+g.rep*.6);
      g.addScore(bonus); g.showMsg('今日结算 +'+bonus+'分');
    },
    onNewDay: function (g) {
      g.props.forEach(function(o){ o.cool=0; });
      var a=Math.random()*Math.PI*2;
      g.enemy('character',Math.cos(a)*7,Math.sin(a)*6,{color:'#a3e635',speed:1.1,r:.6,kind:'patrol',bx:Math.cos(a+1.2)*8,bz:Math.sin(a+1.2)*7});
    },
  };
  new M3D.Runner(C);
})();
