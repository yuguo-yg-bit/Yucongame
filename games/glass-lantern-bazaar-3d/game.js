(function () {
  'use strict';
  var ID = "glass-lantern-bazaar-3d";
  var M = M3D.models;
  M.glassLantern=function(r,o){r.draw('cyl',{pos:[0,1.3,0],scl:[0.06,0.3,0.06],color:'#b45309'});r.draw('sphere',{pos:[0,0.85,0],scl:[0.72,0.75,0.72],color:'#fb7185',alpha:0.82,emis:0.45});r.draw('torus',{pos:[0,0.85,0],scl:[0.72,0.72,0.72],color:'#f4c95d'});r.draw('cyl',{pos:[0,0.42,0],scl:[0.42,0.1,0.42],color:'#b45309'});r.draw('cyl',{pos:[0,1.22,0],scl:[0.42,0.1,0.42],color:'#b45309'});r.draw('sphere',{pos:[0,0.85,0],scl:[0.24,0.28,0.24],color:'#fef08a',emis:0.7});r.draw('box',{pos:[0,0.18,0],scl:[0.1,0.4,0.1],color:'#f59e0b'});};
  M.bazaarUfo=function(r,o){r.draw('sphere',{pos:[0,1.2,0],scl:[1.3,0.35,1.3],color:'#a78bfa'});r.draw('sphere',{pos:[0,1.42,0],scl:[0.7,0.5,0.7],color:'#ddd6fe',alpha:0.8,emis:0.3});r.draw('sphere',{pos:[0,1.15,-0.45],scl:[0.16,0.12,0.12],color:'#fb7185',emis:0.65});r.draw('sphere',{pos:[0,1.15,0.45],scl:[0.16,0.12,0.12],color:'#fb7185',emis:0.65});r.draw('cyl',{pos:[0,0.8,0],scl:[0.2,0.3,0.2],color:'#6d28d9'});};
  M.lanternArch=function(r,o){r.draw('cyl',{pos:[-1.4,1.4,0],scl:[0.14,2.8,0.14],color:'#b91c1c'});r.draw('cyl',{pos:[1.4,1.4,0],scl:[0.14,2.8,0.14],color:'#b91c1c'});r.draw('box',{pos:[0,2.8,0],scl:[3.2,0.2,0.2],color:'#b91c1c'});r.draw('sphere',{pos:[-0.7,2.3,0],scl:[0.4,0.45,0.4],color:'#fb7185',emis:0.45});r.draw('sphere',{pos:[0.7,2.3,0],scl:[0.4,0.45,0.4],color:'#f4c95d',emis:0.45});};
  M.lanternStall=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.8,1.1,1.0],color:'#7c4a1e'});r.draw('box',{pos:[0,1.14,0],scl:[2.0,0.12,1.2],color:'#d8b98a'});r.draw('box',{pos:[0,2.1,0],scl:[2.1,0.14,1.3],color:'#b91c1c'});r.draw('sphere',{pos:[-0.5,1.55,0],scl:[0.28,0.32,0.28],color:'#fb7185',emis:0.5});r.draw('sphere',{pos:[0.5,1.55,0],scl:[0.28,0.32,0.28],color:'#c084fc',emis:0.5});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#22203a",
    playerColor: "#c084fc",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 18,
    timeLimit: 138,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41012;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["lanternArch", "table", "lamp", "sign"];
      var DECOC = ["#fb7185", "#8a6236", "#f4c95d", "#1f6b45"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('lanternArch', -13, -10, {s:1.2, color:'#fb7185', solid:true, sw:1.2, sd:1.2});
      g.prop('lanternArch', 13, -9, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('table', -12, 6, {s:1.2, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      g.prop('table', 12, 6, {s:1.2, color:'#1f6b45', solid:true, sw:1.2, sd:1.2});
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
        g.item('glassLantern', x, z, { value: 10, color: '#fb7185' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 18 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('glassLantern', x, z, { value: 10, color: '#fb7185' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('bazaarUfo', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#8a6236' });
      }
      g.prop('lanternStall', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#fb7185', name:'花灯摊位'});
      g.prop('lanternStall', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:'灯谜台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集琉璃花灯  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.invuln = 2.6; var p=g.player; g.enemies.forEach(function(e){var dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz)||1; e.x+=dx/d*3.6; e.z+=dz/d*3.6;}); g.showMsg('✨ 震退周围敌人！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被夜市飞碟撞到  −6'); },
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
