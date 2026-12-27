(function () {
  'use strict';
  var ID = "frost-mail-sleigh-3d";
  var M = M3D.models;
  function shape(list){ return function(r,o){ for(var i=0;i<list.length;i++){var s=list[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}}; }
  M.g_item=shape([["box",[0,0.6,0],[0.95,0.7,0.7],"#c27a3e",0,0,0,0,1],["box",[0,0.95,0],[0.5,0.14,0.72],"#f4c95d",0,0,0,0.3,1],["box",[0,0.5,-0.38],[0.14,0.5,0.06],"#e05a5a",0,0,0,0,1]]);
  M.g_enemy=shape([["sphere",[0,1.05,0],[0.95,1.05,0.9],"#dbeafe",0,0,0,0,1],["sphere",[-0.2,1.2,-0.45],[0.12,0.14,0.07],"#38bdf8",0,0,0,0,1],["sphere",[0.2,1.2,-0.45],[0.12,0.14,0.07],"#38bdf8",0,0,0,0,1],["cone",[-0.38,1.85,0],[0.3,0.6,0.3],"#93c5fd",0,0,0,0,1],["cone",[0.38,1.85,0],[0.3,0.6,0.3],"#93c5fd",0,0,0,0,1],["box",[-0.28,0.3,0],[0.22,0.6,0.24],"#1b2b22",0,0,0,0,1],["box",[0.28,0.3,0],[0.22,0.6,0.24],"#1b2b22",0,0,0,0,1],["box",[0,1.0,-0.65],[0.3,0.3,0.7],"#bae6fd",0,0,0,0,1]]);
  M.g_prop1=shape([["box",[-1.5,1.7,0],[0.5,3.4,0.6],"#94a3b8",0,0,0,0,1],["box",[1.5,1.7,0],[0.5,3.4,0.6],"#94a3b8",0,0,0,0,1],["torus",[0,2.3,0],[3.1,1.1,0.5],"#f4c95d",0,0,0,0,1],["box",[0,3.55,0],[3.8,0.28,0.9],"#38bdf8",0,0,0,0,1]]);
  M.g_prop2=shape([["box",[0,0.5,0],[1.8,0.5,1.0],"#a16207",0,0,0,0,1],["box",[-0.85,0.25,0],[0.12,0.5,1.1],"#cbd5e1",0,0,0,0,1],["box",[0.85,0.25,0],[0.12,0.5,1.1],"#cbd5e1",0,0,0,0,1],["box",[0,0.9,0],[1.2,0.3,0.8],"#f4c95d",0,0,0,0.25,1]]);
  M.g_prop3=shape([["box",[0,0.55,0],[1.9,1.1,1.2],"#64748b",0,0,0,0,1],["box",[0,1.15,0],[2.15,0.12,1.4],"#cbd5e1",0,0,0,0,1],["cyl",[0,1.45,0],[0.65,0.45,0.65],"#f4c95d",0,0,0,0.35,1],["sphere",[0,1.85,0],[0.2,0.2,0.2],"#f4c95d",0,0,0,0.6,1]]);
  var C = {
  "id": "frost-mail-sleigh-3d",
  "mode": "second",
  "ground": "#24394a",
  "playerColor": "#7dd3fc",
  "playerModel": "character",
  "size": 20,
  "start": [
    0,
    13
  ],
  "startYaw": 0,
  "speed": 5.4,
  "jump": true,
  "goal": 15,
  "timeLimit": 130,
  "camDist": 0,
  "camHeight": 0,
  "fov": 66,
  "fogStart": 26,
  "fogEnd": 84
};
  Object.assign(C, {
    build: function (g) {
      var seed = 71011;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["pine", "ice", "g_prop2", "lamp"];
      var DECOC = ["#14663a", "#a8e0f0", "#a16207", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_prop1', -13, -10, {s:1.2, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      g.prop('g_prop2', 13, -9, {s:1.2, color:'#38bdf8', solid:true, sw:1.2, sd:1.2});
      g.prop('g_prop1', -12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      g.prop('g_prop2', 12, 6, {s:1.3, color:'#38bdf8', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 15 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_item', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 15 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_item', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_enemy', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#bae6fd' });
      }
      g.prop('g_prop3', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#f4c95d', name:"极地分拣站"});
      g.prop('g_prop3', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#38bdf8', name:"邮橇装货台"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集雪地邮包  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g._speedBoost = now + 7000;
        g.showMsg('✨ 疾行加速 7 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被冰原雪狼撞到  −6'); },
    onInteract: function (g, n) { g.addScore(10); g.showMsg(n.name + ' 完成  +10'); }
  });
  var game = new M3D.Runner(C);
  function holdKey(id, k) {
    var el = document.getElementById(id); if (!el) return;
    el.addEventListener('pointerdown', function (e) { game.keys[k] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      el.addEventListener(ev, function () { game.keys[k] = false; });
    });
  }
  window.__YG_GAME = game;
  holdKey('mTurnL', 'q'); holdKey('mTurnR', 'r');
})();
