/* ===== v11: تحليلات تفصيلية بفلاتر: On Hand / Shopify / الشحن ===== */
(function () { const add = (L, o) => { for (const k in o) if (!(k in I18N[L])) I18N[L][k] = o[k]; };
add('ar', { an_oh: 'On Hand', an_sh: 'شوبيفاي', an_ship: 'الشحن', f_all: 'الكل', f_dept: 'القسم', f_season: 'السيزون', f_gender: 'النوع', f_color: 'اللون', f_size: 'المقاس', f_stock: 'المخزون', f_search: 'بحث بالكود أو الاسم', f_reset: 'مسح الفلاتر', f_refresh: 'تحديث من الداتابيز', f_pos: 'فيه رصيد', f_zero: 'صفر', f_neg: 'سالب', f_low: 'قطعة أو اتنين', f_ptype: 'نوع المنتج', f_match: 'المطابقة', f_m_no: 'مش في On Hand', f_m_nobc: 'من غير باركود', f_status: 'الحالة', f_type: 'النوع', f_account: 'الحساب', f_vip: 'VIP بس',
  k_upcs: 'باركود (UPC)', k_skus: 'كود بلون', k_pieces: 'قطعة', k_value: 'قيمة المخزون (جنيه)', k_neg: 'كمية سالبة', k_low: 'رصيد 1-2 قطعة', k_gap: 'فرق عن شوبيفاي', k_noshop: 'مش في شوبيفاي', k_nopl: 'من غير مكان', k_var: 'متغيّر شوبيفاي', k_zero: 'صفر في شوبيفاي', k_nobc: 'من غير باركود', k_notoh: 'مش في On Hand', k_ohnot: 'On Hand ومش في شوبيفاي', k_ship: 'شحنة', k_deliv: 'نسبة التسليم', k_ret: 'نسبة المرتجع', k_cod: 'تحصيل COD (جنيه)', k_codr: 'COD في المرتجع', k_fees: 'مصاريف الشحن', k_att: 'متوسط المحاولات', k_vip: 'شحنات VIP',
  s_dept: 'حسب القسم', s_season: 'حسب السيزون', s_gender: 'حسب النوع', s_size: 'حسب المقاس', s_color: 'حسب اللون', s_price: 'حسب شريحة السعر', s_top: 'أكتر أصناف رصيدًا', s_type: 'حسب نوع المنتج', s_sold: 'الأكتر مبيعًا', s_oos: 'اتباع وهو خلصان', s_tsales: 'مبيعات حسب النوع', s_list: 'أصناف شوبيفاي', s_status: 'حسب الحالة', s_acc: 'حسب الحساب', s_reason: 'أسباب المرتجع', s_daily: 'الشحنات يوميًا', s_att: 'محاولات التسليم', s_stuck: 'شحنات واقفة (آخر حركة قديمة)', s_pieces: 'قطعة', cnt: 'عدد', none_d: 'مفيش بيانات بالفلاتر دي' });
add('en', { an_oh: 'On Hand', an_sh: 'Shopify', an_ship: 'Shipping', f_all: 'All', f_dept: 'Department', f_season: 'Season', f_gender: 'Gender', f_color: 'Color', f_size: 'Size', f_stock: 'Stock', f_search: 'Search code or name', f_reset: 'Clear filters', f_refresh: 'Refresh from database', f_pos: 'In stock', f_zero: 'Zero', f_neg: 'Negative', f_low: '1-2 pieces', f_ptype: 'Product type', f_match: 'Matching', f_m_no: 'Not in On Hand', f_m_nobc: 'No barcode', f_status: 'Status', f_type: 'Type', f_account: 'Account', f_vip: 'VIP only',
  k_upcs: 'Barcodes (UPC)', k_skus: 'Color codes', k_pieces: 'Pieces', k_value: 'Stock value (EGP)', k_neg: 'Negative qty', k_low: '1-2 pieces left', k_gap: 'Differs from Shopify', k_noshop: 'Not on Shopify', k_nopl: 'No location', k_var: 'Shopify variants', k_zero: 'Zero on Shopify', k_nobc: 'No barcode', k_notoh: 'Not in On Hand', k_ohnot: 'In On Hand, not on Shopify', k_ship: 'Shipments', k_deliv: 'Delivery rate', k_ret: 'Return rate', k_cod: 'COD amount (EGP)', k_codr: 'COD returned', k_fees: 'Shipping fees', k_att: 'Avg attempts', k_vip: 'VIP shipments',
  s_dept: 'By department', s_season: 'By season', s_gender: 'By gender', s_size: 'By size', s_color: 'By color', s_price: 'By price band', s_top: 'Top stocked items', s_type: 'By product type', s_sold: 'Best sellers', s_oos: 'Sold while out of stock', s_tsales: 'Sales by type', s_list: 'Shopify items', s_status: 'By status', s_acc: 'By account', s_reason: 'Return reasons', s_daily: 'Shipments per day', s_att: 'Delivery attempts', s_stuck: 'Stuck shipments (old last scan)', s_pieces: 'pcs', cnt: 'Count', none_d: 'No data for these filters' }); })();

