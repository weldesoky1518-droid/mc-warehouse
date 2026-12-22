/* ===== v9: رئيسية جديدة + شاشة الفلوس الضايعة + أيقونة العملة ===== */
ICONS.chev = 'M15 6l-6 6 6 6';
ICONS.coin = 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.6 9.6c.5-.9 1.4-1.4 2.4-1.4 1.4 0 2.5.8 2.5 2s-1.1 1.7-2.5 2-2.5.8-2.5 2 1.1 2 2.5 2c1 0 1.9-.5 2.4-1.4M12 6.6v1.6m0 7.6v1.6';
(function () { const add = (L, o) => { for (const k in o) if (!(k in I18N[L])) I18N[L][k] = o[k]; };
add('ar', { days: 'يوم', money: 'الفلوس الضايعة', money_hint: 'قيمة الشحنات والأوردرات المعطلة بالجنيه (من غير الشحن)', money_ret: 'مرتجعات ما وصلتش المخزن', money_part: 'مرتجعات استلام ناقص', money_short: 'أوردرات واقفة لنقص', egp: 'جنيه', parcels: 'شحنة', money_open: 'عرض التفاصيل', money_top: 'أغلى الشحنات اللي لسه ما وصلتش', money_age: 'بقالها كام يوم', money_none: 'مفيش فلوس ضايعة دلوقتي', money_empty: 'ارفع تقرير J&T وامسح المرتجعات علشان تظهر الأرقام.', money_unmatched: 'قطع اتمسحت وما ظهرتش في تقرير J&T', money_items: 'أصناف بتوقّف أوردرات', grp_ops: 'العمليات', grp_track: 'المتابعة', grp_admin: 'الإدارة', nav_more: 'المزيد', rc_title: 'ما ضاع لحد دلوقتي', hello: 'أهلًا', todo_ready: 'أوردر جاهز للتحضير', todo_short: 'أوردر ناقص', todo_putaway: 'قطعة مرتجع تتوزّع على الأماكن', todo_exc: 'استثناء مفتوح', todo_held: 'أوردر موقوف', stock_now: 'المخزون الفعلي', items_n: 'صنف', gap_n: 'أصناف فيها فرق', more_details: 'تفاصيل أكتر', d0_3: 'من 0 لـ 3', d4_7: 'من 4 لـ 7', d8: 'أكتر من 7' });
add('en', { days: 'days', money: 'Lost money', money_hint: 'Value of stuck parcels and orders in EGP (shipping excluded)', money_ret: 'Returns not received', money_part: 'Returns received short', money_short: 'Orders blocked by shortage', egp: 'EGP', parcels: 'parcels', money_open: 'View details', money_top: 'Highest-value parcels still missing', money_age: 'Days waiting', money_none: 'No lost money right now', money_empty: 'Upload the J&T report and scan returns to see numbers.', money_unmatched: 'Pieces scanned but missing from the J&T report', money_items: 'Items blocking orders', grp_ops: 'Operations', grp_track: 'Follow-up', grp_admin: 'Admin', nav_more: 'More', rc_title: 'Lost so far', hello: 'Hello', todo_ready: 'orders ready to pick', todo_short: 'orders short', todo_putaway: 'returned pieces to put away', todo_exc: 'open exceptions', todo_held: 'orders on hold', stock_now: 'Stock on hand', items_n: 'items', gap_n: 'items with a gap', more_details: 'More details', d0_3: '0 to 3', d4_7: '4 to 7', d8: 'Over 7' }); })();

