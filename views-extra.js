/* v7: مقارنة الأصناف + الجرد + تسليم الشحنات + اسأل (AI) */
const BCX = /^[0-9A-Za-z\-]{5,24}$/;
const sgn = n => (n === null || n === undefined) ? '—' : (n > 0 ? '+' : '') + fmt(n);

/* ---- مقارنة الأصناف (قطع) ---- */
Routes.compare = { icon: 'scale', label: 'compare', perm: 'compare', view(main, tab) {
  const tabs = h('div', { class: 'seg tabs' }, [['', 'cmp_tab'], ['reorder', 'cmp_reorder'], ['gaps', 'cmp_gaps']].map(x => h('a', { class: (tab || '') === x[0] ? 'on' : '', href: '#/compare' + (x[0] ? '/' + x[0] : '') }, t(x[1]))));
  const box = h('div'); main.append(pageHead(t('compare')), tabs, box);
  return tab === 'reorder' ? cmpReorder(box) : tab === 'gaps' ? cmpGaps(box) : cmpMain(box);
} };
function cmpMain(box) {
  const F = store.get('cmp:f', { q: '', f: 'gap' }); let data = null, offset = 0;
  const sum = h('div'), list = h('div');
  const q = h('input', { class: 'inp', type: 'search', placeholder: t('cmp_search'), value: F.q, 'aria-label': t('cmp_search'), onchange: e => { F.q = e.target.value; store.set('cmp:f', F); load(); } });
  const chips = h('div', { class: 'chips' });
  const drawChips = () => chips.replaceChildren([['gap', t('cmp_f_gap')], ['es', t('cmp_f_es')]].concat(data && data.opening ? [['ae', t('cmp_f_ae')]] : [], [['noshop', t('cmp_f_noshop')], ['all', t('pk_all')]]).map(x => h('button', { class: 'chip-b' + (F.f === x[0] ? ' on' : ''), onclick: () => { F.f = x[0]; store.set('cmp:f', F); drawChips(); load(); } }, x[1])));
  box.append(q, chips, sum, list);
  async function load(more) {
    if (!more) { offset = 0; list.replaceChildren(spinner()); }
    try {
      const d = await api('compare', { q: F.q, f: F.f, offset, limit: 100 });
      if (more && data) { data.rows = data.rows.concat(d.rows); data.total = d.total; } else data = d; offset = data.rows.length; drawChips(); draw();
    } catch (e) { list.replaceChildren(errorBox(e, () => load())); }
  }
  function draw() {
    const tt = data.totals, mini = (l, v, sub) => h('div', { class: 'mini' }, h('div', { class: 'mini-v' }, fmt(v)), h('div', { class: 'mini-l' }, l), sub ? h('small', { class: 'muted' }, sub) : null);
    sum.replaceChildren(h('div', { class: 'row3 sum' }, mini('ERP · ' + t('pieces'), tt.e), mini('Shopify · ' + t('pieces'), tt.s), data.opening ? mini(t('actual') + ' · ' + t('pieces'), tt.a) : mini(t('items'), tt.items)),
      h('div', { class: 'muted small' }, fmt(data.total) + ' ' + t('items') + (data.opening || data.onhand ? '' : ' · ' + t('no_opening'))));
    if (!data.rows.length) return list.replaceChildren(h('div', { class: 'card empty' }, t('none')));
    list.replaceChildren(h('div', { class: 'list card' }, data.rows.map(r => h('div', { class: 'li static cmp' },
      h('div', { class: 'li-main' }, h('b', null, r.t || r.sku || r.u), h('div', { class: 'muted small ltr' }, (r.sku ? r.sku + ' · ' : '') + r.u + (r.loc ? ' · ' + r.loc : ''))),
      h('div', { class: 'cmp-n' }, data.opening ? h('div', null, h('small', { class: 'muted' }, t('actual')), h('b', null, fmt(r.a))) : null,
        h('div', null, h('small', { class: 'muted' }, 'ERP'), h('b', null, fmt(r.e))),
        h('div', null, h('small', { class: 'muted' }, 'Shopify'), h('b', null, r.s === null ? '—' : fmt(r.s))),
        h('div', { class: 'cmp-d' }, r.d2 ? h('span', { class: 'badge warn' }, 'ERP−Shopify ' + sgn(r.d2)) : null, r.d1 ? h('span', { class: 'badge bad' }, t('actual') + '−ERP ' + sgn(r.d1)) : null))))),
      data.rows.length < data.total ? h('button', { class: 'btn block', onclick: () => load(true) }, t('more') + ' (' + data.rows.length + '/' + data.total + ')') : null);
  }
  drawChips(); load();
}
function cmpReorder(box) {
  box.append(spinner());
  api('reorderList').then(d => {
    if (!d.rows.length) return box.replaceChildren(h('div', { class: 'card empty' }, t('ro_none')));
    box.replaceChildren(h('div', { class: 'muted small' }, t('ro_hint', { n: d.days })), h('div', { class: 'list card' }, d.rows.map(r => h('div', { class: 'li static' },
      h('div', { class: 'li-main' }, h('b', null, r.t || r.sku || r.u), h('div', { class: 'muted small ltr' }, r.sku + ' · ' + r.u + (r.loc ? ' · ' + r.loc : ''))),
      h('div', { class: 'li-side' }, h('span', { class: 'badge ' + (r.cover < 2 ? 'bad' : 'warn') }, t('ro_cover', { n: r.cover })), h('small', { class: 'muted' }, t('ro_avail') + ' ' + fmt(r.avail) + ' · ' + r.perDay + '/' + t('day')), h('small', null, t('ro_suggest') + ' ' + fmt(r.suggest)))))));
  }).catch(e => box.replaceChildren(errorBox(e, () => location.reload())));
}
function cmpGaps(box) {
  box.append(spinner());
  api('barcodeGaps').then(d => {
    if (!d.rows.length) return box.replaceChildren(h('div', { class: 'card empty' }, t('bg_none')));
    box.replaceChildren(h('div', { class: 'muted small' }, t('bg_hint')), h('div', { class: 'list card' }, d.rows.map(r => h('div', { class: 'li static' },
      h('div', { class: 'li-main' }, h('b', { class: 'ltr' }, r.sku), h('div', { class: 'flag-t' }, r.issue), h('div', { class: 'muted small ltr' }, 'Shopify: ' + (r.bc || '—') + ' · SKU: ' + (r.su || '—') + ' · #' + r.order + (r.variant ? ' · ' + r.variant : '')))))));
  }).catch(e => box.replaceChildren(errorBox(e, () => location.reload())));
}

