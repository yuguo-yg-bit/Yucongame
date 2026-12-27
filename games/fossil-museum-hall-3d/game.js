(function () {
  'use strict';
  var ID = "fossil-museum-hall-3d";
  var M = M3D.models;
  M.g_ammonite=function(r,o){r.draw("torus",{"pos":[0,0.85,0],"scl":[0.85,0.26,0.85],"color":"#d9c39a","ry":1.57});r.draw("torus",{"pos":[0,0.85,0.1],"scl":[0.5,0.22,0.5],"color":"#b99a68","ry":1.57});r.draw("sphere",{"pos":[0,0.85,0],"scl":[0.22,0.22,0.14],"color":"#f4c95d","emis":0.35});r.draw("sphere",{"pos":[0.5,0.95,-0.3],"scl":[0.1,0.1,0.1],"color":"#a3e635","emis":0.6});};
  M.g_fossilGolem=function(r,o){r.draw("box",{"pos":[0,0.95,0],"scl":[1.15,1.6,0.9],"color":"#8c8372"});r.draw("sphere",{"pos":[0,2.0,0],"scl":[0.62,0.58,0.58],"color":"#b8ab92"});r.draw("box",{"pos":[0,1.98,-0.32],"scl":[0.46,0.12,0.06],"color":"#ff5b5b","emis":0.65});r.draw("box",{"pos":[-0.78,0.9,0],"scl":[0.3,1.1,0.35],"color":"#6b6456"});r.draw("box",{"pos":[0.78,0.9,0],"scl":[0.3,1.1,0.35],"color":"#6b6456"});};
  M.g_dinoSkeleton=function(r,o){r.draw("box",{"pos":[0,0.6,0],"scl":[3.4,0.35,0.7],"color":"#e8e2cf"});r.draw("cyl",{"pos":[-1.4,1.3,0],"scl":[0.2,1.4,0.2],"color":"#e8e2cf"});r.draw("sphere",{"pos":[1.5,1.1,0],"scl":[0.85,0.6,0.5],"color":"#e8e2cf"});r.draw("box",{"pos":[1.5,0.85,0],"scl":[0.7,0.2,0.45],"color":"#c8bfa6"});r.draw("cyl",{"pos":[-1.2,2.1,0],"scl":[0.16,1.5,0.16],"color":"#e8e2cf","rz":0.4});};
  M.g_displayCase=function(r,o){r.draw("box",{"pos":[0,0.55,0],"scl":[1.7,1.1,1.2],"color":"#5b4a34"});r.draw("box",{"pos":[0,1.85,0],"scl":[1.65,1.5,1.15],"color":"#a8e0f0","alpha":0.3,"emis":0.2});r.draw("sphere",{"pos":[0,1.5,0],"scl":[0.42,0.42,0.42],"color":"#d9c39a"});r.draw("sphere",{"pos":[0,2.55,0],"scl":[0.16,0.16,0.16],"color":"#f4c95d","emis":0.6});};
  M.g_restoreBench=function(r,o){r.draw("box",{"pos":[0,0.55,0],"scl":[2,1.1,1.1],"color":"#7a5a3c"});r.draw("box",{"pos":[0,1.15,0],"scl":[2.15,0.1,1.2],"color":"#d8b98a"});r.draw("sphere",{"pos":[0,1.38,0],"scl":[0.3,0.3,0.3],"color":"#d9c39a"});r.draw("cyl",{"pos":[0.6,1.5,0],"scl":[0.06,0.6,0.06],"color":"#a3e635","emis":0.6});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#34332a",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 136,
    camDist: 0,
    camHeight: 0,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61008;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_dinoSkeleton", "g_displayCase", "lamp", "crate"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_dinoSkeleton', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_displayCase', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', -12, 6, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', 12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 16 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_ammonite', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_ammonite', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_fossilGolem', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_restoreBench', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"标本修复台"});
      g.prop('g_exhibitSign', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"展厅导览台"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      g.addScore(pts);
      var msg = '收集菊石化石  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (g._combo > 0 && g._combo % 5 === 4) { g.enemies.forEach(function(e){var dx=e.x-g.player.x,dz=e.z-g.player.z,d=Math.hypot(dx,dz)||1;e.x=Math.max(-18,Math.min(18,e.x+dx/d*7));e.z=Math.max(-18,Math.min(18,e.z+dz/d*7));}); g.showMsg('💥 冲击波震退周围敌人！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被化石魔像撞到  −6'); },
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