const ANF = { onhand: {}, shopify: {}, shipping: {} };
function anSel(label, opts, cur, on) {
  const s = h('select', { class: 'inp sm', 'aria-label': label, onchange: e => on(e.target.value) }, h('option', { value: '' }, label + ': ' + t('f_all')), opts.map(o => { const v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o; return h('option', { value: v, selected: v === cur }, l); }));
  return s;
}
function hbars(rows, lab, val, fmtLab, unit) {
  if (!rows || !rows.length) return h('div', { class: 'card empty' }, t('none_d'));
  const max = Math.max(1, ...rows.map(r => Number(r[val]) || 0));
  return h('div', { class: 'card hb' }, rows.map(r => h('div', { class: 'hb-r' }, h('span', { class: 'hb-l' }, fmtLab ? fmtLab(r[lab]) : (r[lab] === '' || r[lab] === null ? '—' : String(r[lab]))), h('div', { class: 'hb-t' }, h('i', { style: 'width:' + Math.max(2, Math.round((Number(r[val]) || 0) / max * 100)) + '%' })), h('b', null, fmt(r[val]) + (unit ? ' ' + unit : '')))));
}
const anKpi = (l, v, s, warn) => h('div', { class: 'kpi' + (warn ? ' warn' : '') }, h('small', { class: 'muted' }, l), h('b', null, v === null || v === undefined ? '—' : v), s ? h('small', { class: 'muted' }, s) : null);
function anTable(rows, cols) {
  if (!rows || !rows.length) return h('div', { class: 'card empty' }, t('none_d'));
  return h('div', { class: 'card' }, rows.map(r => h('div', { class: 'shp' }, cols.map(c => c(r)))));
}
async function AnX(tab, box, rng, reload) {
  const F = ANF[tab], first = !F._facets; const fr = !!F._fresh; F._fresh = false; const d = await api('analyticsX', { page: tab, days: rng, f: { ...F, _facets: undefined, _fresh: undefined }, facets: first, fresh: fr });
  if (first) F._facets = d.facets || { ptypes: d.ptypes };
  box.replaceChildren();
  const set = (k, v) => { F[k] = v; reload(); };
  const q = h('input', { class: 'inp sm', type: 'search', placeholder: t('f_search'), value: F.q || '', 'aria-label': t('f_search'), onchange: e => set('q', e.target.value) });
  const stockOpts = [['pos', t('f_pos')], ['zero', t('f_zero')], ['neg', t('f_neg')], ['low', t('f_low')]];
  const fb = h('div', { class: 'fbar' });
  const fa = F._facets || {};
  if (tab === 'onhand') { const nm = d.names || {}; fb.append(q, anSel(t('f_dept'), (fa.dept || []).map(x => [x, x + (nm[x] ? ' ' + nm[x] : '')]), F.dept, v => set('dept', v)), anSel(t('f_season'), fa.season || [], F.season, v => set('season', v)), anSel(t('f_gender'), fa.gender || [], F.gender, v => set('gender', v)), anSel(t('f_color'), fa.color || [], F.color, v => set('color', v)), anSel(t('f_size'), fa.size || [], F.size, v => set('size', v)), anSel(t('f_stock'), stockOpts, F.stock, v => set('stock', v))); }
  if (tab === 'shopify') fb.append(q, anSel(t('f_ptype'), fa.ptypes || [], F.ptype, v => set('ptype', v)), anSel(t('f_stock'), stockOpts, F.stock, v => set('stock', v)), anSel(t('f_match'), [['no', t('f_m_no')], ['nobc', t('f_m_nobc')]], F.match, v => set('match', v)));
  if (tab === 'shipping') fb.append(anSel(t('f_status'), fa.status || [], F.status, v => set('status', v)), anSel(t('f_type'), fa.type || [], F.type, v => set('type', v)), anSel(t('f_account'), fa.account || [], F.account, v => set('account', v)), h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: F.vip === 'yes', onchange: e => set('vip', e.target.checked ? 'yes' : '') }), ' ', t('f_vip')));
  fb.append(h('button', { class: 'btn small', 'aria-label': t('f_refresh'), title: t('f_refresh'), onclick: () => { F._fresh = true; reload(); } }, '↻'), h('button', { class: 'btn small', onclick: () => { const keep = F._facets; ANF[tab] = { _facets: keep }; reload(); } }, t('f_reset')));
  const T = d.totals, k = (...a) => h('div', { class: 'kpis' }, a);
  const sec = (title, node) => [h('h4', { class: 'sec-h' }, title), node];
  const nm = d.names || {};
  if (tab === 'onhand') box.append(fb, k(anKpi(t('k_pieces'), fmt(T.pieces), fmt(T.upcs) + ' ' + t('k_upcs')), anKpi(t('k_value'), fmt(T.value)), anKpi(t('k_skus'), fmt(T.skus)), anKpi(t('k_nopl'), T.noPlace === null ? '—' : fmt(T.noPlace), '', T.noPlace > 0)),
    k(anKpi(t('k_low'), fmt(T.low)), anKpi(t('k_neg'), fmt(T.neg), '', T.neg > 0), anKpi(t('k_gap'), fmt(T.gap)), anKpi(t('k_noshop'), fmt(T.noshop))),
    ...sec(t('s_dept'), hbars(d.byDept, 'k', 'pieces', x => x + (nm[x] ? ' ' + nm[x] : ''), t('s_pieces'))), ...sec(t('s_season'), hbars(d.bySeason, 'k', 'pieces', null, t('s_pieces'))), ...sec(t('s_gender'), hbars(d.byGender, 'k', 'pieces', null, t('s_pieces'))), ...sec(t('s_size'), hbars(d.bySize, 'k', 'pieces', null, t('s_pieces'))),
    ...sec(t('s_color'), hbars(d.byColor.slice(0, 15), 'k', 'pieces', null, t('s_pieces'))), ...sec(t('s_price'), hbars(d.bands, 'k', 'pieces', null, t('s_pieces'))),
    ...sec(t('s_top'), anTable(d.top, [r => h('span', null, r.title || r.sku), r => h('b', null, fmt(r.q)), r => h('small', { class: 'ltr' }, r.sku || '')])));
  if (tab === 'shopify') box.append(fb, k(anKpi(t('k_var'), fmt(T.variants)), anKpi(t('k_pieces'), fmt(T.pieces)), anKpi(t('k_zero'), fmt(T.zero)), anKpi(t('k_value'), fmt(T.value))),
    k(anKpi(t('k_low'), fmt(T.low)), anKpi(t('k_nobc'), fmt(T.nobc), '', T.nobc > 0), anKpi(t('k_notoh'), fmt(T.notInOnHand), '', T.notInOnHand > 0), anKpi(t('k_ohnot'), fmt(T.onhandNotShop))),
    ...sec(t('s_type'), hbars(d.byType, 'k', 'pieces', null, t('s_pieces'))), ...sec(t('s_sold') + ' (' + d.days + ')', anTable(d.sold, [r => h('span', null, r.title || r.sku), r => h('b', null, fmt(r.qty)), r => h('small', { class: 'ltr' }, r.sku || '')])),
    ...sec(t('s_oos'), anTable(d.oos, [r => h('span', null, r.title || r.sku), r => h('b', null, fmt(r.qty)), r => h('small', { class: 'ltr' }, r.sku || '')])), ...sec(t('s_tsales'), hbars(d.typeSales, 'k', 'qty', null, t('s_pieces'))),
    ...sec(t('s_list'), anTable(d.list, [r => h('span', null, r.title || r.sku), r => h('b', null, fmt(r.av)), r => h('small', { class: 'ltr' }, r.sku || '')])));
  if (tab === 'shipping') box.append(fb, k(anKpi(t('k_ship'), fmt(T.total)), anKpi(t('k_deliv'), T.deliveryRate === null ? '—' : T.deliveryRate + '%'), anKpi(t('k_ret'), T.returnRate === null ? '—' : T.returnRate + '%', '', T.returnRate > 15), anKpi(t('k_cod'), fmt(T.cod))),
    k(anKpi(t('k_codr'), fmt(T.codReturned)), anKpi(t('k_fees'), fmt(T.fees)), anKpi(t('k_att'), T.attempts), anKpi(t('k_vip'), fmt(T.vip))),
    ...sec(t('s_daily'), d.daily.length ? h('div', { class: 'card' }, barChart(d.daily.map(x => ({ d: x.d, n: x.n })), 'n', t('s_daily'))) : h('div', { class: 'card empty' }, t('none_d'))),
    ...sec(t('s_status'), hbars(d.byStatus, 'k', 'n')), ...sec(t('s_acc'), anTable(d.byAccount, [r => h('span', null, r.k), r => h('b', null, fmt(r.n)), r => h('small', null, fmt(r.signed) + ' ✓ · ' + fmt(r.returned) + ' ↩')])), ...sec(t('s_reason'), hbars(d.reasons, 'k', 'n')),
    ...sec(t('s_att'), hbars(d.attempts, 'k', 'n')), ...sec(t('s_stuck'), anTable(d.stuck, [r => h('span', { class: 'ltr' }, r.waybill), r => h('b', null, r.status), r => h('small', null, r.account + ' · ' + (r.last_scan || ''))])));
}

