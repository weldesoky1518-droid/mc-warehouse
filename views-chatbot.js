/* ===== قطع ناقصة: الأوردرات اللي فيها قطعة ناقصة، وزرار بيبدأ محادثة الشات بوت مع العميل ===== */
(function () {
  const add = (L, o) => { for (const k in o) if (!(k in I18N[L])) I18N[L][k] = o[k]; };
  add('ar', { chatbot: 'خدمة العملاء', cb_empty: 'مفيش أوردرات فيها قطع ناقصة دلوقتي', cb_missing: 'القطعة الناقصة', cb_other: 'باقي القطع', cb_cust: 'بيانات العميل', cb_cust_load: 'اعرض بيانات العميل',
    cb_start: 'ابدأ المحادثة', cb_start_sel: 'ابدأ المحادثة للمحدد', cb_resend: 'ابدأ تاني', cb_open: 'افتح المحادثة', cb_confirm: 'البوت هيبدأ محادثة مع العميل على الأوردر ده. متأكد؟', cb_confirm_n: 'البوت هيبدأ محادثة مع العملاء المحددين. متأكد؟',
    cb_select: 'تحديد', cb_max: 'أقصى عدد في المرة: 10', cb_done: 'تم', cb_province: 'المحافظة', cb_phone: 'واتساب', cb_none_sel: 'حدد أوردر واحد على الأقل',
    cb_note: 'الزرار بيبدأ المحادثة بس. الشات بوت بيرد ويقترح بدايل، وأي اختيار بيستنى موافقتك قبل أي تعديل على الأوردر.', cb_pcs: 'قطعة', cb_short: 'ناقص',
    cs: 'خدمة العملاء', cs_missing: 'القطع الناقصة', cs_chats: 'المحادثات', cs_feedback: 'الفيدباك والتوصيل', cs_analytics: 'التحليلات', cs_soon: 'قريبًا',
    ch_all: 'الكل', ch_solved: 'اتحلّت بنفسه', ch_handed: 'اتحوّلت لموظف', ch_wait: 'مستنية موافقتك', ch_noreply: 'العميل ما ردّش', ch_open: 'مفتوحة', ch_empty: 'مفيش محادثات بالفلتر ده',
    ch_view: 'افتح المحادثة', ch_hide: 'اقفل المحادثة', ch_reason: 'سبب التحويل', ch_agreed: 'اتفقوا على', ch_turns: 'رسائل العميل', ch_by: 'بدأها', ch_customer: 'العميل', ch_bot: 'البوت',
    r_angry: 'العميل زعلان', r_discount: 'طلب خصم', r_policy_unknown: 'سؤال خارج السياسات', r_order_problem: 'مشكلة في الأوردر', r_payment: 'دفع أو استرداد', r_custom_request: 'طلب خاص', r_other: 'سبب تاني', r_all: 'كل الأسباب',
    an_note: 'الأرقام من المحادثات المحفوظة والطلبات والفيدباك المسجّل في الفترة المختارة.', an_days: 'يوم', an_chats: 'المحادثات', an_total: 'إجمالي المحادثات', an_answered: 'العميل رد', an_solved: 'اتحلّت', an_handoff: 'اتحوّلت لموظف', an_rate: 'نسبة الحل (من اللي ردّوا)', an_turns: 'متوسط رسائل المحادثة', an_noreply: 'ما ردّوش', an_kind: 'نوع المحادثة', k_missing: 'قطع ناقصة', k_inbound: 'العميل بدأ', k_feedback: 'فيدباك', an_hreasons: 'أسباب التحويل لموظف', an_reqs: 'الطلبات', an_fb: 'الفيدباك', an_aspects: 'الجوانب', an_rating: 'متوسط التقييم', an_rr: 'أسباب المرتجع وعدم الاستلام', an_comp: 'أكتر الشكاوى', an_none: 'لسه مفيش بيانات', an_n: 'مرة',
    rq_note: 'الموافقة هنا بتسجّل قرارك بس. بعد الموافقة عدّل الأوردر في شوبيفاي بنفسك، البوت مبيعدّلش في الأوردرات.', rq_pending: 'مستنية قرار', rq_approved: 'اتوافق عليها', rq_rejected: 'اترفضت', rq_approve: 'موافقة', rq_reject: 'رفض', rq_empty: 'مفيش طلبات في القسم ده', rq_reason: 'السبب', rq_by: 'القرار', rq_cn: 'ملاحظة القرار (اختياري)', rq_ok: 'اتسجّل القرار', cs_requests: 'الطلبات',
    fb_note: 'الأوردرات دي مأخوذة من حالة شركة الشحن. الزرار بيبدأ محادثة البوت مع العميل بس، وكل نقطة فيدباك بتتسجّل منظّمة للتحليلات.', fb_delivered: 'اتسلّمت (آخر 14 يوم)', fb_late: 'متأخرة (أكتر من 5 أيام في الشحن)', fb_returned: 'مرتجعة (آخر 30 يوم)', fb_empty: 'مفيش أوردرات في القسم ده دلوقتي',
    fb_days_d: 'من', fb_days_s: 'يوم في الشحن', fb_since: 'يوم من التسليم', fb_attempts: 'محاولات التسليم', fb_cr: 'سبب الشحن', fb_got: 'الفيدباك المسجّل', fb_none: 'لسه مفيش فيدباك مسجّل',
    as_delivery: 'التوصيل', as_courier: 'المندوب', as_product: 'المنتج', as_service: 'الخدمة', as_delay: 'التأخير', as_return_reason: 'سبب المرتجع', as_other: 'أخرى', se_positive: 'إيجابي', se_neutral: 'محايد', se_negative: 'سلبي' });
  add('en', { chatbot: 'Customer service', cb_empty: 'No orders with missing items right now', cb_missing: 'Missing item', cb_other: 'Other items', cb_cust: 'Customer', cb_cust_load: 'Show customer details',
    cb_start: 'Start chat', cb_start_sel: 'Start chat for selected', cb_resend: 'Start again', cb_open: 'Open chat', cb_confirm: 'The bot will start a chat with the customer about this order. Continue?', cb_confirm_n: 'The bot will start chats with the selected customers. Continue?',
    cb_select: 'Select', cb_max: 'Up to 10 at a time', cb_done: 'Done', cb_province: 'Governorate', cb_phone: 'WhatsApp', cb_none_sel: 'Select at least one order',
    cb_note: 'The button only starts the chat. The bot replies and suggests alternatives; any choice waits for your approval before the order changes.', cb_pcs: 'pcs', cb_short: 'short',
    cs: 'Customer service', cs_missing: 'Missing items', cs_chats: 'Chats', cs_feedback: 'Feedback & delivery', cs_analytics: 'Analytics', cs_soon: 'soon',
    ch_all: 'All', ch_solved: 'Solved by bot', ch_handed: 'Handed to staff', ch_wait: 'Awaiting your approval', ch_noreply: 'No reply', ch_open: 'Open', ch_empty: 'No chats for this filter',
    ch_view: 'Open chat', ch_hide: 'Close chat', ch_reason: 'Handoff reason', ch_agreed: 'Agreed', ch_turns: 'Customer messages', ch_by: 'Started by', ch_customer: 'Customer', ch_bot: 'Bot',
    r_angry: 'Customer upset', r_discount: 'Discount request', r_policy_unknown: 'Question outside policies', r_order_problem: 'Order problem', r_payment: 'Payment or refund', r_custom_request: 'Special request', r_other: 'Other', r_all: 'All reasons',
    an_note: 'Figures come from saved chats, requests and recorded feedback in the selected period.', an_days: 'days', an_chats: 'Chats', an_total: 'Total chats', an_answered: 'Customer replied', an_solved: 'Solved', an_handoff: 'Handed to staff', an_rate: 'Solve rate (of replied)', an_turns: 'Avg messages per chat', an_noreply: 'No reply', an_kind: 'Chat type', k_missing: 'Missing items', k_inbound: 'Customer-initiated', k_feedback: 'Feedback', an_hreasons: 'Handoff reasons', an_reqs: 'Requests', an_fb: 'Feedback', an_aspects: 'Aspects', an_rating: 'Average rating', an_rr: 'Return and non-receipt reasons', an_comp: 'Top complaints', an_none: 'No data yet', an_n: 'times',
    rq_note: 'Approving only records your decision. Edit the order in Shopify yourself afterwards; the bot never edits orders.', rq_pending: 'Awaiting decision', rq_approved: 'Approved', rq_rejected: 'Rejected', rq_approve: 'Approve', rq_reject: 'Reject', rq_empty: 'No requests in this section', rq_reason: 'Reason', rq_by: 'Decision', rq_cn: 'Decision note (optional)', rq_ok: 'Decision recorded', cs_requests: 'Requests',
    fb_note: 'Orders come from the courier status. The button only starts the bot chat; every feedback point is stored in structured form for analytics.', fb_delivered: 'Delivered (last 14 days)', fb_late: 'Late (over 5 days in shipping)', fb_returned: 'Returned (last 30 days)', fb_empty: 'No orders in this section right now',
    fb_days_d: 'From', fb_days_s: 'days in shipping', fb_since: 'days since delivery', fb_attempts: 'Delivery attempts', fb_cr: 'Courier reason', fb_got: 'Recorded feedback', fb_none: 'No feedback recorded yet',
    as_delivery: 'Delivery', as_courier: 'Courier', as_product: 'Product', as_service: 'Service', as_delay: 'Delay', as_return_reason: 'Return reason', as_other: 'Other', se_positive: 'Positive', se_neutral: 'Neutral', se_negative: 'Negative' });

  const dt = ms => ms ? new Date(ms).toLocaleString(LANG === 'ar' ? 'ar-EG' : 'en-GB', { timeZone: 'Africa/Cairo', dateStyle: 'short', timeStyle: 'short' }) : '';

  function bubble(m) {
    return h('div', { class: 'card pad', style: 'margin:6px 0;' + (m.role === 'user' ? 'border-inline-start:4px solid var(--brand,#e0b400)' : '') },
      h('div', { class: 'muted small' }, m.role === 'user' ? t('ch_customer') : t('ch_bot')), h('div', { style: 'white-space:pre-wrap' }, m.text),
      ...(m.images || []).map(i => h('img', { src: i.src, alt: i.caption || '', loading: 'lazy', style: 'max-width:96px;border-radius:8px;margin:4px 4px 0 0' })));
  }

  function missingTab(main) {
    const list = h('div'), bulk = h('button', { class: 'btn primary', type: 'button' }, t('cb_start_sel')), picked = new Set();
    main.append(h('p', { class: 'muted small' }, t('cb_note')), h('div', { class: 'row' }, bulk, h('span', { class: 'muted small' }, t('cb_max'))), list);

    const line = l => h('div', { class: 'li-main' }, h('b', null, l.title), ' ', h('span', { class: 'muted ltr' }, l.variant || ''), ' × ', String(l.qty));
    async function startOne(num, btn, force) {
      const r = await busy(btn, () => api('chatbotSend', { num, force }));
      toast(r.message, r.connected ? 'ok' : 'warn', 6000); return r;
    }
    function card(o) {
      const cust = h('div', { class: 'muted small' });
      const cbx = h('input', { type: 'checkbox', 'aria-label': t('cb_select') });
      cbx.onchange = () => { cbx.checked ? picked.add(o.num) : picked.delete(o.num); };
      const started = o.status && o.status !== 'queued';
      const go = h('button', { class: 'btn small primary', type: 'button' }, started ? t('cb_resend') : t('cb_start'));
      go.onclick = async () => {
        if (!(await confirmBox(t('cb_confirm'), t('cb_start')))) return;
        const r = await startOne(o.num, go, started); if (r.link) window.open(r.link, '_blank', 'noopener'); load();
      };
      const loadCust = h('button', { class: 'btn small', type: 'button' }, t('cb_cust_load'));
      loadCust.onclick = () => busy(loadCust, async () => {
        const c = await api('chatbotCustomer', { num: o.num });
        cust.replaceChildren(c.ok ? h('span', null, h('b', null, c.name || '—'), ' · ', t('cb_province') + ': ' + (c.province || '—'), ' · ', t('cb_phone') + ': ', h('span', { class: 'ltr' }, c.phoneMasked || '—')) : badge(c.reason, 'warn'));
        loadCust.hidden = true;
      });
      const others = o.lines.filter(l => !(l.short > 0));
      return h('div', { class: 'card pad' },
        h('div', { class: 'li-main' }, cbx, ' ', h('b', { class: 'ltr' }, '#' + o.num), ' ', h('span', { class: 'muted small' }, o.cdate), ' ', badge(o.statusText + (o.by ? ' · ' + o.by : ''), o.status === 'chose' ? 'ok' : (o.status ? 'brand' : 'warn'))),
        h('div', { class: 'muted small' }, t('cb_missing') + ':'), ...o.missing.map(l => h('div', null, line(l), ' ', badge(t('cb_short') + ' ' + l.short, 'bad'))),
        others.length ? h('div', { class: 'muted small' }, t('cb_other') + ': ' + others.map(l => l.title + (l.variant ? ' (' + l.variant + ')' : '')).join('، ')) : null,
        h('div', { class: 'muted small' }, t('cb_cust') + ':'), cust, h('div', { class: 'row' }, loadCust, go));
    }
    async function load() {
      list.replaceChildren(spinner()); picked.clear();
      try {
        const d = await api('chatbotList');
        list.replaceChildren(...(d.orders.length ? d.orders.map(card) : [h('p', { class: 'muted pad' }, t('cb_empty'))]));
      } catch (e) { list.replaceChildren(errorBox(e, load)); }
    }
    bulk.onclick = async () => {
      const nums = [...picked].slice(0, 10);
      if (!nums.length) return toast(t('cb_none_sel'), 'warn');
      if (!(await confirmBox(t('cb_confirm_n') + ' (' + nums.length + ')', t('cb_start_sel')))) return;
      await busy(bulk, async () => { for (const n of nums) { try { await api('chatbotSend', { num: n }); } catch (e) { toast('#' + n + ': ' + e.message, 'bad', 6000); } } });
      toast(t('cb_done'), 'ok'); load();
    };
    load();
  }

  // ---- المحادثات: كل أوردر البوت كلّم فيه العميل، بالحالة والسبب والاتفاق، وفتح المحادثة كاملة ----
  const SOLVED = c => c.status === 'closed' || (c.status === 'chose' && !c.reason);
  const FILTERS = [['all', 'ch_all', () => true], ['solved', 'ch_solved', c => SOLVED(c) && c.status !== 'handoff'], ['wait', 'ch_wait', c => c.status === 'chose'], ['handed', 'ch_handed', c => c.status === 'handoff'], ['noreply', 'ch_noreply', c => c.status === 'started'], ['open', 'ch_open', c => c.status === 'replied']];
  function chatsTab(main) {
    let all = [], f = 'all', reason = '';
    const chips = h('div', { class: 'seg tabs' }), reasonSel = h('select', { 'aria-label': t('ch_reason') }, h('option', { value: '' }, t('r_all')),
      ...['angry', 'discount', 'policy_unknown', 'order_problem', 'payment', 'custom_request', 'other'].map(r => h('option', { value: r }, t('r_' + r))));
    reasonSel.hidden = true; reasonSel.onchange = () => { reason = reasonSel.value; draw(); };
    const list = h('div'); main.append(chips, reasonSel, list);
    const fn = () => (FILTERS.find(x => x[0] === f) || FILTERS[0])[2];

    function row(c) {
      const body = h('div'), tg = h('button', { class: 'btn small', type: 'button' }, t('ch_view')); let openIt = false;
      tg.onclick = async () => {
        openIt = !openIt; tg.textContent = openIt ? t('ch_hide') : t('ch_view'); if (!openIt) return body.replaceChildren();
        body.replaceChildren(spinner());
        try { const d = await api('chatbotChat', { num: c.num }); body.replaceChildren(...d.messages.map(bubble)); } catch (e) { body.replaceChildren(errorBox(e)); }
      };
      const items = (c.items || []).map(i => [i.title, i.color, i.size].filter(Boolean).join(' ') + (i.price ? ' — ' + i.price : '')).join('، ');
      return h('div', { class: 'card pad' },
        h('div', { class: 'li-main' }, h('b', { class: 'ltr' }, '#' + c.num), ' ', badge(c.statusText, c.status === 'handoff' ? 'bad' : (c.status === 'closed' || c.status === 'chose' ? 'ok' : 'warn')), ' ', c.mode === 'demo' ? badge('تجريبي', 'brand') : null),
        h('div', { class: 'muted small' }, t('ch_by') + ': ' + (c.by || '—') + ' · ' + dt(c.at) + ' · ' + t('ch_turns') + ': ' + c.turns),
        c.reason ? h('div', null, badge(t('ch_reason') + ': ' + t('r_' + c.reason), 'bad')) : null,
        c.summary ? h('div', { class: 'small' }, c.summary) : null,
        items ? h('div', { class: 'small' }, t('ch_agreed') + ': ' + items) : null,
        h('div', { class: 'row' }, tg), body);
    }
    function draw() {
      chips.replaceChildren(...FILTERS.map(x => h('a', { class: f === x[0] ? 'on' : '', href: 'javascript:void(0)', onclick: () => { f = x[0]; reason = ''; reasonSel.value = ''; draw(); } }, t(x[1]) + ' (' + all.filter(x[2]).length + ')')));
      reasonSel.hidden = f !== 'handed';
      const rows = all.filter(fn()).filter(c => !reason || c.reason === reason);
      list.replaceChildren(...(rows.length ? rows.map(row) : [h('p', { class: 'muted pad' }, t('ch_empty'))]));
    }
    (async function load() {
      list.replaceChildren(spinner());
      try { all = (await api('chatbotChats')).chats; draw(); } catch (e) { list.replaceChildren(errorBox(e, load)); }
    })();
  }

  // ---- الفيدباك والتوصيل: أوردرات من جدول الشحن (اتسلّم / متأخر / مرتجع) وزرار بيبدأ محادثة البوت ----
  function feedbackTab(main) {
    let cat = 'delivered'; const CATS = ['delivered', 'late', 'returned'];
    const chips = h('div', { class: 'seg tabs' }), list = h('div');
    main.append(h('p', { class: 'muted small' }, t('fb_note')), chips, list);
    const sentTone = x => x === 'negative' ? 'bad' : (x === 'positive' ? 'ok' : 'warn');
    function card(o, got) {
      const body = h('div'), tg = h('button', { class: 'btn small', type: 'button' }, t('ch_view')); let openIt = false;
      tg.hidden = !o.sid;
      tg.onclick = async () => {
        openIt = !openIt; tg.textContent = openIt ? t('ch_hide') : t('ch_view'); if (!openIt) return body.replaceChildren();
        body.replaceChildren(spinner());
        try { const d = await api('fbChat', { num: o.num }); body.replaceChildren(...d.messages.map(bubble)); } catch (e) { body.replaceChildren(errorBox(e)); }
      };
      const started = o.status && o.status !== 'queued', go = h('button', { class: 'btn small primary', type: 'button' }, started ? t('cb_resend') : t('cb_start'));
      go.onclick = async () => {
        if (!(await confirmBox(t('cb_confirm'), t('cb_start')))) return;
        const r = await busy(go, () => api('fbSend', { num: o.num, cat, force: started })); toast(r.message, r.connected ? 'ok' : 'warn', 6000); load();
      };
      const facts = [o.daysSinceDelivery != null ? o.daysSinceDelivery + ' ' + t('fb_since') : (o.daysInShipping != null ? o.daysInShipping + ' ' + t('fb_days_s') : ''), o.attempts ? t('fb_attempts') + ': ' + o.attempts : '', o.account].filter(Boolean).join(' · ');
      const fbs = (got && got.feedback) || [];
      return h('div', { class: 'card pad' },
        h('div', { class: 'li-main' }, h('b', { class: 'ltr' }, '#' + o.num), ' ', h('span', { class: 'muted small ltr' }, o.courierStatus), ' ', badge(o.statusText + (o.by ? ' · ' + o.by : ''), o.status === 'handoff' ? 'bad' : (o.status ? 'brand' : 'warn'))),
        facts ? h('div', { class: 'muted small' }, facts) : null,
        o.courierReason ? h('div', { class: 'small' }, t('fb_cr') + ': ' + o.courierReason) : null,
        o.sid ? h('div', { class: 'muted small' }, t('fb_got') + ':') : null,
        ...(o.sid ? (fbs.length ? fbs.map(f => h('div', { class: 'small' }, badge(t('as_' + f.aspect) + ' · ' + t('se_' + f.sentiment), sentTone(f.sentiment)), ' ', f.reason || '')) : [h('div', { class: 'muted small' }, t('fb_none'))]) : []),
        o.summary ? h('div', { class: 'small' }, o.summary) : null,
        h('div', { class: 'row' }, go, tg), body);
    }
    async function load() {
      chips.replaceChildren(...CATS.map(c => h('a', { class: cat === c ? 'on' : '', href: 'javascript:void(0)', onclick: () => { cat = c; load(); } }, t('fb_' + c))));
      list.replaceChildren(spinner());
      try {
        const [d, ch] = await Promise.all([api('fbList', { cat }), api('fbChats').catch(() => ({ chats: [] }))]), by = new Map(ch.chats.map(c => [c.num, c]));
        list.replaceChildren(...(d.orders.length ? d.orders.map(o => card(o, by.get(o.num))) : [h('p', { class: 'muted pad' }, t('fb_empty'))]));
      } catch (e) { list.replaceChildren(errorBox(e, load)); }
    }
    load();
  }

  // ---- الطلبات: اللي العميل اتفق عليه مع البوت (بدل قطعة / تبديل / مرتجع / تغيير مقاس) وبيستنى قرارك ----
  function requestsTab(main) {
    let st = 'pending'; const chips = h('div', { class: 'seg tabs' }), list = h('div');
    main.append(h('p', { class: 'muted small' }, t('rq_note')), chips, list);
    function card(r) {
      const note = h('input', { type: 'text', placeholder: t('rq_cn'), 'aria-label': t('rq_cn'), maxlength: 300 });
      const decide = (d, btn) => async () => { await busy(btn, () => api('reqDecide', { id: r.id, decision: d, note: note.value })); toast(t('rq_ok'), 'ok'); load(); };
      const yes = h('button', { class: 'btn small primary', type: 'button' }, t('rq_approve')), no = h('button', { class: 'btn small', type: 'button' }, t('rq_reject'));
      yes.onclick = decide('approved', yes); no.onclick = decide('rejected', no);
      const item = [r.title, r.color, r.size ? '(' + r.size + ')' : ''].filter(Boolean).join(' ') + (r.price ? ' — ' + r.price : '');
      return h('div', { class: 'card pad' },
        h('div', { class: 'li-main' }, h('b', { class: 'ltr' }, r.num), ' ', badge(r.label, 'brand'), ' ', r.status !== 'pending' ? badge(t('rq_' + r.status) + (r.decided_by ? ' · ' + r.decided_by : ''), r.status === 'approved' ? 'ok' : 'bad') : null),
        h('div', null, item), r.reason ? h('div', { class: 'small' }, t('rq_reason') + ': ' + r.reason) : null, r.note ? h('div', { class: 'small muted' }, r.note) : null,
        r.decision_note ? h('div', { class: 'small muted' }, t('rq_by') + ': ' + r.decision_note) : null,
        r.status === 'pending' ? h('div', null, note, h('div', { class: 'row' }, yes, no)) : null);
    }
    async function load() {
      chips.replaceChildren(...['pending', 'approved', 'rejected'].map(x => h('a', { class: st === x ? 'on' : '', href: 'javascript:void(0)', onclick: () => { st = x; load(); } }, t('rq_' + x))));
      list.replaceChildren(spinner());
      try { const d = await api('reqList', { status: st }); list.replaceChildren(...(d.requests.length ? d.requests.map(card) : [h('p', { class: 'muted pad' }, t('rq_empty'))])); } catch (e) { list.replaceChildren(errorBox(e, load)); }
    }
    load();
  }

  // ---- التحليلات ----
  function analyticsTab(main) {
    let days = 30; const chips = h('div', { class: 'seg tabs' }), box = h('div');
    main.append(h('p', { class: 'muted small' }, t('an_note')), chips, box);
    const tile = (label, val) => h('div', { class: 'card pad', style: 'flex:1 1 120px;text-align:center' }, h('div', { style: 'font-size:1.6em;font-weight:700' }, String(val)), h('div', { class: 'muted small' }, label));
    function bars(title, obj, name) {
      const e = Object.entries(obj || {}).filter(([k]) => k).sort((a, b) => b[1] - a[1]), max = Math.max(1, ...e.map(x => x[1]));
      return h('div', { class: 'card pad' }, h('b', null, title), ...(e.length ? e.map(([k, v]) => h('div', { style: 'margin-top:6px' }, h('div', { class: 'small' }, name(k) + ' · ' + v), h('div', { style: 'height:8px;border-radius:4px;background:var(--brand,#e0b400);width:' + Math.max(4, v / max * 100) + '%' }))) : [h('div', { class: 'muted small' }, t('an_none'))]));
    }
    const list = (title, rows) => h('div', { class: 'card pad' }, h('b', null, title), ...(rows.length ? rows.map(r => h('div', { class: 'small' }, r.reason + ' · ' + r.n + ' ' + t('an_n'))) : [h('div', { class: 'muted small' }, t('an_none'))]));
    async function load() {
      chips.replaceChildren(...[7, 30, 90].map(d => h('a', { class: days === d ? 'on' : '', href: 'javascript:void(0)', onclick: () => { days = d; load(); } }, d + ' ' + t('an_days'))));
      box.replaceChildren(spinner());
      try {
        const a = await api('csAnalytics', { days }), c = a.chats, f = a.feedback, asp = {};
        for (const [k, v] of Object.entries(f.aspects || {})) asp[k] = v.positive + v.neutral + v.negative;
        box.replaceChildren(
          h('div', { class: 'row', style: 'flex-wrap:wrap;gap:8px' }, tile(t('an_total'), c.total), tile(t('an_solved'), c.solved), tile(t('an_handoff'), c.handoff), tile(t('an_rate'), c.solvedRate == null ? '—' : c.solvedRate + '%'), tile(t('an_noreply'), c.noReply), tile(t('an_turns'), c.avgTurns)),
          bars(t('an_kind'), c.byKind, k => t('k_' + k)), bars(t('an_hreasons'), c.handoffReasons, k => t('r_' + k)), bars(t('an_reqs'), a.requests.byLabel, k => k),
          h('div', { class: 'li-main' }, h('b', null, t('an_fb') + ' · ' + f.total), f.avgRating != null ? ' · ' + t('an_rating') + ': ' + f.avgRating : ''),
          bars(t('an_aspects'), asp, k => t('as_' + k)), list(t('an_rr'), f.returnReasons), list(t('an_comp'), f.complaints));
      } catch (e) { box.replaceChildren(errorBox(e, load)); }
    }
    load();
  }

  // ---- التاب الأم: خدمة العملاء ----
  const TABS = [['', 'cs_missing', missingTab], ['requests', 'cs_requests', requestsTab], ['chats', 'cs_chats', chatsTab], ['feedback', 'cs_feedback', feedbackTab], ['analytics', 'cs_analytics', analyticsTab]];
  Routes.chatbot = { icon: 'list', label: 'chatbot', perm: 'chatbot', view(main, tab) {
    const cur = TABS.find(x => x[0] === (tab || '') && x[2]) || TABS[0], box = h('div');
    main.append(pageHead(t('cs')), h('div', { class: 'seg tabs' }, TABS.map(x => x[2]
      ? h('a', { class: x === cur ? 'on' : '', href: '#/chatbot' + (x[0] ? '/' + x[0] : '') }, t(x[1]))
      : h('a', { class: 'muted', 'aria-disabled': 'true', title: t('cs_soon') }, t(x[1]) + ' · ' + t('cs_soon')))), box);
    cur[2](box);
  } };
})();
