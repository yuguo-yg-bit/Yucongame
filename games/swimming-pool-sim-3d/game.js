(function () {
  'use strict';
  var ID = 'swimming-pool-sim-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2b4a52',
    playerColor: '#7dd3fc',
    size: 22.0,
    start: [0.0, 12.0],
    speed: 5.00,
    jump: false,
    goal: 0,
    timeLimit: 0,
    camDist: 6.2,
    build: function (g) {
      var i,a,st;
      st=function(model,x,z,name,color){var o=g.prop(model,x,z,{interact:true,radius:2.8,s:1.1,name:name,color:color});o.cool=0;return o;};
      st('cashier', 0, 13.5, '售票', '#2f6a4a');
      st('chair', -9, 3, '救生巡泳', '#3f8a5c');
      st('sink', 9, 3, '清洁水质', '#6d8a78');
      st('shelf', 0, -6, '储物柜补给', '#7a5a3c');
      st('counter', -9, -12, '小卖部上货', '#2f6a4a');
      st('sign', 9, -12, '安全提示', '#1f6b45');
      g.prop('water',0,0,{w:16,d:11,color:'#2b8fb3'});g.prop('fence',-12,0,{s:1.4});g.prop('fence',12,0,{s:1.4});g.prop('lamp',-13,13,{s:.9});g.prop('lamp',13,13,{s:.9});
      for(i=0;i<8;i++){
        a=i/8*Math.PI*2;
        g.enemy('character',Math.cos(a)*6,Math.sin(a)*5,{color:['#a3e635','#7dd3fc','#f4c95d','#f0a8ff'][i%4],speed:1.1,r:.6,kind:'patrol',bx:Math.cos(a+1.6)*8,bz:Math.sin(a+1.6)*7});
      }

    },
    sim: { days:12, dayLength:60, cash:1000, rent:80, rep:50 },
    extraText: function (g) { return '¥'+g.cash; },
    update: function (g, dt) {
      g.props.forEach(function(o){ if(o.cool>0) o.cool-=dt; });
    },
    onInteract: function (g, o) {
      var cash=0,pt=0,msg='';
      if(false){}
      else if(o.name==='售票'){cash=42;pt=8;msg='售出一张泳票';}
      else if(o.name==='救生巡泳'){if(o.cool>0){g.showMsg('救生巡泳冷却中 '+Math.ceil(o.cool)+'s');return;}cash=75;pt=13;o.cool=7;msg='巡泳一圈，游客安心';}
      else if(o.name==='清洁水质'){if(o.cool>0){g.showMsg('清洁水质冷却中 '+Math.ceil(o.cool)+'s');return;}cash=60;pt=12;o.cool=6;msg='泳池水质清洁完成';}
      else if(o.name==='储物柜补给'){if(o.cool>0){g.showMsg('储物柜补给冷却中 '+Math.ceil(o.cool)+'s');return;}cash=50;pt=10;o.cool=5;msg='储物柜补货完成';}
      else if(o.name==='小卖部上货'){if(o.cool>0){g.showMsg('小卖部上货冷却中 '+Math.ceil(o.cool)+'s');return;}cash=55;pt=10;o.cool=5;msg='小卖部上货完成';}
      else if(o.name==='安全提示'){if(o.cool>0){g.showMsg('安全提示冷却中 '+Math.ceil(o.cool)+'s');return;}cash=35;pt=9;o.cool=6;msg='安全提示已更新';}
      g.cash+=cash; g.addScore(pt); g.rep=Math.min(100,g.rep+1);
      g.showMsg(msg+'  +¥'+cash+'  +'+pt+'分');
      if(window.YG)YG.good();
    },
    onHit: function (g) { g.showMsg('游客经过，注意安全'); },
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
