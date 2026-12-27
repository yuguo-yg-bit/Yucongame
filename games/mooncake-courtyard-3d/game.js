(function () {
  'use strict';
  var ID = "mooncake-courtyard-3d";
  var M = M3D.models;
  M.g_mooncake=function(r,o){r.draw("cyl",{"pos":[0,0.72,0],"scl":[0.92,0.34,0.92],"color":"#d99a4e"});r.draw("cyl",{"pos":[0,0.9,0],"scl":[0.8,0.06,0.8],"color":"#f3c677","emis":0.12});r.draw("torus",{"pos":[0,0.92,0],"scl":[0.52,0.12,0.52],"color":"#b45309"});r.draw("sphere",{"pos":[0,0.95,0],"scl":[0.24,0.18,0.24],"color":"#f59e0b","emis":0.4});r.draw("sphere",{"pos":[0,0.95,0],"scl":[0.12,0.12,0.12],"color":"#ef4444","emis":0.5});};
  M.g_lanternImp=function(r,o){r.draw("sphere",{"pos":[0,1.15,0],"scl":[0.95,1.1,0.95],"color":"#e05a5a","emis":0.28});r.draw("cyl",{"pos":[0,1.78,0],"scl":[0.42,0.18,0.42],"color":"#f4c95d"});r.draw("cyl",{"pos":[0,0.52,0],"scl":[0.42,0.18,0.42],"color":"#f4c95d"});r.draw("sphere",{"pos":[-0.18,1.18,-0.45],"scl":[0.1,0.12,0.06],"color":"#12251a"});r.draw("sphere",{"pos":[0.18,1.18,-0.45],"scl":[0.1,0.12,0.06],"color":"#12251a"});r.draw("cyl",{"pos":[0,0.25,0],"scl":[0.05,0.45,0.05],"color":"#f4c95d","emis":0.5});};
  M.g_moonGate=function(r,o){r.draw("box",{"pos":[-1.5,1.7,0],"scl":[0.5,3.4,0.6],"color":"#c8b89a"});r.draw("box",{"pos":[1.5,1.7,0],"scl":[0.5,3.4,0.6],"color":"#c8b89a"});r.draw("torus",{"pos":[0,2.3,0],"scl":[3.1,1.1,0.5],"color":"#e8dcc0"});r.draw("box",{"pos":[0,3.55,0],"scl":[3.8,0.28,0.9],"color":"#2f6a4a"});r.draw("sphere",{"pos":[0,2.3,0.2],"scl":[1.4,1.4,0.1],"color":"#f4c95d","alpha":0.25,"emis":0.3});};
  M.g_osmanthus=function(r,o){r.draw("cyl",{"pos":[0,0.9,0],"scl":[0.32,1.8,0.32],"color":"#6b4a2a"});r.draw("sphere",{"pos":[0,2.2,0],"scl":[1.8,1.4,1.8],"color":"#266b3e"});r.draw("sphere",{"pos":[-0.5,2.5,0.3],"scl":[0.2,0.2,0.2],"color":"#f4c95d","emis":0.55});r.draw("sphere",{"pos":[0.55,2.1,-0.25],"scl":[0.2,0.2,0.2],"color":"#f4c95d","emis":0.55});r.draw("sphere",{"pos":[0.2,2.7,-0.4],"scl":[0.16,0.16,0.16],"color":"#f4c95d","emis":0.55});};
  M.g_steamerTable=function(r,o){r.draw("box",{"pos":[0,0.55,0],"scl":[1.9,1.1,1.2],"color":"#8a5a34"});r.draw("cyl",{"pos":[-0.4,1.28,0],"scl":[0.95,0.36,0.95],"color":"#c69a5c"});r.draw("cyl",{"pos":[-0.4,1.52,0],"scl":[0.95,0.1,0.95],"color":"#e6c78f"});r.draw("cyl",{"pos":[0.55,1.28,0],"scl":[0.7,0.32,0.7],"color":"#c69a5c"});r.draw("sphere",{"pos":[0,1.85,0],"scl":[0.2,0.2,0.2],"color":"#a3e635","emis":0.5});};
  M.g_moonTable=function(r,o){r.draw("cyl",{"pos":[0,0.55,0],"scl":[1.6,1.1,1.6],"color":"#7a4f30"});r.draw("cyl",{"pos":[0,1.16,0],"scl":[1.9,0.12,1.9],"color":"#d9b98a"});r.draw("sphere",{"pos":[0,1.32,0],"scl":[0.55,0.25,0.55],"color":"#f3c677","emis":0.25});r.draw("cyl",{"pos":[0,1.55,0],"scl":[0.06,0.5,0.06],"color":"#f4c95d"});r.draw("sphere",{"pos":[0,1.82,0],"scl":[0.22,0.22,0.22],"color":"#fef08a","emis":0.65});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#3a2c20",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 132,
    camDist: 0,
    camHeight: 0,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61001;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_moonGate", "g_osmanthus", "lamp", "crate"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_moonGate', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_osmanthus', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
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
        g.item('g_mooncake', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_mooncake', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_lanternImp', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_steamerTable', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"月饼蒸笼台"});
      g.prop('g_moonTable', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"团圆摆月台"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集金黄月饼  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) { g._double = now + 7000; g.showMsg('✨ 双倍得分 7 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被灯笼小妖撞到  −6'); },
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
