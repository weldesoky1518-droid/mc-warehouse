/* ===== v15: تفاعلات عامة — لوحة الأوامر (Ctrl/⌘+K)، سايدبار قابل للطي، انتقال الصفحات، Drawer للتفاصيل ===== */
(function () {
  const add = o => { for (const k in o) I18N.ar[k] = o[k]; };
  add({ cp_ph: 'اكتب اسم شاشة أو رقم أوردر…', cp_none: 'مفيش نتيجة', cp_go: 'انتقال', cp_act: 'إجراءات', cp_hint: '↑↓ للتنقل · Enter للفتح · Esc للإغلاق', cp_open: 'بحث سريع', cp_lookup: 'استعلام عن أوردر', cp_theme: 'تبديل الثيم', cp_refresh: 'تحديث الصفحة', cp_logout: 'تسجيل الخروج', cp_fold: 'طيّ القائمة', cp_unfold: 'فتح القائمة', dr_close: 'إغلاق' });

  /* ---- Drawer ---- */
  const Drawer = { el: null, prev: null,
    close() { const d = this.el; if (!d) return; this.el = null; d.classList.remove('in'); document.removeEventListener('keydown', d._k); setTimeout(() => d.remove(), 240); if (this.prev && document.body.contains(this.prev)) try { this.prev.focus(); } catch (e) {} },
    open(title, body) {
      this.close(); this.prev = document.activeElement;
      const x = h('button', { type: 'button', class: 'chip', 'aria-label': t('dr_close'), onclick: () => this.close() }, icon('x', 18) );
      const el = h('div', { class: 'xdr', role: 'dialog', 'aria-modal': 'true', 'aria-label': title }, h('div', { class: 'xdr-bg', onclick: () => this.close() }), h('aside', { class: 'xdr-p' }, h('header', null, h('b', null, title), x), h('div', { class: 'xdr-b' }, body)));
      el._k = e => { if (e.key === 'Escape') this.close(); }; document.addEventListener('keydown', el._k);
      document.body.append(el); this.el = el; requestAnimationFrame(() => { el.classList.add('in'); x.focus(); });
    } };
  window.Drawer = Drawer;

  /* ---- لوحة الأوامر ---- */
  function items() {
    const out = [], seen = new Set();
    const add = (k, label, ic, run, grp) => { if (seen.has(label + grp)) return; seen.add(label + grp); out.push({ label, ic, run, grp }); };
    Object.keys(Routes).forEach(k => { const d = Routes[k]; if (!d || (d.perm && !can(d.perm)) || d.nav === false && k !== 'shop') return; add(k, t(d.label || k), d.icon || 'list', () => { location.hash = '#/' + k; }, t('cp_go')); });
    if (Routes.shop && can('dashboard')) ['sales', 'products', 'customers', 'geo', 'fulfil', 'returns', 'channels', 'inventory', 'health'].forEach(s => add('shop/' + s, t('shop_an') + ' ← ' + t('sa_' + s), 'chart', () => { location.hash = '#/shop/' + s; }, t('cp_go')));
    add('theme', t('cp_theme'), 'moon', () => { Theme.toggle(); }, t('cp_act'));
    add('refresh', t('cp_refresh'), 'refresh', () => Shell.render(), t('cp_act'));
    add('logout', t('cp_logout'), 'logout', () => signOut(), t('cp_act'));
    return out;
  }
  let cpEl = null;
  function palette() {
    if (cpEl || !App.token) return; const prev = document.activeElement; let sel = 0, list = [];
    const inp = h('input', { type: 'search', class: 'xcp-in', placeholder: t('cp_ph'), 'aria-label': t('cp_ph'), autocomplete: 'off', role: 'combobox', 'aria-expanded': 'true' }), res = h('div', { class: 'xcp-r', role: 'listbox' });
    const all = items(), close = () => { if (!cpEl) return; cpEl.classList.remove('in'); const e = cpEl; cpEl = null; setTimeout(() => e.remove(), 160); document.removeEventListener('keydown', key, true); try { prev && prev.focus(); } catch (x) {} };
    const run = it => { close(); setTimeout(it.run, 30); };
    const paint = () => {
      const q = inp.value.trim().toLowerCase(); list = q ? all.filter(i => i.label.toLowerCase().includes(q)) : all.slice(0, 12);
      if (/^\d{3,}$/.test(q) && can('lookup')) list.unshift({ label: t('cp_lookup') + ' ' + q, ic: 'search', run: () => { location.hash = '#/lookup/' + q; }, grp: t('cp_go') });
      sel = Math.min(sel, Math.max(0, list.length - 1)); res.replaceChildren();
      if (!list.length) return res.append(h('div', { class: 'xcp-e' }, t('cp_none')));
      let g = null; list.forEach((it, i) => { if (it.grp !== g) { g = it.grp; res.append(h('small', { class: 'xcp-g' }, g)); }
        res.append(h('button', { type: 'button', role: 'option', class: 'xcp-i' + (i === sel ? ' on' : ''), 'aria-selected': String(i === sel), onclick: () => run(it), onmousemove: () => { if (sel !== i) { sel = i; mark(); } } }, icon(it.ic && ICONS[it.ic] ? it.ic : 'list', 18), h('span', null, it.label))); });
    };
    const mark = () => { res.querySelectorAll('.xcp-i').forEach((b, i) => { b.classList.toggle('on', i === sel); b.setAttribute('aria-selected', String(i === sel)); if (i === sel) b.scrollIntoView({ block: 'nearest' }); }); };
    const key = e => { if (e.key === 'Escape') { e.preventDefault(); close(); } else if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, list.length); mark(); } else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + list.length) % Math.max(1, list.length); mark(); } else if (e.key === 'Enter') { e.preventDefault(); if (list[sel]) run(list[sel]); } };
    inp.addEventListener('input', () => { sel = 0; paint(); }); document.addEventListener('keydown', key, true);
    cpEl = h('div', { class: 'xcp', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('cp_open') }, h('div', { class: 'xcp-bg', onclick: close }), h('div', { class: 'xcp-p' }, h('div', { class: 'xcp-h' }, icon('search', 20), inp, h('kbd', null, 'Esc')), res, h('footer', null, t('cp_hint'))));
    document.body.append(cpEl); paint(); requestAnimationFrame(() => { cpEl.classList.add('in'); inp.focus(); });
  }
  window.CmdK = { open: palette };
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K' || e.key === 'ل')) { e.preventDefault(); cpEl ? null : palette(); } });

  /* ---- زرار الطي + زرار البحث السريع + انتقال الصفحات ---- */
  const base = Shell.render; let lastRoute = null;
  Shell.render = function () {
    const r = location.hash, changed = r !== lastRoute; lastRoute = r; if (Drawer.el) Drawer.close();
    base.apply(this, arguments);
    const shell = document.querySelector('.shell'); if (!shell) return;
    let folded = false; try { folded = !!store.get('ui:fold', false); } catch (e) {} if (folded) shell.classList.add('side-c');
    const side = shell.querySelector('.side'), top = shell.querySelector('.top-r');
    if (side) { const b = h('button', { type: 'button', class: 'xfold', 'aria-label': t(folded ? 'cp_unfold' : 'cp_fold'), title: t(folded ? 'cp_unfold' : 'cp_fold'), onclick: () => { const on = shell.classList.toggle('side-c'); store.set('ui:fold', on); b.setAttribute('aria-label', t(on ? 'cp_unfold' : 'cp_fold')); b.title = b.getAttribute('aria-label'); } }, h('span', { 'aria-hidden': 'true' }, '\u2039')); side.append(b); }
    if (top) top.prepend(h('button', { type: 'button', class: 'chip xk', 'aria-label': t('cp_open'), title: 'Ctrl/⌘ + K', onclick: palette }, icon('search', 18)));
    const m = shell.querySelector('.main'); if (m && changed && !matchMedia('(prefers-reduced-motion:reduce)').matches) { m.classList.add('pg-in'); setTimeout(() => m.classList.remove('pg-in'), 400); }
  };
  if (document.querySelector('.shell')) Shell.render();

  /* ---- Toast بشريط تقدّم ---- */
  const oldT = window.toast; if (typeof oldT === 'function') window.toast = function (msg, kind, ms) { oldT.apply(this, arguments); const last = document.querySelector('#toasts .toast:last-child'); if (last) last.style.setProperty('--tt', (ms || 3200) + 'ms'); };
})();
