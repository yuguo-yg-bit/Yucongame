(function () {
  'use strict';
  var ID = "ice-carving-plaza-3d";
  var M = M3D.models;
  M.iceFlower=function(r,o){r.draw('cyl',{pos:[0,0.35,0],scl:[0.08,0.7,0.08],color:'#7dd3fc'});r.draw('octa',{pos:[0,0.95,0],scl:[0.55,0.6,0.55],color:'#e0f2fe',emis:0.5});r.draw('octa',{pos:[-0.32,0.85,0],scl:[0.32,0.4,0.32],color:'#a8e0f0',emis:0.4});r.draw('octa',{pos:[0.32,0.85,0],scl:[0.32,0.4,0.32],color:'#bae6fd',emis:0.4});r.draw('sphere',{pos:[0,0.95,0],scl:[0.18,0.18,0.18],color:'#ffffff',emis:0.7});};
  M.iceSentinel=function(r,o){r.draw('box',{pos:[0,0.5,0],scl:[0.9,1.0,0.7],color:'#7dd3fc'});r.draw('box',{pos:[0,1.35,0],scl:[0.9,0.75,0.7],color:'#bae6fd'});r.draw('sphere',{pos:[0,1.9,0],scl:[0.42,0.42,0.42],color:'#e0f2fe'});r.draw('cone',{pos:[0,2.35,0],scl:[0.5,0.55,0.5],color:'#a8e0f0'});r.draw('box',{pos:[0,1.4,-0.38],scl:[0.45,0.1,0.05],color:'#38bdf8',emis:0.7});r.draw('cyl',{pos:[-0.6,1.0,0],scl:[0.18,1.2,0.18],color:'#7dd3fc'});r.draw('cyl',{pos:[0.6,1.0,0],scl:[0.18,1.2,0.18],color:'#7dd3fc'});};
  M.iceStatue=function(r,o){r.draw('box',{pos:[0,0.3,0],scl:[1.4,0.6,1.4],color:'#bae6fd'});r.draw('octa',{pos:[0,1.3,0],scl:[1.1,1.8,1.1],color:'#a8e0f0',emis:0.18});r.draw('cone',{pos:[0,2.4,0],scl:[0.7,1.0,0.7],color:'#e0f2fe',emis:0.25});r.draw('sphere',{pos:[0,3.0,0],scl:[0.2,0.2,0.2],color:'#ffffff',emis:0.65});};
  M.iceBench=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.8,1.1,1.0],color:'#475569'});r.draw('box',{pos:[0,1.14,0],scl:[2.0,0.12,1.15],color:'#e0f2fe'});r.draw('octa',{pos:[-0.45,1.55,0],scl:[0.45,0.7,0.45],color:'#7dd3fc',emis:0.4});r.draw('octa',{pos:[0.45,1.5,0],scl:[0.35,0.55,0.35],color:'#bae6fd',emis:0.4});r.draw('cyl',{pos:[0,1.4,-0.3],scl:[0.06,0.5,0.06],color:'#f4c95d'});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#25465c",
    playerColor: "#7dd3fc",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 17,
    timeLimit: 140,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41013;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["iceStatue", "ice", "lamp", "rock"];
      var DECOC = ["#a8e0f0", "#bae6fd", "#fde68a", "#64748b"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('iceStatue', -13, -10, {s:1.3, color:'#a8e0f0', solid:true, sw:1.2, sd:1.2});
      g.prop('iceStatue', 12, -9, {s:1.3, color:'#bae6fd', solid:true, sw:1.2, sd:1.2});
      g.prop('ice', -9, 4, {s:2.2, color:'#fde68a', solid:true, sw:1.2, sd:1.2});
      g.prop('ice', 9, 5, {s:2.2, color:'#64748b', solid:true, sw:1.2, sd:1.2});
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
        g.item('iceFlower', x, z, { value: 10, color: '#a8e0f0' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('iceFlower', x, z, { value: 10, color: '#a8e0f0' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('iceSentinel', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#bae6fd' });
      }
      g.prop('iceBench', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#a8e0f0', name:'冰雕工作台'});
      g.prop('iceBench', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#bae6fd', name:'冰灯陈列台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集冰晶花  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.enemies.forEach(function(e){e.frozen=true;}); setTimeout(function(){g.enemies.forEach(function(e){e.frozen=false;});}, 5800); g.showMsg('✨ 定身全场 5.8 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被冰雕守卫撞到  −6'); },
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
