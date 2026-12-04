/* 玉国游戏 · 全站用户状态条：未登录显示「登录 / 注册」，登录后显示用户名头像 */
(function (global) {
  'use strict';

  var STYLE_ID = 'yg-userbar-style';
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var css = '' +
      '.yg-ub{display:inline-flex;align-items:center;gap:8px;text-decoration:none;white-space:nowrap;font-size:13px;font-weight:700;border-radius:999px;transition:.18s}' +
      '.yg-ub.guest{padding:8px 16px;color:#04140c;background:linear-gradient(135deg,#4ade80,#16a34a);box-shadow:0 6px 20px rgba(34,197,94,.28)}' +
      '.yg-ub.guest:hover{filter:brightness(1.08);transform:translateY(-1px)}' +
      '.yg-ub.user{padding:4px 13px 4px 4px;color:var(--text,#e9f7ef);background:rgba(34,197,94,.12);border:1px solid rgba(74,222,128,.38)}' +
      '.yg-ub.user:hover{background:rgba(34,197,94,.2)}' +
      '.yg-ub .av{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:900;color:#04140c;background:linear-gradient(135deg,#86efac,#22c55e);flex:0 0 28px}' +
      '.yg-ub .nm{max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.yg-ub.compact{font-size:12px}' +
      '.yg-ub.compact.guest{padding:6px 12px}' +
      '.yg-ub.compact .av{width:24px;height:24px;flex-basis:24px;font-size:11px}' +
      '@media(max-width:520px){.yg-ub .nm{max-width:78px}.yg-ub.compact .nm{display:none}}' +
      '';
    var st = document.createElement('style'); st.id = STYLE_ID; st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function render() {
    injectStyle();
    var A = global.YG_ACCOUNT;
    var me = A && A.current ? A.current() : null;
    var nodes = document.querySelectorAll('[data-userbar]');
    Array.prototype.forEach.call(nodes, function (node) {
      var compact = node.getAttribute('data-userbar') === 'compact';
      var href = node.getAttribute('data-href') || 'account.html';
      var label = node.getAttribute('data-label') || '登录 / 注册';
      var html;
      if (me) {
        var name = me.nickname || (me.email || '').split('@')[0] || '玩家';
        var initial = name.charAt(0).toUpperCase();
        html = '<a class="yg-ub user' + (compact ? ' compact' : '') + '" href="' + esc(href) + '" title="' + esc(name) + ' · 查看账号">' +
          '<span class="av">' + esc(initial) + '</span><span class="nm">' + esc(name) + '</span></a>';
      } else {
        html = '<a class="yg-ub guest' + (compact ? ' compact' : '') + '" href="' + esc(href) + '">' + esc(label) + '</a>';
      }
      node.innerHTML = html;
    });
  }

  function init() {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
    else render();
  }

  global.YG_USERBAR = { render: render };
  init();
})(window);
