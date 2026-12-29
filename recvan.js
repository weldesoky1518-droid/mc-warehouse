/* ===== داشبورد الاستلام: إذونات، نقص/زيادة/خارج الإذن، مين استلم وإمتى. كل الشارتس تفاعلية وبتفلتر الصفحة كلها ===== */
(function () {
  const add = o => { for (const k in o) I18N.ar[k] = o[k]; };
  add({ recv_an: 'تحليلات الاستلام', ra_sub: 'الإذونات، الأخطاء، ومين استلم وإمتى', ra_pick: 'اكتب رقم الإذن', ra_pick_ph: 'رقم الإذن…', ra_open: 'افتح الإذن للاستلام',
    ra_permits: 'الإذونات', ra_appr: 'معتمدة', ra_open_n: 'مفتوحة', ra_fresh: 'لسه ما بدأش', ra_exp: 'القطع المتوقعة', ra_scn: 'اتسكن', ra_done: 'نسبة الاستلام', ra_short: 'نقص', ra_over: 'زيادة', ra_extra: 'خارج الإذن', ra_unk: 'باركود غير معروف',
    ra_scans: 'السكانات', ra_users: 'المستخدمين', ra_clean: 'إذونات سليمة', ra_errp: 'إذونات فيها فروق', ra_daily: 'السكانات والأخطاء يوم بيوم', ra_status: 'حالة السكانات', ra_types: 'أنواع الفروق (قطع)', ra_by_user: 'مين استلم', ra_heat: 'أوقات الاستلام (يوم × ساعة)',
    ra_items: 'الأصناف الأكتر فروقًا', ra_tbl: 'الإذونات', ra_code: 'الإذن', ra_date: 'آخر نشاط', ra_imp: 'اتحمّل', ra_lines: 'أصناف', ra_by: 'اتعمد بواسطة', ra_pct: 'الاستلام', ra_st: 'الحالة', ra_users_c: 'اللي سكّن', ra_uerr: 'نسبة الأخطاء', ra_desc: 'الصنف', ra_upc: 'الباركود', ra_sh: 'نقص', ra_ov: 'زيادة', ra_pm: 'إذونات',
    ra_s_approved: 'معتمد', ra_s_open: 'مفتوح', ra_s_new: 'لسه', ra_err_ld: 'مقدرناش نحمّل التحليل', ra_none_t: 'مفيش بيانات استلام لسه', ra_none_d: 'ارفع ملف الاستلامات من صفحة الاستيراد وابدأ الاستلام، وبعدها هتظهر التحليلات هنا.', ra_hint: 'اضغط على أي عنصر في الرسوم (مستخدم، نوع فرق، يوم، حالة…) وكل أرقام الصفحة تتفلتر.' });
  const K = window.SAKIT, V = Viz, C = V.C, nf = V.nf, pc = n => nf(n) + '%';
  const FL = { code: 'الإذن', user: 'المستخدم', status: 'حالة السكان', type: 'نوع الفرق', day: 'اليوم', appr: 'حالة الإذن' };
  const ST_L = { OK: 'سليم', OVER: 'زيادة عن المتوقع', NOT_IN_LIST: 'خارج الإذن', INVALID: 'باركود غلط' }, TY_L = { short: 'نقص', over: 'زيادة', extra: 'خارج الإذن', unknown: 'باركود غير معروف' }, AP_L = { approved: 'معتمدة', open: 'مفتوحة' };
  const Filt = {
    f: {}, subs: new Set(), on() { return Object.keys(this.f).length > 0; },
    toggle(k, v) { if (v === undefined || v === null || v === '') return; const n = Object.assign({}, this.f); if (n[k] === String(v)) delete n[k]; else n[k] = String(v); this.f = n; this.subs.forEach(x => x()); },
    set(k, v) { const n = Object.assign({}, this.f); if (v) n[k] = String(v); else delete n[k]; this.f = n; this.subs.forEach(x => x()); },
    drop(k) { const n = Object.assign({}, this.f); delete n[k]; this.f = n; this.subs.forEach(x => x()); },
    clear() { if (!this.on()) return; this.f = {}; this.subs.forEach(x => x()); }
  };
  const label = (k, v) => k === 'status' ? (ST_L[v] || v) : k === 'type' ? (TY_L[v] || v) : k === 'appr' ? (AP_L[v] || v) : v;
  function filterBar() {
    const wrap = h('div', { class: 'sa-fb', role: 'region', 'aria-label': 'الفلاتر' });
    const paint = () => {
      const ks = Object.keys(Filt.f);
      if (!ks.length) { wrap.className = 'sa-fb idle'; wrap.replaceChildren(icon('chart', 14), h('span', null, t('ra_hint'))); return; }
      wrap.className = 'sa-fb';
      wrap.replaceChildren(h('b', null, 'فلاتر شغّالة:'), ...ks.map(k => h('button', { type: 'button', class: 'sa-chip', title: 'شيل الفلتر', onclick: () => Filt.drop(k) }, h('small', null, FL[k] || k), h('span', null, label(k, Filt.f[k])), h('i', { 'aria-hidden': 'true' }, '×'))), h('button', { type: 'button', class: 'btn small', onclick: () => Filt.clear() }, 'مسح الكل'));
    };
    paint(); Filt.subs.add(paint); wrap._off = () => Filt.subs.delete(paint); return wrap;
  }
  const stBadge = s => s === 'approved' ? badge(t('ra_s_approved'), 'ok') : s === 'open' ? badge(t('ra_s_open'), 'brand') : badge(t('ra_s_new'), '');

  function render(d, box) {
    const k = d.kpis, f = Filt.f, out = [];
    const tl = (key, lbl, val, o) => K.tile(Object.assign({ label: lbl, value: val }, o || {}));
    out.push(K.kpiRow([
      tl('p', t('ra_permits'), k.permits, { sub: nf(k.scansN) + ' ' + t('ra_scans') + ' · ' + nf(k.users) + ' ' + t('ra_users') }),
      tl('a', t('ra_appr'), k.approved, { on: f.appr === 'approved', onClick: () => Filt.toggle('appr', 'approved') }),
      tl('o', t('ra_open_n'), k.open + k.fresh, { on: f.appr === 'open', onClick: () => Filt.toggle('appr', 'open'), sub: k.fresh ? nf(k.fresh) + ' ' + t('ra_fresh') : '' }),
      tl('e', t('ra_exp'), k.expected, { sub: t('sa_pcs') }),
      tl('s', t('ra_scn'), k.scanned, { sub: t('ra_done') + ' ' + pc(k.completion) }),
      tl('x', t('ra_short'), k.short, { tone: k.short ? 'bad' : '', on: f.type === 'short', onClick: () => Filt.toggle('type', 'short') }),
      tl('v', t('ra_over'), k.over, { tone: k.over ? 'warn' : '', on: f.type === 'over', onClick: () => Filt.toggle('type', 'over') }),
      tl('w', t('ra_extra'), k.extra, { tone: k.extra ? 'bad' : '', on: f.type === 'extra', onClick: () => Filt.toggle('type', 'extra'), sub: k.unknown ? nf(k.unknown) + ' ' + t('ra_unk') : '' }),
      tl('ep', t('ra_errp'), k.errPermits, { tone: k.errPermits ? 'warn' : '' }),
      tl('c', t('ra_clean'), k.cleanPermits)]));
    if (f.code) out.push(h('div', { class: 'card sa-note' }, h('b', { class: 'ltr' }, f.code), ' ', h('a', { class: 'btn primary small', href: '#/receiving/' + encodeURIComponent(f.code) }, icon('inbox', 16), ' ', t('ra_open'))));
    const daily = d.daily.map(r => ({ d: r.d, scans: r.scans, errors: r.errors, permits: r.permits }));
    const parts = d.status.map(s => ({ l: s.l, key: s.k, n: s.n, c: s.k === 'OK' ? C.pet : s.k === 'OVER' ? C.amb : s.k === 'INVALID' ? 'var(--v-g1)' : C.red }));
    const tcol = { short: C.red, over: C.amb, extra: 'var(--v-g1)', unknown: C.pet3 };
    const typeRows = d.errorTypes.filter(x => x.n > 0 || f.type === x.k);
    const itemsTbl = V.table({ name: 'recv-items', rows: d.topItems, search: false, pageSize: 8, unit: t('ra_desc'), cols: [{ k: 'desc', label: t('ra_desc') }, { k: 'upc', label: t('ra_upc') }, { k: 'short', label: t('ra_sh'), num: 1, f: nf }, { k: 'over', label: t('ra_ov'), num: 1, f: nf }, { k: 'permits', label: t('ra_pm'), num: 1, f: nf }] });
    const ptbl = V.table({ name: 'recv-permits', rows: d.permits, rowKey: 'code', sel: f.code || null, pageSize: 12, unit: t('ra_permits'), onRow: r => Filt.toggle('code', r.code), sort: 'date',
      cols: [{ k: 'code', label: t('ra_code') }, { k: 'status', label: t('ra_st'), f: v => t('ra_s_' + v) }, { k: 'date', label: t('ra_date') }, { k: 'imported', label: t('ra_imp') }, { k: 'lines', label: t('ra_lines'), num: 1, f: nf }, { k: 'expected', label: t('ra_exp'), num: 1, f: nf }, { k: 'scanned', label: t('ra_scn'), num: 1, f: nf }, { k: 'pct', label: t('ra_pct'), num: 1, f: pc },
        { k: 'short', label: t('ra_sh'), num: 1, f: nf, cls: r => r.short ? 'bad' : '' }, { k: 'over', label: t('ra_ov'), num: 1, f: nf, cls: r => r.over ? 'warn' : '' }, { k: 'extra', label: t('ra_extra'), num: 1, f: nf, cls: r => r.extra ? 'bad' : '' }, { k: 'users', label: t('ra_users_c') }, { k: 'approver', label: t('ra_by') }] });
    out.push(h('div', { class: 'dh-grid sa-g' },
      K.card(t('ra_daily'), [K.legend([[C.pet, t('ra_scans')], [C.red, 'سكانات فيها فرق']]), V.bars({ rows: daily, x: 'd', series: [{ key: 'scans', label: t('ra_scans'), color: C.pet }, { key: 'errors', label: 'سكانات فيها فرق', color: C.red }], sel: f.day || null, onPick: r => Filt.toggle('day', r.d) })], 'full'),
      K.card(t('ra_status'), V.donut({ parts, unit: t('ra_scans'), label: t('ra_status'), sel: f.status ? (ST_L[f.status] || f.status) : null, onPick: p => { const x = parts.find(y => y.l === p.l); if (x) Filt.toggle('status', x.key); } }), ''),
      K.card(t('ra_types'), V.hbars({ rows: typeRows.map(x => ({ k: x.k, l: x.l, n: x.n, permits: x.permits })), label: 'l', key: 'k', value: 'n', vlabel: t('sa_pcs'), color: C.red, sel: f.type || null, onPick: r => Filt.toggle('type', r.k), extra: r => [h('div', null, t('ra_pm') + ' ' + nf(r.permits))] }), ''),
      K.card(t('ra_by_user'), V.hbars({ rows: d.users, label: 'k', value: 'scans', vlabel: t('ra_scans'), sel: f.user || null, onPick: r => Filt.toggle('user', r.k), extra: r => [h('div', null, t('ra_pm') + ' ' + nf(r.permits)), h('div', null, t('ra_uerr') + ' ' + pc(r.errRate))] }), ''),
      K.card(t('ra_heat'), V.heat({ data: d.heat, unit: t('ra_scans') }), 'full'),
      K.card(t('ra_items'), itemsTbl, 'full'),
      K.card(t('ra_tbl'), ptbl, 'full')));
    box.replaceChildren(...out);
  }

  Routes.recvan = { icon: 'inbox', label: 'recv_an', perm: 'dashboard', view(main, param) {
    if (param) Filt.f = { code: decodeURIComponent(param) }; else if (!main.dataset.keep) Filt.f = Filt.f;
    V.reset(); const Range = K.Range, bar = K.rangeBar(), fbar = filterBar(), box = h('div', { class: 'sa-box' });
    const dl = h('datalist', { id: 'ra-codes' }), inp = h('input', { class: 'inp', type: 'search', list: 'ra-codes', placeholder: t('ra_pick_ph'), 'aria-label': t('ra_pick'), inputmode: 'numeric', value: Filt.f.code || '' });
    const apply = () => { const v = inp.value.trim(); Filt.set('code', v); };
    inp.addEventListener('change', apply); inp.addEventListener('keydown', e => { if (e.key === 'Enter') apply(); });
    const sync = () => { if (document.activeElement !== inp) inp.value = Filt.f.code || ''; }; Filt.subs.add(sync);
    main.append(h('div', { class: 'dash-h' }, h('div', null, h('h2', null, t('recv_an')), h('small', { class: 'muted' }, t('ra_sub'))), h('div', { class: 'dash-h-r' }, bar)), h('div', { class: 'sa-fb idle', style: 'gap:8px' }, h('label', { class: 'small muted' }, t('ra_pick') + ': '), inp, dl), fbar, box);
    let seq = 0;
    async function load(force) {
      const my = ++seq, r = Range.resolve(); V.reset(); if (!box.childNodes.length || force) box.replaceChildren(K.skeleton());
      let d; try { d = await api('recvAn', { from: r.from, to: r.to, f: Filt.f }); } catch (e) { if (my === seq) box.replaceChildren(errorBox(e, () => load(true))); return; }
      if (my !== seq || !document.body.contains(box)) return;
      dl.replaceChildren(...(d.opts.codes || []).slice(0, 500).map(c => h('option', { value: c })));
      if (d.empty) return box.replaceChildren(h('div', { class: 'sa-empty' }, h('div', { class: 'sa-empty-i' }, icon('inbox', 34)), h('h3', null, t('ra_none_t')), h('p', { class: 'muted' }, t('ra_none_d'))));
      try { render(d, box); } catch (e) { console.error('RA', e.stack); box.replaceChildren(errorBox(e, () => load(true))); }
    }
    const onR = () => load(), onF = () => load(); Range.subs.add(onR); Filt.subs.add(onF); load(true);
    return () => { seq++; Range.subs.delete(onR); Filt.subs.delete(onF); Filt.subs.delete(sync); if (fbar._off) fbar._off(); if (bar._off) bar._off(); V.reset(); };
  } };
})();
