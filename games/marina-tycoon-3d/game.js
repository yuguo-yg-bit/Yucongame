(function () {
  'use strict';
  var ID = "marina-tycoon-3d";
  var C = {
    id: ID, mode: 'third', ground: "#1f4e63", playerColor: "#67e8f9", playerModel: 'character',
    size: 20, start: [0, 15], speed: 5.0, jump: true, camDist: 6.4,
    fogStart: 30, fogEnd: 92,
    sim: { days: 12, dayLength: 55, cash: 2600, rent: 240, rep: 50 },
    build: function (g) {
  var seed=3102; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
      g.prop("wheel",-8,-6,{"interact": true, "radius": 3.0, "s": 1.15, "name": "码头游乐", "color": "#a3e635"});
      g.prop("cashier",-4,-9,{"interact": true, "radius": 3.0, "s": 1.15, "name": "游艇租赁", "color": "#2f6a4a"});
      g.prop("sign",0,-10,{"interact": true, "radius": 3.0, "s": 1.15, "name": "航线调度", "color": "#1f6b45"});
      g.prop("barrel",4,-9,{"interact": true, "radius": 3.0, "s": 1.15, "name": "燃料补给", "color": "#3f7f5f"});
      g.prop("bin",8,-6,{"interact": true, "radius": 3.0, "s": 1.15, "name": "港口服务", "color": "#2c6e4f"});
      g.prop("robot",0,-3,{"interact": true, "radius": 3.0, "s": 1.15, "name": "船只维护", "color": "#7d8f95"});
      g.prop("water",-6,4,{"w": 10, "d": 8, "color": "#2b8fb3"});
      g.prop("water",7,5,{"w": 9, "d": 7, "color": "#1d6b86"});
      g.prop("flag",-10,-3,{"color": "#a3e635"});
      g.prop("flag",10,-2,{"color": "#67e8f9"});
  for(i=0;i<10;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("barrel",x,z,{s:(0.9+rnd()*0.6),color:"#5f9a7a",ry:rnd()*6.28}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("fish",x,z,{color:"#f4a261",speed:1.4,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onInteract: function (g, o) {
      var gain = GAINS[o.name] || 8;
      g.cash += gain; g.addScore(Math.round(gain / 5));
      g.showMsg(o.name + ' 完成  营收 +¥' + gain);
      if (o.name.indexOf('维护') >= 0 || o.name.indexOf('安全') >= 0 || o.name.indexOf('救援') >= 0) g.rep = Math.min(100, g.rep + 3);
    },
    onDayEnd: function (g) {
      var extra = 20 + (g.rep / 4 | 0);
      g.cash += extra; g.addScore(4);
      g.showMsg('第 ' + g.day + ' 天结算：营收 +¥' + extra);
    },
  };
  var GAINS = {"码头游乐": 65, "游艇租赁": 85, "航线调度": 60, "燃料补给": 50, "港口服务": 45, "船只维护": 55};
  new M3D.Runner(C);
})();
