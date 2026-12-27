(function () {
  'use strict';
  var ID = "copper-kettle-tea-room-3d";
  var M = M3D.models;
  M.g_teaCup=function(r,o){r.draw("cyl",{"pos":[0,0.65,0],"scl":[0.62,0.55,0.62],"color":"#a7d8c2","emis":0.15});r.draw("torus",{"pos":[0,0.95,0],"scl":[0.58,0.09,0.58],"color":"#d8f5df"});r.draw("cyl",{"pos":[0,0.4,0],"scl":[0.42,0.12,0.42],"color":"#8a6236"});r.draw("sphere",{"pos":[0,1.05,0],"scl":[0.18,0.12,0.18],"color":"#a3e635","emis":0.55});};
  M.g_steamSprite=function(r,o){r.draw("sphere",{"pos":[0,1.1,0],"scl":[0.9,1.1,0.9],"color":"#dbe8e0","alpha":0.72,"emis":0.28});r.draw("cyl",{"pos":[0,2.0,0],"scl":[0.45,0.45,0.45],"color":"#c8d8cc","alpha":0.6});r.draw("sphere",{"pos":[-0.2,1.15,-0.42],"scl":[0.09,0.11,0.06],"color":"#ff5b5b","emis":0.65});r.draw("sphere",{"pos":[0.2,1.15,-0.42],"scl":[0.09,0.11,0.06],"color":"#ff5b5b","emis":0.65});};
  M.g_teaStove=function(r,o){r.draw("box",{"pos":[0,0.55,0],"scl":[1.4,1.1,1.4],"color":"#6b4a2a"});r.draw("cyl",{"pos":[0,1.35,0],"scl":[0.9,0.65,0.9],"color":"#b87333","emis":0.2});r.draw("torus",{"pos":[0,1.72,0],"scl":[0.9,0.12,0.9],"color":"#f4c95d"});r.draw("sphere",{"pos":[0,1.85,0],"scl":[0.22,0.22,0.22],"color":"#a3e635","emis":0.6});};
  M.g_bambooScreen=function(r,o){r.draw("box",{"pos":[0,1.3,0],"scl":[2.2,2.6,0.12],"color":"#c2b280"});r.draw("box",{"pos":[0,2.4,0],"scl":[2.3,0.14,0.16],"color":"#7a5a3c"});r.draw("box",{"pos":[0,0.3,0],"scl":[2.3,0.14,0.16],"color":"#7a5a3c"});r.draw("cyl",{"pos":[0,1.3,0.08],"scl":[0.05,2.4,0.05],"color":"#7a5a3c"});};
  M.g_teaCounter=function(r,o){r.draw("box",{"pos":[0,0.55,0],"scl":[2.2,1.1,1],"color":"#8a5a34"});r.draw("box",{"pos":[0,1.15,0],"scl":[2.4,0.1,1.15],"color":"#d8b98a"});r.draw("cyl",{"pos":[-0.55,1.4,0],"scl":[0.4,0.4,0.4],"color":"#b87333"});r.draw("cyl",{"pos":[0.5,1.36,0],"scl":[0.3,0.3,0.3],"color":"#a7d8c2"});r.draw("sphere",{"pos":[0,1.75,0],"scl":[0.16,0.16,0.16],"color":"#a3e635","emis":0.6});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#333b2c",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 15,
    timeLimit: 130,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61005;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_teaStove", "g_bambooScreen", "table", "lamp"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_teaStove', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_bambooScreen', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', -12, 6, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', 12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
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
        g.item('g_teaCup', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 15 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_teaCup', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_steamSprite', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_teaCounter', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"煮茶长案"});
      g.prop('g_teaShelf', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"藏茶架"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集青瓷茶盏  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) { g._double = now + 7000; g.showMsg('✨ 双倍得分 7 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被蒸汽茶灵撞到  −6'); },
    onInteract: function (g, n) { g.addScore(10); g.showMsg(n.name + ' 完成  +10'); }
  };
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
