/* ===== قطع ناقصة: الأوردرات اللي فيها قطعة ناقصة، وزرار بيبدأ محادثة الشات بوت مع العميل ===== */
(function () {
  const add = (L, o) => { for (const k in o) if (!(k in I18N[L])) I18N[L][k] = o[k]; };
  add('ar', { chatbot: 'قطع ناقصة (شات بوت)', cb_empty: 'مفيش أوردرات فيها قطع ناقصة دلوقتي', cb_missing: 'القطعة الناقصة', cb_other: 'باقي القطع', cb_cust: 'بيانات العميل', cb_cust_load: 'اعرض بيانات العميل',
    cb_start: 'ابدأ المحادثة', cb_start_sel: 'ابدأ المحادثة للمحدد', cb_resend: 'ابدأ تاني', cb_open: 'افتح المحادثة', cb_confirm: 'البوت هيبدأ محادثة مع العميل على الأوردر ده. متأكد؟', cb_confirm_n: 'البوت هيبدأ محادثة مع العملاء المحددين. متأكد؟',
    cb_select: 'تحديد', cb_max: 'أقصى عدد في المرة: 10', cb_done: 'تم', cb_province: 'المحافظة', cb_phone: 'واتساب', cb_none_sel: 'حدد أوردر واحد على الأقل',
    cb_note: 'الزرار بيبدأ المحادثة بس. الشات بوت بيرد ويقترح بدايل، وأي اختيار بيستنى موافقتك قبل أي تعديل على الأوردر.', cb_pcs: 'قطعة', cb_short: 'ناقص' });
  add('en', { chatbot: 'Missing items (chatbot)', cb_empty: 'No orders with missing items right now', cb_missing: 'Missing item', cb_other: 'Other items', cb_cust: 'Customer', cb_cust_load: 'Show customer details',
    cb_start: 'Start chat', cb_start_sel: 'Start chat for selected', cb_resend: 'Start again', cb_open: 'Open chat', cb_confirm: 'The bot will start a chat with the customer about this order. Continue?', cb_confirm_n: 'The bot will start chats with the selected customers. Continue?',
    cb_select: 'Select', cb_max: 'Up to 10 at a time', cb_done: 'Done', cb_province: 'Governorate', cb_phone: 'WhatsApp', cb_none_sel: 'Select at least one order',
    cb_note: 'The button only starts the chat. The bot replies and suggests alternatives; any choice waits for your approval before the order changes.', cb_pcs: 'pcs', cb_short: 'short' });

  Routes.chatbot = { icon: 'list', label: 'chatbot', perm: 'chatbot', view(main) {
    const list = h('div'), bulk = h('button', { class: 'btn primary', type: 'button' }, t('cb_start_sel')), picked = new Set();
    main.append(pageHead(t('chatbot')), h('p', { class: 'muted small' }, t('cb_note')), h('div', { class: 'row' }, bulk, h('span', { class: 'muted small' }, t('cb_max'))), list);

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
  } };
})();
