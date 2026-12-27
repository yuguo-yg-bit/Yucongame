(function () {
  'use strict';
  var ID = "coral-pearl-dock-3d";
  var M = M3D.models;
  M.g_pearlShell=function(r,o){r.draw("sphere",{"pos":[0,0.72,-0.1],"scl":[0.95,0.55,0.7],"color":"#f4a9b8","emis":0.2});r.draw("sphere",{"pos":[0,0.72,0.1],"scl":[0.95,0.55,0.7],"color":"#f9c6d0","emis":0.2});r.draw("sphere",{"pos":[0,0.92,0],"scl":[0.32,0.32,0.32],"color":"#e8f7ff","emis":0.55});r.draw("sphere",{"pos":[0,1.3,0],"scl":[0.1,0.1,0.1],"color":"#a3e635","emis":0.7});};
  M.g_dockCrab=function(r,o){r.draw("sphere",{"pos":[0,0.55,0],"scl":[1.1,0.55,0.85],"color":"#e05a5a"});r.draw("sphere",{"pos":[-0.75,0.75,-0.3],"scl":[0.18,0.18,0.14],"color":"#12251a"});r.draw("sphere",{"pos":[0.75,0.75,-0.3],"scl":[0.18,0.18,0.14],"color":"#12251a"});r.draw("box",{"pos":[-0.8,0.35,0],"scl":[0.55,0.18,0.28],"color":"#c24141","rz":0.3});r.draw("box",{"pos":[0.8,0.35,0],"scl":[0.55,0.18,0.28],"color":"#c24141","rz":-0.3});};
  M.g_coralArch=function(r,o){r.draw("cyl",{"pos":[-1.4,1.4,0],"scl":[0.35,2.8,0.35],"color":"#f472b6"});r.draw("cyl",{"pos":[1.4,1.4,0],"scl":[0.35,2.8,0.35],"color":"#fb7185"});r.draw("torus",{"pos":[0,2.8,0],"scl":[1.5,0.5,0.5],"color":"#fb7185","ry":1.57,"emis":0.15});r.draw("sphere",{"pos":[-0.9,2.4,0.3],"scl":[0.25,0.25,0.25],"color":"#f9a8d4","emis":0.3});};
  M.g_woodenPier=function(r,o){r.draw("box",{"pos":[0,0.25,0],"scl":[3.2,0.5,2.4],"color":"#8a6236"});r.draw("cyl",{"pos":[-1.3,1.0,-0.9],"scl":[0.12,1.5,0.12],"color":"#6b4a2a"});r.draw("cyl",{"pos":[1.3,1.0,-0.9],"scl":[0.12,1.5,0.12],"color":"#6b4a2a"});r.draw("sphere",{"pos":[0,0.6,0],"scl":[0.28,0.28,0.28],"color":"#e8f7ff","emis":0.5});};
  M.g_pearlWeigh=function(r,o){r.draw("box",{"pos":[0,0.55,0],"scl":[1.8,1.1,1],"color":"#557361"});r.draw("cyl",{"pos":[0,1.3,0],"scl":[0.55,0.2,0.55],"color":"#94a3b8"});r.draw("sphere",{"pos":[0,1.55,0],"scl":[0.22,0.22,0.22],"color":"#e8f7ff","emis":0.6});r.draw("sphere",{"pos":[0.5,1.5,0],"scl":[0.12,0.12,0.12],"color":"#a3e635","emis":0.65});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#1d3a42",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 17,
    timeLimit: 140,
    camDist: 0,
    camHeight: 0,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61014;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_coralArch", "g_woodenPier", "water", "barrel"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_coralArch', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_woodenPier', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', -12, 6, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', 12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 17 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_pearlShell', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_pearlShell', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_dockCrab', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_pearlWeigh', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"珍珠称重台"});
      g.prop('g_dockCrane', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"码头吊机"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      g.addScore(pts);
      var msg = '收集珍珠贝  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (g._combo > 0 && g._combo % 5 === 4) { g.C.speed=8.4; setTimeout(function(){g.C.speed=5.4;}, 6500); g.showMsg('⚡ 疾行加速 6.5 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被码头蟹撞到  −6'); },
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