function receipt(m, compact) {
  const r = m.returns, s = m.shortage, row = (label, n, v, href) => h(href ? 'a' : 'li', href ? { href } : null, h('span', null, label, n !== null ? h('small', null, ' · ' + fmt(n)) : null), h('i', { class: 'dots' }), h('b', null, fmt(v)));
  const lines = [row(t('money_ret'), r.notReceivedCount, r.notReceivedValue, can('courier') ? '#/courier' : null), row(t('money_part'), r.partialCount, r.partialValue, can('courier') ? '#/courier' : null), row(t('money_short'), s.orders, s.value, can('picking') ? '#/picking' : null)];
  return h('section', { class: 'receipt', 'aria-label': t('money') },
    h('div', { class: 'rc-tape' }, h('span', null, t('rc_title')), h('span', { class: 'ltr' }, m.asOf)),
    h('div', { class: 'rc-total' }, h('b', null, fmt(m.total)), h('span', null, t('egp'))),
    h('div', { class: 'rc-sub' }, t('money_hint')),
    h('ul', { class: 'rc-lines' }, lines.map(l => l.tagName === 'A' ? h('li', null, l) : l)),
    compact ? h('div', { class: 'rc-foot' }, h('a', { class: 'btn', href: '#/money' }, t('money_open'))) : null);
}

Routes.money = { icon: 'coin', label: 'money', perm: 'dashboard', view(main) {
  const box = h('div'); main.append(pageHead(t('money')), box);
  (async function load() {
    box.replaceChildren(spinner());
    try {
      const m = await api('lostMoney'); box.replaceChildren();
      if (!m.total && !m.returns.unmatchedScanned) return box.append(h('div', { class: 'card empty' }, h('b', null, t('money_none')), h('p', { class: 'muted' }, t('money_empty'))));
      box.append(receipt(m, false));
      box.append(h('h4', { class: 'sec-h' }, t('money_age')), h('div', { class: 'age-row' }, [['d0_3', m.returns.aging.d0_3], ['d4_7', m.returns.aging.d4_7], ['d8', m.returns.aging.d8]].map(([k, v]) => h('div', { class: k === 'd8' && v ? 'old' : '' }, h('b', null, fmt(v)), h('small', { class: 'muted' }, t(k))))));
      if (m.returns.top.length) box.append(h('h4', { class: 'sec-h' }, t('money_top')), h('div', { class: 'card' }, m.returns.top.map(x => h('div', { class: 'shp' }, h('b', { class: 'ltr' }, x.waybill), h('b', null, fmt(x.value) + ' ' + t('egp')), h('small', null, x.order ? '#' + x.order : '', x.reason ? ' · ' + x.reason : ''), h('small', { class: x.age > 7 ? 'age old' : 'age' }, fmt(x.age) + ' ' + t('days'))))));
      if (m.shortage.topItems && m.shortage.topItems.length) box.append(h('h4', { class: 'sec-h' }, t('money_items')), h('div', { class: 'card' }, m.shortage.topItems.map(x => h('div', { class: 'shp' }, h('span', null, x.title || x.sku || x.upc), h('b', null, fmt(x.short || x.qty || 0)), h('small', { class: 'ltr' }, x.sku || x.upc || '')))));
      if (m.returns.unmatchedScanned) box.append(h('p', { class: 'muted small' }, t('money_unmatched') + ': ' + fmt(m.returns.unmatchedScanned)));
      box.append(h('p', { class: 'foot-note' }, m.note));
    } catch (e) { box.replaceChildren(errorBox(e, load)); }
  })();
} };

