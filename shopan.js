/* ===== v15: تحليلات المتجر (Shopify) — قسم رئيسي + أقسام تفصيلية، فلتر مشترك، شارتس متفاعلة ===== */
(function () {
  const add = (o) => { for (const k in o) I18N.ar[k] = o[k]; };
  add({ egp: 'ج.م', shop_an: 'تحليلات المتجر', sa_sub: 'أوردرات Shopify: مبيعات، منتجات، عملاء، محافظات، شحن، مرتجعات',
    sa_summary: 'نظرة عامة', sa_sales: 'المبيعات', sa_products: 'المنتجات', sa_customers: 'العملاء', sa_geo: 'المحافظات', sa_fulfil: 'الشحن والتجهيز', sa_returns: 'الإلغاء والمرتجع', sa_channels: 'القنوات والخصومات', sa_inventory: 'المخزون والسلات', sa_health: 'صحة البيانات',
    sa_d_sales: 'المبيعات يوم بيوم وشهر بشهر، وأوقات الذروة', sa_d_products: 'الأكتر مبيعًا، المقاسات، وتركّز المبيعات', sa_d_customers: 'جدد مقابل عائدين وتكرار الشراء', sa_d_geo: 'الأوردرات والإلغاء والمرتجع لكل محافظة', sa_d_fulfil: 'سرعة الشحن والأوردرات المعلّقة', sa_d_returns: 'أسباب الإلغاء والاسترداد والمرتجع من الشحن', sa_d_channels: 'من فين جايين، وأكواد الخصم، والدفع', sa_d_inventory: 'أكتر الأصناف نفادًا والسلات المتروكة', sa_d_health: 'تغطية البيانات ومطابقتها مع Raff',
    sa_open: 'عرض التفاصيل', sa_cats: 'الأقسام', sa_flags: 'محتاج انتباه', sa_vs: 'مقارنة بالفترة اللي قبلها',
    sa_k_net: 'صافي المبيعات', sa_k_orders: 'الأوردرات', sa_k_aov: 'متوسط الأوردر', sa_k_units: 'القطع', sa_k_cancel: 'نسبة الإلغاء', sa_k_refund: 'نسبة الاسترداد', sa_k_gross: 'إجمالي المبيعات', sa_k_hrs: 'متوسط وقت الشحن', sa_k_disc: 'الخصومات', sa_k_upt: 'قطع لكل أوردر',
    sa_hours: 'ساعة', sa_orders_u: 'أوردر', sa_pcs: 'قطعة', sa_custom: 'فترة مخصصة', sa_today: 'النهارده', sa_yest: 'أمس', sa_mtd: 'الشهر ده', sa_lmo: 'الشهر اللي فات', sa_ytd: 'من أول السنة', sa_more: 'فترات تانية', sa_apply: 'تطبيق',
    sa_trend: 'الاتجاه اليومي', sa_gross_l: 'إجمالي', sa_net_l: 'صافي', sa_canc_l: 'ملغي', sa_ful_ship: 'اتشحن', sa_ful_open: 'لسه ما اتشحنش', sa_ful_other: 'تانية', sa_ful: 'حالة التجهيز',
    sa_top_p: 'أكتر المنتجات مبيعًا', sa_top_geo: 'أكتر المحافظات طلبًا', sa_monthly: 'شهر بشهر', sa_weekday: 'حسب يوم الأسبوع', sa_heat: 'أوقات الذروة (يوم × ساعة)', sa_bands: 'شرائح قيمة الأوردر', sa_click_m: 'اضغط على شهر عشان تفلتر عليه',
    sa_prod: 'المنتج', sa_qty: 'القطع', sa_rev: 'الإيراد', sa_ords: 'أوردرات', sa_price: 'متوسط السعر', sa_size: 'المقاسات', sa_pareto: 'تركّز المبيعات', sa_top10: 'أعلى 10 منتجات = {n}% من الإيراد', sa_top3: 'اتجاه أعلى 3 منتجات',
    sa_new: 'عميل جديد', sa_back: 'عميل عائد', sa_rep: 'معدل تكرار الشراء', sa_cust_n: 'عدد العملاء', sa_ltv: 'متوسط قيمة العميل', sa_freq: 'عدد مرات الشراء', sa_freq_u: '{n} مرة', sa_freq_4: '4+ مرات', sa_no_cust: 'بيانات العملاء مش متاحة: صلاحية Shopify للعملاء مش مفعّلة للتطبيق.', sa_cust_note: 'الجديد والعائد محسوب من أول أوردر في فترة السحب المخزنة.',
    sa_prov: 'المحافظة', sa_net: 'الصافي', sa_aov: 'متوسط الأوردر', sa_canc: 'إلغاء', sa_hrs: 'ساعات الشحن', sa_deliv: 'اتسلم', sa_retd: 'مرتجع', sa_retr: 'نسبة المرتجع', sa_city: 'أكتر المدن', sa_no_geo: 'العناوين مش متاحة: صلاحية بيانات العملاء المحمية مش مفعّلة.', sa_pick_prov: 'اضغط على محافظة عشان تشوف مدنها',
    sa_avg: 'المتوسط', sa_med: 'الوسيط', sa_shipped_n: 'اتشحنوا', sa_open_n: 'معلّقة', sa_bk: 'وقت الشحن', sa_aging: 'الأوردرات المعلّقة حسب العمر', sa_wd_hrs: 'متوسط ساعات الشحن حسب اليوم', sa_mo_hrs: 'متوسط ساعات الشحن شهريًا',
    sa_reasons: 'أسباب الإلغاء', sa_refd: 'الاسترداد اليومي (جنيه)', sa_cancd: 'الإلغاء اليومي', sa_rates: 'النسب شهريًا', sa_cr: 'أسباب مرتجع الشحن', sa_cs: 'حالة الشحنات', sa_rate_c: 'إلغاء %', sa_rate_r: 'استرداد %',
    sa_chan: 'قناة البيع', sa_pay: 'طريقة الدفع', sa_codes: 'أكواد الخصم', sa_uses: 'استخدام', sa_disc: 'قيمة الخصم', sa_code_share: 'أوردرات بكود خصم', sa_cod_m: 'نسبة الدفع عند الاستلام',
    sa_out: 'أصناف بتتباع وخلصت', sa_low: 'أصناف هتخلص خلال أسبوع', sa_best: 'أكتر الأصناف مبيعًا ومخزونها', sa_sku: 'الكود', sa_stock: 'المتاح', sa_cover: 'بيكفي (يوم)', sa_ck: 'السلات المتروكة', sa_ck_n: 'سلات', sa_ck_rec: 'اتكمّلت', sa_ck_lost: 'قيمة ضايعة', sa_ck_none: 'مفيش بيانات سلات متروكة', sa_stock_h: 'مخزون Shopify',
    sa_cov: 'التغطية', sa_gap: 'فرق عن Raff', sa_q: 'جودة البيانات', sa_status: 'حالة السحب', sa_start: 'ابدأ سحب التاريخ', sa_stop: 'أوقف السحب', sa_run: 'شغّل دفعة دلوقتي', sa_from: 'من تاريخ', sa_writes: 'كتابات النهارده', sa_running: 'السحب شغال', sa_idle: 'السحب متوقف', sa_done: 'التاريخ اتسحب كله', sa_rows: 'أوردر مخزّن', sa_tier0: 'كل الحقول متاحة', sa_tier1: 'بدون العملاء (صلاحية ناقصة)', sa_tier2: 'بدون العملاء والعناوين (صلاحية ناقصة)',
    sa_empty_t: 'لسه ما اتسحبتش بيانات المتجر', sa_empty_d: 'ابدأ سحب تاريخ الأوردرات من Shopify مرة واحدة، وبعدها بيتحدّث لوحده. السحب بيتم على دفعات صغيرة عشان ما يأثرش على الشغل.', sa_empty_nopriv: 'اطلب من الأدمن يبدأ سحب البيانات.',
    sa_f_cancel_up: 'نسبة الإلغاء ارتفعت: {v}% (كانت {p}%)', sa_f_refund_high: 'نسبة الاسترداد عالية: {v}%', sa_f_ship_slow: 'متوسط وقت الشحن بطيء: {v} ساعة', sa_f_orders_down: 'الأوردرات قلّت: {v} (كانت {p})', sa_f_aov_down: 'متوسط الأوردر نزل: {v} (كان {p})', sa_f_none: 'مفيش ملاحظات في الفترة دي',
    sa_verify: 'تأكيد الأوردرات', sa_d_verify: 'نسبة التأكيد ومقارنة المرتجع بين الأوردر المتأكد وغير المتأكد', sa_team: 'الفريق والتحضير', sa_onhand: 'مخزون On Hand', sa_catalog: 'كتالوج Shopify', sa_shipping: 'شركات الشحن', sa_d_team: 'إنتاجية التحضير يوم بيوم وكل موظف', sa_d_onhand: 'رصيد المخزن حسب القسم والسيزون والمقاس واللون', sa_d_catalog: 'أصناف Shopify مقابل المخزن: صفر، من غير باركود، ناقص', sa_d_shipping: 'التسليم والمرتجع والتحصيل لكل شركة شحن والشحنات المتعطلة',
    sa_pick: 'القطع اللي اتحضّرت يوميًا', sa_people: 'إنتاجية الفريق', sa_pcs_u: 'قطعة', sa_ordn: 'أوردر', sa_nodata: 'مفيش بيانات', sa_err: 'مقدرناش نحمّل القسم' });
  const S_ = [['summary', 'chart'], ['sales', 'bag'], ['products', 'cube'], ['customers', 'users'], ['geo', 'pin'], ['fulfil', 'truck'], ['returns', 'undo'], ['channels', 'tag'], ['inventory', 'inbox'], ['verify', 'check'], ['team', 'users'], ['onhand', 'cube'], ['catalog', 'tag'], ['shipping', 'truck'], ['health', 'gauge']];
  const EXT = { team: 1, onhand: 1, catalog: 1, shipping: 1 }; // أقسام من الـAPI القديم (مش بتتفلتر بالفلتر المتقاطع)
  Object.assign(ICONS, { bag: 'M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0', cube: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5', pin: 'M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', tag: 'M3 12V4h8l10 10-8 8zM7.5 8h.01', gauge: 'M4 18a8 8 0 1 1 16 0M12 18l4-6' });
  const V = Viz, C = V.C, nf = V.nf, egp = n => nf(Math.round(Number(n) || 0)), pc = n => nf(n) + '%';
  const dstr = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10), addD = (s, n) => dstr(new Date(Date.parse(s + 'T12:00:00') + n * 864e5));
  const AR_M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'], dlab = s => { const p = s.split('-'); return Number(p[2]) + ' ' + AR_M[Number(p[1]) - 1]; };
  const WD = ['', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'];

  /* ---------- الفلتر المشترك ---------- */
  const Range = {
    get() { let r = store.get('sa:range', null); if (!r || !r.p) r = { p: 30 }; return r; },
    resolve(r) {
      r = r || this.get(); const td = dstr(new Date());
      if (typeof r.p === 'number') return { from: addD(td, -(r.p - 1)), to: td };
      if (r.p === 'today') return { from: td, to: td }; if (r.p === 'yest') { const y = addD(td, -1); return { from: y, to: y }; }
      if (r.p === 'mtd') return { from: td.slice(0, 8) + '01', to: td };
      if (r.p === 'lmo') { const f = new Date(td.slice(0, 8) + '01T12:00:00'); f.setMonth(f.getMonth() - 1); const fs = dstr(f); return { from: fs, to: addD(td.slice(0, 8) + '01', -1) }; }
      if (r.p === 'ytd') return { from: td.slice(0, 4) + '-01-01', to: td };
      return { from: r.from, to: r.to };
    },
    set(r) { store.set('sa:range', r); this.subs.forEach(f => f()); }, subs: new Set()
  };
  function rangeBar() {
    const wrap = h('div', { class: 'sa-rg' }), pop = h('div', { class: 'sa-pop', hidden: true, role: 'dialog' });
    let open = false; const close = () => { open = false; pop.hidden = true; document.removeEventListener('pointerdown', outside, true); document.removeEventListener('keydown', esc); };
    const outside = e => { if (!wrap.contains(e.target)) close(); }, esc = e => { if (e.key === 'Escape') close(); };
    const paint = () => {
      const cur = Range.get(), rs = Range.resolve(cur), td = dstr(new Date());
      const fIn = h('input', { type: 'date', class: 'inp', max: td, value: rs.from }), tIn = h('input', { type: 'date', class: 'inp', max: td, value: rs.to });
      const more = [['today', 'sa_today'], ['yest', 'sa_yest'], ['mtd', 'sa_mtd'], ['lmo', 'sa_lmo'], ['ytd', 'sa_ytd']], isP = p => cur.p === p;
      const lab = typeof cur.p === 'number' ? dlab(rs.from) + ' – ' + dlab(rs.to) : dlab(rs.from) + ' – ' + dlab(rs.to);
      wrap.replaceChildren(h('div', { class: 'fbar-c', role: 'group' }, [7, 14, 30, 90].map(n => h('button', { type: 'button', class: 'pill' + (isP(n) ? ' on' : ''), 'aria-pressed': String(isP(n)), onclick: () => { close(); Range.set({ p: n }); } }, n + ' ' + (n === 7 || n === 14 ? 'يوم' : 'يوم'))),
        h('button', { type: 'button', class: 'pill sa-rg-b' + (typeof cur.p !== 'number' ? ' on' : ''), 'aria-haspopup': 'dialog', 'aria-expanded': String(open), onclick: () => { open = !open; pop.hidden = !open; if (open) { document.addEventListener('pointerdown', outside, true); document.addEventListener('keydown', esc); } else close(); } }, icon('refresh', 14), ' ', typeof cur.p !== 'number' ? lab : t('sa_more'))),
        pop);
      pop.replaceChildren(h('div', { class: 'sa-pop-l' }, more.map(([p, k]) => h('button', { type: 'button', class: 'sa-pop-i' + (isP(p) ? ' on' : ''), onclick: () => { close(); Range.set({ p }); } }, t(k)))),
        h('div', { class: 'sa-pop-c' }, h('b', null, t('sa_custom')), h('label', null, t('dh_from'), fIn), h('label', null, t('dh_to'), tIn),
          h('button', { type: 'button', class: 'btn primary small', onclick: () => { const f = fIn.value, to = tIn.value; if (!f || !to || f > to) return toast(t('dh_range_bad'), 'warn', 4000); close(); Range.set({ p: 'custom', from: f, to }); } }, t('sa_apply'))));
    };
    paint(); const sub = () => paint(); Range.subs.add(sub); wrap._off = () => { Range.subs.delete(sub); close(); };
    return wrap;
  }

  /* ---------- الفلتر المتقاطع: ضغطة على أي عنصر في أي رسم بتفلتر الصفحة كلها ---------- */
  const FL = { vs: 'حالة التأكيد', prov: 'المحافظة', chan: 'القناة', pay: 'الدفع', product: 'المنتج', size: 'المقاس', code: 'كود الخصم', reason: 'سبب الإلغاء' };
  const Filt = {
    f: {}, subs: new Set(),
    on() { return Object.keys(this.f).length > 0; },
    toggle(k, v) { if (v === undefined || v === null || v === '') return; const n = Object.assign({}, this.f); if (n[k] === String(v)) delete n[k]; else n[k] = String(v); this.f = n; this.subs.forEach(x => x()); },
    drop(k) { const n = Object.assign({}, this.f); delete n[k]; this.f = n; this.subs.forEach(x => x()); },
    clear() { if (!this.on()) return; this.f = {}; this.subs.forEach(x => x()); }
  };
  function filterBar(sec) {
    const wrap = h('div', { class: 'sa-fb', role: 'region', 'aria-label': 'الفلاتر' });
    const paint = () => {
      const ks = Object.keys(Filt.f); wrap.hidden = !!EXT[sec]; if (EXT[sec]) return;
      if (!ks.length) { wrap.className = 'sa-fb idle'; wrap.replaceChildren(icon('chart', 14), h('span', null, 'اضغط على أي عنصر في الرسوم (محافظة، منتج، قناة…) وكل أرقام الصفحة هتتفلتر عليه')); return; }
      wrap.className = 'sa-fb';
      const note_ = sec === 'customers' || sec === 'health' ? h('small', { class: 'muted' }, sec === 'customers' ? 'العملاء محسوبين على كل الأوردرات ومش بيتفلتروا' : 'صحة البيانات مش بتتفلتر') : null;
      wrap.replaceChildren(h('b', null, 'فلاتر شغّالة:'), ...ks.map(k => h('button', { type: 'button', class: 'sa-chip', title: 'شيل الفلتر', onclick: () => Filt.drop(k) }, h('small', null, FL[k] || k), h('span', null, Filt.f[k]), h('i', { 'aria-hidden': 'true' }, '×'))),
        h('button', { type: 'button', class: 'btn small', onclick: () => Filt.clear() }, 'مسح الكل'), note_);
    };
    paint(); Filt.subs.add(paint); wrap._off = () => Filt.subs.delete(paint); return wrap;
  }

  /* ---------- مكوّنات صغيرة ---------- */
  const card = (title, body, cls, head) => h('section', { class: 'dh-card sa-card ' + (cls || '') }, h('div', { class: 'dh-ch' }, h('b', null, title), head || null), body);
  const skeleton = () => h('div', { class: 'sa-sk' }, h('div', { class: 'sa-sk-r' }, [1, 2, 3, 4].map(() => h('i'))), h('div', { class: 'sa-sk-b' }, h('i'), h('i')));
  const delta = (cur, prev, good) => { if (prev === null || prev === undefined || !isFinite(prev) || prev === 0) return null; const p = (cur - prev) / Math.abs(prev) * 100; if (Math.abs(p) < 0.05) return h('span', { class: 'sa-dl' }, '—'); const up = p >= 0, ok = good === 'down' ? !up : good === 'none' ? null : up; return h('span', { class: 'sa-dl' + (ok === null ? '' : ok ? ' ok' : ' bad'), title: t('sa_vs') }, (up ? '▲ ' : '▼ ') + nf(Math.abs(Math.round(p * 10) / 10)) + '%'); };
  function tile(o) {
    const v = h('b', { class: 'dh-kv' }, '—'); V.countUp(v, o.value, o.fmt || nf);
    return h(o.onClick ? 'button' : 'div', { type: o.onClick ? 'button' : null, class: 'dh-k sa-k' + (o.on ? ' on' : '') + (o.tone ? ' ' + o.tone : ''), onclick: o.onClick || null, 'aria-pressed': o.onClick ? String(!!o.on) : null },
      h('span', { class: 'dh-kl' }, o.label), v, h('div', { class: 'sa-k-f' }, o.delta || null, o.sub ? h('small', null, o.sub) : null, o.spark || null));
  }
  const kpiRow = tiles => h('div', { class: 'dh-kpis sa-kpis' }, tiles);
  const note = (msg, tone) => h('div', { class: 'sa-note' + (tone ? ' ' + tone : '') }, msg);
  const pills = (items, cur, on) => h('div', { class: 'fbar-c sa-seg', role: 'group' }, items.map(([k, l]) => h('button', { type: 'button', class: 'pill' + (cur === k ? ' on' : ''), 'aria-pressed': String(cur === k), onclick: () => on(k) }, l)));
  const go = (sec) => { location.hash = '#/shop' + (sec && sec !== 'summary' ? '/' + sec : ''); };
  const legend = items => h('div', { class: 'dh-legend top' }, items.map(([c, l, dash]) => h('span', null, V.sw(c, dash), l)));

  /* ---------- الصفحات ---------- */
  const P = {};
  P.summary = (d, cx) => {
    const k = d.kpis, p = d.prev, dl = d.daily, out = [];
    let metric = store.get('sa:metric', 'net'); if (['net', 'orders', 'units'].indexOf(metric) < 0) metric = 'net';
    const trend = h('div'), tiles = h('div'), kp = () => {
      const sp = key => V.spark(dl.map(r => r[key]), key === 'net' ? C.pet : C.pet3);
      tiles.replaceChildren(kpiRow([
        tile({ label: t('sa_k_net'), value: k.net, fmt: egp, delta: delta(k.net, p.net), sub: t('egp'), spark: sp('net'), on: metric === 'net', onClick: () => { metric = 'net'; store.set('sa:metric', metric); kp(); tr(); } }),
        tile({ label: t('sa_k_orders'), value: k.live, delta: delta(k.live, p.live), sub: t('sa_orders_u'), spark: sp('orders'), on: metric === 'orders', onClick: () => { metric = 'orders'; store.set('sa:metric', metric); kp(); tr(); } }),
        tile({ label: t('sa_k_units'), value: k.units, delta: delta(k.units, p.units), sub: t('sa_pcs'), spark: sp('units'), on: metric === 'units', onClick: () => { metric = 'units'; store.set('sa:metric', metric); kp(); tr(); } }),
        tile({ label: t('sa_k_aov'), value: k.aov, fmt: egp, delta: delta(k.aov, p.aov), sub: t('egp') }),
        tile({ label: t('sa_k_cancel'), value: k.cancelRate, fmt: pc, delta: delta(k.cancelRate, p.cancelRate, 'down'), tone: k.cancelRate > 15 ? 'bad' : '' }),
        tile({ label: t('sa_k_refund'), value: k.refundRate, fmt: pc, delta: delta(k.refundRate, p.refundRate, 'down'), tone: k.refundRate > 15 ? 'bad' : '' })]));
    };
    const tr = () => { const lbl = { net: t('sa_k_net'), orders: t('sa_k_orders'), units: t('sa_k_units') }[metric]; const ser = [{ key: metric, label: lbl, color: C.pet, area: true, fmt: metric === 'net' ? egp : nf }]; if (metric === 'orders') ser.push({ key: 'canc', label: t('sa_canc_l'), color: C.amb, dash: true });
      trend.replaceChildren(legend(ser.map(s => [s.color, s.label, s.dash])), V.line({ rows: d.daily, series: ser, label: lbl })); };
    kp(); tr();
    out.push(d.flags.length ? card(t('sa_flags'), h('ul', { class: 'dh-al' }, d.flags.map(f => h('li', null, h('span', null, h('i', { class: 'sw ' + (f.tone === 'bad' ? 'bad' : 'warn') }), h('span', null, t('sa_f_' + f.k, { v: nf(f.v), p: nf(f.p) })))))), 'full sa-flags') : null);
    out.push(h('div', { class: 'sa-kk' }, tiles));
    const ful = d.fulfil, fparts = [{ l: t('sa_ful_ship'), n: ful.shipped || 0, c: C.pet }, { l: t('sa_ful_open'), n: ful.open || 0, c: C.amb }, { l: t('sa_ful_other'), n: ful.other || 0, c: 'var(--v-g1)' }];
    out.push(h('div', { class: 'dh-grid sa-g' }, card(t('sa_trend'), trend, 'wide'), card(t('sa_ful'), V.donut({ parts: fparts, unit: t('sa_orders_u'), label: t('sa_ful') }), ''),
      card(t('sa_top_p'), V.hbars({ rows: d.top, label: 'p', value: 'qty', vlabel: t('sa_qty'), extra: r => [h('div', null, t('sa_rev') + ' ' + egp(r.rev))], sel: Filt.f.product, onPick: r => Filt.toggle('product', r.p) }), ''),
      card(t('sa_top_geo'), V.hbars({ rows: d.prov, label: 'k', value: 'orders', vlabel: t('sa_ords'), extra: r => [h('div', null, t('sa_net') + ' ' + egp(r.net))], sel: Filt.f.prov, onPick: r => Filt.toggle('prov', r.k) }), 'wide')));
    const cats = S_.slice(1).map(([key, ic]) => { let fig = null; if (key === 'sales') fig = egp(k.net) + ' ' + t('egp'); else if (key === 'products' && d.top[0]) fig = d.top[0].p; else if (key === 'geo' && d.prov[0]) fig = d.prov[0].k; else if (key === 'fulfil' && k.avgHrs !== null) fig = nf(k.avgHrs) + ' ' + t('sa_hours'); else if (key === 'returns') fig = pc(k.cancelRate) + ' ' + t('sa_k_cancel');
      return h('a', { class: 'sa-cat', href: '#/shop/' + key }, h('span', { class: 'sa-cat-i' }, icon(ic, 22)), h('b', null, t('sa_' + key)), h('small', null, t('sa_d_' + key)), fig ? h('em', null, fig) : null, h('span', { class: 'sa-cat-go' }, t('sa_open'))); });
    out.push(h('h3', { class: 'sa-h3' }, t('sa_cats')), h('div', { class: 'sa-cats' }, cats));
    return out;
  };

  P.sales = (d, cx) => {
    const k = d.kpis; let m = store.get('sa:smetric', 'net'), mSel = null; const main = h('div'), mon = h('div');
    const drawMain = () => { const lbl = { net: t('sa_k_net'), orders: t('sa_k_orders'), units: t('sa_k_units') }[m]; main.replaceChildren(pills([['net', t('sa_k_net')], ['orders', t('sa_k_orders')], ['units', t('sa_k_units')]], m, x => { m = x; store.set('sa:smetric', m); drawMain(); }), V.line({ rows: d.daily, series: [{ key: m, label: lbl, color: C.pet, area: true, fmt: m === 'net' ? egp : nf }], label: lbl })); };
    drawMain();
    const mrows = d.monthly.map(r => ({ ...r, lbl: r.m.slice(5) + '/' + r.m.slice(2, 4) }));
    const drawMon = () => mon.replaceChildren(V.bars({ rows: mrows, x: 'm', series: [{ key: 'net', label: t('sa_k_net'), color: C.pet, fmt: egp }], highlightMax: true, sel: mSel, onPick: r => { const y = Number(r.m.slice(0, 4)), mo = Number(r.m.slice(5)), last = new Date(y, mo, 0).getDate(); Range.set({ p: 'custom', from: r.m + '-01', to: r.m + '-' + String(last).padStart(2, '0') }); } }));
    drawMon();
    const wk = d.weekday.map(r => ({ lbl: WD[r.w], w: r.w, n: r.n, aov: r.aov })), bn = ['< 500', '500 - 1000', '1000 - 1500', '1500 - 2500', '2500+'], bands = d.bands.map(b => ({ lbl: bn[b.b], n: b.n, v: b.v }));
    return [kpiRow([tile({ label: t('sa_k_gross'), value: k.gross, fmt: egp, sub: t('egp') }), tile({ label: t('sa_k_net'), value: k.net, fmt: egp, sub: t('egp') }), tile({ label: t('sa_k_orders'), value: k.live, sub: t('sa_orders_u') }), tile({ label: t('sa_k_aov'), value: k.aov, fmt: egp }), tile({ label: t('sa_k_upt'), value: k.upt }), tile({ label: t('sa_k_disc'), value: k.disc, fmt: egp, sub: pc(k.discRate) })]),
      h('div', { class: 'dh-grid sa-g' }, card(t('sa_trend'), main, 'full'), card(t('sa_monthly'), [h('small', { class: 'muted' }, t('sa_click_m')), mon], 'wide'), card(t('sa_weekday'), V.bars({ rows: wk, x: 'w', w: 420, series: [{ key: 'n', label: t('sa_ords'), color: C.pet }], highlightMax: true }), ''),
        card(t('sa_heat'), V.heat({ data: d.heat, days: WD, unit: t('sa_orders_u') }), 'wide'), card(t('sa_bands'), V.bars({ rows: bands, x: 'lbl', w: 420, series: [{ key: 'n', label: t('sa_ords'), color: C.pet3 }] }), ''),
        card(t('sa_monthly'), V.table({ name: 'sales-monthly', rows: d.monthly.slice().reverse(), search: false, pageSize: 12, cols: [{ k: 'm', label: 'الشهر' }, { k: 'orders', label: t('sa_ords'), num: 1, f: nf }, { k: 'canc', label: t('sa_canc'), num: 1, f: nf }, { k: 'gross', label: t('sa_k_gross'), num: 1, f: egp }, { k: 'refunded', label: t('sa_k_refund'), num: 1, f: egp }, { k: 'net', label: t('sa_k_net'), num: 1, f: egp }, { k: 'aov', label: t('sa_k_aov'), num: 1, f: egp }] }), 'full'))];
  };

  P.products = (d, cx) => {
    const sel = Filt.f.product || null; const tb = V.table({ name: 'products', rows: d.top, rowKey: 'p', pageSize: 10, sel, onRow: r => { Filt.toggle('product', r.p); if (window.Drawer && Filt.f.product) Drawer.open(r.p, [h('div', null, [[t('sa_qty'), nf(r.qty)], [t('sa_rev'), egp(r.rev) + ' ' + t('egp')], [t('sa_ords'), nf(r.orders)], [t('sa_price'), egp(r.price) + ' ' + t('egp')], [t('sa_pareto'), pc(d.totals.rev ? Math.round(r.rev / d.totals.rev * 1000) / 10 : 0)]].map(([a, b]) => h('div', { class: 'xdr-kv' }, h('span', { class: 'muted' }, a), h('b', null, b))))]); },
      cols: [{ k: 'p', label: t('sa_prod') }, { k: 'qty', label: t('sa_qty'), num: 1, f: nf }, { k: 'rev', label: t('sa_rev'), num: 1, f: egp }, { k: 'orders', label: t('sa_ords'), num: 1, f: nf }, { k: 'price', label: t('sa_price'), num: 1, f: egp }] });
    const bx = h('div'), szb = h('div'); const drawBars = () => bx.replaceChildren(V.hbars({ rows: d.top.slice(0, 10).slice().sort((a, b) => b.rev - a.rev), label: 'p', value: 'rev', fmt: egp, vlabel: t('sa_rev'), sel, onPick: r => Filt.toggle('product', r.p) }));
    drawBars(); szb.replaceChildren(V.donut({ parts: d.sizes.slice(0, 8).map(s => ({ l: s.k, n: s.qty })), unit: t('sa_pcs'), label: t('sa_size'), sel: Filt.f.size, onPick: p => Filt.toggle('size', p.l) }));
    const search = h('input', { class: 'inp sm', type: 'search', placeholder: t('search_n'), value: cx.f.q || '', 'aria-label': t('search_n'), onchange: e => { cx.f.q = e.target.value.trim(); cx.reload(); } });
    const pr = d.pareto.map(x => ({ lbl: String(x.i), i: x.i, share: x.share }));
    const t3 = d.top3.length ? V.line({ rows: d.top3[0].series.map((r, i) => { const o = { d: r.d }; d.top3.forEach((p, k) => { o['p' + k] = p.series[i].q; }); return o; }), series: d.top3.map((p, k) => ({ key: 'p' + k, label: p.p, color: [C.pet, C.amb, C.pet3][k] })) }) : h('div', { class: 'viz-empty' }, t('sa_nodata'));
    return [kpiRow([tile({ label: t('sa_prod'), value: d.totals.products }), tile({ label: t('sa_k_units'), value: d.totals.units, sub: t('sa_pcs') }), tile({ label: t('sa_rev'), value: d.totals.rev, fmt: egp, sub: t('egp') }), tile({ label: t('sa_pareto'), value: d.top10share, fmt: pc, sub: t('sa_top10', { n: nf(d.top10share) }) })]),
      h('div', { class: 'dh-grid sa-g' }, card(t('sa_top_p'), bx, 'wide', search), card(t('sa_size'), szb, ''), card(t('sa_top3'), [legend(d.top3.map((p, k) => [[C.pet, C.amb, C.pet3][k], p.p])), t3], 'wide'), card(t('sa_pareto'), V.line({ rows: pr, x: 'lbl', w: 420, series: [{ key: 'share', label: '%', color: C.amb, area: true, fmt: pc }], link: false }), ''), card(t('sa_prod'), tb, 'full'))];
  };

  P.customers = (d, cx) => {
    if (!d.available) return note(t('sa_no_cust'), 'warn');
    const mr = d.monthly.map(r => ({ ...r, lbl: r.m.slice(5) + '/' + r.m.slice(2, 4) })), fr = d.freq.map(x => ({ l: x.k >= 4 ? t('sa_freq_4') : t('sa_freq_u', { n: x.k }), n: x.n }));
    return [kpiRow([tile({ label: t('sa_rep'), value: d.repeatRate, fmt: pc }), tile({ label: t('sa_cust_n'), value: d.customersTotal }), tile({ label: t('sa_ltv'), value: d.ltv, fmt: egp, sub: t('egp') }), tile({ label: t('sa_back'), value: d.period.repeatShare, fmt: pc, sub: nf(d.period.back) + ' / ' + nf(d.period.orders) })]),
      h('div', { class: 'dh-grid sa-g' }, card(t('sa_monthly'), [legend([[C.pet, t('sa_back')], [C.amb, t('sa_new')]]), V.bars({ rows: mr, x: 'm', stacked: true, series: [{ key: 'back', label: t('sa_back'), color: C.pet }, { key: 'fresh', label: t('sa_new'), color: C.amb }] })], 'wide'), card(t('sa_freq'), V.donut({ parts: fr, unit: t('sa_cust_n') }), '')), note(t('sa_cust_note'))];
  };

  P.geo = (d, cx) => {
    if (!d.hasGeo) return note(t('sa_no_geo'), 'warn');
    const sel = Filt.f.prov || null;
    const tb = V.table({ name: 'governorates', rows: d.prov, rowKey: 'k', sel, pageSize: 12, onRow: r => pick(r.k), cols: [{ k: 'k', label: t('sa_prov') }, { k: 'orders', label: t('sa_ords'), num: 1, f: nf }, { k: 'net', label: t('sa_net'), num: 1, f: egp }, { k: 'aov', label: t('sa_aov'), num: 1, f: egp }, { k: 'cancelRate', label: t('sa_canc') + ' %', num: 1, f: pc, cls: r => r.cancelRate > 15 ? 'bad' : '' }, { k: 'hrs', label: t('sa_hrs'), num: 1, f: v => v === null ? '—' : nf(v) }, { k: 'delivered', label: t('sa_deliv'), num: 1, f: nf }, { k: 'returned', label: t('sa_retd'), num: 1, f: nf }, { k: 'returnRate', label: t('sa_retr'), num: 1, f: pc, cls: r => r.returnRate > 20 ? 'bad' : '' }] });
    function pick(k) { Filt.toggle('prov', k); }
    const withRet = d.prov.filter(r => r.delivered + r.returned >= 5).sort((a, b) => b.returnRate - a.returnRate).slice(0, 8);
    return [kpiRow([tile({ label: t('sa_prov'), value: d.prov.length }), tile({ label: t('sa_top_geo'), value: d.prov[0] ? d.prov[0].orders : 0, sub: d.prov[0] ? d.prov[0].k : '' }), tile({ label: t('sa_k_net'), value: d.prov.reduce((s, r) => s + r.net, 0), fmt: egp, sub: t('egp') })]),
      h('div', { class: 'dh-grid sa-g' }, card(t('sa_top_geo'), V.hbars({ rows: d.prov.slice(0, 12), label: 'k', value: 'orders', vlabel: t('sa_ords'), sel, onPick: r => pick(r.k), extra: r => [h('div', null, t('sa_net') + ' ' + egp(r.net)), h('div', null, t('sa_canc') + ' ' + pc(r.cancelRate))] }), 'wide'),
        card(t('sa_retr'), withRet.length ? V.hbars({ rows: withRet, label: 'k', value: 'returnRate', fmt: pc, color: C.red, onPick: r => pick(r.k), sel }) : h('div', { class: 'viz-empty' }, t('sa_nodata')), ''),
        card(t('sa_city') + (sel ? ' — ' + sel : ''), [sel ? null : h('small', { class: 'muted' }, t('sa_pick_prov')), V.hbars({ rows: d.cities, label: 'k', value: 'orders', vlabel: t('sa_ords'), color: C.pet3 })], ''), card(t('sa_prov'), tb, 'wide'))];
  };

  P.fulfil = (d, cx) => {
    const wk = d.weekday.map(r => ({ lbl: WD[r.w], w: r.w, hrs: r.hrs })), mo = d.monthly.map(r => ({ ...r, lbl: r.m.slice(5) + '/' + r.m.slice(2, 4) })), st = d.status.map(s => ({ l: s.k, n: s.n }));
    return [kpiRow([tile({ label: t('sa_avg'), value: d.avg, sub: t('sa_hours') }), tile({ label: t('sa_med'), value: d.median, sub: t('sa_hours') }), tile({ label: t('sa_shipped_n'), value: d.shipped }), tile({ label: t('sa_open_n'), value: d.open, tone: d.open > 50 ? 'bad' : '' })]),
      h('div', { class: 'dh-grid sa-g' }, card(t('sa_bk'), V.bars({ rows: d.buckets, x: 'k', series: [{ key: 'n', label: t('sa_ords'), color: C.pet }] }), 'wide'), card(t('sa_ful'), V.donut({ parts: st, unit: t('sa_orders_u') }), ''),
        card(t('sa_aging'), V.bars({ rows: d.aging, x: 'k', w: 420, series: [{ key: 'n', label: t('sa_ords'), color: C.amb }] }), ''), card(t('sa_wd_hrs'), V.bars({ rows: wk, x: 'w', w: 420, series: [{ key: 'hrs', label: t('sa_hrs'), color: C.pet3 }], highlightMax: true }), ''), card(t('sa_mo_hrs'), V.line({ rows: mo, x: 'lbl', w: 420, series: [{ key: 'hrs', label: t('sa_hrs'), color: C.pet }], link: false }), ''))];
  };

  P.returns = (d, cx) => {
    const k = d.kpis, rr = d.reasons.map(r => ({ l: r.k, n: r.n })), mo = d.monthly.map(r => ({ ...r, lbl: r.m.slice(5) + '/' + r.m.slice(2, 4) })), cs = d.courierStatus.map(r => ({ l: r.k, n: r.n }));
    return [kpiRow([tile({ label: t('sa_k_cancel'), value: k.cancelRate, fmt: pc, sub: nf(k.canc) + ' / ' + nf(k.orders), tone: k.cancelRate > 15 ? 'bad' : '' }), tile({ label: t('sa_k_refund'), value: k.refundRate, fmt: pc, tone: k.refundRate > 15 ? 'bad' : '' }), tile({ label: t('sa_refd'), value: k.refunded, fmt: egp, sub: t('egp') })]),
      h('div', { class: 'dh-grid sa-g' }, card(t('sa_cancd'), V.line({ rows: d.cancDaily, series: [{ key: 'canc', label: t('sa_canc_l'), color: C.red, area: true }] }), 'wide'), card(t('sa_reasons'), V.donut({ parts: rr, unit: t('sa_canc'), sel: Filt.f.reason, onPick: p => Filt.toggle('reason', p.l) }), ''),
        card(t('sa_refd'), V.bars({ rows: d.refundsDaily.map(r => ({ ...r, lbl: r.d.slice(5).replace('-', '/') })), x: 'd', series: [{ key: 'amount', label: t('sa_refd'), color: C.amb, fmt: egp }] }), 'wide'), card(t('sa_cs'), V.donut({ parts: cs, unit: t('sa_deliv') }), ''),
        card(t('sa_rates'), [legend([[C.red, t('sa_rate_c')], [C.amb, t('sa_rate_r')]]), V.line({ rows: mo, x: 'lbl', series: [{ key: 'cancelRate', label: t('sa_rate_c'), color: C.red, fmt: pc }, { key: 'refundRate', label: t('sa_rate_r'), color: C.amb, fmt: pc }], link: false })], 'wide'), card(t('sa_cr'), V.hbars({ rows: d.courierReasons, label: 'k', value: 'n', color: C.red }), ''))];
  };

  P.channels = (d, cx) => {
    const ch = d.chan.map(r => ({ l: r.k, n: r.orders })), pay = d.pay.map(r => ({ l: r.k, n: r.orders })), tt = d.totals;
    return [kpiRow([tile({ label: t('sa_code_share'), value: tt.codeShare, fmt: pc, sub: nf(tt.withCode) + ' / ' + nf(tt.orders) }), tile({ label: t('sa_k_disc'), value: tt.disc, fmt: egp, sub: t('egp') })]),
      h('div', { class: 'dh-grid sa-g' }, card(t('sa_chan'), V.donut({ parts: ch, unit: t('sa_orders_u'), sel: Filt.f.chan, onPick: p => Filt.toggle('chan', p.l) }), ''), card(t('sa_pay'), V.donut({ parts: pay, unit: t('sa_orders_u'), sel: Filt.f.pay, onPick: p => Filt.toggle('pay', p.l) }), ''), card(t('sa_cod_m'), V.line({ rows: d.codMonthly.map(r => ({ ...r, lbl: r.m.slice(5) + '/' + r.m.slice(2, 4) })), x: 'lbl', series: [{ key: 'share', label: '%', color: C.pet, area: true, fmt: pc }], link: false }), ''),
        card(t('sa_codes'), V.table({ name: 'codes', rows: d.codes, rowKey: 'k', sel: Filt.f.code, onRow: r => Filt.toggle('code', r.k), pageSize: 8, cols: [{ k: 'k', label: t('sa_codes') }, { k: 'uses', label: t('sa_uses'), num: 1, f: nf }, { k: 'disc', label: t('sa_disc'), num: 1, f: egp }, { k: 'net', label: t('sa_net'), num: 1, f: egp }] }), 'wide'),
        card(t('sa_chan'), V.table({ name: 'channels', rows: d.chan, rowKey: 'k', sel: Filt.f.chan, onRow: r => Filt.toggle('chan', r.k), search: false, pageSize: 8, cols: [{ k: 'k', label: t('sa_chan') }, { k: 'orders', label: t('sa_ords'), num: 1, f: nf }, { k: 'net', label: t('sa_net'), num: 1, f: egp }, { k: 'aov', label: t('sa_aov'), num: 1, f: egp }] }), ''))];
  };

  P.inventory = (d, cx) => {
    const s = d.stock, ck = d.checkouts, cols = [{ k: 'k', label: t('sa_sku') }, { k: 'p', label: t('sa_prod') }, { k: 'qty', label: t('sa_qty'), num: 1, f: nf }, { k: 'stock', label: t('sa_stock'), num: 1, f: v => v === null ? '—' : nf(v) }, { k: 'cover', label: t('sa_cover'), num: 1, f: v => v === null ? '—' : nf(v), cls: r => r.cover !== null && r.cover < 3 ? 'bad' : '' }];
    return [kpiRow([tile({ label: t('sa_stock_h'), value: s.pieces, sub: t('sa_pcs') }), tile({ label: t('sa_out'), value: d.outOfStock.length, tone: d.outOfStock.length ? 'bad' : '' }), tile({ label: t('sa_low'), value: d.lowCover.length, tone: d.lowCover.length ? 'bad' : '' }), tile({ label: t('sa_ck_lost'), value: ck.lost, fmt: egp, sub: ck.n ? t('sa_ck_n') + ' ' + nf(ck.n) : '' })]),
      h('div', { class: 'dh-grid sa-g' }, d.outOfStock.length ? card(t('sa_out'), V.table({ name: 'out-of-stock', rows: d.outOfStock, search: false, pageSize: 6, cols }), 'wide') : null, d.lowCover.length ? card(t('sa_low'), V.table({ name: 'low-cover', rows: d.lowCover, search: false, pageSize: 6, cols }), 'wide') : null,
        card(t('sa_best'), V.table({ name: 'best-sellers', rows: d.best, rowKey: 'p', sel: Filt.f.product, onRow: r => Filt.toggle('product', r.p), pageSize: 8, cols }), 'full'),
        card(t('sa_ck'), d.checkoutsMonthly.length ? [legend([[C.pet, t('sa_ck_n')], [C.amb, t('sa_ck_rec')]]), V.bars({ rows: d.checkoutsMonthly.map(r => ({ ...r, lbl: r.m.slice(5) + '/' + r.m.slice(2, 4) })), x: 'm', series: [{ key: 'n', label: t('sa_ck_n'), color: C.pet }, { key: 'rec', label: t('sa_ck_rec'), color: C.amb }] })] : h('div', { class: 'viz-empty' }, t('sa_ck_none')), 'full'))];
  };

  P.verify = (d, cx) => {
    if (!d.hasTags) return [note('مفيش تاجات تأكيد على الأوردرات في الفترة دي. السحب بياخد التاجات من Shopify، فلو Cartsaver شغال هتظهر بعد ما يخلص السحب.', 'warn')];
    const v = d.insight, ratioBad = v.ratio && v.ratio >= 1.5 && v.enough, col = { 'متأكد': C.pet, 'ما ردّش': C.red, 'من غير تأكيد': C.amb, 'العميل لغى': C.mut };
    const parts = d.status.map(r => ({ l: r.k, n: r.orders, c: col[r.k] }));
    const head = !v.enough ? note('عدد الأوردرات المسلّمة/المرتجعة لسه قليل للمقارنة. الأرقام هتبقى أدق بعد ما السحب والشحن يكملوا.') : (ratioBad ? note('الأوردر غير المتأكد بيرجع ' + nf(v.ratio) + ' ضعف المتأكد (' + pc(v.bad.returnRate) + ' مقابل ' + pc(v.ok.returnRate) + '). فكّر في الاتصال بالعميل أو تأجيل الشحن لحد ما يتأكد.', 'bad') : note('مرتجع غير المتأكد (' + pc(v.bad.returnRate) + ') مقارب للمتأكد (' + pc(v.ok.returnRate) + ').'));
    return [kpiRow([tile({ label: 'نسبة المتأكد', value: v.confirmedShare, fmt: pc, sub: nf(v.ok.orders) + ' / ' + nf(d.total) }), tile({ label: 'ما ردّش خلال 60 دقيقة', value: v.timeoutShare, fmt: pc, tone: v.timeoutShare >= 8 ? 'bad' : '', sub: nf(v.noAns.orders) + ' ' + t('sa_orders_u') }),
      tile({ label: 'مرتجع المتأكد', value: v.ok.returnRate, fmt: pc, sub: nf(v.ok.returned) + ' / ' + nf(v.ok.delivered + v.ok.returned) }), tile({ label: 'مرتجع غير المتأكد', value: v.bad.returnRate, fmt: pc, tone: ratioBad ? 'bad' : '', sub: nf(v.bad.returned) + ' / ' + nf(v.bad.delivered + v.bad.returned) }),
      tile({ label: 'غير متأكد لسه ما اتشحنش', value: v.bad.open, tone: v.bad.open ? 'warn' : '', sub: t('sa_orders_u') })]), head,
      h('div', { class: 'dh-grid sa-g' }, card('حالة التأكيد', V.donut({ parts, unit: t('sa_orders_u'), sel: Filt.f.vs, onPick: p => Filt.toggle('vs', p.l) }), ''),
        card('نسبة التأكيد شهريًا', [legend([[C.pet, 'متأكد %'], [C.red, 'ما ردّش %']]), V.line({ rows: d.monthly.map(r => ({ ...r, lbl: r.m.slice(5) + '/' + r.m.slice(2, 4) })), x: 'lbl', series: [{ key: 'okShare', label: 'متأكد %', color: C.pet, area: true, fmt: pc }, { key: 'timeoutShare', label: 'ما ردّش %', color: C.red, fmt: pc }], link: false })], 'wide'),
        card('المحافظات: نسبة المتأكد', d.prov.length ? V.hbars({ rows: d.prov.map(r => ({ k: r.k, v: r.okShare })), label: 'k', value: 'v', vlabel: 'متأكد %', sel: Filt.f.prov, onPick: r => Filt.toggle('prov', r.k) }) : h('div', { class: 'viz-empty' }, t('sa_nodata')), ''),
        card('مقارنة الحالات', V.table({ name: 'verify', rows: d.status, rowKey: 'k', sel: Filt.f.vs, onRow: r => Filt.toggle('vs', r.k), search: false, pageSize: 6, cols: [{ k: 'k', label: 'الحالة' }, { k: 'orders', label: t('sa_ords'), num: 1, f: nf }, { k: 'share', label: 'النسبة', num: 1, f: pc }, { k: 'cancelRate', label: t('sa_k_cancel'), num: 1, f: pc }, { k: 'returnRate', label: 'مرتجع الكوريير', num: 1, f: pc }, { k: 'refundRate', label: 'استرداد', num: 1, f: pc }] }), 'wide')) ];
  };

  P.health = (d, cx) => {
    const q = d.quality, st = cx.status || {}, df = d.diff, run = !!st.running, canAdmin = can('config'), fIn = h('input', { type: 'date', class: 'inp', value: st.backfillFrom || (new Date().getFullYear() + '-01-01') });
    const act = (a, args) => async e => { await busy(e.currentTarget, async () => { try { await api(a, args || {}); toast('تم', 'ok', 2500); cx.reload(true); } catch (err) { toast(err.message, 'bad', 7000); } }); };
    const ph = (n, tot) => tot ? nf(Math.round(n / tot * 1000) / 10) + '%' : '—';
    return [kpiRow([tile({ label: t('sa_rows'), value: d.coverage.rows }), tile({ label: t('sa_gap'), value: df ? df.gap : 0, tone: df && Math.abs(df.gap) > 5 ? 'bad' : '', sub: df ? dlab(df.from) + ' ←' : '' }), tile({ label: t('sa_writes'), value: st.writesToday || 0, sub: '/ ' + nf(st.writesCap || 0) })]),
      h('div', { class: 'dh-grid sa-g' },
        card(t('sa_status'), h('div', { class: 'sa-hl' }, h('p', null, h('i', { class: 'sw ' + (run ? '' : 'warn'), style: run ? { background: C.pet } : null }), run ? t('sa_running') + ' (' + nf(st.job.count) + ')' : st.backfillDone ? t('sa_done') : t('sa_idle')),
          h('p', { class: 'muted small' }, t('sa_cov') + ': ' + (d.coverage.from ? dlab(d.coverage.from) + ' → ' + dlab(d.coverage.to) : '—') + ' · ' + t('sa_tier' + (st.tier || 0))),
          canAdmin ? h('div', { class: 'sa-hb' }, h('label', null, t('sa_from'), fIn), h('button', { class: 'btn primary small', onclick: e => act('saStart', { from: fIn.value })(e) }, t('sa_start')), h('button', { class: 'btn small', onclick: act('saRun') }, t('sa_run')), h('button', { class: 'btn small', onclick: act('saStop') }, t('sa_stop'))) : null), 'wide'),
        card(t('sa_q'), V.hbars({ rows: [{ k: 'عنوان ناقص', v: q.noProv }, { k: 'عميل ناقص', v: q.noCust }, { k: 'قناة غير معروفة', v: q.noChan }, { k: 'أوردر بلا أصناف', v: q.noLines }, { k: 'أوردرات تجريبية', v: q.tests }], label: 'k', value: 'v', color: C.amb }), ''),
        df ? card(t('sa_gap'), V.table({ name: 'coverage', csv: false, rows: [{ a: 'Raff', n: df.raff }, { a: 'Shopify (تحليلات)', n: df.analytics }], search: false, cols: [{ k: 'a', label: '' }, { k: 'n', label: t('sa_orders_u'), num: 1, f: nf }] }), '') : null,
        card(t('sa_ck'), h('div', { class: 'sa-hl' }, h('p', null, t('sa_ck_n') + ': ' + nf(d.counts.checkouts)), h('p', null, 'بنود الأوردرات: ' + nf(d.counts.lines)), h('p', null, 'استرداد: ' + nf(d.counts.refunds)), st.ckNote ? h('p', { class: 'muted small' }, st.ckNote) : null), ''))];
  };

  /* ---------- أقسام منقولة من التحليلات القديمة ---------- */
  const rngDays = () => { const r = Range.resolve(); return Math.min(Math.max(Math.round((Date.parse(r.to + 'T12:00:00') - Date.parse(r.from + 'T12:00:00')) / 864e5) + 1, 1), 90); };
  async function extTeam(box) {
    const a = await api('analytics', { days: rngDays() });
    const pk = (a.picking || []).map(r => ({ ...r, lbl: String(r.d).slice(5).replace('-', '/') })), pp = a.people || [];
    const tot = pk.reduce((s, r) => s + (r.pieces || 0), 0), od = pk.reduce((s, r) => s + (r.orders || 0), 0);
    box.replaceChildren(...[kpiRow([tile({ label: t('sa_pick'), value: tot, sub: t('sa_pcs') }), tile({ label: t('sa_k_orders'), value: od, sub: t('sa_orders_u') }), tile({ label: t('sa_people'), value: pp.length })]),
      h('div', { class: 'dh-grid sa-g' }, card(t('sa_pick'), pk.length ? V.bars({ rows: pk, x: 'd', series: [{ key: 'pieces', label: t('sa_pcs_u'), color: C.pet }] }) : h('div', { class: 'viz-empty' }, t('sa_nodata')), 'full'),
        card(t('sa_people'), pp.length ? V.table({ name: 'team', rows: pp, search: false, pageSize: 12, cols: [{ k: 'user', label: 'الموظف' }, { k: 'pieces', label: t('sa_pcs_u'), num: 1, f: nf }, { k: 'orders', label: t('sa_ordn'), num: 1, f: nf }] }) : h('div', { class: 'viz-empty' }, t('sa_nodata')), 'full'))]);
  }
  async function extAnX(tab, box, reload) { const wrap = h('div', { class: 'sa-legacy' }); box.replaceChildren(wrap); await AnX(tab === 'catalog' ? 'shopify' : tab, wrap, rngDays(), reload); }

  /* ---------- الراوت ---------- */
  Routes.shop = { icon: 'bag', label: 'shop_an', perm: 'dashboard', view(main, param) {
    const sec = S_.some(x => x[0] === param) ? param : 'summary';
    V.reset(); const bar = rangeBar(), fbar = filterBar(sec), box = h('div', { class: 'sa-box' }), stat = h('small', { class: 'muted sa-stat' });
    const tabs = h('nav', { class: 'sa-tabs', 'aria-label': t('shop_an') }, S_.map(([k, ic]) => h('a', { href: '#/shop' + (k === 'summary' ? '' : '/' + k), class: 'sa-tab' + (k === sec ? ' on' : ''), 'aria-current': k === sec ? 'page' : null }, icon(ic, 18), h('span', null, t('sa_' + k)))));
    main.append(h('div', { class: 'dash-h' }, h('div', null, h('h2', null, t('shop_an')), h('small', { class: 'muted' }, t('sa_sub')), stat), h('div', { class: 'dash-h-r' }, bar)), tabs, fbar, box);
    const cx = { f: {}, status: null, reload(force) { load(force); } }; let seq = 0, timer = 0;
    async function load(force) {
      const my = ++seq, r = Range.resolve(); V.reset();
      if (EXT[sec]) { stat.textContent = ''; box.replaceChildren(skeleton()); try { if (my !== seq) return; if (sec === 'team') await extTeam(box); else await extAnX(sec, box, () => load(true)); } catch (e) { if (my === seq) box.replaceChildren(errorBox(e, () => load(true))); } return; }
       if (!box.childNodes.length || force) box.replaceChildren(skeleton());
      const [d, status] = await Promise.all([api('shopAn', { section: sec, from: r.from, to: r.to, f: Object.assign({}, cx.f, sec === 'health' ? {} : Filt.f) }).catch(e => ({ _err: e })), api('saStatus').catch(() => null)]);
      if (my !== seq || !document.body.contains(box)) return; cx.status = status;
      stat.textContent = status && status.rows ? (dlab(status.from) + ' → ' + dlab(status.to) + ' · ' + nf(status.rows) + ' ' + t('sa_rows')) + (status.running ? ' · ' + t('sa_running') : '') : '';
      if (d._err) return box.replaceChildren(errorBox(d._err, () => load(true)));
      if (d.empty) return box.replaceChildren(h('div', { class: 'sa-empty' }, h('div', { class: 'sa-empty-i' }, icon('bag', 34)), h('h3', null, t('sa_empty_t')), h('p', { class: 'muted' }, t('sa_empty_d')),
        can('config') ? h('button', { class: 'btn primary', onclick: async e => { await busy(e.currentTarget, async () => { try { await api('saStart', {}); await api('saRun', {}); toast(t('sa_running'), 'ok', 3000); load(true); } catch (err) { toast(err.message, 'bad', 7000); } }); } }, t('sa_start')) : h('p', null, t('sa_empty_nopriv'))));
      let out; try { out = P[sec](d, cx); } catch (e) { console.error("SA", e.stack, Object.keys(d).join()); return box.replaceChildren(errorBox(e, () => load(true))); }
      const kids = (Array.isArray(out) ? out : [out]).flat().filter(Boolean); box.replaceChildren(...kids);
      if (status && status.running && !timer) timer = setInterval(() => { if (!document.body.contains(box)) { clearInterval(timer); return; } api('saStatus').then(s => { if (s && !s.running) { clearInterval(timer); timer = 0; load(); } }).catch(() => {}); }, 15000);
    }
    const onRange = () => { cx.f = Object.assign({}, cx.f); load(); }; Range.subs.add(onRange); const onFilt = () => load(); Filt.subs.add(onFilt); load(true);
    return () => { seq++; Range.subs.delete(onRange); Filt.subs.delete(onFilt); if (fbar._off) fbar._off(); if (bar._off) bar._off(); if (timer) clearInterval(timer); V.reset(); };
  } };
  window.SA_RANGE = Range;
  window.SAKIT = { Range, rangeBar, tile, kpiRow, card, note, skeleton, legend, dlab, pills };
})();
