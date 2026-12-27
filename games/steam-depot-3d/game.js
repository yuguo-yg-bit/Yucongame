(function () {
  'use strict';
  var ID = 'steam-depot-3d';
  var M = M3D.models;
  M.engineer=function(r,o){var c=o.color||'#0ea5e9';r.draw('box',{pos:[-0.18,0.34,0],scl:[0.22,0.68,0.24],color:'#1e293b'});r.draw('box',{pos:[0.18,0.34,0],scl:[0.22,0.68,0.24],color:'#1e293b'});r.draw('box',{pos:[0,0.98,0],scl:[0.68,0.74,0.46],color:c});r.draw('box',{pos:[-0.45,0.98,0],scl:[0.18,0.58,0.2],color:c});r.draw('box',{pos:[0.45,0.98,0],scl:[0.18,0.58,0.2],color:c});r.draw('sphere',{pos:[0,1.52,0],scl:[0.44,0.46,0.44],color:'#ffd9a8'});r.draw('sphere',{pos:[0,1.72,0],scl:[0.56,0.28,0.56],color:'#fbbf24'});r.draw('box',{pos:[0,1.72,-0.28],scl:[0.34,0.12,0.06],color:'#0f172a'});};
M.gear=function(r,o){r.draw('torus',{pos:[0,0.8,0],scl:[0.9,0.9,0.9],color:o.color||'#94a3b8',emis:.15});r.draw('cyl',{pos:[0,0.8,0],scl:[0.4,0.16,0.4],rx:Math.PI/2,color:'#cbd5e1'});for(var i=0;i<8;i++){var a=i/8*Math.PI*2;r.draw('box',{pos:[Math.cos(a)*0.52,0.8+Math.sin(a)*0.52,0],scl:[0.16,0.16,0.18],color:o.color||'#94a3b8'});}};
M.locomotive=function(r,o){r.draw('box',{pos:[0,0.9,0],scl:[2.0,1.4,4.2],color:'#b91c1c'});r.draw('box',{pos:[0,1.8,0.6],scl:[1.7,0.5,2.4],color:'#7f1d1d'});r.draw('cyl',{pos:[0,1.8,-1.4],scl:[0.9,2.4,0.9],rx:Math.PI/2,color:'#111827'});r.draw('cyl',{pos:[0,1.5,-2.55],scl:[0.66,0.2,0.66],rx:Math.PI/2,color:'#f59e0b'});for(var i=0;i<3;i++){for(var s=-1;s<=1;s+=2)r.draw('cyl',{pos:[s*1.02,0.5,-1.3+i*1.3],scl:[1.0,0.3,1.0],rx:Math.PI/2,color:'#0f172a'});}r.draw('box',{pos:[0,2.2,1.3],scl:[0.5,0.6,0.5],color:'#111827'});};
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2f3a3f',
    playerColor: '#0ea5e9',
    playerModel: 'engineer',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 6.0,
    camHeight: 3.5,
    fov: 66,
    fogStart: 24,
    fogEnd: 80,
    build: function (g) {
      var seed = 21019;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["machine", "lamp", "barrel", "crate", "sign"];
      var DECOC = ["#475569", "#f4c95d", "#3f7f5f", "#8a6236", "#b45309"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('locomotive', -11, -10, {s:1.1,color:'#b91c1c',solid:true,sw:2.0,sd:4.2});
g.prop('locomotive', 11, -10, {s:1.1,color:'#b91c1c',solid:true,sw:2.0,sd:4.2});
g.prop('crate', -14, 4, {s:1.4,color:'#8a6236',solid:true,sw:1.0,sd:1.0});
g.prop('crate', 14, 4, {s:1.4,color:'#8a6236',solid:true,sw:1.0,sd:1.0});
g.prop('barrel', -9, -1, {s:1.3,color:'#3f7f5f',solid:true,sw:0.9,sd:0.9});
g.prop('barrel', 9, -1, {s:1.3,color:'#3f7f5f',solid:true,sw:0.9,sd:0.9});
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
        g.item('gear', x, z, { value: 10, color: '#cbd5e1' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('gear', x, z, { value: 10, color: '#cbd5e1' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('robot', x, z, {speed:1.65, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#b45309'});
    }
      g.prop('cashier', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#0369a1',name:'售票台'});
g.prop('counter', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#0f766e',name:'行李台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('拾取蒸汽齿轮  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被搬运机器人撞到  −6'); },
    onInteract: function (g, n) {
      g.addScore(8);
      g.showMsg(n.name + ' 完成  +8');
    }
  };
  var game = new M3D.Runner(C);
  function holdKey(id, k) {
    var el = document.getElementById(id); if (!el) return;
    el.addEventListener('pointerdown', function (e) { game.keys[k] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      el.addEventListener(ev, function () { game.keys[k] = false; });
    });
  }
  holdKey('mTurnL', 'q'); holdKey('mTurnR', 'r');
})();