Routes.home.view = function (main) {
  const box = h('div'), shBox = h('div', { class: 'muted small sh-line' });
  async function shStatus() { try { const s = await api('shopifyStatus'); shBox.textContent = s.running ? t('hm_sh_running') + ' (' + fmt(s.count) + ')' : (s.last ? t('hm_sh_last') + ': ' + s.last : ''); } catch (e) {} }
  async function refreshAll(e) {
    await busy(e.currentTarget, async () => {
      const steps = [['hm_s1', 'shopifyRefresh', 290000], ['hm_s2', 'pickingRefresh', 290000], ['hm_s3', 'refreshStock', 120000]], notes = [];
      for (const [k, act, to] of steps) { shBox.textContent = t('hm_all_steps', { s: t(k) }); try { const r = await api(act, {}, { timeout: to }); if (r.partial) notes.push(r.message); } catch (err) { notes.push(t(k) + ': ' + err.message); } }
      toast(notes.length ? notes.join(' | ') : t('hm_all_ok'), notes.length ? 'warn' : 'ok', 9000); shStatus(); load();
    });
  }
  main.append(h('p', { class: 'greet' }, t('hello') + ' ', h('b', null, App.user.name)), box, shBox);
  if (can('sync')) main.insertBefore(h('div', { class: 'row' }, h('span'), h('button', { class: 'btn small', onclick: refreshAll }, icon('refresh', 16), ' ', t('hm_all_btn'))), box);
  shStatus();
  const todo = (n, label, href, tone, perm) => (perm === undefined || can(perm)) && n ? h('a', { href, class: tone }, h('b', null, fmt(n)), h('span', null, label), icon('chev', 18)) : null;
  async function load() {
    const cached = store.get('cache:home', null); if (cached) draw(cached, null); else box.replaceChildren(spinner());
    const money = null; /* تاب الفلوس الضايعة موقوف مؤقتًا */
    try { const m = await api('home'); store.set('cache:home', m); draw(m, money); } catch (e) { if (!cached) box.replaceChildren(errorBox(e, load)); }
  }
  function draw(m, money) {
    box.replaceChildren();
    if (money && (money.total || money.returns.notReceivedCount || money.shortage.orders)) box.append(receipt(money, true));
    const go = (perm, href) => can(perm) ? href : null, z = (n, bad) => n ? bad : 'ok', sec = k => h('h4', { class: 'sec-h' }, t(k));
    box.append(sec('hm_grp_tasks'), h('div', { class: 'grid stats' },
      stat(t('todo_ready'), fmt(m.readyOrders), null, 'ok', go('picking', '#/picking'), 'list'), stat(t('todo_short'), fmt(m.shortOrders), null, z(m.shortOrders, 'bad'), go('picking', '#/picking'), 'alert'),
      stat(t('todo_held'), fmt(m.held), null, z(m.held, 'warn'), go('picking', '#/picking/held'), 'pause'), stat(t('todo_putaway'), fmt(m.putawayPieces), null, z(m.putawayPieces, 'warn'), go('putaway', '#/returns/putaway'), 'inbox'),
      stat(t('todo_exc'), fmt(m.openExc), null, z(m.openExc, 'warn'), go('exceptions', '#/exceptions'), 'alert')));
    box.append(sec('hm_grp_stock'), h('div', { class: 'grid stats' },
      stat(t('stock_now'), fmt(m.erp), m.erpItems != null ? fmt(m.erpItems) + ' ' + t('items_n') : null, '', go('compare', '#/compare'), 'box'),
      stat(t('shopify'), fmt(m.shopifyAll), m.shopifyInStock != null ? fmt(m.shopifyInStock) + ' ' + t('items_n') : null, '', go('compare', '#/compare'), 'tag'),
      stat(t('gap_n'), fmt(m.gapES), null, z(m.gapES, 'warn'), go('compare', '#/compare'), 'scale')));
    box.append(sec('hm_grp_today'), h('div', { class: 'grid stats' },
      stat(t('received'), fmt(m.recvToday), null, '', null, 'inbox'), stat(t('sold'), fmt(m.soldToday), null, '', null, 'tag'), stat(t('returned'), fmt(m.retToday), null, '', null, 'returns'),
      stat(t('hm_reorder'), fmt(m.reorderCount), null, z(m.reorderCount, 'warn'), go('compare', '#/compare/reorder'), 'list'), stat(t('no_loc'), fmt(m.noLoc), t('hm_items'), z(m.noLoc, 'warn'), null, 'pin'),
      stat(t('alerts'), fmt(m.alerts), t('hm_items'), z(m.alerts, 'bad'), null, 'alert')));
    box.append(h('div', { class: 'foot-note' }, t('updated') + ': ' + m.updated));
  }
  load();
};

