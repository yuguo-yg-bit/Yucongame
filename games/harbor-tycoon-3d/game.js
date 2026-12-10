(function () {
  'use strict';
  var ID = 'harbor-tycoon-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2b3a42',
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
      var seed = 3001;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      st=function(model,x,z,name,color){var o=g.prop(model,x,z,{interact:true,radius:2.9,s:1.1,name:name,color:color});o.cool=0;return o;};
      st('cashier',-10,14,'码头售票','#2f6a4a');
      st('crate',0,15,'集装箱装卸','#8a6236');
      st('machine',10,14,'吊机吊运','#427a5c');
      st('shelf',-12,4,'仓储入库','#7a5a3c');
      st('barrel',12,4,'船舶补给','#3f7f5f');
      st('sign',0,-14,'通关查验','#1f6b45');
      for(i=0;i<4;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('water',x,z,{"w": 12, "d": 12, "color": "#1e5a78"}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('crate',x,z,{}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('barrel',x,z,{}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('building',x,z,{"color": "#3a5a6a", "h": 3.5}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('lamp',x,z,{"color": "#f4c95d"}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('car',x,z,{"color": "#e05a5a"}); }
      for(i=0;i<8;i++){var a=i/8*Math.PI*2; g.enemy('character',Math.cos(a)*9.6,Math.sin(a)*8.0,{color:["#7dd3fc", "#a3e635", "#f4c95d"][i%3],speed:1.1,r:.6,kind:'patrol',bx:Math.cos(a+1.5)*12.0,bz:Math.sin(a+1.5)*10.4}); }
    },
    sim: { days: 12, dayLength: 60, cash: 1200, rent: 95, rep: 50 },
    extraText: function (g) { return '¥'+g.cash; },
    update: function (g, dt) {
      g.props.forEach(function(o){ if(o.cool>0) o.cool-=dt; });
    },
    onInteract: function (g, o) {
      var cash=0,pt=0,msg='';
      if(o.name==='码头售票'){if(o.cool>0){g.showMsg('码头售票冷却中 '+Math.ceil(o.cool)+'s');return;}cash=45;pt=8;o.cool=0;msg='售出一张船票';}
      else if(o.name==='集装箱装卸'){if(o.cool>0){g.showMsg('集装箱装卸冷却中 '+Math.ceil(o.cool)+'s');return;}cash=80;pt=12;o.cool=6;msg='装卸一组集装箱';}
      else if(o.name==='吊机吊运'){if(o.cool>0){g.showMsg('吊机吊运冷却中 '+Math.ceil(o.cool)+'s');return;}cash=95;pt=14;o.cool=7;msg='吊机完成一次吊运';}
      else if(o.name==='仓储入库'){if(o.cool>0){g.showMsg('仓储入库冷却中 '+Math.ceil(o.cool)+'s');return;}cash=55;pt=10;o.cool=5;msg='货物入库完成';}
      else if(o.name==='船舶补给'){if(o.cool>0){g.showMsg('船舶补给冷却中 '+Math.ceil(o.cool)+'s');return;}cash=70;pt=11;o.cool=6;msg='一艘船补给完毕';}
      else if(o.name==='通关查验'){if(o.cool>0){g.showMsg('通关查验冷却中 '+Math.ceil(o.cool)+'s');return;}cash=40;pt=9;o.cool=4;msg='完成一次通关查验';}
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
