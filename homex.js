/* ===== الرئيسية: شارتس تفاعلية (يوم/مستخدم) + ربط الهوفر + ضغط ينقلك للشاشة ===== */
(function () {
  const add = o => { for (const k in o) I18N.ar[k] = o[k]; };
  add({ hx_hint: 'اضغط على يوم في الرسم أو على موظف وباقي الصفحة تتفلتر معاه.', hx_day: 'اليوم', hx_user: 'الموظف', hx_staff_c: 'قطع الفريق', hx_open: 'افتح الشاشة' });
  const K = window.SAKIT, V = Viz, C = V.C, nf = V.nf;
  const HF = { f: {}, subs: new Set(), toggle(k, v) { const n = Object.assign({}, this.f); if (n[k] === String(v)) delete n[k]; else n[k] = String(v); this.f = n; this.subs.forEach(x => x()); }, drop(k) { const n = Object.assign({}, this.f); delete n[k]; this.f = n; this.subs.forEach(x => x()); }, clear() { this.f = {}; this.subs.forEach(x => x()); } };
  const lbl = { day: 'اليوم', user: 'الموظف' };

  Routes.home.view = function (main) {
    const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10), todayS = iso(new Date());
    let R = store.get('dash:range', null); if (!R || (!R.days && !(R.from && R.to))) R = { days: 7 }; if (R.days && [7, 14, 30].indexOf(R.days) < 0) R = { days: 7 };
    const args = () => { if (R.days) return { days: R.days }; const n = Math.round((new Date(todayS) - new Date(R.from)) / 864e5) + 1; return { days: Math.min(Math.max(n, 1), 1000), from: R.from, to: R.to }; };
    const head = h('div', { class: 'dash-h' }), kpis = h('div'), body = h('div', { class: 'dh-grid sa-g' }), shBox = h('div', { class: 'muted small sh-line' }), chips = h('div', { class: 'fbar-c', role: 'group' }), fb = h('div', { class: 'sa-fb idle' });
    HF.f = {}; V.reset();
    const paintFb = () => { const ks = Object.keys(HF.f); if (!ks.length) { fb.className = 'sa-fb idle'; fb.replaceChildren(icon('chart', 14), h('span', null, t('hx_hint'))); return; } fb.className = 'sa-fb'; fb.replaceChildren(h('b', null, t('dx_on')), ...ks.map(k => h('button', { type: 'button', class: 'sa-chip', title: t('dx_rm'), onclick: () => HF.drop(k) }, h('small', null, lbl[k]), h('span', null, HF.f[k]), h('i', { 'aria-hidden': 'true' }, '×'))), h('button', { type: 'button', class: 'btn small', onclick: () => HF.clear() }, t('dx_clear'))); };
    async function refreshAll(e) { await busy(e.currentTarget, async () => { const steps = [['hm_s1', 'shopifyRefresh', 290000], ['hm_s2', 'pickingRefresh', 290000], ['hm_s3', 'refreshStock', 120000]], notes = []; for (const [k, act, to] of steps) { shBox.textContent = t('hm_all_steps', { s: t(k) }); try { const r = await api(act, {}, { timeout: to }); if (r.partial) notes.push(r.message); } catch (err) { notes.push(t(k) + ': ' + err.message); } } shBox.textContent = ''; toast(notes.length ? notes.join(' | ') : t('hm_all_ok'), notes.length ? 'warn' : 'ok', 9000); load(true); }); }
    const setR = r => { R = r; store.set('dash:range', R); HF.f = {}; load(true); };
    const paintChips = () => { const fIn = h('input', { type: 'date', class: 'inp dh-date', max: todayS, value: R.from || '' }), tIn = h('input', { type: 'date', class: 'inp dh-date', max: todayS, value: R.to || '' });
      const apply = () => { const f = fIn.value, to = tIn.value; if (!f || !to || f > to || (new Date(to) - new Date(f)) / 864e5 > 1000) return toast(t('dh_range_bad'), 'warn', 5000); setR({ from: f, to }); };
      chips.replaceChildren(...[[7, 'dh_r7'], [14, 'dh_r14'], [30, 'dh_r30']].map(x => h('button', { type: 'button', class: 'pill' + (R.days === x[0] ? ' on' : ''), 'aria-pressed': String(R.days === x[0]), onclick: () => setR({ days: x[0] }) }, t(x[1]))), h('span', { class: 'dh-rng' + (R.from ? ' on' : '') }, h('label', null, t('dh_from'), fIn), h('label', null, t('dh_to'), tIn), h('button', { type: 'button', class: 'pill', onclick: apply }, t('dh_apply')))); };
    main.append(head, kpis, fb, body, shBox);
    const q = (perm, act, a) => can(perm) ? api(act, a).catch(() => null) : Promise.resolve(null);
    let seq = 0, base = null;
    async function load(full) {
      const my = ++seq; paintChips(); paintFb();
      if (full || !base) {
        if (!body.childNodes.length) body.replaceChildren(K.skeleton());
        const [m, an, cs, ro] = await Promise.all([api('home').catch(e => ({ _err: e })), q('dashboard', 'analytics', args()), q('courier', 'courierSummary', args()), q('compare', 'reorderList', {})]);
        if (my !== seq || !document.body.contains(body)) return;
        const cached = store.get('cache:home', null), hm = m && !m._err ? m : cached; if (m && !m._err) store.set('cache:home', m);
        if (!hm) return body.replaceChildren(errorBox(m && m._err, () => load(true)));
        base = { m: hm, an, cs, ro };
      }
      const a = args(), pa = Object.assign({}, a, { f: HF.f }); if (HF.f.day) { pa.from = HF.f.day; pa.to = HF.f.day; }
      const pf = await q('performance', 'performance', pa);
      if (my !== seq || !document.body.contains(body)) return;
      draw(base.m, base.an, base.cs, base.ro, pf);
    }
    function draw(m, an, cs, ro, pf) {
      const f = HF.f, dt = new Date().toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
      head.replaceChildren(h('div', null, h('h2', null, t('dh_hello') + ' ' + App.user.name), h('small', { class: 'muted' }, dt + (m.updated ? ' · ' + t('dh_upd') + ' ' + m.updated : ''))), h('div', { class: 'dash-h-r' }, chips, can('sync') ? h('button', { class: 'btn small', onclick: refreshAll }, icon('refresh', 16), ' ', t('hm_all_btn')) : null));
      paintFb();
      const go = (perm, href) => can(perm) ? () => { location.hash = href; } : null, link = (perm, href) => can(perm) ? href : null;
      const rowsD = an && an.daily ? (() => { const pk = new Map((an.picking || []).map(r => [r.d, r.pieces || 0])); return an.daily.map(r => ({ d: r.d, orders: r.orders - (r.cancelled || 0), sales: r.sales || 0, pieces: pk.get(r.d) || 0 })); })() : [];
      const day = f.day ? rowsD.find(r => r.d === f.day) : null, tot = an && an.totals;
      const tiles = [K.tile({ label: t('dh_k_ready'), value: m.readyOrders, sub: t('dh_k_ready_s', { n: nf(m.orders) }), onClick: go('picking', '#/picking') }), K.tile({ label: t('dh_k_short'), value: m.shortOrders, tone: m.shortOrders ? 'bad' : '', sub: t('dh_k_short_s'), onClick: go('picking', '#/picking') }), K.tile({ label: t('dh_k_stock'), value: m.erp, sub: t('dh_k_stock_s', { n: nf(m.erpItems) }), onClick: go('lookup', '#/lookup') })];
      if (tot) tiles.push(K.tile({ label: t('dh_k_sales') + (day ? ' · ' + day.d.slice(5) : ''), value: day ? day.sales : tot.sales, sub: t('egp') + ' · ' + t('dh_k_sales_s', { n: nf(day ? day.orders : tot.orders - (tot.cancelled || 0)) }), on: !!day }));
      kpis.replaceChildren(K.kpiRow(tiles));
      const out = [];
      if (rowsD.length) out.push(K.card(t('dh_trend'), V.line({ rows: rowsD, x: 'd', label: t('dh_trend'), series: [{ key: 'orders', label: t('dh_s_orders'), color: C.pet }, { key: 'pieces', label: t('dh_s_picked'), color: C.amb, dash: true }], onPick: r => HF.toggle('day', r.d) }), 'wide'));
      if (cs && cs.total) { const st = cs.status || {}, ok = st.Signed || 0, ret = (st.Returned || 0) + (st.Returning || 0), way = Math.max(cs.total - ok - ret, 0);
        out.push(K.card(t('dh_ship'), V.donut({ parts: [{ l: t('dh_sg_ok'), n: ok, c: C.pet }, { l: t('dh_sg_way'), n: way, c: C.amb }, { l: t('dh_sg_ret'), n: ret, c: C.red }], unit: t('dh_ship_n'), label: t('dh_ship'), onPick: () => { if (can('courier')) location.hash = '#/courier'; } }), '')); }
      if (m.orders) out.push(K.card(t('dh_pipe'), [V.donut({ parts: [{ l: t('dh_p_ready'), n: m.readyOrders, c: C.pet }, { l: t('dh_p_short'), n: m.shortOrders, c: C.red }], unit: t('dh_k_ready_s', { n: '' }).trim() || '', label: t('dh_pipe'), onPick: () => { if (can('picking')) location.hash = '#/picking'; } }), m.held ? h('p', { class: 'muted small' }, t('dh_p_held') + ': ' + nf(m.held)) : null], ''));
      const us = pf && pf.hasData ? (pf.users || []).slice().sort((a, b) => b.pieces - a.pieces) : [];
      if (pf) out.push(K.card(t('dh_staff'), us.length ? V.hbars({ rows: us.slice(0, 8).map(u => ({ k: u.user, pieces: u.pieces, orders: u.orders, pph: u.piecesPerHour })), label: 'k', value: 'pieces', vlabel: t('hx_staff_c'), sel: f.user || null, onPick: r => HF.toggle('user', r.k), extra: r => [h('div', null, t('dh_c_ord') + ' ' + nf(r.orders)), h('div', null, t('dh_c_ph') + ' ' + (r.pph ? nf(r.pph) : '—'))] }) : h('div', { class: 'muted small dh-empty' }, t('dh_nodata')), 'wide'));
      if (ro && ro.rows) out.push(K.card(t('dh_reorder'), ro.rows.length ? V.table({ name: 'home-reorder', rows: ro.rows.slice(0, 8).map(r => ({ k: r.sku, t: r.t || r.sku, avail: r.avail, cover: r.cover })), rowKey: 'k', search: false, pageSize: 8, unit: t('dh_c_item'), cols: [{ k: 't', label: t('dh_c_item') }, { k: 'avail', label: t('dh_c_avail'), num: 1, f: nf }, { k: 'cover', label: t('dh_c_cover'), num: 1, f: v => nf(v) + ' ' + t('dh_day') }] }) : h('div', { class: 'muted small dh-empty' }, t('dh_none')), ''));
      const al = [[m.shortOrders, 'dh_a_short', link('picking', '#/picking'), 'bad'], [m.held, 'dh_a_held', link('picking', '#/picking/held'), 'warn'], [m.openExc, 'dh_a_exc', link('exceptions', '#/exceptions'), 'warn'], [m.putawayPieces, 'dh_a_put', link('putaway', '#/returns/putaway'), 'warn'], [m.noLoc, 'dh_a_noloc', link('compare', '#/compare'), 'warn'], [m.gapES, 'dh_a_gap', link('compare', '#/compare'), 'warn']].filter(x => x[0]);
      out.push(K.card(t('dh_att'), al.length ? h('ul', { class: 'dh-al' }, al.map(x => h('li', null, h(x[2] ? 'a' : 'span', { href: x[2] || null }, h('i', { class: 'sw ' + x[3] }), h('span', null, t(x[1])), h('b', null, nf(x[0])))))) : h('div', { class: 'muted small dh-empty' }, t('dh_all_clear')), ''));
      V.reset(); body.replaceChildren(...out);
    }
    const onF = () => load(false); HF.subs.add(onF); load(true);
    return () => { seq++; HF.subs.delete(onF); V.reset(); };
  };
})();