/* ===== v9.1: التحليلات (تابات + رسوم SVG بدون مكتبات) ===== */
ICONS.chart = ICONS.chart || 'M4 20V10m6 10V4m6 16v-8m4 8H2';
(function () { const add = (L, o) => { for (const k in o) I18N[L][k] = o[k]; };
add('ar', { sb_on: 'شغال على النسخة الاحتياطية: كل حاجة شغالة، والتغييرات بترجع للقاعدة الأساسية لوحدها', cfg_standby: 'الاحتياطي', sb_title: 'القاعدة الاحتياطية', sb_ready: 'جاهزة', sb_copying: 'بتتنسخ', sb_live: 'شغالة دلوقتي', sb_off: 'متوقفة', sb_core: 'الجداول الأساسية', sb_big: 'أصناف Shopify (بتتنسخ على أيام)', sb_journal: 'تغييرات مستنية الرجوع', sb_drift: 'في فرق بين القاعدتين. اعمل تحقق أو نسخ كامل.', sb_err: 'آخر خطأ في النسخ', sb_test: 'جرّب وضع الطوارئ', sb_test_hint: 'التطبيق هيشتغل على الاحتياطي لمدة 15 دقيقة كحد أقصى.', sb_back: 'رجوع للأساسي', sb_verify: 'تحقق من التطابق', sb_reseed: 'نسخ كامل من جديد', sb_reseed_q: 'هيمسح الاحتياطي وينسخ كل حاجة من الأول على مدار أيام. متأكد؟', sb_test_q: 'التطبيق هيشتغل على القاعدة الاحتياطية دلوقتي. أي تغيير هيترجع للأساسي بعد كده. تكمل؟', sb_wait: 'استنى الحد اليومي للنسخ', sb_none: 'الاحتياطي مش مفعّل على السيرفر.', sb_since: 'من', sb_why: 'السبب', sb_rows: 'صف', cached_at: 'بتشوف نسخة محفوظة من الساعة', cfg_usage: 'الاستهلاك', us_title: 'استهلاك قاعدة البيانات النهارده', us_reads: 'القراءات', us_writes: 'الكتابات', us_left: 'متبقي', us_reset: 'بيتصفّر بعد', us_hours: 'ساعة', us_top: 'أكتر استعلامات بتقرا', us_rows: 'صف', us_times: 'مرة', us_refresh: 'تحديث', us_warn: 'استهلاك قاعدة البيانات وصل', us_setup_h: 'عشان العدّاد يشتغل محتاج ربط واحد', us_s1: 'افتح Cloudflare وادخل على صفحة API Tokens.', us_s2: 'اعمل توكن جديد بصلاحية واحدة: Account Analytics Read.', us_s3: 'افتح الـ Worker ← Settings ← Variables and Secrets.', us_s4: 'ضيف سر باسم CF_API_TOKEN وحط فيه التوكن.', us_s5: 'ضيف متغير باسم CF_ACCOUNT_ID وحط فيه رقم حسابك (من رابط لوحة Cloudflare).', us_s6: 'اعمل Deploy وارجع هنا.', us_note: 'متبعتش التوكن في أي شات.', degraded: 'وضع الطوارئ: عمليات محفوظة على جهازك وهتتبعت تلقائي', analytics: 'التحليلات', an_ov: 'نظرة عامة', an_items: 'الأصناف', an_team: 'الفريق', an_orders: 'أوردرات', an_sales: 'المبيعات', an_avg: 'متوسط الأوردر', an_cancel: 'الإلغاء', an_trend: 'الأوردرات يوميًا', an_sales_trend: 'المبيعات يوميًا', an_top: 'أكتر الأصناف طلبًا', an_pick: 'قطع اتحضّرت يوميًا', an_people: 'أداء الفريق', an_none: 'لسه مفيش بيانات كفاية', an_last: 'آخر', an_pcs: 'قطعة', an_ord: 'أوردر', an_stock: 'المخزون الحالي', an_d7: '7 أيام', an_d30: '30 يوم', an_d90: '90 يوم' });
add('en', { sb_on: 'Running on the standby database: everything works and changes sync back automatically', cfg_standby: 'Standby', sb_title: 'Standby database', sb_ready: 'Ready', sb_copying: 'Copying', sb_live: 'Live now', sb_off: 'Off', sb_core: 'Core tables', sb_big: 'Shopify items (copied over days)', sb_journal: 'Changes waiting to sync back', sb_drift: 'The two databases differ. Run verify or a full copy.', sb_err: 'Last copy error', sb_test: 'Try emergency mode', sb_test_hint: 'The app runs on the standby for up to 15 minutes.', sb_back: 'Back to main', sb_verify: 'Verify match', sb_reseed: 'Full copy again', sb_reseed_q: 'This wipes the standby and copies everything again over several days. Sure?', sb_test_q: 'The app will run on the standby database now. Changes sync back afterwards. Continue?', sb_wait: 'Waiting for the daily copy budget', sb_none: 'Standby is not enabled on the server.', sb_since: 'since', sb_why: 'Reason', sb_rows: 'rows', cached_at: 'Showing a copy saved at', cfg_usage: 'Usage', us_title: 'Database usage today', us_reads: 'Reads', us_writes: 'Writes', us_left: 'left', us_reset: 'Resets in', us_hours: 'h', us_top: 'Top reading queries', us_rows: 'rows', us_times: 'times', us_refresh: 'Refresh', us_warn: 'Database usage reached', us_setup_h: 'One-time link needed for the meter', us_s1: 'Open Cloudflare, go to API Tokens.', us_s2: 'Create a token with one permission: Account Analytics Read.', us_s3: 'Open the Worker, Settings, Variables and Secrets.', us_s4: 'Add a secret named CF_API_TOKEN with the token.', us_s5: 'Add a variable named CF_ACCOUNT_ID with your account ID.', us_s6: 'Deploy, then come back here.', us_note: 'Never paste the token in any chat.', degraded: 'Safe mode: actions are saved on your device and will sync automatically', analytics: 'Analytics', an_ov: 'Overview', an_items: 'Items', an_team: 'Team', an_orders: 'Orders', an_sales: 'Sales', an_avg: 'Avg. order', an_cancel: 'Cancelled', an_trend: 'Orders per day', an_sales_trend: 'Sales per day', an_top: 'Top ordered items', an_pick: 'Pieces picked per day', an_people: 'Team performance', an_none: 'Not enough data yet', an_last: 'Last', an_pcs: 'pcs', an_ord: 'orders', an_stock: 'Current stock', an_d7: '7 days', an_d30: '30 days', an_d90: '90 days' }); })();
const NS = 'http://www.w3.org/2000/svg';
function barChart(data, key, label) {   // data: [{d, ...}]
  const W = 600, H = 150, p = 22, max = Math.max(1, ...data.map(x => x[key] || 0)), bw = (W - p * 2) / Math.max(1, data.length);
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `0 0 ${W} ${H + 18}`); svg.setAttribute('class', 'chart'); svg.style.direction = 'ltr'; svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', label);
  const mk = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  svg.append(mk('line', { x1: p, x2: W - p, y1: H, y2: H, class: 'ax' }));
  data.forEach((x, i) => { const v = x[key] || 0, bh = Math.round(v / max * (H - 14)), r = mk('rect', { x: p + i * bw + bw * .15, y: H - bh, width: Math.max(2, bw * .7), height: Math.max(v ? 2 : 0, bh), rx: 2, class: 'cbar' }); const tt = mk('title', {}); tt.textContent = x.d + ': ' + fmt(v); r.append(tt); svg.append(r); });
  const mx = mk('text', { x: W - p, y: 10, class: 'lbl', 'text-anchor': 'end' }); mx.textContent = fmt(max); svg.append(mx);
  if (data.length) { const a = mk('text', { x: p, y: H + 14, class: 'lbl' }), b = mk('text', { x: W - p, y: H + 14, class: 'lbl', 'text-anchor': 'end' }); a.textContent = data[0].d.slice(5); b.textContent = data[data.length - 1].d.slice(5); svg.append(a, b); }
  return svg;
}
Routes.analytics = { icon: 'chart', label: 'analytics', perm: 'dashboard', view(main, tab) {
  const rng = Number(store.get('an:days', 30)) || 30;
  const tabs = h('div', { class: 'seg tabs' }, [['', 'an_ov'], ['items', 'an_items'], ['team', 'an_team'], ['onhand', 'an_oh'], ['shopify', 'an_sh'], ['shipping', 'an_ship']].map(x => h('a', { class: (tab || '') === x[0] ? 'on' : '', href: '#/analytics' + (x[0] ? '/' + x[0] : '') }, t(x[1]))));
  const days = h('div', { class: 'seg' }, [7, 30, 90].map(n => h('button', { class: n === rng ? 'on' : '', onclick: () => { store.set('an:days', n); Shell.render(); } }, t('an_d' + n))));
  const box = h('div'); main.append(pageHead(t('analytics')), tabs, h('div', { class: 'row' }, days, h('span')), box);
  (async function load() {
    box.replaceChildren(spinner());
    try {
      if (tab === 'onhand' || tab === 'shopify' || tab === 'shipping') return await AnX(tab, box, rng, load);
      const a = await api('analytics', { days: rng }); box.replaceChildren();
      const kpi = (l, v, s) => h('div', { class: 'kpi' }, h('small', { class: 'muted' }, l), h('b', null, v), s ? h('small', { class: 'muted' }, s) : null);
      if (!tab) {
        if (!a.totals.orders) return box.append(h('div', { class: 'card empty' }, h('b', null, t('an_none'))));
        box.append(h('div', { class: 'kpis' }, kpi(t('an_orders'), fmt(a.totals.orders)), kpi(t('an_sales'), fmt(a.totals.sales), t('egp')), kpi(t('an_avg'), fmt(a.totals.avgOrder), t('egp')), kpi(t('an_cancel'), a.totals.cancelRate + '%')),
          h('h4', { class: 'sec-h' }, t('an_trend')), h('div', { class: 'card' }, barChart(a.daily, 'orders', t('an_trend'))),
          h('h4', { class: 'sec-h' }, t('an_sales_trend')), h('div', { class: 'card' }, barChart(a.daily, 'sales', t('an_sales_trend'))),
          a.stock && a.stock.pieces ? h('p', { class: 'muted small' }, t('an_stock') + ': ' + fmt(a.stock.pieces) + ' ' + t('an_pcs')) : null);
      } else if (tab === 'items') {
        box.append(h('h4', { class: 'sec-h' }, t('an_top')), a.top.length ? h('div', { class: 'card' }, a.top.map(x => h('div', { class: 'shp' }, h('span', null, x.title || x.sku), h('b', null, fmt(x.qty)), h('small', { class: 'ltr' }, x.sku || '')))) : h('div', { class: 'card empty' }, h('b', null, t('an_none'))));
      } else {
        box.append(h('h4', { class: 'sec-h' }, t('an_pick')), a.picking.length ? h('div', { class: 'card' }, barChart(a.picking, 'pieces', t('an_pick'))) : h('div', { class: 'card empty' }, h('b', null, t('an_none'))),
          h('h4', { class: 'sec-h' }, t('an_people')), a.people.length ? h('div', { class: 'card' }, a.people.map(x => h('div', { class: 'shp' }, h('b', null, x.user), h('span', null, fmt(x.pieces) + ' ' + t('an_pcs')), h('small', null, fmt(x.orders) + ' ' + t('an_ord'))))) : null);
      }
    } catch (e) { box.replaceChildren(errorBox(e, load)); }
  })();
} };

/* شريط وضع الطوارئ + استئناف الإرسال عند فتح التطبيق */
(function () { const bar = document.createElement('div'); bar.id = 'deg-bar'; bar.setAttribute('role', 'status'); document.body.append(bar); Outbox.banner(); if (Outbox.items.length) Outbox.kick(3000); window.addEventListener('online', () => Outbox.kick(500)); })();
