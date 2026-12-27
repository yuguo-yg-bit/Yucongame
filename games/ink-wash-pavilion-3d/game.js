(function () {
  'use strict';
  var ID = "ink-wash-pavilion-3d";
  var M = M3D.models;
  M.g_inkScroll=function(r,o){r.draw("cyl",{"pos":[0,0.95,0],"scl":[0.3,1.2,0.3],"color":"#d8c39a","rz":1.57});r.draw("cyl",{"pos":[-0.58,0.95,0],"scl":[0.12,1.32,0.12],"color":"#7a3f2a","rz":1.57});r.draw("cyl",{"pos":[0.58,0.95,0],"scl":[0.12,1.32,0.12],"color":"#7a3f2a","rz":1.57});r.draw("box",{"pos":[0,0.95,-0.2],"scl":[0.05,0.4,0.55],"color":"#1f2937"});r.draw("sphere",{"pos":[0,1.35,0],"scl":[0.12,0.12,0.12],"color":"#a3e635","emis":0.6});};
  M.g_inkWisp=function(r,o){r.draw("sphere",{"pos":[0,1.1,0],"scl":[0.85,1.1,0.85],"color":"#1e293b","alpha":0.85,"emis":0.15});r.draw("cone",{"pos":[0,0.45,0],"scl":[0.7,0.8,0.7],"color":"#0f172a","rx":3.14});r.draw("sphere",{"pos":[-0.18,1.15,-0.4],"scl":[0.09,0.09,0.06],"color":"#f4c95d","emis":0.7});r.draw("sphere",{"pos":[0.18,1.15,-0.4],"scl":[0.09,0.09,0.06],"color":"#f4c95d","emis":0.7});};
  M.g_pavilionRoof=function(r,o){r.draw("cyl",{"pos":[-1.3,1.4,-1.3],"scl":[0.18,2.8,0.18],"color":"#7a3f2a"});r.draw("cyl",{"pos":[1.3,1.4,-1.3],"scl":[0.18,2.8,0.18],"color":"#7a3f2a"});r.draw("cyl",{"pos":[-1.3,1.4,1.3],"scl":[0.18,2.8,0.18],"color":"#7a3f2a"});r.draw("cyl",{"pos":[1.3,1.4,1.3],"scl":[0.18,2.8,0.18],"color":"#7a3f2a"});r.draw("cone",{"pos":[0,3.25,0],"scl":[3.9,1.1,3.9],"color":"#334155"});};
  M.g_inkPool=function(r,o){r.draw("cyl",{"pos":[0,0.08,0],"scl":[2.4,0.12,2.4],"color":"#9aab9e"});r.draw("cyl",{"pos":[0,0.16,0],"scl":[1.9,0.06,1.9],"color":"#14202a","emis":0.2});r.draw("sphere",{"pos":[0.4,0.35,0.3],"scl":[0.25,0.2,0.25],"color":"#5b6f66"});};
  M.g_brushDesk=function(r,o){r.draw("box",{"pos":[0,0.6,0],"scl":[2.2,1.2,1.1],"color":"#5b3f24"});r.draw("box",{"pos":[0,1.25,0],"scl":[2.35,0.1,1.2],"color":"#d8f5df"});r.draw("box",{"pos":[0,1.32,0],"scl":[1.4,0.03,0.8],"color":"#f5f0e1"});r.draw("cyl",{"pos":[0.7,1.5,0],"scl":[0.06,0.5,0.06],"color":"#7a3f2a","rz":0.4});r.draw("sphere",{"pos":[0,1.85,0],"scl":[0.15,0.15,0.15],"color":"#a3e635","emis":0.6});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#2a3530",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 134,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61011;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_pavilionRoof", "g_inkPool", "fence", "tree"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_pavilionRoof', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_inkPool', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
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
        g.item('g_inkScroll', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_inkScroll', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_inkWisp', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_brushDesk', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"挥毫画案"});
      g.prop('g_sealStand', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"篆刻印台"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      g.addScore(pts);
      var msg = '收集山水画卷  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (g._combo > 0 && g._combo % 5 === 4) { g.enemies.forEach(function(e){e.frozen=true;}); setTimeout(function(){g.enemies.forEach(function(e){e.frozen=false;});}, 5200); g.showMsg('❄ 定住敌人 5.2 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被墨池幽影撞到  −6'); },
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