/* ---- اسأل (AI) ---- */
Routes.ask = { icon: 'chat', label: 'ask', perm: 'ask', view(main) {
  const log = h('div', { class: 'ask-log' }), inp = h('textarea', { class: 'inp', rows: 2, maxlength: 500, placeholder: t('ask_ph'), 'aria-label': t('ask_ph') });
  const chips = h('div', { class: 'chips' }, ['ask_q1', 'ask_q2', 'ask_q3'].map(k => h('button', { class: 'chip-b', onclick: () => { inp.value = t(k); send(); } }, t(k))));
  const btn = h('button', { class: 'btn primary', onclick: () => send() }, t('ask_send'));
  main.append(pageHead(t('ask')), h('div', { class: 'banner' }, t('ask_note')), chips, log, h('div', { class: 'ask-in' }, inp, btn));
  const hist = [];
  async function send() {
    const q = inp.value.trim(); if (!q) return; inp.value = '';
    log.append(h('div', { class: 'ask-q' }, q)); const wait = h('div', { class: 'ask-a muted' }, '…'); log.append(wait); wait.scrollIntoView({ block: 'nearest' });
    try { const r = await busy(btn, () => api('ask', { q, hist }, { timeout: 80000 })); hist.push({ q, a: r.answer }); if (hist.length > 3) hist.shift(); wait.className = 'ask-a'; wait.textContent = r.answer; wait.append(h('div', { class: 'muted small' }, t('ask_left', { n: r.remaining }))); }
    catch (e) { wait.className = 'ask-a err'; wait.textContent = e.message; }
  }
} };

