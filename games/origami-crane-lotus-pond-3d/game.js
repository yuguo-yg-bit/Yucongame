(function () {
  'use strict';
  var ID = "origami-crane-lotus-pond-3d";
  var M = M3D.models;
  M.paperCrane=function(r,o){r.draw('cone',{pos:[0,0.95,-0.25],scl:[0.34,0.55,0.28],color:'#fef9c3',rx:1.2});r.draw('box',{pos:[-0.4,0.9,0],scl:[0.8,0.06,0.4],color:'#fbcfe8',rz:0.35});r.draw('box',{pos:[0.4,0.9,0],scl:[0.8,0.06,0.4],color:'#f9a8d4',rz:-0.35});r.draw('octa',{pos:[0,0.85,0.2],scl:[0.34,0.3,0.5],color:'#fdf2f8',emis:0.18});r.draw('cone',{pos:[0,0.9,0.55],scl:[0.16,0.3,0.16],color:'#fb7185',rx:1.5});r.draw('box',{pos:[0,0.5,0],scl:[0.06,0.35,0.06],color:'#c084fc'});};
  M.koiSpirit=function(r,o){r.draw('sphere',{pos:[0,0.85,0],scl:[0.72,0.45,0.45],color:'#fb7185',emis:0.18});r.draw('cone',{pos:[-0.5,0.85,0],scl:[0.45,0.55,0.4],color:'#fda4af',rz:1.57});r.draw('cone',{pos:[0,0.85,0.1],scl:[0.42,0.65,0.25],color:'#fff1f2',rx:0.6});r.draw('sphere',{pos:[0.25,0.95,-0.2],scl:[0.08,0.08,0.06],color:'#1e293b'});r.draw('sphere',{pos:[0.25,0.95,0.2],scl:[0.08,0.08,0.06],color:'#1e293b'});};
  M.lotus=function(r,o){r.draw('cyl',{pos:[0,0.05,0],scl:[2.6,0.06,2.6],color:'#2b8fb3',alpha:0.72});r.draw('sphere',{pos:[0,0.15,0],scl:[1.1,0.12,1.1],color:'#15803d'});r.draw('cone',{pos:[-0.4,0.4,0.3],scl:[0.34,0.65,0.24],color:'#f9a8d4',rx:0.5});r.draw('cone',{pos:[0.4,0.4,0.3],scl:[0.34,0.65,0.24],color:'#fbcfe8',rx:-0.5});r.draw('cone',{pos:[0,0.45,-0.35],scl:[0.34,0.7,0.24],color:'#f472b6',rx:-0.3});r.draw('sphere',{pos:[0,0.28,0],scl:[0.28,0.22,0.28],color:'#fde68a',emis:0.4});};
  M.pondPavilion=function(r,o){r.draw('cyl',{pos:[0,0.15,0],scl:[2.5,0.3,2.5],color:'#8a6236'});r.draw('cyl',{pos:[-0.9,1.2,-0.9],scl:[0.14,2.2,0.14],color:'#b91c1c'});r.draw('cyl',{pos:[0.9,1.2,-0.9],scl:[0.14,2.2,0.14],color:'#b91c1c'});r.draw('cyl',{pos:[-0.9,1.2,0.9],scl:[0.14,2.2,0.14],color:'#b91c1c'});r.draw('cyl',{pos:[0.9,1.2,0.9],scl:[0.14,2.2,0.14],color:'#b91c1c'});r.draw('cone',{pos:[0,2.8,0],scl:[2.6,1.0,2.6],color:'#be123c'});r.draw('sphere',{pos:[0,3.4,0],scl:[0.2,0.2,0.2],color:'#fde68a',emis:0.6});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#123536",
    playerColor: "#f472b6",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 132,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41002;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["lotus", "tree", "lamp", "rock"];
      var DECOC = ["#f472b6", "#2f9e5b", "#f4c95d", "#6b7f70"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('lotus', -11, -8, {s:1.3, color:'#f472b6', solid:true, sw:1.2, sd:1.2});
      g.prop('lotus', 10, -10, {s:1.3, color:'#2f9e5b', solid:true, sw:1.2, sd:1.2});
      g.prop('lotus', 12, 7, {s:1.2, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      g.prop('lotus', -12, 5, {s:1.2, color:'#6b7f70', solid:true, sw:1.2, sd:1.2});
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
        g.item('paperCrane', x, z, { value: 10, color: '#f472b6' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('paperCrane', x, z, { value: 10, color: '#f472b6' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('koiSpirit', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#2f9e5b' });
      }
      g.prop('pondPavilion', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#f472b6', name:'莲亭祈愿'});
      g.prop('pondPavilion', 9, 9, {s:1.2, interact:true, radius:2.9, color:'#2f9e5b', name:'折纸案台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集千纸鹤  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.enemies.forEach(function(e){e.frozen=true;}); setTimeout(function(){g.enemies.forEach(function(e){e.frozen=false;});}, 5800); g.showMsg('✨ 定身全场 5.8 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被锦鲤灵撞到  −6'); },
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
