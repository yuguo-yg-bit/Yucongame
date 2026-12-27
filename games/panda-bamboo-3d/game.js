(function () {
  'use strict';
  var ID = 'panda-bamboo-3d';
  var M = M3D.models;
  M.panda=function(r,o){r.draw('sphere',{pos:[0,0.85,0],scl:[0.78,0.92,0.66],color:'#f7f4ea'});r.draw('box',{pos:[-0.24,0.25,0],scl:[0.25,0.5,0.28],color:'#1c1c1c'});r.draw('box',{pos:[0.24,0.25,0],scl:[0.25,0.5,0.28],color:'#1c1c1c'});r.draw('sphere',{pos:[0,1.35,0],scl:[0.62,0.58,0.58],color:'#f7f4ea'});r.draw('sphere',{pos:[-0.24,1.68,0],scl:[0.2,0.2,0.16],color:'#1c1c1c'});r.draw('sphere',{pos:[0.24,1.68,0],scl:[0.2,0.2,0.16],color:'#1c1c1c'});r.draw('sphere',{pos:[-0.17,1.38,-0.25],scl:[0.13,0.15,0.08],color:'#1c1c1c'});r.draw('sphere',{pos:[0.17,1.38,-0.25],scl:[0.13,0.15,0.08],color:'#1c1c1c'});r.draw('sphere',{pos:[0,1.26,-0.29],scl:[0.1,0.08,0.07],color:'#1c1c1c'});};
M.sprout=function(r,o){var c=o.color||'#bef264';r.draw('cone',{pos:[0,0.55,0],scl:[0.42,1.1,0.42],color:c,emis:.2});r.draw('cone',{pos:[-0.24,0.3,0.05],scl:[0.26,0.65,0.26],color:'#4ade80'});r.draw('cone',{pos:[0.24,0.28,-0.05],scl:[0.26,0.6,0.26],color:'#4ade80'});};
M.bamboo=function(r,o){var c=o.color||'#2f8f4e';for(var i=0;i<3;i++){var dx=(i-1)*0.32;r.draw('cyl',{pos:[dx,1.3+i*0.15,0],scl:[0.16,2.6+i*0.3,0.16],color:c});r.draw('cone',{pos:[dx,2.75+i*0.15,0],scl:[0.5,0.45,0.5],color:'#4ade80'});}};
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1f5c38',
    playerColor: '#f7f4ea',
    playerModel: 'panda',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.8,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 21002;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["bamboo", "tree", "pine", "mushroom", "rock"];
      var DECOC = ["#2f8f4e", "#1f7a43", "#259254", "#d94f4f", "#5f6f66"];
      for (i = 0; i < 26; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('bamboo', -13, -10, {s:1.2,color:'#2f8f4e',solid:true,sw:1.1,sd:1.0});
g.prop('bamboo', 12, -8, {s:1.2,color:'#2f8f4e',solid:true,sw:1.1,sd:1.0});
g.prop('bamboo', -14, 5, {s:1.2,color:'#2f8f4e',solid:true,sw:1.1,sd:1.0});
g.prop('bamboo', 13, 4, {s:1.2,color:'#2f8f4e',solid:true,sw:1.1,sd:1.0});
g.prop('crate', -10, -2, {s:1.3,color:'#7a5a3c',solid:true,sw:1.0,sd:1.0});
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
        g.item('sprout', x, z, { value: 10, color: '#bef264' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('sprout', x, z, { value: 10, color: '#bef264' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('bat', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#3b2b45'});
    }
      g.prop('crate', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#3f7f5f',name:'竹笋仓库'});
g.prop('sign', 8, 8, {s:1.1,interact:true,radius:2.9,color:'#1f6b45',name:'竹林路标'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('收获鲜嫩竹笋  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被林间蝙蝠撞到  −6'); },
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