/* ===== v7.1 ===== */
/* ---- تابين الاستعلام (عادي / شامل) ---- */
function lkTabs(cur) { return h('div', { class: 'seg tabs' }, [['lookup', 'lk_tab_n'], ['lookupall', 'lk_tab_all']].map(x => h('a', { class: cur === x[0] ? 'on' : '', href: '#/' + x[0] }, t(x[1])))); }
Routes.lookupall = { icon: 'search', label: 'lookup', perm: 'lookup', nav: false, view(main, param) {
  const out = h('div'); const sp = scanPanel({ placeholder: t('lka_ph'), onScan: q => run(q) });
  main.append(pageHead(t('lookup')), lkTabs('lookupall'), h('div', { class: 'muted small' }, t('lka_hint')), sp.el, out);
  const kv = (k, v, tone) => h('div', { class: 'kv ' + (tone || '') }, h('div', { class: 'kv-k' }, k), h('div', { class: 'kv-v' }, v));
  const repList = r => h('ul', { class: 'report' }, r.map(x => h('li', { class: /تنبيه|خطر|ملغي|أقل من المطلوب|مالوش مكان/.test(x) ? 'warn' : '' }, x)));
  async function run(q) {
    q = (q || '').trim(); if (!q) return; out.replaceChildren(spinner());
    try {
      const r = await api('lookupAll', { q }, { timeout: 60000 });
      out.replaceChildren();
      if (r.kind === 'order') {
        if (!r.found) { beep('bad'); out.append(h('div', { class: 'card empty' }, t('lk_not_found') + ': #' + r.order)); return; }
        beep('ok');
        out.append(h('div', { class: 'card detail' }, h('div', { class: 'row' }, h('h3', { class: 'ltr' }, '#' + r.order), r.cancelled ? h('span', { class: 'badge bad' }, t('lka_cancelled')) : null), repList(r.report),
          h('div', { class: 'list' }, r.lines.map(l => h('div', { class: 'li static ' + (l.ok ? '' : 'warn') }, h('div', { class: 'li-main' }, h('b', null, l.title || l.sku), h('div', { class: 'muted small ltr' }, (l.sku || '') + ' · ' + (l.upc || ''))),
            h('div', { class: 'li-side' }, h('span', { class: 'loc' }, l.location || '—'), h('small', null, '×' + l.qty + ' · ' + t('lka_avail') + ' ' + fmt(l.avail))))))));
        return;
      }
      if (!r.items.length) { beep('bad'); out.append(h('div', { class: 'card empty' }, t('lk_not_found') + ': ' + q)); return; }
      beep('ok'); if (r.total > r.items.length) out.append(h('div', { class: 'muted small' }, t('lka_first', { n: r.items.length, t: r.total })));
      r.items.forEach(it => out.append(h('div', { class: 'card detail' }, h('div', { class: 'detail-h' }, h('div', null, h('h3', null, it.title || it.sku), h('div', { class: 'muted ltr small' }, it.sku + ' · ' + it.upc)),
        h('div', { class: 'bigloc' }, h('small', null, t('location')), h('b', null, it.location || '—'))),
        h('div', { class: 'grid kvs' }, it.hasOpening ? kv(t('actual'), fmt(it.actual), 'brand') : null, kv(t('erp'), fmt(it.erp), it.hasOpening ? '' : 'brand'), kv(t('shopify'), it.shopifyLive !== null ? fmt(it.shopifyLive) : fmt(it.shopify)), kv(t('pend_demand'), fmt(it.pendingDemand))),
        repList(it.report))));
    } catch (e) { out.replaceChildren(errorBox(e)); }
  }
  if (param) run(param); else sp.focus();
  return () => sp.destroy();
} };

