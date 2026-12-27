(function () {
  'use strict';
  var ID = "amber-honey-cellar-3d";
  var M = M3D.models;
  M.g_honeyJar=function(r,o){r.draw("cyl",{"pos":[0,0.62,0],"scl":[0.75,1.05,0.75],"color":"#e8a838","emis":0.28});r.draw("cyl",{"pos":[0,1.2,0],"scl":[0.85,0.14,0.85],"color":"#f4c95d"});r.draw("torus",{"pos":[0,1.12,0],"scl":[0.72,0.08,0.72],"color":"#8a5a34"});r.draw("box",{"pos":[0,0.64,-0.4],"scl":[0.55,0.38,0.05],"color":"#fef3c7","emis":0.35});};
  M.g_waxGolem=function(r,o){r.draw("box",{"pos":[0,0.85,0],"scl":[1.1,1.5,0.9],"color":"#d9a441"});r.draw("sphere",{"pos":[0,1.85,0],"scl":[0.7,0.65,0.65],"color":"#e8b85a"});r.draw("box",{"pos":[0,1.85,-0.35],"scl":[0.5,0.12,0.06],"color":"#ff5b5b","emis":0.65});r.draw("box",{"pos":[-0.72,0.85,0],"scl":[0.25,0.95,0.3],"color":"#b98349"});r.draw("box",{"pos":[0.72,0.85,0],"scl":[0.25,0.95,0.3],"color":"#b98349"});};
  M.g_honeyComb=function(r,o){r.draw("cyl",{"pos":[0,1.05,0],"scl":[1.3,1.5,1.3],"color":"#e0a32e","emis":0.2});r.draw("cyl",{"pos":[0,1.05,0],"scl":[1.0,1.55,1.0],"color":"#f4c95d","emis":0.28});r.draw("torus",{"pos":[0,1.8,0],"scl":[0.65,0.1,0.65],"color":"#8a5a34"});r.draw("cyl",{"pos":[0,0.28,0],"scl":[1.4,0.2,1.4],"color":"#6b4a2a"});};
  M.g_pressBench=function(r,o){r.draw("box",{"pos":[0,0.55,0],"scl":[1.9,1.1,1.1],"color":"#7a5a3c"});r.draw("cyl",{"pos":[-0.4,1.4,0],"scl":[0.62,0.55,0.62],"color":"#d99a4e"});r.draw("box",{"pos":[0.55,1.25,0],"scl":[0.2,1.0,0.2],"color":"#557361"});r.draw("sphere",{"pos":[0,1.9,0],"scl":[0.18,0.18,0.18],"color":"#a3e635","emis":0.6});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#3b2d1e",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 18,
    timeLimit: 136,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61003;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_honeyComb", "barrel", "crate", "lamp"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_honeyComb', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('barrel', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', -12, 6, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', 12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 18 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_honeyJar', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 18 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_honeyJar', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_waxGolem', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_pressBench', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"压蜜工台"});
      g.prop('g_honeyShelf', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"蜜罐酒架"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      g.addScore(pts);
      var msg = '收集琥珀蜜罐  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (g._combo > 0 && g._combo % 5 === 4) { g.enemies.forEach(function(e){e.frozen=true;}); setTimeout(function(){g.enemies.forEach(function(e){e.frozen=false;});}, 5200); g.showMsg('❄ 定住敌人 5.2 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被蜂蜡傀儡撞到  −6'); },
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
