(function () {
  'use strict';
  var ID = "tide-pool-shell-shore-3d";
  var M = M3D.models;
  M.pearlShell=function(r,o){r.draw('cyl',{pos:[0,0.35,0],scl:[0.1,0.4,0.1],color:'#94a3b8'});r.draw('sphere',{pos:[0,0.85,0],scl:[0.85,0.3,0.7],color:'#fbcfe8',rx:-0.35});r.draw('sphere',{pos:[0,0.72,0],scl:[0.75,0.22,0.62],color:'#f9a8d4',rx:0.3});r.draw('sphere',{pos:[0,0.85,0],scl:[0.3,0.3,0.3],color:'#ffffff',emis:0.65});r.draw('torus',{pos:[0,0.82,0],scl:[0.9,0.9,0.9],color:'#f472b6',rx:1.57,alpha:0.6});};
  M.hermitCrab=function(r,o){r.draw('sphere',{pos:[0,0.65,0.15],scl:[0.9,0.75,0.85],color:'#d97706'});r.draw('cone',{pos:[0,1.15,0.2],scl:[0.8,0.8,0.8],color:'#b45309',rx:-0.3});r.draw('sphere',{pos:[0,0.45,-0.6],scl:[0.5,0.4,0.45],color:'#ea580c'});r.draw('box',{pos:[-0.55,0.3,-0.55],scl:[0.45,0.12,0.12],color:'#f97316',ry:0.5});r.draw('box',{pos:[0.55,0.3,-0.55],scl:[0.45,0.12,0.12],color:'#f97316',ry:-0.5});r.draw('sphere',{pos:[-0.15,0.6,-0.85],scl:[0.08,0.12,0.06],color:'#111827'});r.draw('sphere',{pos:[0.15,0.6,-0.85],scl:[0.08,0.12,0.06],color:'#111827'});};
  M.seaweed=function(r,o){r.draw('cyl',{pos:[0,0.7,0],scl:[0.12,1.4,0.12],color:'#15803d'});r.draw('cone',{pos:[-0.3,1.1,0],scl:[0.35,1.1,0.35],color:'#22c55e',rz:0.35});r.draw('cone',{pos:[0.3,1.0,0.1],scl:[0.32,1.0,0.32],color:'#16a34a',rz:-0.35});r.draw('sphere',{pos:[0,0.1,0],scl:[0.7,0.2,0.7],color:'#64748b'});};
  M.shellStand=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.7,1.1,1.0],color:'#8a6236'});r.draw('box',{pos:[0,1.14,0],scl:[1.9,0.12,1.15],color:'#e0f2fe'});r.draw('box',{pos:[0,1.7,0],scl:[1.5,0.9,0.1],color:'#0e7490'});r.draw('sphere',{pos:[-0.35,1.45,-0.12],scl:[0.25,0.3,0.14],color:'#fbcfe8',emis:0.3});r.draw('sphere',{pos:[0.35,1.45,-0.12],scl:[0.25,0.3,0.14],color:'#f9a8d4',emis:0.3});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#1d4c54",
    playerColor: "#f9a8d4",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 17,
    timeLimit: 142,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41007;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["rock", "seaweed", "lamp", "water"];
      var DECOC = ["#64748b", "#15803d", "#fde68a", "#2b8fb3"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('rock', -13, -10, {s:1.4, color:'#64748b', solid:true, sw:1.2, sd:1.2});
      g.prop('rock', 12, -9, {s:1.4, color:'#15803d', solid:true, sw:1.2, sd:1.2});
      g.prop('water', -9, 4, {s:2.0, color:'#fde68a', solid:true, sw:1.2, sd:1.2});
      g.prop('water', 9, 5, {s:2.0, color:'#2b8fb3', solid:true, sw:1.2, sd:1.2});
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
        g.item('pearlShell', x, z, { value: 10, color: '#64748b' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('pearlShell', x, z, { value: 10, color: '#64748b' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('hermitCrab', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#15803d' });
      }
      g.prop('shellStand', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#64748b', name:'拾贝工作台'});
      g.prop('shellStand', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#15803d', name:'贝雕小摊'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集珍珠贝  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.C.speed = 8.4; setTimeout(function(){g.C.speed = 5.4;}, 6500); g.showMsg('✨ 疾行加速 6.5 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被横行寄居蟹撞到  −6'); },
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