/* ---- عدّاد استهلاك قاعدة البيانات ---- */
function usageBar(label, used, limit, pct, left) {
  const lvl = pct >= 90 ? 'bad' : pct >= 70 ? 'warn' : 'ok';
  return h('div', { class: 'us-row ' + lvl }, h('div', { class: 'us-h' }, h('b', null, label), h('span', { class: 'ltr' }, fmt(used) + ' / ' + fmt(limit) + '  (' + pct + '%)')),
    h('div', { class: 'hb-t' }, h('i', { style: 'width:' + Math.min(100, pct) + '%' })), h('small', { class: 'muted' }, t('us_left') + ': ' + fmt(left)));
}
function cfgUsage(box) {
  const load = async fresh => {
    box.replaceChildren(h('div', { class: 'card empty' }, h('b', null, '…')));
    try {
      const u = await api('usageMeter', fresh ? { fresh: 1 } : {});
      if (!u.configured) { box.replaceChildren(h('div', { class: 'card' }, h('h4', null, t('us_setup_h')), h('ol', { class: 'us-steps' }, ['us_s1', 'us_s2', 'us_s3', 'us_s4', 'us_s5', 'us_s6'].map(k => h('li', null, t(k)))), h('p', { class: 'muted small' }, t('us_note')))); return; }
      box.replaceChildren(h('div', { class: 'card' }, h('h4', null, t('us_title')),
        usageBar(t('us_reads'), u.read, u.limits.read, u.readPct, u.readLeft), usageBar(t('us_writes'), u.write, u.limits.write, u.writePct, u.writeLeft),
        h('p', { class: 'muted small' }, t('us_reset') + ' ' + u.hours + ' ' + t('us_hours')),
        h('button', { class: 'btn', onclick: () => load(true) }, t('us_refresh'))),
        u.top && u.top.length ? h('div', { class: 'card' }, h('h4', { class: 'sec-h' }, t('us_top')), u.top.map(x => h('div', { class: 'us-q' }, h('code', { class: 'ltr' }, x.query), h('small', { class: 'muted' }, fmt(x.read) + ' ' + t('us_rows') + ' · ' + fmt(x.count) + ' ' + t('us_times'))))) : null);
    } catch (e) { box.replaceChildren(errorBox(e, () => load())); }
  };
  load();
}
/* تنبيه للمدير لو الاستهلاك عدّى 70% (مرة كل نص ساعة على الأكتر) */
(function () {
  let last = 0;
  const check = async () => {
    if (!App.token || !can('config') || Date.now() - last < 1800000) return; last = Date.now();
    try { const u = await api('usageMeter', {}); if (u.configured) { const p = Math.max(u.readPct, u.writePct); if (p >= 70) toast(t('us_warn') + ' ' + p + '%', 'warn', 8000); } } catch (e) {}
  };
  window.addEventListener('hashchange', () => setTimeout(check, 1500)); setTimeout(check, 5000);
})();

