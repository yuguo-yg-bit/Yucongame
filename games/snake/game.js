(function () {
  'use strict';
  const cv = document.getElementById('gameCanvas');
  const ctx = cv.getContext('2d');
  const VW = cv.width, VH = cv.height;      // 视口
  const WORLD = 1600;                        // 世界大小
  const scoreEl = document.getElementById('score'), bestEl = document.getElementById('best'), lenEl = document.getElementById('len');
  const overlay = document.getElementById('overlay'), ovTitle = document.getElementById('ovTitle'), ovText = document.getElementById('ovText');
  const startBtn = document.getElementById('startBtn'), pauseBtn = document.getElementById('pauseBtn');
  const fullBtn = document.getElementById('fullBtn');
  const joy = document.getElementById('joystick'), knob = document.getElementById('joyKnob');

  const COLORS = ['#4ade80', '#60a5fa', '#f472b6', '#fb923c', '#a78bfa', '#22d3ee', '#e879f9'];
  const NAMES = ['青柠', '蓝莓', '粉桃', '橘子', '葡萄', '闪电', '薄荷'];

  let player, snakes, foods, particles, state, last, targetAngle, score, aliveTime;
  let joyActive = false;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function dist2(ax, ay, bx, by) { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; }
  function angDiff(a, b) { let d = (a - b) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; }

  function makeSnake(isPlayer, idx) {
    const x = isPlayer ? WORLD / 2 : rnd(120, WORLD - 120);
    const y = isPlayer ? WORLD / 2 : rnd(120, WORLD - 120);
    const angle = rnd(0, Math.PI * 2);
    const color = isPlayer ? '#f4c95d' : COLORS[idx % COLORS.length];
    const name = isPlayer ? '你' : NAMES[idx % NAMES.length];
    const len = isPlayer ? 20 : 14 + Math.floor(rnd(0, 20));
    const path = [];
    for (let i = 0; i < len; i++) path.push({ x: x - Math.cos(angle) * i * 7, y: y - Math.sin(angle) * i * 7 });
    return {
      x, y, angle, color, name, isPlayer, alive: true, path, maxLen: len,
      radius: 9, speed: isPlayer ? 190 : 150 + rnd(0, 55), turnTimer: 0
    };
  }

  function newFood() {
    return { x: rnd(20, WORLD - 20), y: rnd(20, WORLD - 20), r: rnd(3, 6), hue: rnd(0, 360), special: null };
  }
  function scatterFood() { foods = []; for (let i = 0; i < 460; i++) foods.push(newFood()); }
  function dropFood(s) {
    s.path.forEach((p, i) => { if (i % 2 === 0) foods.push({ x: p.x + rnd(-8, 8), y: p.y + rnd(-8, 8), r: rnd(3, 6), hue: 0, special: s.color }); });
    while (foods.length > 520) foods.shift();
  }
  function burst(x, y, color, n) {
    for (let i = 0; i < n; i++) particles.push({ x, y, vx: rnd(-130, 130), vy: rnd(-130, 130), life: rnd(.4, .9), color });
  }

  function reset() {
    player = makeSnake(true, 0);
    snakes = [player];
    for (let i = 1; i <= 7; i++) snakes.push(makeSnake(false, i));
    particles = []; score = 0; aliveTime = 0; targetAngle = player.angle;
    scatterFood(); updateHud(); draw();
  }

  function updateHud() {
    scoreEl.textContent = score;
    lenEl.textContent = player ? player.path.length : 0;
    bestEl.textContent = YG.best('snake');
  }

  function aiSteer(s, dt) {
    s.turnTimer -= dt;
    let desired = s.angle;
    let best = null, bd = Infinity;
    for (let i = 0; i < foods.length; i += 3) {
      const f = foods[i], d = dist2(s.x, s.y, f.x, f.y);
      if (d < bd) { bd = d; best = f; }
    }
    if (best) desired = Math.atan2(best.y - s.y, best.x - s.x);
    // 危险躲避：80% 概率察觉并转向
    let danger = false;
    for (const o of snakes) {
      if (o === s || !o.alive) continue;
      for (let k = 2; k < o.path.length; k += 2) {
        const p = o.path[k];
        if (dist2(s.x, s.y, p.x, p.y) < 62 * 62) {
          if (Math.random() < .8) { desired = s.angle + (Math.random() < .5 ? 1 : -1) * 1.3; danger = true; }
          break;
        }
      }
      if (danger) break;
    }
    if (s.x < 90) desired = 0;
    else if (s.x > WORLD - 90) desired = Math.PI;
    if (s.y < 90) desired = Math.PI / 2;
    else if (s.y > WORLD - 90) desired = -Math.PI / 2;
    s.angle += clamp(angDiff(desired, s.angle), -2.4 * dt, 2.4 * dt);
  }

  function moveSnake(s, dt) {
    if (!s.alive) return;
    if (s.isPlayer) {
      // 摇杆/鼠标/键盘设定的目标角度，平滑转向
      s.angle += clamp(angDiff(targetAngle, s.angle), -5 * dt, 5 * dt);
    }
    s.x += Math.cos(s.angle) * s.speed * dt;
    s.y += Math.sin(s.angle) * s.speed * dt;
    // 边界：玩家撞墙不死，只是被挡住并沿墙滑行
    if (s.x < 12) { s.x = 12; if (s.isPlayer) { targetAngle = s.angle = 0; } else s.angle = 0; }
    if (s.x > WORLD - 12) { s.x = WORLD - 12; if (s.isPlayer) { targetAngle = s.angle = Math.PI; } else s.angle = Math.PI; }
    if (s.y < 12) { s.y = 12; if (s.isPlayer) { targetAngle = s.angle = Math.PI / 2; } else s.angle = Math.PI / 2; }
    if (s.y > WORLD - 12) { s.y = WORLD - 12; if (s.isPlayer) { targetAngle = s.angle = -Math.PI / 2; } else s.angle = -Math.PI / 2; }
    const head = s.path[0];
    if (!head || dist2(s.x, s.y, head.x, head.y) >= 7 * 7) {
      s.path.unshift({ x: s.x, y: s.y });
      if (s.path.length > s.maxLen) s.path.pop();
    }
  }

  function die(s) {
    if (!s.alive) return;
    s.alive = false;
    dropFood(s);
    burst(s.x, s.y, s.color, 22);
    if (s.isPlayer) {
      state = 'over'; YG.bad();
      const rec = YG.best('snake', score);
      ovTitle.textContent = '被吃掉了！';
      ovText.textContent = '得分 ' + score + '，存活 ' + Math.floor(aliveTime) + ' 秒' + (rec ? ' 🎉 新纪录！' : '') + '。再来一局？';
      startBtn.textContent = '再玩一次';
      overlay.classList.remove('hidden');
      updateHud();
    } else {
      // NPC 有 80% 概率在别处重生，保持世界活跃
      if (Math.random() < .8) {
        const idx = snakes.indexOf(s);
        setTimeout(() => { if (state === 'playing' && snakes.indexOf(s) >= 0) { const fresh = makeSnake(false, idx); Object.assign(s, fresh); } }, 1400);
      } else {
        snakes = snakes.filter(o => o !== s);
      }
    }
  }

  function checkCollisions() {
    // 玩家头撞到其他蛇的身体（不检测自身，自己碰自己不怕）
    for (const o of snakes) {
      if (o === player || !o.alive) continue;
      for (let k = 3; k < o.path.length; k++) {
        const p = o.path[k];
        if (dist2(player.x, player.y, p.x, p.y) < (player.radius + o.radius - 2) ** 2) { die(player); return; }
      }
    }
    // 其他蛇之间 / 撞玩家身体
    for (const s of snakes) {
      if (s === player || !s.alive) continue;
      for (const o of snakes) {
        if (o === s || !o.alive) continue;
        for (let k = 3; k < o.path.length; k++) {
          const p = o.path[k];
          if (dist2(s.x, s.y, p.x, p.y) < (s.radius + o.radius - 2) ** 2) { die(s); break; }
        }
        if (!s.alive) break;
      }
    }
  }

  function eat() {
    for (const s of snakes) {
      if (!s.alive) continue;
      for (let i = foods.length - 1; i >= 0; i--) {
        const f = foods[i];
        if (dist2(s.x, s.y, f.x, f.y) < (s.radius + f.r + 3) ** 2) {
          foods.splice(i, 1);
          s.maxLen += 2;
          if (s.isPlayer) {
            score += f.special ? 25 : 10;
            YG.tone(f.special ? 880 : 520 + (score % 6) * 60, .07, 'sine', .05);
            updateHud();
          }
          break;
        }
      }
    }
    while (foods.length < 460) foods.push(newFood());
  }

  function update(dt) {
    aliveTime += dt;
    for (const s of snakes) if (!s.isPlayer && s.alive) aiSteer(s, dt);
    for (const s of snakes) moveSnake(s, dt);
    checkCollisions();
    eat();
    for (const p of particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; }
    particles = particles.filter(p => p.life > 0);
  }

  function drawSnake(s, camX, camY) {
    const r = s.radius;
    for (let i = s.path.length - 1; i >= 0; i--) {
      const p = s.path[i];
      if (p.x < camX - 20 || p.x > camX + VW + 20 || p.y < camY - 20 || p.y > camY + VH + 20) continue;
      ctx.globalAlpha = 1 - (i / s.path.length) * .28;
      ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, r * (1 - (i / s.path.length) * .42), 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // 头 + 眼睛
    const ex = Math.cos(s.angle), ey = Math.sin(s.angle), px = -ey, py = ex;
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(s.x + ex * 4 + px * 4, s.y + ey * 4 + py * 4, 3.2, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(s.x + ex * 4 - px * 4, s.y + ey * 4 - py * 4, 3.2, 0, 7); ctx.fill();
    ctx.fillStyle = '#0b0f0a';
    ctx.beginPath(); ctx.arc(s.x + ex * 5 + px * 4, s.y + ey * 5 + py * 4, 1.5, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(s.x + ex * 5 - px * 4, s.y + ey * 5 - py * 4, 1.5, 0, 7); ctx.fill();
    ctx.fillStyle = s.isPlayer ? '#fff3bd' : 'rgba(233,247,239,.75)';
    ctx.font = '700 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(s.name, s.x, s.y - r - 8);
  }

  function draw() {
    const camX = clamp(player.x - VW / 2, 0, WORLD - VW);
    const camY = clamp(player.y - VH / 2, 0, WORLD - VH);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#080a07'; ctx.fillRect(0, 0, VW, VH);
    ctx.save(); ctx.translate(-camX, -camY);
    // 网格
    ctx.strokeStyle = 'rgba(244,201,93,.05)'; ctx.lineWidth = 1;
    for (let x = 0; x <= WORLD; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, WORLD); ctx.stroke(); }
    for (let y = 0; y <= WORLD; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WORLD, y); ctx.stroke(); }
    // 世界边界
    ctx.strokeStyle = 'rgba(244,201,93,.4)'; ctx.lineWidth = 3; ctx.strokeRect(0, 0, WORLD, WORLD);
    // 食物
    for (const f of foods) {
      if (f.x < camX - 20 || f.x > camX + VW + 20 || f.y < camY - 20 || f.y > camY + VH + 20) continue;
      ctx.fillStyle = f.special || ('hsl(' + f.hue + ',85%,62%)');
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    }
    for (const s of snakes) if (s.alive) drawSnake(s, camX, camY);
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.restore();
    // 小地图
    const MS = 116, mx = 12, my = 12, sc = MS / WORLD;
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(mx - 4, my - 4, MS + 8, MS + 8);
    ctx.strokeStyle = 'rgba(244,201,93,.45)'; ctx.lineWidth = 1; ctx.strokeRect(mx, my, MS, MS);
    for (const s of snakes) if (s.alive) {
      ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(mx + s.x * sc, my + s.y * sc, s.isPlayer ? 3.5 : 2, 0, 7); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.strokeRect(mx + camX * sc, my + camY * sc, VW * sc, VH * sc);
  }

  function loop(ts) {
    requestAnimationFrame(loop);
    if (state !== 'playing') { last = ts; return; }
    const dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    update(dt); draw();
  }

  function start() {
    reset(); state = 'playing'; last = performance.now();
    overlay.classList.add('hidden'); startBtn.textContent = '开始游戏';
  }

  startBtn.addEventListener('click', start);
  document.getElementById('newBtn').addEventListener('click', start);
  pauseBtn.addEventListener('click', () => {
    if (state === 'playing') { state = 'paused'; pauseBtn.textContent = '▶ 继续'; ovTitle.textContent = '已暂停'; ovText.textContent = '点击继续回到游戏。'; startBtn.textContent = '继续游戏'; overlay.classList.remove('hidden'); }
    else if (state === 'paused') { state = 'playing'; last = performance.now(); pauseBtn.textContent = '⏸ 暂停'; overlay.classList.add('hidden'); }
  });
  document.getElementById('soundBtn').addEventListener('click', function () {
    const on = YG.toggleSound(); this.textContent = on ? '🔊 音效' : '🔇 静音';
  });
  fullBtn.addEventListener('click', () => {
    const el = document.querySelector('.canvas-wrap');
    if (!document.fullscreenElement) { (el.requestFullscreen || el.webkitRequestFullscreen || function () {}).call(el); }
    else { (document.exitFullscreen || document.webkitExitFullscreen || function () {}).call(document); }
  });

  // 摇杆
  function setJoy(e) {
    const r = joy.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const len = Math.hypot(dx, dy), max = r.width / 2 - 12;
    if (len > max) { dx = dx / len * max; dy = dy / len * max; }
    knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    if (Math.hypot(dx, dy) > 6) targetAngle = Math.atan2(dy, dx);
  }
  joy.addEventListener('pointerdown', e => { joyActive = true; joy.setPointerCapture(e.pointerId); setJoy(e); });
  joy.addEventListener('pointermove', e => { if (joyActive) setJoy(e); });
  function endJoy() { joyActive = false; knob.style.transform = ''; }
  joy.addEventListener('pointerup', endJoy);
  joy.addEventListener('pointercancel', endJoy);

  // 鼠标移动：朝鼠标方向（相对画布中心，即玩家位置）
  cv.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && state === 'playing') {
      const r = cv.getBoundingClientRect();
      const mx = (e.clientX - r.left) / r.width * VW - VW / 2;
      const my = (e.clientY - r.top) / r.height * VH - VH / 2;
      if (Math.hypot(mx, my) > 8) targetAngle = Math.atan2(my, mx);
    }
  });
  // 方向键 / WASD：直接设定八向角度
  const dirAngle = { ArrowRight: 0, ArrowDown: Math.PI / 2, ArrowLeft: Math.PI, ArrowUp: -Math.PI / 2, d: 0, s: Math.PI / 2, a: Math.PI, w: -Math.PI / 2 };
  document.addEventListener('keydown', e => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (dirAngle[k] !== undefined) { e.preventDefault(); targetAngle = dirAngle[k]; }
    if (e.key === ' ' && (state === 'ready' || state === 'over')) { e.preventDefault(); start(); }
  });

  reset(); requestAnimationFrame(loop);
})();
