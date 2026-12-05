/* 玉国游戏 · 数据驱动目录：动态渲染 + 搜索 + 分类过滤 + 渐进加载 */
(function (global) {
  'use strict';

  var PAGE = 24; // 每批渲染数量，支持扩展到上千款
  var list = global.YG_GAMES || [];
  var shown = PAGE;
  var keyword = '';
  var category = '全部';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function filtered() {
    var kw = keyword.trim().toLowerCase();
    return list.filter(function (g) {
      if (category !== '全部' && g.cat !== category) return false;
      if (!kw) return true;
      var hay = [g.name, g.en, g.desc, g.cat].concat(g.tags || []).join(' ').toLowerCase();
      return hay.indexOf(kw) !== -1;
    });
  }

  function cardHtml(g) {
    var tags = (g.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('');
    var badge = g.big ? '<span class="card-badge">大作</span>' : '';
    return '<a class="game-card' + (g.big ? ' big' : '') + '" href="' + esc(g.path) + '">' +
      '<span class="card-play">进入游戏 →</span>' + badge +
      '<div class="card-icon">' + esc(g.icon || '🎮') + '</div>' +
      '<h3>' + esc(g.name) + '<small>' + esc(g.en || '') + '</small></h3>' +
      '<p>' + esc(g.desc) + '</p>' +
      '<div class="tags">' + tags + '</div></a>';
  }

  function render() {
    var data = filtered();
    var grid = $('game-grid');
    if (!grid) return;
    var slice = data.slice(0, shown);
    grid.innerHTML = slice.map(cardHtml).join('');
    if (!slice.length) {
      grid.innerHTML = '<div class="empty-state"><div class="ei">🔎</div><h3>没找到相关游戏</h3><p>换个关键词试试，或者看看「全部」分类。</p></div>';
    }
    var more = $('loadMore');
    if (more) more.classList.toggle('hidden', shown >= data.length);
    var count = $('game-count');
    if (count) count.textContent = data.length;
    var heroCount = $('heroCount');
    if (heroCount) heroCount.textContent = list.length;
    var statCount = $('statCount');
    if (statCount) statCount.textContent = list.length;
    var bigCount = $('bigCount');
    if (bigCount) bigCount.textContent = list.filter(function (g) { return g.big; }).length;
  }

  function buildFilters() {
    var box = $('game-filters');
    if (!box) return;
    var cats = ['全部'];
    list.forEach(function (g) { if (cats.indexOf(g.cat) === -1) cats.push(g.cat); });
    box.innerHTML = cats.map(function (c) {
      return '<button class="filter-chip' + (c === category ? ' active' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('');
    box.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-chip');
      if (!btn) return;
      category = btn.getAttribute('data-cat');
      Array.prototype.forEach.call(box.querySelectorAll('.filter-chip'), function (b) { b.classList.toggle('active', b === btn); });
      shown = PAGE; render();
    });
  }

  function init() {
    buildFilters();
    var input = $('game-search');
    if (input) {
      var timer = null;
      input.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () { keyword = input.value; shown = PAGE; render(); }, 120);
      });
      input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { input.value = ''; keyword = ''; shown = PAGE; render(); } });
    }
    var clear = $('searchClear');
    if (clear) clear.addEventListener('click', function () {
      if (input) input.value = ''; keyword = ''; shown = PAGE; render(); if (input) input.focus();
    });
    var more = $('loadMore');
    if (more) more.addEventListener('click', function () { shown += PAGE; render(); });
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  global.YG_CATALOG = { render: render, data: list };
})(window);
