/* ===== الأداء والاستثناءات: شارتس تفاعلية، كل ضغطة بتفلتر الصفحة كلها ===== */
(function () {
  const add = o => { for (const k in o) I18N.ar[k] = o[k]; };
  add({ dx_hint: 'اضغط على أي عنصر في الرسوم (مستخدم، يوم، ساعة، نوع…) وكل أرقام الصفحة تتفلتر.', dx_clear: 'مسح الكل', dx_on: 'فلاتر شغّالة:', dx_rm: 'شيل الفلتر',
    ex_title: 'الاستثناءات', ex_k_total: 'الإجمالي', ex_k_open: 'مفتوحة', ex_k_closed: 'اتقفلت', ex_k_diff: 'إجمالي الفرق (قطع)', ex_by_type: 'حسب النوع', ex_by_status: 'حسب الحالة', ex_by_day: 'يوم بيوم', ex_by_who: 'المسؤول', ex_list: 'القايمة', ex_unassigned: 'من غير مسؤول',
    px_title: 'الأداء والسرعة', px_k_orders: 'أوردرات', px_k_pcs: 'قطع', px_k_avg: 'متوسط الأوردر', px_k_med: 'الوسيط', px_day: 'القطع يوم بيوم', px_hour: 'القطع حسب الساعة', px_users: 'إنتاجية الفريق', px_tbl: 'تفاصيل الفريق', px_user: 'المستخدم', px_pph: 'قطعة/ساعة', px_act: 'دقايق نشاط', px_lines: 'أسطر', px_nodata: 'مفيش بيانات تحضير في الفترة دي' });
  const K = window.SAKIT, V = Viz, C = V.C, nf = V.nf;

  function mkFilt(labels, fmtv) {
    const F = { f: {}, subs: new Set(), on() { return Object.keys(this.f).length > 0; },
      toggle(k, v) { if (v === undefined || v === null || v === '') return; const n = Object.assign({}, this.f); if (n[k] === String(v)) delete n[k]; else n[k] = String(v); this.f = n; this.subs.forEach(x => x()); },
      drop(k) { const n = Object.assign({}, this.f); delete n[k]; this.f = n; this.subs.forEach(x => x()); }, clear() { if (!this.on()) return; this.f = {}; this.subs.forEach(x => x()); } };
    F.bar = () => {
      const wrap = h('div', { class: 'sa-fb', role: 'region', 'aria-label': 'الفلاتر' });
      const paint = () => { const ks = Object.keys(F.f);
        if (!ks.length) { wrap.className = 'sa-fb idle'; wrap.replaceChildren(icon('chart', 14), h('span', null, t('dx_hint'))); return; }
        wrap.className = 'sa-fb';
        wrap.replaceChildren(h('b', null, t('dx_on')), ...ks.map(k => h('button', { type: 'button', class: 'sa-chip', title: t('dx_rm'), onclick: () => F.drop(k) }, h('small', null, labels[k] || k), h('span', null, fmtv ? fmtv(k, F.f[k]) : F.f[k]), h('i', { 'aria-hidden': 'true' }, '×'))), h('button', { type: 'button', class: 'btn small', onclick: () => F.clear() }, t('dx_clear'))); };
      paint(); F.subs.add(paint); wrap._off = () => F.subs.delete(paint); return wrap;
    };
    return F;
  }
  const fmtDur = sec => sec === null || sec === undefined ? '—' : sec < 60 ? sec + ' ' + t('u_sec') : Math.floor(sec / 60) + ' ' + t('u_min') + (sec % 60 ? ' ' + (sec % 60) + ' ' + t('u_sec') : '');

  /* ---------------- الأداء ---------------- */
  const PF = mkFilt({ user: 'المستخدم', day: 'اليوم', hour: 'الساعة' }, (k, v) => k === 'hour' ? v + ':00' : v);
  Routes.performance = { icon: 'chart', label: 'performance', perm: 'performance', view(main) {
    V.reset(); const Range = K.Range, bar = K.rangeBar(), fbar = PF.bar(), box = h('div', { class: 'sa-box' }); PF.f = {};
    main.append(h('div', { class: 'dash-h' }, h('div', null, h('h2', null, t('px_title'))), h('div', { class: 'dash-h-r' }, bar)), fbar, box);
    let seq = 0;
    async function load(force) {
      const my = ++seq, r = Range.resolve(); V.reset(); if (!box.childNodes.length || force) box.replaceChildren(K.skeleton());
      let d; try { const n = Math.min(90, Math.max(1, Math.round((Date.parse(r.to) - Date.parse(r.from)) / 864e5) + 1)); d = await api('performance', { days: n, from: r.from, to: r.to, f: PF.f }); } catch (e) { if (my === seq) box.replaceChildren(errorBox(e, () => load(true))); return; }
      if (my !== seq || !document.body.contains(box)) return;
      if (!d.hasData) return box.replaceChildren(h('div', { class: 'banner warn' }, t('px_nodata')));
      const f = PF.f, tt = d.totals, hrs = d.hours.map(x => ({ lbl: String(x.hour).padStart(2, '0'), hour: x.hour, pieces: x.pieces })), dys = d.days.map(x => ({ d: x.date, pieces: x.pieces, orders: x.orders }));
      const users = d.users.map(u => ({ k: u.user, pieces: u.pieces, orders: u.orders, pph: u.piecesPerHour, avg: u.avgOrderSec, act: u.activeMin, lines: u.lines }));
      const tbl = V.table({ name: 'perf-users', rows: users, rowKey: 'k', sel: f.user || null, search: false, pageSize: 12, unit: t('px_user'), onRow: r => PF.toggle('user', r.k),
        cols: [{ k: 'k', label: t('px_user') }, { k: 'orders', label: t('px_k_orders'), num: 1, f: nf }, { k: 'pieces', label: t('px_k_pcs'), num: 1, f: nf }, { k: 'lines', label: t('px_lines'), num: 1, f: nf }, { k: 'avg', label: t('px_k_avg'), num: 1, f: fmtDur }, { k: 'pph', label: t('px_pph'), num: 1, f: v => v === null || v === undefined ? '—' : nf(v) }, { k: 'act', label: t('px_act'), num: 1, f: nf }] });
      box.replaceChildren(K.kpiRow([K.tile({ label: t('px_k_orders'), value: tt.orders }), K.tile({ label: t('px_k_pcs'), value: tt.pieces }), K.tile({ label: t('px_k_avg'), value: tt.avgOrderSec || 0, fmt: fmtDur }), K.tile({ label: t('px_k_med'), value: tt.medianOrderSec || 0, fmt: fmtDur })]),
        h('div', { class: 'dh-grid sa-g' },
          K.card(t('px_day'), V.bars({ rows: dys, x: 'd', series: [{ key: 'pieces', label: t('px_k_pcs'), color: C.pet }], sel: f.day || null, onPick: r => PF.toggle('day', r.d) }), 'full'),
          K.card(t('px_hour'), V.bars({ rows: hrs, x: 'lbl', series: [{ key: 'pieces', label: t('px_k_pcs'), color: C.pet3 }], sel: f.hour !== undefined ? String(f.hour).padStart(2, '0') : null, onPick: r => PF.toggle('hour', r.hour) }), 'wide'),
          K.card(t('px_users'), V.hbars({ rows: users, label: 'k', value: 'pieces', vlabel: t('px_k_pcs'), sel: f.user || null, onPick: r => PF.toggle('user', r.k), extra: r => [h('div', null, t('px_k_orders') + ' ' + nf(r.orders)), h('div', null, t('px_pph') + ' ' + (r.pph === null || r.pph === undefined ? '—' : nf(r.pph)))] }), ''),
          K.card(t('px_tbl'), tbl, 'full')));
    }
    const onR = () => load(), onF = () => load(); Range.subs.add(onR); PF.subs.add(onF); load(true);
    return () => { seq++; Range.subs.delete(onR); PF.subs.delete(onF); if (fbar._off) fbar._off(); if (bar._off) bar._off(); V.reset(); };
  } };

  /* ---------------- الاستثناءات ---------------- */
  const EF = mkFilt({ type: 'النوع', status: 'الحالة', day: 'اليوم', who: 'المسؤول' });
  Routes.exceptions = { icon: 'alert', label: 'exceptions', perm: 'exceptions', view(main) {
    V.reset(); EF.f = { status: '' }; delete EF.f.status; const fbar = EF.bar(), box = h('div', { class: 'sa-box' }); let data = null;
    main.append(h('div', { class: 'dash-h' }, h('div', null, h('h2', null, t('ex_title')))), fbar, box);
    const tone = s => s === 'Closed' ? 'ok' : s === 'Open' ? 'bad' : 'warn', who = x => x.assigned || t('ex_unassigned');
    async function load() { box.replaceChildren(K.skeleton()); try { data = await api('exceptionsList', { status: 'all', type: '' }); draw(); } catch (e) { box.replaceChildren(errorBox(e, load)); } }
    const keep = (x, skip) => (skip === 'type' || !EF.f.type || x.type === EF.f.type) && (skip === 'status' || !EF.f.status || x.status === EF.f.status) && (skip === 'day' || !EF.f.day || x.date === EF.f.day) && (skip === 'who' || !EF.f.who || who(x) === EF.f.who);
    const group = (rows, kf) => { const m = new Map(); rows.forEach(x => { const k = kf(x); const o = m.get(k) || { k, n: 0, diff: 0 }; o.n++; o.diff += Math.abs(x.diff || 0); m.set(k, o); }); return [...m.values()].sort((a, b) => b.n - a.n); };
    function draw() {
      const f = EF.f, rows = data.rows.filter(x => keep(x)); if (!data.rows.length) return box.replaceChildren(h('div', { class: 'card empty' }, t('none')));
      const open = rows.filter(x => x.status !== 'Closed').length, diff = rows.reduce((s, x) => s + Math.abs(x.diff || 0), 0);
      const types = group(data.rows.filter(x => keep(x, 'type')), x => x.type), sts = group(data.rows.filter(x => keep(x, 'status')), x => x.status), dys = group(data.rows.filter(x => keep(x, 'day')), x => x.date).sort((a, b) => a.k < b.k ? -1 : 1).map(o => ({ d: o.k, n: o.n })), whs = group(data.rows.filter(x => keep(x, 'who')), who);
      const parts = sts.map(o => ({ l: o.k, n: o.n, c: o.k === 'Closed' ? C.pet : o.k === 'Open' ? C.red : C.amb }));
      box.replaceChildren(K.kpiRow([K.tile({ label: t('ex_k_total'), value: rows.length }), K.tile({ label: t('ex_k_open'), value: open, tone: open ? 'bad' : '', on: f.status === 'Open', onClick: () => EF.toggle('status', 'Open') }), K.tile({ label: t('ex_k_closed'), value: rows.length - open, on: f.status === 'Closed', onClick: () => EF.toggle('status', 'Closed') }), K.tile({ label: t('ex_k_diff'), value: diff })]),
        h('div', { class: 'dh-grid sa-g' },
          K.card(t('ex_by_day'), V.bars({ rows: dys, x: 'd', series: [{ key: 'n', label: t('ex_k_total'), color: C.red }], sel: f.day || null, onPick: r => EF.toggle('day', r.d) }), 'full'),
          K.card(t('ex_by_type'), V.hbars({ rows: types, label: 'k', value: 'n', vlabel: t('ex_k_total'), color: C.red, sel: f.type || null, onPick: r => EF.toggle('type', r.k), extra: r => [h('div', null, t('ex_k_diff') + ' ' + nf(r.diff))] }), 'wide'),
          K.card(t('ex_by_status'), V.donut({ parts, unit: t('ex_k_total'), label: t('ex_by_status'), sel: f.status || null, onPick: p => EF.toggle('status', p.l) }), ''),
          K.card(t('ex_by_who'), V.hbars({ rows: whs, label: 'k', value: 'n', vlabel: t('ex_k_total'), sel: f.who || null, onPick: r => EF.toggle('who', r.k) }), 'wide'),
          K.card(t('ex_list') + ' (' + nf(rows.length) + ')', rows.length ? h('div', { class: 'list' }, rows.slice(0, 200).map(x => h('button', { class: 'li', onclick: () => edit(x) }, h('div', { class: 'li-main' }, h('b', null, x.type), h('div', { class: 'muted small' }, (x.title || x.upc) + ' · ' + x.ref + ' · ' + x.date), x.note ? h('div', { class: 'small' }, x.note) : null),
            h('div', { class: 'li-side' }, badge(x.status, tone(x.status)), h('small', { class: 'ltr' }, x.expected + ' → ' + x.actual + ' (' + (x.diff > 0 ? '+' : '') + x.diff + ')'), x.assigned ? h('small', { class: 'muted' }, '@' + x.assigned) : null)))) : h('div', { class: 'card empty' }, t('none')), 'full')));
    }
    function edit(x) {
      const st = h('select', { class: 'inp' }, data.statuses.map(s => h('option', { value: s, selected: x.status === s }, s))), as = h('input', { class: 'inp', placeholder: t('ex_assigned'), value: x.assigned, dir: 'ltr' }), nt = h('textarea', { class: 'inp', rows: 3, placeholder: t('ex_note') }, x.note);
      modal(t('ex_edit'), h('div', { class: 'form' }, h('div', null, h('b', null, x.type), ' · ', x.title || x.upc), h('div', { class: 'muted ltr small' }, x.upc + ' · ' + x.ref + ' · ' + x.date), h('div', { class: 'row3' }, ['ex_expected', x.expected, 'ex_actual', x.actual, 'ex_diff', x.diff].reduce((a, v, i, arr) => i % 2 ? a : a.concat([h('div', { class: 'mini' }, h('div', { class: 'mini-v' }, fmt(arr[i + 1])), h('div', { class: 'mini-l' }, t(v)))]), [])), st, as, nt),
        close => [h('button', { class: 'btn', onclick: close }, t('cancel')), h('button', { class: 'btn primary', onclick: e => busy(e.currentTarget, async () => { await api('exceptionUpdate', { id: x.id, ref: x.ref, upc: x.upc, status: st.value, assigned: as.value, note: nt.value }); toast(t('saved'), 'ok'); close(); load(); }) }, t('save'))]);
    }
    const onF = () => { if (data) draw(); }; EF.subs.add(onF); load();
    return () => { EF.subs.delete(onF); if (fbar._off) fbar._off(); V.reset(); };
  } };
})();
