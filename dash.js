/* ===== v14: رئيسية داشبورد — شارتس مختلفة من بيانات حقيقية (SVG بدون مكتبات) ===== */
(function () {
  const add = (L, o) => { for (const k in o) I18N[L][k] = o[k]; };
  add('ar', { dh_hello: 'أهلاً', dh_upd: 'آخر تحديث', dh_r7: '7 أيام', dh_r14: '14 يوم', dh_r30: '30 يوم', dh_from: 'من', dh_to: 'إلى', dh_apply: 'تطبيق', dh_range_bad: 'اختار تاريخ بداية قبل النهاية ', dh_custom: 'فترة مخصصة', dh_k_ready: 'أوردر جاهز للتحضير', dh_k_ready_s: 'من {n} أوردر مفتوح', dh_k_short: 'أوردر ناقص', dh_k_short_s: 'محتاج توريد أو بديل',
    dh_k_stock: 'المخزون الفعلي', dh_k_stock_s: '{n} صنف', dh_k_sales: 'مبيعات الفترة', dh_k_sales_s: '{n} أوردر', dh_trend: 'الأوردرات والتحضير', dh_s_orders: 'أوردرات جديدة', dh_s_picked: 'قطع اتحضّرت', dh_ship: 'حالة الشحنات', dh_ship_n: 'شحنة', dh_sg_ok: 'اتسلمت', dh_sg_way: 'في الطريق', dh_sg_ret: 'مرتجعة',
    dh_pipe: 'الأوردرات المفتوحة', dh_p_ready: 'جاهز للتحضير', dh_p_short: 'ناقص', dh_p_held: 'موقوف حاليًا', dh_reorder: 'أصناف هتخلص قريب', dh_c_item: 'الصنف', dh_c_avail: 'المتاح', dh_c_cover: 'بيكفي', dh_day: 'يوم', dh_staff: 'أداء الفريق', dh_c_user: 'الموظف', dh_c_ord: 'أوردر', dh_c_pcs: 'قطعة', dh_c_ph: 'قطعة/ساعة',
    dh_att: 'محتاج انتباه', dh_a_short: 'أوردرات ناقصة', dh_a_noloc: 'أصناف بدون مكان', dh_a_exc: 'استثناءات مفتوحة', dh_a_put: 'مرتجعات محتاجة توزيع', dh_a_held: 'أوردرات موقوفة', dh_a_gap: 'أصناف فيها فرق', dh_none: 'مفيش حاجة دلوقتي', dh_nodata: 'مفيش بيانات للفترة دي', dh_all_clear: 'تمام — مفيش حاجة معلّقة' });
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (tag, attrs, ...kids) => { const e = document.createElementNS(NS, tag); for (const k in (attrs || {})) { const v = attrs[k]; if (v === null || v === undefined) continue; if (typeof v === 'string' && v.startsWith('var(')) e.style.setProperty(k, v); else if (k === 'style' && typeof v === 'string') e.style.cssText += ';' + v; else e.setAttribute(k, v); } kids.flat().forEach(c => c && e.append(c)); return e; };
  const C = { pet: 'var(--v-pet)', pet2: 'var(--v-pet2)', amb: 'var(--v-amb)', red: 'var(--v-red)', mist: 'var(--v-mist)', grid: 'var(--v-grid)', mut: 'var(--v-mut)' };
  const sub = (k, n) => t(k, { n: fmt(n) });

  function lineChart(rows) {
    const W = 640, H = 240, L = 34, R = 14, T = 16, B = 30, pw = W - L - R, ph = H - T - B;
    const a = rows.map(r => r.orders), b = rows.map(r => r.pieces), mx = Math.max.apply(null, a.concat(b, [1])), top = Math.ceil(mx / 4 / (mx > 40 ? 10 : 1)) * 4 * (mx > 40 ? 10 : 1) || 4;
    const x = i => L + (rows.length < 2 ? pw / 2 : i * pw / (rows.length - 1)), y = v => T + ph - v / top * ph;
    const path = arr => arr.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join('');
    const g = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'dh-svg', role: 'img', 'aria-label': t('dh_trend') });
    for (let i = 0; i <= 4; i++) { const v = top / 4 * i, yy = y(v); g.append(sv('line', { x1: L, x2: W - R, y1: yy, y2: yy, stroke: C.grid, 'stroke-width': 1 })); const tx = sv('text', { x: L - 8, y: yy + 4, 'text-anchor': 'end', 'font-size': 11, fill: C.mut }); tx.textContent = fmt(Math.round(v)); g.append(tx); }
    const step = Math.max(1, Math.ceil(rows.length / 7));
    rows.forEach((r, i) => { if (i % step && i !== rows.length - 1) return; const tx = sv('text', { x: x(i), y: H - 8, 'text-anchor': 'middle', 'font-size': 11, fill: C.mut }); tx.textContent = r.d.slice(5).replace('-', '/'); g.append(tx); });
    g.append(sv('path', { d: path(b), fill: 'none', stroke: C.amb, 'stroke-width': 2, 'stroke-dasharray': '2 5', 'stroke-linecap': 'round' }), sv('path', { d: path(a), fill: 'none', stroke: C.pet, 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
    const lx = rows.length - 1; g.append(sv('circle', { cx: x(lx), cy: y(a[lx]), r: 4.5, fill: C.pet, stroke: 'var(--v-ring)', 'stroke-width': 2 }), sv('circle', { cx: x(lx), cy: y(b[lx]), r: 4.5, fill: C.amb, stroke: 'var(--v-ring)', 'stroke-width': 2 }));
    const cross = sv('line', { y1: T, y2: T + ph, stroke: C.mut, 'stroke-width': 1, opacity: 0 }), d1 = sv('circle', { r: 4.5, fill: C.pet, stroke: 'var(--v-ring)', 'stroke-width': 2, opacity: 0 }), d2 = sv('circle', { r: 4.5, fill: C.amb, stroke: 'var(--v-ring)', 'stroke-width': 2, opacity: 0 });
    g.append(cross, d1, d2);
    const tip = h('div', { class: 'dh-tip', hidden: true }), wrap = h('div', { class: 'dh-chart' }, g, tip);
    const move = ev => { const r = g.getBoundingClientRect(), px = (ev.clientX - r.left) / r.width * W; let i = Math.round((px - L) / (pw / Math.max(rows.length - 1, 1))); i = Math.max(0, Math.min(rows.length - 1, i));
      cross.setAttribute('x1', x(i)); cross.setAttribute('x2', x(i)); cross.setAttribute('opacity', 1); d1.setAttribute('cx', x(i)); d1.setAttribute('cy', y(a[i])); d1.setAttribute('opacity', 1); d2.setAttribute('cx', x(i)); d2.setAttribute('cy', y(b[i])); d2.setAttribute('opacity', 1);
      tip.hidden = false; tip.replaceChildren(h('b', null, rows[i].d), h('div', null, h('i', { class: 'sw', style: { background: C.pet } }), t('dh_s_orders') + ': ' + fmt(a[i])), h('div', null, h('i', { class: 'sw', style: { background: C.amb } }), t('dh_s_picked') + ': ' + fmt(b[i])));
      tip.style.insetInlineStart = Math.min(Math.max(x(i) / W * 100, 18), 82) + '%'; };
    g.addEventListener('pointermove', move); g.addEventListener('pointerleave', () => { tip.hidden = true;[cross, d1, d2].forEach(e => e.setAttribute('opacity', 0)); });
    return wrap;
  }

  function donut(parts, total) {
    const S = 190, r = 70, c = 2 * Math.PI * r, g = sv('svg', { viewBox: `0 0 ${S} ${S}`, class: 'dh-donut', role: 'img', 'aria-label': t('dh_ship') });
    g.append(sv('circle', { cx: S / 2, cy: S / 2, r, fill: 'none', stroke: 'var(--v-track)', 'stroke-width': 26 }));
    let off = 0; parts.forEach(p => { if (!p.n) return; const len = p.n / total * c, gap = parts.filter(q => q.n).length > 1 ? 3 : 0;
      g.append(sv('circle', { cx: S / 2, cy: S / 2, r, fill: 'none', stroke: p.c, 'stroke-width': 26, 'stroke-dasharray': `${Math.max(len - gap, 0.5)} ${c}`, 'stroke-dashoffset': -off, transform: `rotate(-90 ${S / 2} ${S / 2})` })); off += len; });
    const n1 = sv('text', { x: S / 2, y: S / 2 + 6, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 600, fill: 'var(--v-ink)' }); n1.textContent = fmt(total);
    const n2 = sv('text', { x: S / 2, y: S / 2 + 26, 'text-anchor': 'middle', 'font-size': 12, fill: C.mut }); n2.textContent = t('dh_ship_n'); g.append(n1, n2); return g;
  }

  function stacked(parts) {
    const tot = parts.reduce((s, p) => s + p.n, 0) || 1;
    return h('div', null, h('div', { class: 'dh-stack', role: 'img', 'aria-label': t('dh_pipe') }, parts.filter(p => p.n).map(p => h('div', { class: 'dh-seg', style: { flexGrow: p.n, background: p.c, color: p.ink || '#fff' } }, fmt(p.n)))),
      h('div', { class: 'dh-legend' }, parts.map(p => h('span', null, h('i', { class: 'sw', style: { background: p.c } }), p.l + ' · ' + Math.round(p.n / tot * 100) + '%'))));
  }

  const card = (title, body, cls) => h('section', { class: 'dh-card ' + (cls || '') }, h('div', { class: 'dh-ch' }, h('b', null, title)), body);
  const empty = k => h('div', { class: 'muted small dh-empty' }, t(k || 'dh_nodata'));

  Routes.home.view = function (main) {
    const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10), todayS = iso(new Date());
    let R = store.get('dash:range', null); if (!R || (!R.days && !(R.from && R.to))) R = { days: 7 };
    if (R.days && [7, 14, 30].indexOf(R.days) < 0) R = { days: 7 };
    const args = () => { if (R.days) return { days: R.days }; const n = Math.round((new Date(todayS) - new Date(R.from)) / 864e5) + 1; return { days: Math.min(Math.max(n, 1), 1000), from: R.from, to: R.to }; };
    const head = h('div', { class: 'dash-h' }), kpis = h('div'), body = h('div', { class: 'dh-grid' }), shBox = h('div', { class: 'muted small sh-line' });
    const chips = h('div', { class: 'fbar-c', role: 'group' });
    async function refreshAll(e) {
      await busy(e.currentTarget, async () => {
        const steps = [['hm_s1', 'shopifyRefresh', 290000], ['hm_s2', 'pickingRefresh', 290000], ['hm_s3', 'refreshStock', 120000]], notes = [];
        for (const [k, act, to] of steps) { shBox.textContent = t('hm_all_steps', { s: t(k) }); try { const r = await api(act, {}, { timeout: to }); if (r.partial) notes.push(r.message); } catch (err) { notes.push(t(k) + ': ' + err.message); } }
        shBox.textContent = ''; toast(notes.length ? notes.join(' | ') : t('hm_all_ok'), notes.length ? 'warn' : 'ok', 9000); load();
      });
    }
    const setR = r => { R = r; store.set('dash:range', R); load(); };
    const paintChips = () => {
      const fIn = h('input', { type: 'date', class: 'inp dh-date', max: todayS, value: R.from || '', 'aria-label': t('dh_from') }), tIn = h('input', { type: 'date', class: 'inp dh-date', max: todayS, value: R.to || '', 'aria-label': t('dh_to') });
      const apply = () => { const f = fIn.value, to = tIn.value; if (!f || !to || f > to || (new Date(to) - new Date(f)) / 864e5 > 1000) return toast(t('dh_range_bad'), 'warn', 5000); setR({ from: f, to }); };
      chips.replaceChildren(...[[7, 'dh_r7'], [14, 'dh_r14'], [30, 'dh_r30']].map(x => h('button', { type: 'button', class: 'pill' + (R.days === x[0] ? ' on' : ''), 'aria-pressed': String(R.days === x[0]), onclick: () => setR({ days: x[0] }) }, t(x[1]))),
        h('span', { class: 'dh-rng' + (R.from ? ' on' : ''), role: 'group', 'aria-label': t('dh_custom') }, h('label', null, t('dh_from'), fIn), h('label', null, t('dh_to'), tIn), h('button', { type: 'button', class: 'pill', onclick: apply }, t('dh_apply'))));
    };
    main.append(head, kpis, body, shBox);
    const q = (perm, act, args) => can(perm) ? api(act, args).catch(() => null) : Promise.resolve(null);
    let seq = 0;
    async function load() {
      const my = ++seq; paintChips();
      const cached = store.get('cache:home', null);
      if (!body.childNodes.length) body.replaceChildren(spinner());
      const [m, an, cs, ro, pf] = await Promise.all([api('home').catch(e => ({ _err: e })), q('dashboard', 'analytics', args()), q('courier', 'courierSummary', args()), q('compare', 'reorderList', {}), q('performance', 'performance', R.days ? { days: R.days } : { from: R.from, to: R.to })]);
      if (my !== seq || !document.body.contains(body)) return;
      const hm = m && !m._err ? m : cached; if (m && !m._err) store.set('cache:home', m);
      if (!hm) return body.replaceChildren(errorBox(m && m._err, load));
      draw(hm, an, cs, ro, pf);
    }
    function draw(m, an, cs, ro, pf) {
      const dt = new Date().toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
      head.replaceChildren(h('div', null, h('h2', null, t('dh_hello') + ' ' + App.user.name), h('small', { class: 'muted' }, dt + (m.updated ? ' · ' + t('dh_upd') + ' ' + m.updated : ''))),
        h('div', { class: 'dash-h-r' }, chips, can('sync') ? h('button', { class: 'btn small', onclick: refreshAll }, icon('refresh', 16), ' ', t('hm_all_btn')) : null));
      const go = (perm, href) => can(perm) ? href : null, tile = (label, val, s, href, tone) => h(href ? 'a' : 'div', { class: 'dh-k ' + (tone || ''), href: href || null }, h('span', { class: 'dh-kl' }, label), h('b', { class: 'dh-kv' }, val), s ? h('small', null, s) : null);
      const tot = an && an.totals;
      kpis.replaceChildren(h('div', { class: 'dh-kpis' }, tile(t('dh_k_ready'), fmt(m.readyOrders), sub('dh_k_ready_s', m.orders), go('picking', '#/picking')), tile(t('dh_k_short'), fmt(m.shortOrders), t('dh_k_short_s'), go('picking', '#/picking'), m.shortOrders ? 'bad' : ''),
        tile(t('dh_k_stock'), fmt(m.erp), sub('dh_k_stock_s', m.erpItems), go('lookup', '#/lookup')), tot ? tile(t('dh_k_sales'), fmt(tot.sales), t('egp') + ' · ' + sub('dh_k_sales_s', tot.orders - (tot.cancelled || 0)), go('dashboard', '#/analytics')) : tile('Shopify', fmt(m.shopify), sub('dh_k_stock_s', m.shopifyMatched ? m.shopifyVariants : 0), go('compare', '#/compare'))));
      const out = [];
      /* خط: أوردرات جديدة مقابل قطع اتحضّرت */
      if (an && an.daily) { const pk = new Map((an.picking || []).map(r => [r.d, r.pieces || 0])), rows = an.daily.map(r => ({ d: r.d, orders: r.orders - (r.cancelled || 0), pieces: pk.get(r.d) || 0 }));
        out.push(card(t('dh_trend'), rows.length ? [h('div', { class: 'dh-legend top' }, h('span', null, h('i', { class: 'sw', style: { background: C.pet } }), t('dh_s_orders')), h('span', null, h('i', { class: 'sw dot', style: { background: C.amb } }), t('dh_s_picked'))), lineChart(rows)] : empty(), 'wide')); }
      /* دونات: حالة الشحنات */
      if (cs && cs.total) { const st = cs.status || {}, ok = st.Signed || 0, ret = (st.Returned || 0) + (st.Returning || 0), way = Math.max(cs.total - ok - ret, 0);
        const parts = [{ l: t('dh_sg_ok'), n: ok, c: C.pet }, { l: t('dh_sg_way'), n: way, c: C.amb }, { l: t('dh_sg_ret'), n: ret, c: C.red }];
        out.push(card(t('dh_ship'), h('div', { class: 'dh-dn' }, donut(parts, cs.total), h('ul', { class: 'dh-dl' }, parts.map(p => h('li', null, h('i', { class: 'sw', style: { background: p.c } }), h('span', null, p.l), h('b', null, fmt(p.n)))))), '')); }
      /* بار مقسوم: الأوردرات المفتوحة */
      if (m.orders) out.push(card(t('dh_pipe'), [stacked([{ l: t('dh_p_ready'), n: m.readyOrders, c: C.pet }, { l: t('dh_p_short'), n: m.shortOrders, c: C.red }]), m.held ? h('p', { class: 'muted small' }, t('dh_p_held') + ': ' + fmt(m.held)) : null], 'full'));
      /* جدول: أصناف هتخلص */
      if (ro && ro.rows) out.push(card(t('dh_reorder'), ro.rows.length ? h('table', { class: 'dh-t' }, h('thead', null, h('tr', null, [t('dh_c_item'), t('dh_c_avail'), t('dh_c_cover')].map(x => h('th', null, x)))),
        h('tbody', null, ro.rows.slice(0, 5).map(r => h('tr', null, h('td', null, r.t || r.sku), h('td', { class: 'num' }, fmt(r.avail)), h('td', { class: 'num' + (r.cover <= 2 ? ' bad' : '') }, fmt(r.cover) + ' ' + t('dh_day')))))) : empty('dh_none'), ''));
      /* جدول: الفريق */
      const us = pf && pf.hasData ? (pf.users || []).slice().sort((a, b) => b.pieces - a.pieces).slice(0, 5) : [];
      if (pf) out.push(card(t('dh_staff'), us.length ? h('table', { class: 'dh-t' }, h('thead', null, h('tr', null, [t('dh_c_user'), t('dh_c_ord'), t('dh_c_pcs'), t('dh_c_ph')].map(x => h('th', null, x)))),
        h('tbody', null, us.map(u => h('tr', null, h('td', null, u.user), h('td', { class: 'num' }, fmt(u.orders)), h('td', { class: 'num' }, fmt(u.pieces)), h('td', { class: 'num' }, u.piecesPerHour ? fmt(u.piecesPerHour) : '—'))))) : empty(), ''));
      /* تنبيهات */
      const al = [[m.shortOrders, 'dh_a_short', go('picking', '#/picking'), 'bad'], [m.held, 'dh_a_held', go('picking', '#/picking/held'), 'warn'], [m.openExc, 'dh_a_exc', go('exceptions', '#/exceptions'), 'warn'], [m.putawayPieces, 'dh_a_put', go('putaway', '#/returns/putaway'), 'warn'], [m.noLoc, 'dh_a_noloc', go('compare', '#/compare'), 'warn'], [m.gapES, 'dh_a_gap', go('compare', '#/compare'), 'warn']].filter(x => x[0]);
      out.push(card(t('dh_att'), al.length ? h('ul', { class: 'dh-al' }, al.map(x => h('li', null, h(x[2] ? 'a' : 'span', { href: x[2] || null }, h('i', { class: 'sw ' + x[3] }), h('span', null, t(x[1])), h('b', null, fmt(x[0])))))) : empty('dh_all_clear'), ''));
      body.replaceChildren(...out);
    }
    load(); return () => { seq++; };
  };
})();
