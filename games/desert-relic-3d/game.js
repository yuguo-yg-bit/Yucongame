(function () {
  'use strict';
  var ID = 'desert-relic-3d';
  var M = M3D.models;
  M.explorer=function(r,o){var c=o.color||'#d97706';r.draw('box',{pos:[-0.18,0.34,0],scl:[0.22,0.68,0.24],color:'#78350f'});r.draw('box',{pos:[0.18,0.34,0],scl:[0.22,0.68,0.24],color:'#78350f'});r.draw('box',{pos:[0,0.98,0],scl:[0.64,0.72,0.44],color:c});r.draw('box',{pos:[-0.44,0.98,0],scl:[0.18,0.58,0.2],color:c});r.draw('box',{pos:[0.44,0.98,0],scl:[0.18,0.58,0.2],color:c});r.draw('sphere',{pos:[0,1.54,0],scl:[0.44,0.46,0.44],color:'#ffd9a8'});r.draw('cyl',{pos:[0,1.76,0],scl:[0.66,0.08,0.66],color:'#a16207'});r.draw('cyl',{pos:[0,1.9,0],scl:[0.44,0.24,0.44],color:'#ca8a04'});};
M.relic=function(r,o){r.draw('box',{pos:[0,0.75,0],scl:[0.46,0.6,0.18],color:o.color||'#fbbf24',emis:.2});r.draw('box',{pos:[-0.12,0.82,-0.1],scl:[0.1,0.12,0.04],color:'#0f172a'});r.draw('box',{pos:[0.12,0.82,-0.1],scl:[0.1,0.12,0.04],color:'#0f172a'});r.draw('box',{pos:[0,0.58,-0.1],scl:[0.16,0.06,0.04],color:'#92400e'});};
M.scarab=function(r,o){var c=o.color||'#0f766e';r.draw('sphere',{pos:[0,0.45,0],scl:[0.7,0.42,0.9],color:c});r.draw('sphere',{pos:[0,0.5,-0.42],scl:[0.34,0.3,0.3],color:'#115e59'});r.draw('cone',{pos:[0,0.72,-0.5],scl:[0.12,0.3,0.12],color:'#fbbf24'});r.draw('sphere',{pos:[-0.12,0.58,-0.62],scl:[0.06,0.06,0.05],color:'#fbbf24',emis:.4});r.draw('sphere',{pos:[0.12,0.58,-0.62],scl:[0.06,0.06,0.05],color:'#fbbf24',emis:.4});for(var i=0;i<3;i++){r.draw('box',{pos:[-0.36,0.22,-0.2+i*0.24],scl:[0.26,0.06,0.07],color:'#134e4a'});r.draw('box',{pos:[0.36,0.22,-0.2+i*0.24],scl:[0.26,0.06,0.07],color:'#134e4a'});}};
  var C = {
    id: ID,
    mode: 'third',
    ground: '#6b4f2a',
    playerColor: '#d97706',
    playerModel: 'explorer',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.3,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.8,
    camHeight: 3.5,
    fov: 66,
    fogStart: 24,
    fogEnd: 82,
    build: function (g) {
      var seed = 21007;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["rock", "crystal", "crate", "sign", "lamp"];
      var DECOC = ["#78716c", "#fbbf24", "#8a6236", "#a16207", "#f4c95d"];
      for (i = 0; i < 24; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('building', -13, -10, {s:1.05,color:'#92600c',solid:true,sw:2.4,sd:2.2,h:3.0});
g.prop('building', 12, -9, {s:1.05,color:'#92600c',solid:true,sw:2.4,sd:2.2,h:3.0});
g.prop('rock', -14, 4, {s:1.6,color:'#78716c',solid:true,sw:1.2,sd:1.0});
g.prop('rock', 13, 4, {s:1.6,color:'#78716c',solid:true,sw:1.2,sd:1.0});
g.prop('crate', -9, -2, {s:1.4,color:'#8a6236',solid:true,sw:1.0,sd:1.0});
g.prop('crate', 9, -2, {s:1.4,color:'#8a6236',solid:true,sw:1.0,sd:1.0});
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
        g.item('relic', x, z, { value: 10, color: '#fbbf24' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('relic', x, z, { value: 10, color: '#fbbf24' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('scarab', x, z, {speed:1.85, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#0f766e'});
    }
      g.prop('chest', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#b45309',name:'遗迹宝箱'});
g.prop('chest', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#ca8a04',name:'法老宝箱'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('发现沙漠遗物  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被圣甲虫撞到  −6'); },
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
