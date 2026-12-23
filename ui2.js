/* ===== v12: لوحة تحكم هادية =====
   منطقتين: المخزن (أزرق كحلي) وخدمة العملاء (أخضر). سايدبار بقايمة وبحث، شريط فلاتر، كروت أرقام، وتابات شرايح.
   الملف ده بيغلّف الشل القديم من غير ما يلمس منطق الشاشات. */
(function () {
  const add = (L, o) => { for (const k in o) I18N[L][k] = o[k]; };
  Object.assign(ICONS, {
    star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
    logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
    bubble: 'M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z',
    clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
    scale: 'M12 3v18M6 21h12M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z',
    grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', tag: 'M3 12V4h8l10 10-8 8zM7.5 8h.01',
  });
  add('ar', { area_wh: 'المخزن', area_cs: 'خدمة العملاء', area_sw: 'المنطقة', grp_cs: 'الأقسام', logout_n: 'خروج',
    cs_missing_s: 'أوردرات فيها قطعة خلصت: ابدأ المحادثة مع العميل وتابع الرد', cs_requests_s: 'اختيارات العملاء اللي بتستنى موافقتك قبل تعديل الأوردر',
    cs_chats_s: 'كل المحادثات: مين رد، مين اختار، ومين محتاج موظف', cs_feedback_s: 'رأي العميل في التوصيل والمنتج والخدمة بعد الاستلام', cs_analytics_s: 'أرقام الأداء، أسباب التحويل، وأكتر شكاوى',
    nv_cs: 'العملاء', nv_wh: 'المخزن', nv_missing: 'الناقصة', nv_requests: 'الطلبات', nv_chats: 'المحادثات', nv_feedback: 'الفيدباك', nv_analytics: 'التحليلات', hello_n: 'أهلاً', pending_n: 'بانتظار قرارك', refresh_n: 'تحديث', hm_grp_tasks: 'محتاج تدخل دلوقتي', hm_grp_stock: 'المخزون', hm_grp_today: 'حركة النهارده وتنبيهات', search_n: 'بحث في القوائم', fb_period: 'الفترة', fb_period_s: 'الأرقام فوق لحظية، والفترة بتخص كفاءة الموظفين', staff_t: 'كفاءة الموظفين', staff_pcs: 'قطعة', staff_ord: 'أوردر' });
  add('en', { area_wh: 'Warehouse', area_cs: 'Customer service', area_sw: 'Area', grp_cs: 'Sections', logout_n: 'Sign out',
    cs_missing_s: 'Orders with a missing item: start the chat and follow the reply', cs_requests_s: 'Customer choices waiting for your approval before the order changes',
    cs_chats_s: 'Every chat: who replied, who chose, who needs a person', cs_feedback_s: 'What customers say about delivery, product and service after receiving', cs_analytics_s: 'Performance, handoff reasons and top complaints',
    nv_cs: 'Service', nv_wh: 'Warehouse', nv_missing: 'Missing', nv_requests: 'Requests', nv_chats: 'Chats', nv_feedback: 'Feedback', nv_analytics: 'Analytics', hello_n: 'Hello', pending_n: 'waiting for you', refresh_n: 'Refresh', hm_grp_tasks: 'Needs attention', hm_grp_stock: 'Stock', hm_grp_today: 'Today and alerts', search_n: 'Search menu', fb_period: 'Period', fb_period_s: 'Figures above are live; the period applies to staff productivity', staff_t: 'Staff productivity', staff_pcs: 'pcs', staff_ord: 'orders' });

  /* ---- الألوان: c للتعبئة (بخط أبيض)، l للأيقونة على خلفية غامقة ---- */
  const mix = (hex, to, a) => { const n = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const [r, g, b] = n(hex), [R, G, B] = n(to); return '#' + [r + (R - r) * a, g + (G - g) * a, b + (B - b) * a].map(v => Math.round(v).toString(16).padStart(2, '0')).join(''); };
  const hue = (c, l) => ({ c, l: l || mix(c, '#ffffff', .55) });
  const WH = { home: hue('#9A6B00'), picking: hue('#1B8A57'), putaway: hue('#2F6FDB'), returns: hue('#D44A2F'), handover: hue('#5B5FD0'), courier: hue('#0C7F98'), analytics: hue('#7A4FD1'),
    lookup: hue('#475A73'), compare: hue('#0B7F7F'), exceptions: hue('#C23B35'), adjustments: hue('#9A6B00'), performance: hue('#2A7DA0'), import: hue('#566A85'), ask: hue('#7A4FD1'),
    locations: hue('#566A85'), config: hue('#566A85'), users: hue('#566A85'), audit: hue('#566A85'), settings: hue('#566A85'), money: hue('#9A6B00'), receiving: hue('#2F6FDB'), count: hue('#0B7F7F') };
  const CS_TABS = [
    { k: '', label: 'cs_missing', sub: 'cs_missing_s', icon: 'alert', ...hue('#B8520B', '#FFB57E') },
    { k: 'requests', label: 'cs_requests', sub: 'cs_requests_s', icon: 'check', ...hue('#6D4AC9', '#C7B6FF') },
    { k: 'chats', label: 'cs_chats', sub: 'cs_chats_s', icon: 'chat', ...hue('#0B7F79', '#6FE3D8') },
    { k: 'feedback', label: 'cs_feedback', sub: 'cs_feedback_s', icon: 'star', ...hue('#C73B65', '#FFA3BE') },
    { k: 'analytics', label: 'cs_analytics', sub: 'cs_analytics_s', icon: 'chart', ...hue('#2563C9', '#A5C7FF') },
  ];
  const csTab = p => CS_TABS.find(x => x.k === (p || '')) || CS_TABS[0];
  const areaOf = name => name === 'chatbot' ? 'cs' : 'wh';
  const rgba = (hex, a) => { const n = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); return `rgba(${n[0]},${n[1]},${n[2]},${a})`; };
  const tint = (el, c) => { el.style.setProperty('--c', c.c); el.style.setProperty('--l', c.l); el.style.setProperty('--t', rgba(c.c, .12)); return el; };
  const meta = (name, param) => { if (name === 'chatbot') { const x = csTab(param); return { c: x, icon: x.icon, sub: t(x.sub) }; } return { c: WH[name] || WH.home, icon: (Routes[name] || {}).icon || 'box', sub: '' }; };
  window.RaffUI = { meta, CS_TABS, csTab };

  /* ---- عدّاد "بانتظار قرارك" في تاب الطلبات ---- */
  const pend = { n: null, at: 0 };
  async function pending(force) {
    if (!can('chatbot')) return null;
    if (!force && pend.n !== null && Date.now() - pend.at < 45000) return pend.n;
    try { const d = await api('reqList', { status: 'pending' }); pend.n = (d.requests || []).length; pend.at = Date.now(); } catch (e) { /* العدّاد مش أساسي */ }
    return pend.n;
  }
  const paintBadge = n => document.querySelectorAll('[data-badge=requests]').forEach(b => { b.textContent = n ? fmt(n) : ''; b.hidden = !n; });
  window.RaffUI.refreshBadge = () => pending(true).then(paintBadge);

  const today = () => new Date().toLocaleDateString(LANG === 'en' ? 'en-GB' : 'ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
  const initial = s => (String(s || '?').trim()[0] || '?').toUpperCase();

  Shell.render = function () {
    if (this.cleanup) { try { this.cleanup(); } catch (e) {} this.cleanup = null; }
    const root = $('#app'); root.replaceChildren();
    if (!App.apiUrl) return root.append(ApiSetup());
    if (!App.token || !App.user) return root.append(Login());
    if (store.get('mustChange', false)) return root.append(ForceChange());
    const r = this.route(), def = Routes[r.name] || Routes.home;
    if (def.perm && !can(def.perm)) { this.go('home'); return; }
    const cur = Routes[r.name] ? r.name : 'home', area = areaOf(cur), allowed = k => Routes[k] && Routes[k].nav !== false && (!Routes[k].perm || can(Routes[k].perm));
    const m = meta(cur, r.param), csOk = can('chatbot');
    const csTabNow = area === 'cs' ? csTab(r.param) : null;
    const dest = (k, c, ic, label, on, badgeKey) => tint(h('a', { href: k, class: 'sb-i' + (on ? ' on' : '') }, h('span', { class: 'sb-ic' }, icon(ic, 20)), h('span', { class: 'sb-t' }, label), badgeKey ? h('em', { class: 'sb-n', 'data-badge': badgeKey, hidden: true }) : null), c);
    const wlink = k => dest('#/' + k, WH[k] || WH.home, Routes[k].icon, t(Routes[k].label || k), k === cur);
    const areaSwitch = () => csOk ? h('div', { class: 'area-sw', role: 'tablist', 'aria-label': t('area_sw') },
      h('a', { href: '#/home', role: 'tab', class: area === 'wh' ? 'on' : '', 'aria-selected': area === 'wh' }, icon('box', 16), t('area_wh')),
      h('a', { href: '#/chatbot', role: 'tab', class: area === 'cs' ? 'on' : '', 'aria-selected': area === 'cs' }, icon('chat', 16), t('area_cs'))) : null;

    /* القايمة الجانبية */
    let items;
    if (area === 'cs') items = [h('h6', null, t('grp_cs')), ...CS_TABS.map(x => dest('#/chatbot' + (x.k ? '/' + x.k : ''), x, x.icon, t(x.label), x === csTabNow, x.k === 'requests' ? 'requests' : null))];
    else items = [wlink('home'), ...NAV_GROUPS.map(g => { const ks = g[1].filter(allowed); return ks.length ? [h('h6', null, t(g[0])), ks.filter(k => k !== 'chatbot').map(wlink)] : null; }),
      App.lookerUrl && can('dashboard') ? h('a', { href: App.lookerUrl, target: '_blank', rel: 'noopener', class: 'sb-i' }, h('span', { class: 'sb-ic' }, icon('chart', 20)), h('span', { class: 'sb-t' }, t('dashboard'))) : null];
    const searchBox = () => { const inp = h('input', { type: 'search', placeholder: t('search_n'), 'aria-label': t('search_n'), autocomplete: 'off' });
      inp.addEventListener('input', () => { const q = inp.value.trim().toLowerCase(), nav = inp.closest('.side').querySelector('.sb-nav');
        nav.querySelectorAll('.sb-i').forEach(a => { a.hidden = !!q && a.textContent.toLowerCase().indexOf(q) < 0; }); nav.querySelectorAll('h6').forEach(x => { x.hidden = !!q; }); });
      return h('div', { class: 'sb-search' }, inp, icon('search', 18)); };
    const side = h('aside', { class: 'side', 'aria-label': 'sections' },
      h('div', { class: 'sb-brand' }, h('span', { class: 'logo-r' }, raffLogo(38, false)), h('div', null, h('b', null, t('app')), h('small', null, t(area === 'cs' ? 'area_cs' : 'area_wh')))),
      areaSwitch(), searchBox(), h('nav', { class: 'sb-nav' }, items),
      h('div', { class: 'sb-user' }, h('span', { class: 'sb-av', 'aria-hidden': 'true' }, initial(App.user.name)), h('div', { class: 'sb-u' }, h('b', null, App.user.name), h('small', null, App.user.role || '')),
        h('a', { class: 'sb-out', href: '#/settings', 'aria-label': t('settings'), title: t('settings') }, icon('cog', 18)),
        h('button', { class: 'sb-out', type: 'button', 'aria-label': t('logout'), title: t('logout'), onclick: () => signOut() }, icon('logout', 18))));

    /* شريط سفلي للموبايل */
    const prim = NAV_PRIMARY.filter(allowed).slice(0, 4), rest = NAV_ORDER.filter(allowed).filter(k => prim.indexOf(k) < 0 && k !== 'chatbot');
    const sheet = () => modal(t('nav_more'), h('div', null, csOk ? h('div', { class: 'sheet-grp' }, areaSwitch()) : null, NAV_GROUPS.map(g => { const ks = g[1].filter(allowed).filter(k => k !== 'chatbot'); return ks.length ? h('div', { class: 'sheet-grp' }, h('h6', null, t(g[0])), h('div', { class: 'sheet-grid' }, ks.map(k => tint(h('a', { href: '#/' + k, class: 'sg-i', onclick: () => { const b = $('.modal-back'); b && b.remove(); } }, h('span', { class: 'sb-ic' }, icon(Routes[k].icon, 20)), h('span', null, t(Routes[k].label || k))), WH[k] || WH.home)))) : null; })));
    const bn = (href, c, ic, label, on, badgeKey) => tint(h('a', { href, class: 'nav-i' + (on ? ' on' : '') }, h('span', { class: 'ni-ic' }, icon(ic, 22), badgeKey ? h('em', { class: 'sb-n', 'data-badge': badgeKey, hidden: true }) : null), h('span', null, label)), c);
    const nav = h('nav', { class: 'nav', 'aria-label': 'main' }, area === 'cs'
      ? [...CS_TABS.map(x => bn('#/chatbot' + (x.k ? '/' + x.k : ''), x, x.icon, t('nv_' + (x.k || 'missing')), x === csTabNow, x.k === 'requests' ? 'requests' : null)), csOk ? bn('#/home', WH.home, 'box', t('nv_wh'), false) : null]
      : [...prim.map(k => bn('#/' + k, WH[k] || WH.home, Routes[k].icon, t(Routes[k].label || k), k === cur)), csOk ? bn('#/chatbot', CS_TABS[2], 'chat', t('nv_cs'), false, 'requests') : null,
        rest.length ? h('button', { class: 'nav-i', onclick: sheet }, h('span', { class: 'ni-ic' }, icon('more', 22)), h('span', null, t('nav_more'))) : null]);

    /* الشريط العلوي */
    const online = h('span', { class: 'dot', id: 'net-dot', title: '' });
    const top = h('header', { class: 'top' }, h('div', { class: 'brand' }, h('span', { class: 'logo-r' }, raffLogo(32, false)), h('b', null, t('app')), h('span', { class: 'area-chip' }, t(area === 'cs' ? 'area_cs' : 'area_wh'))),
      h('div', { class: 'top-d' }, icon('clock', 16), h('span', null, today())),
      h('div', { class: 'top-r' }, online,
        h('button', { class: 'chip theme-b', type: 'button', 'aria-label': t('theme'), onclick: e => { Theme.toggle(); e.currentTarget.replaceChildren(icon(Theme.isDark() ? 'sun' : 'moon', 18)); } }, icon(Theme.isDark() ? 'sun' : 'moon', 18)),
        h('button', { class: 'chip', type: 'button', 'aria-label': t('refresh_n'), onclick: () => Shell.render() }, icon('refresh', 18))));
    const main = h('main', { class: 'main', id: 'main' }); this.main = main; main.dataset.area = area; main.dataset.route = cur;
    const shell = h('div', { class: 'shell area-' + area }, top, nav, side, main); tint(shell, m.c);
    if (csTabNow) main.dataset.tab = csTabNow.k || 'missing';
    root.append(shell);
    document.title = (area === 'cs' ? t(csTabNow.label) : t(def.label || r.name)) + ' · ' + t('app');
    const c = def.view(main, r.param); if (typeof c === 'function') this.cleanup = c;
    Shell.netDot(); decorate(main);
    if (csOk) pending(false).then(paintBadge);
  };

  /* ---- هيدر الصفحة وكروت الأرقام ---- */
  pageHead = function (title, ...right) {
    const r = Shell.route(), m = meta(r.name, r.param);
    return h('div', { class: 'page-h' }, tint(h('span', { class: 'ph-ic', 'aria-hidden': 'true' }, icon(m.icon, 22)), m.c),
      h('div', { class: 'ph-t' }, h('h2', null, title), m.sub ? h('small', { class: 'muted' }, m.sub) : null), h('div', { class: 'page-h-r' }, right));
  };
  const TONE_IC = { ok: 'check', warn: 'alert', bad: 'alert', brand: 'box' };
  stat = function (label, value, sub, tone, href, ic) {
    return h(href ? 'a' : 'div', { class: 'stat ' + (tone || ''), href: href || null }, h('span', { class: 'st-ic', 'aria-hidden': 'true' }, icon(ic && ICONS[ic] ? ic : (TONE_IC[tone] || 'list'), 18)),
      h('div', { class: 'stat-l' }, label), h('div', { class: 'stat-v' }, value), sub ? h('div', { class: 'stat-s' }, sub) : null);
  };

  /* ---- الرئيسية: شريط الفلاتر + لوحة كفاءة الموظفين (من بيانات performance الحقيقية) ---- */
  function homeExtras(main) {
    const greet = main.querySelector('.greet'); if (greet) { const m0 = meta('home'); greet.replaceWith(h('div', { class: 'page-h' }, tint(h('span', { class: 'ph-ic', 'aria-hidden': 'true' }, icon('home', 22)), m0.c), h('div', { class: 'ph-t' }, h('h2', null, greet.textContent.trim())), h('div', { class: 'hero-act' }, can('picking') ? h('a', { class: 'btn primary', href: '#/picking' }, t('picking')) : null, can('returns') ? h('a', { class: 'btn', href: '#/returns' }, t('returns')) : null))); }
    const head = main.querySelector('.page-h'), box = [...main.children].find(x => x.tagName === 'DIV' && !x.classList.contains('page-h') && !x.classList.contains('row')); if (!box || !head) return;
    let days = Number(store.get('perf:days', 7)) || 7; if ([1, 7, 30].indexOf(days) < 0) days = 7;
    const chips = h('div', { class: 'fbar-c', role: 'group' }), body = h('div', { class: 'staff' });
    const bar = h('div', { class: 'fbar' }, h('span', { class: 'fbar-i', 'aria-hidden': 'true' }, icon('clock', 20)), h('div', { class: 'fbar-t' }, h('b', null, t('fb_period') + ': ' + today()), h('small', null, t('fb_period_s'))), chips);
    head.after(bar); const rb = main.querySelector(':scope > .row .btn'); if (rb) { bar.append(rb); }
    const panel = can('performance') ? h('div', { class: 'panel' }, h('div', { class: 'panel-h' }, h('b', null, t('staff_t'))), body) : null; if (panel) main.append(panel);
    const paint = () => chips.replaceChildren(...[[1, t('today')], [7, t('d7')], [30, t('d30')]].map(x => h('button', { type: 'button', class: 'pill' + (days === x[0] ? ' on' : ''), 'aria-pressed': String(days === x[0]), onclick: () => { days = x[0]; store.set('perf:days', days); paint(); load(); } }, days === x[0] ? icon('check', 16) : null, x[1])));
    async function load() {
      if (!panel) return; body.replaceChildren(h('div', { class: 'muted small' }, t('loading')));
      try {
        const d = await api('performance', { days }); if (!document.body.contains(body)) return;
        const us = (d.users || []).slice().sort((a, b) => b.pieces - a.pieces).slice(0, 6), mx = Math.max.apply(null, us.map(u => u.pieces).concat([1]));
        body.replaceChildren(...(d.hasData && us.length ? us.map(u => h('div', { class: 'staff-r' }, h('span', { class: 'staff-av', 'aria-hidden': 'true' }, initial(u.user)),
          h('div', null, h('div', { class: 'staff-n' }, u.user, h('small', null, fmt(u.orders) + ' ' + t('staff_ord') + (u.piecesPerHour ? ' · \u200E' + u.piecesPerHour + '/h' : ''))), h('div', { class: 'staff-t' }, h('i', { style: { width: Math.max(3, u.pieces / mx * 100) + '%' } }))),
          h('span', { class: 'staff-v' }, fmt(u.pieces) + ' ' + t('staff_pcs')))) : [h('div', { class: 'muted small' }, t('perf_nodata'))]));
      } catch (e) { body.replaceChildren(h('div', { class: 'muted small' }, e.message)); }
    }
    paint(); load();
  }

  /* ---- تزيين ما بعد الرسم: تابات خدمة العملاء، صفوف الرئيسية، الشريط ---- */
  const HREF_IC = { '#/picking': 'list', '#/picking/held': 'pause', '#/returns/putaway': 'inbox', '#/exceptions': 'alert', '#/compare': 'scale', '#/courier': 'truck' };
  function decorate(main) {
    const run = () => {
      if (main.dataset.area === 'cs') {
        const x = csTab(Shell.route().param), seg = main.querySelector(':scope > .seg.tabs');
        if (seg && !seg.dataset.done) {
          seg.dataset.done = '1'; seg.className = 'cs-tabs'; seg.setAttribute('role', 'tablist');
          [...seg.querySelectorAll('a')].forEach((a, i) => { const tb = CS_TABS[i]; if (!tb) return; tint(a, tb); a.setAttribute('role', 'tab'); a.setAttribute('aria-selected', String(tb === x)); a.className = 'cs-tab' + (tb === x ? ' on' : '');
            const label = a.textContent; a.replaceChildren(h('span', { class: 'sb-ic' }, icon(tb.icon, 18)), h('span', { class: 'cs-tl' }, label), tb.k === 'requests' ? h('em', { class: 'sb-n', 'data-badge': 'requests', hidden: true }) : null); });
          paintBadge(pend.n);
        }
        const h2 = main.querySelector('.page-h h2'); if (h2 && h2.textContent !== t(x.label)) h2.textContent = t(x.label);
      }
      if (main.dataset.route === 'home' && !main.querySelector('.fbar') && (main.querySelector('.greet') || main.querySelector('.page-h'))) homeExtras(main);
      main.querySelectorAll('.todo a:not([data-ic])').forEach(a => { a.dataset.ic = '1'; const k = (a.getAttribute('href') || ''); a.prepend(h('span', { class: 'st-ic', 'aria-hidden': 'true' }, icon(HREF_IC[k] || 'box', 18))); });
      const st = main.querySelector('.strip:not([data-ic])');
      if (st) { st.dataset.ic = '1'; [...st.children].forEach((c, i) => c.prepend(h('span', { class: 'st-ic', 'aria-hidden': 'true' }, icon(['box', 'tag', 'scale'][i] || 'box', 18)))); }
    };
    run(); new MutationObserver(run).observe(main, { childList: true, subtree: true });
  }
  window.addEventListener('focus', () => { if (App.token && can('chatbot') && Date.now() - pend.at > 45000) pending(true).then(paintBadge); });
  { const s0 = document.querySelector('.shell'); if (s0 && !/area-/.test(s0.className)) Shell.render(); }   // لو الشل القديم اترسم قبل تحميل الملف ده
})();