/* ---- رفع الملفات من التطبيق ---- */
const IMP_KINDS = [['onhand', 'imp_onhand', 'imp_onhand_d'], ['receiving', 'imp_receiving', 'imp_receiving_d'], ['courier', 'imp_courier', 'imp_courier_d'], ['sales', 'imp_sales', 'imp_sales_d']];
function loadXlsx() {
  if (window.XLSX) return Promise.resolve();
  return new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js'; s.integrity = 'sha384-vtjasyidUo0kW94K5MXDXntzOJpQgBKXmE7e2Ga4LG0skTTLeBi97eFAXsqewJjw'; s.crossOrigin = 'anonymous'; s.onload = () => window.XLSX ? ok() : no(new Error(t('imp_lib_err'))); s.onerror = () => no(new Error(t('imp_lib_err'))); document.head.append(s); });
}
const pad2 = n => String(n).padStart(2, '0');
const dStr = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
async function fileRows(file) {
  await loadXlsx();
  const buf = await file.arrayBuffer(), wb = XLSX.read(buf, { type: 'array', cellDates: true }), ws = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '', blankrows: false });
  return rows.map(r => r.map(v => v instanceof Date ? dStr(v) : (v === null || v === undefined ? '' : v))).filter(r => r.some(v => v !== ''));
}
Routes.import = { icon: 'upload', label: 'import', perm: 'import', view(main) {
  const box = h('div'), bar = h('div', { class: 'bar' }, h('i')), st = h('div', { class: 'muted' }); bar.style.display = 'none';
  main.append(pageHead(t('import')), h('div', { class: 'banner' }, t('imp_note')), box, bar, st);
  const cards = IMP_KINDS.map(k => {
    const inp = h('input', { type: 'file', accept: '.xlsx,.xls,.csv', hidden: true });
    inp.addEventListener('change', async () => { const f = inp.files[0]; inp.value = ''; if (f) await go(k[0], f); });
    return h('div', { class: 'card' }, h('h3', null, t(k[1])), h('div', { class: 'muted small' }, t(k[2])), inp, h('button', { class: 'btn primary block', onclick: () => inp.click() }, icon('upload', 16), ' ', t('imp_pick')));
  });
  box.append(...cards);
  async function go(kind, file) {
    try {
      st.textContent = t('imp_reading'); const rows = await fileRows(file);
      if (rows.length < 2) throw new Error(t('imp_empty'));
      if (!(await confirmBox(t('imp_confirm', { n: rows.length - 1, f: file.name })))) { st.textContent = ''; return; }
      const cols = Math.max(...rows.slice(0, 20).map(r => r.length)), size = Math.max(100, Math.min(2000, Math.floor(40000 / cols)));
      bar.style.display = ''; let res = null;
      for (let i = 0, s = 0; i < rows.length; i += size, s++) {
        const last = i + size >= rows.length; st.textContent = t('imp_sending', { a: Math.min(i + size, rows.length), b: rows.length }); bar.firstChild.style.width = Math.round(Math.min(i + size, rows.length) / rows.length * 100) + '%';
        res = await api('importChunk', { kind, seq: s, last, rows: rows.slice(i, i + size) }, { timeout: last ? 290000 : 60000 });
      }
      bar.style.display = 'none'; st.textContent = ''; beep('ok'); toast((res && res.message) || t('imp_done'), 'ok', 9000); store.set('cache:home', null);
    } catch (e) { bar.style.display = 'none'; st.textContent = ''; toast(e.message, 'bad', 9000); }
  }
} };

