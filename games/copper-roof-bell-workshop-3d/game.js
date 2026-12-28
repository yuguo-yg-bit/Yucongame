(function () {
  'use strict';
  var LAST = 0, COMBO = 0;
  var C = {
    id: "copper-roof-bell-workshop-3d",
    mode: "third",
    ground: "#4a3b2c",
    playerColor: "#fbbf24",
    size: 20,
    start: [0, 15],
    speed: 5.6,
    baseSpeed: 5.6,
    jump: true,
    goal: 16,
    timeLimit: 133,
    camDist: 5.8,
    camHeight: 3.6,
    fogStart: 28,
    fogEnd: 92,
    build: function (gs) {
      var seed = 91137;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0;
      var i, x, z, sx = 0, sz = 15;
      var props = ["lantern", "lamp", "crate", "table", "fence", "barrel", "shelf", "rock"];
      var cols = ["#fbbf24", "#84cc16", "#fde68a", "#4d7c0f", "#a1663a", "#7dd3fc", "#f9a8d4", "#cbd5e1"];
      for (i = 0; i < 24; i++) {
        x = (rnd()*2-1)*18; z = (rnd()*2-1)*18;
        if (Math.hypot(x-sx, z-sz) < 4) continue;
        gs.prop(props[i % props.length], x, z, { s: 0.72 + rnd()*0.62, color: cols[i % cols.length] });
      }
      for (i = 0; i < 3; i++) {
        gs.prop('portal', (i-1)*9, 2 + (i % 2)*3, { s: 1.05, color: THEME, interact: true, radius: 2.8, name: "震退敌人" });
      }
      for (i = 0; i < 16; i++) {
        var a = i / 16 * Math.PI * 2, rad = (i % 2 === 0 ? 7.5 : 13.5);
        gs.item("ring", Math.cos(a)*rad, Math.sin(a)*rad, { value: 10, color: "#fbbf24", kind: "手工铜铃" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd()*2-1)*17; z = (rnd()*2-1)*17;
        if (Math.hypot(x-sx, z-sz) < 4.6) { i--; continue; }
        gs.enemy("robot", x, z, {
          speed: 1.4 + rnd()*0.9, r: 0.74, kind: 'patrol',
          bx: Math.max(-20, Math.min(20, x + (rnd()*2-1)*9)),
          bz: Math.max(-20, Math.min(20, z + (rnd()*2-1)*9)),
          color: "#fbbf24"
        });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd()*2-1)*16; z = (rnd()*2-1)*16;
        if (Math.hypot(x-sx, z-sz) < 3.5) { i--; continue; }
        gs.item('coin', x, z, { value: 25, color: '#f4c95d', kind: '金币' });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; gs.C.speed = gs.baseSpeed; gs.boostUntil = 0; gs.doubleUntil = 0; gs.frozenUntil = 0; },
    onPickup: function (gs, it) {
      var now = performance.now();
      COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
      LAST = now;
      var mul = (gs.doubleUntil && now < gs.doubleUntil) ? 2 : 1;
      var pts = (it.value + Math.min(COMBO - 1, 5) * 3) * mul;
      gs.addScore(pts);
      gs.showMsg('拾得' + (it.kind || '宝物') + ' +' + pts + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
    },
    onInteract: function (gs, o) {
      var now = performance.now();
      if (o.lastT && now - o.lastT < 8000) { gs.showMsg('能力充能中…'); return; }
      o.lastT = now;
      gs.enemies.forEach(function(e){ var dx=e.x-gs.player.x, dz=e.z-gs.player.z, d=Math.hypot(dx,dz)||1; if(d<8){ e.x+=dx/d*4; e.z+=dz/d*4; e.frozen=true; } }); gs.boostUntil = now + 1500;
      gs.addScore(20); gs.showMsg('⚡ "脉冲" 激活 +20');
    },
    onHit: function (gs, e) { gs.addScore(-6); gs.showMsg('碰到"钟楼机偶"！−6'); },
    update: function (gs, dt) {
      var now = performance.now();
      if (gs.boostUntil && now > gs.boostUntil) { gs.C.speed = gs.baseSpeed; gs.enemies.forEach(function(e){e.frozen=false;}); gs.boostUntil = 0; }
      if (gs.doubleUntil && now > gs.doubleUntil) gs.doubleUntil = 0;
      if (gs.frozenUntil && now > gs.frozenUntil) { gs.enemies.forEach(function(e){e.frozen=false;}); gs.frozenUntil = 0; }
    },
    extraText: function (gs) {
      var now = performance.now();
      var tag = (gs.boostUntil && now < gs.boostUntil) ? ' · 疾行' :
        ((gs.doubleUntil && now < gs.doubleUntil) ? ' · 双倍' :
        ((gs.frozenUntil && now < gs.frozenUntil) ? ' · 定敌' : ''));
      return gs.collected + '/16 · 连击 x' + Math.max(1, COMBO) + tag + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  var THEME = "#fbbf24";
  window.__runner = new M3D.Runner(C);
})();
