(function () {
  'use strict';
  var ID = "planetarium-tycoon-3d";
  var C = {
    id: ID, mode: 'third', ground: "#1f2f5a", playerColor: "#67e8f9", playerModel: 'character',
    size: 20, start: [0, 15], speed: 5.0, jump: true, camDist: 6.4,
    fogStart: 30, fogEnd: 92,
    sim: { days: 12, dayLength: 55, cash: 2400, rent: 220, rep: 50 },
    build: function (g) {
  var seed=3101; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
      g.prop("sign",-8,-6,{"interact": true, "radius": 3.0, "s": 1.15, "name": "票务运营", "color": "#2f6a4a"});
      g.prop("rocket",-4,-9,{"interact": true, "radius": 3.0, "s": 1.15, "name": "宇宙展厅", "color": "#e8efe8"});
      g.prop("lamp",0,-10,{"interact": true, "radius": 3.0, "s": 1.15, "name": "星空观测", "color": "#f4c95d"});
      g.prop("building",4,-9,{"interact": true, "radius": 3.0, "s": 1.15, "name": "科普课堂", "color": "#2b6b4a"});
      g.prop("machine",8,-6,{"interact": true, "radius": 3.0, "s": 1.15, "name": "设备维护", "color": "#427a5c"});
      g.prop("cashier",0,-3,{"interact": true, "radius": 3.0, "s": 1.15, "name": "文创商店", "color": "#2f6a4a"});
      g.prop("crystal",-10,6,{"color": "#7dd3fc"});
      g.prop("crystal",10,5,{"color": "#a78bfa"});
  for(i=0;i<10;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("star",x,z,{s:(0.9+rnd()*0.6),color:"#f4c95d",ry:rnd()*6.28}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("jelly",x,z,{color:"#7dd3fc",speed:1.4,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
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
  var GAINS = {"票务运营": 70, "宇宙展厅": 80, "星空观测": 60, "科普课堂": 65, "设备维护": 45, "文创商店": 55};
  new M3D.Runner(C);
})();