/* ---- الإعدادات وقواعد الأماكن ---- */
Routes.config = { icon: 'cog', label: 'config', perm: 'config', view(main, tab) {
  const tabs = h('div', { class: 'seg tabs' }, [['', 'cfg_rules'], ['settings', 'cfg_settings']].map(x => h('a', { class: (tab || '') === x[0] ? 'on' : '', href: '#/config' + (x[0] ? '/' + x[0] : '') }, t(x[1]))));
  const box = h('div'); main.append(pageHead(t('config')), tabs, box);
  return tab === 'settings' ? cfgSettings(box) : cfgRules(box);
} };
function cfgRules(box) {
  const F = { q: '', empty: false }, list = h('div'), info = h('div', { class: 'muted small' });
  const q = h('input', { class: 'inp', type: 'search', placeholder: t('cfg_search'), 'aria-label': t('cfg_search'), onchange: e => { F.q = e.target.value; load(); } });
  const only = h('label', { class: 'check' }, h('input', { type: 'checkbox', onchange: e => { F.empty = e.target.checked; load(); } }), h('span', null, t('cfg_only_empty')));
  const apply = h('button', { class: 'btn primary block', onclick: e => busy(e.currentTarget, async () => { const r = await api('rulesApply', {}, { timeout: 290000 }); toast(r.message, 'ok', 6000); load(); }) }, t('cfg_apply'));
  box.append(h('div', { class: 'muted small' }, t('cfg_rules_hint')), q, only, info, list, apply);
  async function load() { list.replaceChildren(spinner()); try { const d = await api('rulesList', F); info.textContent = d.total + ' · ' + t('cfg_empty') + ': ' + d.empty; draw(d.rows); } catch (e) { list.replaceChildren(errorBox(e, load)); } }
  function draw(rows) {
    if (!rows.length) return list.replaceChildren(h('div', { class: 'card empty' }, t('none')));
    list.replaceChildren(h('div', { class: 'list card' }, rows.map(r => {
      const z = h('input', { class: 'inp sm', dir: 'ltr', placeholder: t('cfg_zone'), value: r.zone, 'aria-label': t('cfg_zone') }), k = h('input', { class: 'inp sm', dir: 'ltr', placeholder: t('cfg_rack'), value: r.rack, 'aria-label': t('cfg_rack') }), s = h('input', { class: 'inp sm', dir: 'ltr', placeholder: t('cfg_shelf'), value: r.shelf, 'aria-label': t('cfg_shelf') });
      const save = h('button', { class: 'btn small', onclick: e => busy(e.currentTarget, async () => { await api('rulesSave', { key: r.key, zone: z.value, rack: k.value, shelf: s.value }); toast(t('saved'), 'ok'); }) }, t('save'));
      return h('div', { class: 'li static rule' }, h('div', { class: 'li-main' }, h('b', { class: 'ltr' }, r.key), h('div', { class: 'muted small' }, r.level + ' · ' + t('cfg_matched') + ' ' + fmt(r.matched))), h('div', { class: 'rule-in' }, z, k, s, save));
    })));
  }
  load();
}
function cfgSettings(box) {
  box.append(spinner());
  api('configList').then(d => box.replaceChildren(h('div', { class: 'muted small' }, t('cfg_set_hint')), h('div', { class: 'list card' }, d.rows.map(r => {
    const inp = h('input', { class: 'inp sm', dir: 'auto', value: r.value, 'aria-label': r.key });
    return h('div', { class: 'li static rule' }, h('div', { class: 'li-main' }, h('b', { class: 'ltr' }, r.key), h('div', { class: 'muted small' }, r.note)), h('div', { class: 'rule-in' }, inp, h('button', { class: 'btn small', onclick: e => busy(e.currentTarget, async () => { await api('configSet', { key: r.key, value: inp.value }); toast(t('saved'), 'ok'); }) }, t('save'))));
  })))).catch(e => box.replaceChildren(errorBox(e, () => location.reload())));
}
