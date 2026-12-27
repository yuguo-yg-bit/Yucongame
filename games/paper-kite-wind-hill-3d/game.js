(function () {
  'use strict';
  var ID = "paper-kite-wind-hill-3d";
  var M = M3D.models;
  M.colorKite=function(r,o){r.draw('box',{pos:[0,1.0,0],scl:[0.85,0.85,0.06],color:'#f472b6',rz:0.78,emis:0.2});r.draw('box',{pos:[0,1.0,0],scl:[0.85,0.85,0.04],color:'#fde68a',ry:0.7,rz:0.78});r.draw('box',{pos:[0,0.35,-0.15],scl:[0.06,0.55,0.06],color:'#c084fc'});r.draw('box',{pos:[-0.16,0.12,-0.15],scl:[0.22,0.1,0.04],color:'#fb7185'});r.draw('box',{pos:[0.16,0.12,-0.15],scl:[0.22,0.1,0.04],color:'#38bdf8'});r.draw('sphere',{pos:[0,1.0,0.08],scl:[0.12,0.12,0.1],color:'#ffffff',emis:0.6});};
  M.windmillWraith=function(r,o){r.draw('cyl',{pos:[0,0.7,0],scl:[0.4,1.4,0.4],color:'#cbd5e1',alpha:0.78});r.draw('torus',{pos:[0,1.2,0],scl:[1.1,1.1,1.1],color:'#e2e8f0',alpha:0.7});r.draw('box',{pos:[0,1.2,0],scl:[1.5,0.12,0.16],color:'#f8fafc',rz:0.4,alpha:0.8});r.draw('box',{pos:[0,1.2,0],scl:[0.16,0.12,1.5],color:'#f8fafc',rz:0.4,alpha:0.8});r.draw('sphere',{pos:[0,1.7,-0.2],scl:[0.12,0.12,0.08],color:'#ff5b5b',emis:0.6});};
  M.windmill=function(r,o){r.draw('cone',{pos:[0,1.3,0],scl:[1.5,2.6,1.5],color:'#e07a5f'});r.draw('cyl',{pos:[0,2.7,0],scl:[0.25,0.4,0.25],color:'#8a6236'});r.draw('box',{pos:[0,2.7,0.3],scl:[3.0,0.14,0.12],color:'#fde68a',rz:0.35});r.draw('box',{pos:[0,2.7,0.3],scl:[0.12,0.14,3.0],color:'#fde68a',rz:0.35});r.draw('box',{pos:[0,0.5,-0.85],scl:[0.55,1.0,0.06],color:'#3f2a18'});};
  M.kiteStand=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.7,1.1,1.0],color:'#8a6236'});r.draw('box',{pos:[0,1.14,0],scl:[1.9,0.12,1.15],color:'#d8b98a'});r.draw('box',{pos:[0,1.7,-0.15],scl:[1.1,0.9,0.08],color:'#f472b6',rz:0.2,emis:0.2});r.draw('cyl',{pos:[-0.6,1.4,0.2],scl:[0.06,0.8,0.06],color:'#c084fc'});r.draw('cyl',{pos:[0.6,1.4,0.2],scl:[0.06,0.8,0.06],color:'#38bdf8'});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#235c3b",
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
      var seed = 41009;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["windmill", "tree", "flag", "rock"];
      var DECOC = ["#e07a5f", "#1f7a43", "#a3e635", "#6b7f70"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('windmill', -13, -11, {s:1.2, color:'#e07a5f', solid:true, sw:1.2, sd:1.2});
      g.prop('windmill', 12, -10, {s:1.2, color:'#1f7a43', solid:true, sw:1.2, sd:1.2});
      g.prop('flag', -12, 6, {s:1.2, color:'#a3e635', solid:true, sw:1.2, sd:1.2});
      g.prop('flag', 12, 6, {s:1.2, color:'#6b7f70', solid:true, sw:1.2, sd:1.2});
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
        g.item('colorKite', x, z, { value: 10, color: '#e07a5f' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('colorKite', x, z, { value: 10, color: '#e07a5f' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('windmillWraith', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#1f7a43' });
      }
      g.prop('kiteStand', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#e07a5f', name:'扎鸢作坊'});
      g.prop('kiteStand', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#1f7a43', name:'放风筝台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集彩纸鸢  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g._double = now + 7500; g.showMsg('✨ 双倍得分 7.5 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被风车旋影撞到  −6'); },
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