/* ---- القاعدة الاحتياطية ---- */
function cfgStandby(box) {
  const load = async () => {
    box.replaceChildren(h('div', { class: 'card empty' }, h('b', null, '…')));
    try {
      const s = await api('standbyStatus', {});
      if (!s.enabled && s.reason === 'no-binding') { box.replaceChildren(h('div', { class: 'card' }, h('p', null, t('sb_none')))); return; }
      const core = (s.tables || []).filter(x => !x.optional), big = (s.tables || []).filter(x => x.optional && /catalog|shopify/.test(x.t));
      const st = !s.enabled ? [t('sb_off'), 'bad'] : s.failover ? [t('sb_live'), 'warn'] : s.coreDone ? [t('sb_ready'), 'ok'] : [t('sb_copying'), 'warn'];
      const act = (label, fn, cls) => h('button', { class: 'btn ' + (cls || ''), onclick: e => busy(e.currentTarget, async () => { const r = await fn(); if (r && r.message) toast(r.message, 'ok', 6000); load(); }) }, label);
      box.replaceChildren(h('div', { class: 'card' }, h('h4', null, t('sb_title')), h('p', null, badge(st[0], st[1])),
        s.failover ? h('p', { class: 'muted small' }, t('sb_since') + ' ' + (s.since || '').replace('T', ' ').slice(0, 16) + ' · ' + t('sb_why') + ': ' + (s.reason || '') + (s.detail ? ' (' + s.detail.slice(0, 80) + ')' : '')) : null,
        h('div', { class: 'us-row ' + (s.coreDone ? 'ok' : 'warn') }, h('div', { class: 'us-h' }, h('b', null, t('sb_core')), h('span', { class: 'ltr' }, core.filter(x => x.done).length + ' / ' + core.length)), h('div', { class: 'hb-t' }, h('i', { style: 'width:' + (core.length ? Math.round(core.filter(x => x.done).length * 100 / core.length) : 0) + '%' }))),
        big.length ? h('div', { class: 'us-row ' + (big.every(x => x.done) ? 'ok' : 'warn') }, h('div', { class: 'us-h' }, h('b', null, t('sb_big')), h('span', { class: 'ltr' }, big.map(x => fmt(x.rows)).join(' + ') + ' ' + t('sb_rows'))), h('div', { class: 'hb-t' }, h('i', { style: 'width:' + (big.every(x => x.done) ? 100 : 40) + '%' }))) : null,
        s.wait ? h('p', { class: 'muted small' }, t('sb_wait')) : null,
        h('p', { class: 'muted small' }, t('sb_journal') + ': ' + fmt(s.journal)),
        s.drift ? h('p', { class: 'badge bad' }, t('sb_drift')) : null,
        s.mirrorErr ? h('p', { class: 'muted small ltr' }, t('sb_err') + ': ' + s.mirrorErr) : null,
        s.seedErr ? h('p', { class: 'muted small ltr' }, 'خطأ في النسخ: ' + s.seedErr) : null,
        !s.enabled && (s.reason || s.error) ? h('p', { class: 'muted small ltr' }, 'السبب: ' + (s.reason || '') + ' ' + (s.error || '')) : null),
        h('div', { class: 'card' },
          s.failover ? act(t('sb_back'), () => api('standbyTest', { on: false }), 'primary block') : act(t('sb_test'), async () => { if (!(await confirmBox(t('sb_test_q')))) return null; return api('standbyTest', { on: true }); }, 'block'),
          h('p', { class: 'muted small' }, t('sb_test_hint')),
          h('div', { class: 'row' }, act(t('sb_verify'), () => api('standbyVerify', {}, { timeout: 120000 })), act(t('sb_reseed'), async () => { if (!(await confirmBox(t('sb_reseed_q')))) return null; return api('standbyReseed', {}); }))));
    } catch (e) { box.replaceChildren(errorBox(e, () => load())); }
  };
  load();
}
