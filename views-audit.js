/* ===== سجل النشاط والأمان: مين عمل إيه، من أنهي جهاز، وإمتى ===== */
(function () {
  const add = (L, o) => { for (const k in o) if (!(k in I18N[L])) I18N[L][k] = o[k]; };
  add('ar', {
    audit: 'سجل النشاط', au_activity: 'النشاط', au_people: 'المستخدمين والأجهزة', au_all_users: 'كل المستخدمين', au_search: 'بحث (تفاصيل، جهاز، IP)',
    au_system: 'عمليات النظام (المزامنة والكرون)', au_more: 'عرض أقدم', au_empty: 'مفيش عمليات بالفلاتر دي', au_never: 'لسه ما دخلش', au_last: 'آخر دخول',
    au_fails: 'محاولات فاشلة (7 أيام)', au_logout_all: 'اخرّجه من كل الأجهزة', au_logout_q: 'هيتخرّج من كل الأجهزة وهيدخل تاني بكلمة السر. متأكد؟', au_logged_out: 'اتخرّج من كل الأجهزة',
    au_unknown_names: 'محاولات دخول بأسماء مش موجودة', au_no_dev: 'مفيش أجهزة مسجّلة لسه', au_times: 'مرة', au_failed_op: 'اترفضت',
    act_login: 'دخول', act_login_fail: 'محاولة دخول فاشلة', act_denied: 'محاولة مرفوضة: مفيش صلاحية', act_userSave: 'حفظ مستخدم', act_changePin: 'تغيير كلمة السر',
    act_userLogout: 'تخريج من كل الأجهزة', 'act_logout all': 'تخريج من كل الأجهزة', act_usersList: 'فتح قايمة المستخدمين', act_pickingRefresh: 'تحديث الأوردرات', act_shopifyRefresh: 'تحديث مخزون Shopify',
    act_refreshStock: 'تحديث المخزون', act_backupNow: 'نسخة احتياطية', 'act_loc save': 'حفظ مكان', act_setLocation: 'ربط صنف بمكان', act_placeRule: 'قاعدة مكان', act_placeBulk: 'قواعد أماكن (كتير)',
    act_locDeleteForce: 'حذف مكان بالقوة', 'act_loc options': 'قوايم الأماكن', act_config: 'تعديل إعداد', 'act_hold orders': 'إيقاف أوردرات', 'act_release orders': 'إرجاع أوردرات',
    act_ask: 'سؤال للذكاء الاصطناعي', 'act_ai apply': 'تطبيق ترتيب الذكاء الاصطناعي', act_count: 'جرد', act_putaway: 'توزيع مرتجع', 'act_adjust add': 'تسوية', 'act_adjust approve': 'اعتماد تسوية', 'act_adjust reject': 'رفض تسوية'
  });
  add('en', {
    audit: 'Activity log', au_activity: 'Activity', au_people: 'Users & devices', au_all_users: 'All users', au_search: 'Search (details, device, IP)',
    au_system: 'System jobs (sync, cron)', au_more: 'Show older', au_empty: 'Nothing matches these filters', au_never: 'Never signed in', au_last: 'Last sign-in',
    au_fails: 'Failed attempts (7 days)', au_logout_all: 'Sign out everywhere', au_logout_q: 'They will be signed out of every device and must sign in again. Continue?', au_logged_out: 'Signed out everywhere',
    au_unknown_names: 'Sign-in attempts with unknown names', au_no_dev: 'No devices recorded yet', au_times: 'times', au_failed_op: 'denied',
    act_login: 'Signed in', act_login_fail: 'Failed sign-in', act_denied: 'Denied: no permission', act_userSave: 'Saved user', act_changePin: 'Changed password', act_userLogout: 'Signed out everywhere', 'act_logout all': 'Signed out everywhere',
    act_usersList: 'Opened users list', act_pickingRefresh: 'Refreshed orders', act_shopifyRefresh: 'Refreshed Shopify stock', act_refreshStock: 'Refreshed stock', act_backupNow: 'Backup', 'act_loc save': 'Saved location',
    act_setLocation: 'Linked item to location', act_placeRule: 'Location rule', act_placeBulk: 'Location rules (bulk)', act_locDeleteForce: 'Force-deleted location', 'act_loc options': 'Location lists', act_config: 'Changed setting',
    'act_hold orders': 'Held orders', 'act_release orders': 'Released orders', act_ask: 'Asked the AI', 'act_ai apply': 'Applied AI plan', act_count: 'Count', act_putaway: 'Put-away', 'act_adjust add': 'Adjustment', 'act_adjust approve': 'Approved adjustment', 'act_adjust reject': 'Rejected adjustment'
  });

  const dt = ms => ms ? new Date(ms).toLocaleString(LANG === 'ar' ? 'ar-EG' : 'en-GB', { timeZone: 'Africa/Cairo', dateStyle: 'short', timeStyle: 'short' }) : '';
  const actLabel = a => { const k = 'act_' + a; return I18N[LANG][k] || a; };
  const devLine = r => [r.devName, r.device, r.ip, r.place].filter(Boolean).join(' · ');

  Routes.audit = { icon: 'list', label: 'audit', perm: 'audit', view(main, tab) {
    const tabs = h('div', { class: 'seg tabs' }, [['', 'au_activity'], ['people', 'au_people']].map(x => h('a', { class: (tab || '') === x[0] ? 'on' : '', href: '#/audit' + (x[0] ? '/' + x[0] : '') }, t(x[1]))));
    const box = h('div'); main.append(pageHead(t('audit')), tabs, box);
    return tab === 'people' ? people(box) : activity(box);
  } };

  async function activity(box) {
    const users = h('select', { class: 'inp' }, h('option', { value: '' }, t('au_all_users')));
    const q = h('input', { class: 'inp', type: 'search', placeholder: t('au_search'), dir: 'auto' });
    const sys = h('input', { type: 'checkbox' });
    const list = h('div', { class: 'list card' }), more = h('button', { class: 'btn block', type: 'button' }, t('au_more'));
    let last = 0, timer;
    box.append(h('div', { class: 'form' }, users, q, h('label', { class: 'check' }, sys, h('span', null, t('au_system')))), list, more);
    const args = () => ({ user: users.value, q: q.value.trim(), system: sys.checked });
    async function load(append) {
      if (!append) { list.replaceChildren(spinner()); last = 0; }
      more.hidden = true;
      try {
        const d = await api('auditList', { ...args(), before: append ? last : undefined, limit: 50 });
        if (!append) list.replaceChildren();
        if (!d.rows.length && !append) list.append(h('p', { class: 'muted pad' }, t('au_empty')));
        d.rows.forEach(r => list.append(h('div', { class: 'li' + (r.ok ? '' : ' bad') },
          h('div', { class: 'li-main' },
            h('b', null, r.user || '—', ' · ', actLabel(r.action), r.ok ? '' : ' '), r.ok ? null : badge(t('au_failed_op'), 'bad'),
            r.detail ? h('div', { class: 'muted ltr' }, r.detail) : null,
            devLine(r) ? h('div', { class: 'muted small' }, devLine(r)) : null),
          h('div', { class: 'li-side muted small' }, dt(r.t)))));
        if (d.rows.length) last = d.rows[d.rows.length - 1].id;
        more.hidden = !d.more;
      } catch (e) { list.replaceChildren(errorBox(e, () => load(false))); }
    }
    more.onclick = () => load(true);
    users.onchange = sys.onchange = () => load(false);
    q.oninput = () => { clearTimeout(timer); timer = setTimeout(() => load(false), 350); };
    try { (await api('auditUsers')).users.forEach(u => users.append(h('option', { value: u.username }, u.name ? u.name + ' (' + u.username + ')' : u.username))); } catch (e) { /* الفلتر اختياري */ }
    load(false);
  }

  async function people(box) {
    async function load() {
      box.replaceChildren(spinner());
      try {
        const d = await api('auditUsers');
        box.replaceChildren(...d.users.map(u => h('div', { class: 'card pad' },
          h('div', { class: 'li-main' }, h('b', null, u.name || u.username), ' ', h('span', { class: 'muted ltr' }, '@' + u.username), ' ', badge(u.role, 'brand'), u.active ? null : badge(t('us_inactive'), 'bad')),
          h('div', { class: 'muted' }, t('au_last') + ': ', u.lastLogin ? dt(u.lastLogin) : t('au_never'), u.fails7d ? ' ' : '', u.fails7d ? badge(t('au_fails') + ': ' + u.fails7d, 'warn') : null),
          u.devices.length ? h('div', { class: 'tbl' }, u.devices.map(v => h('div', { class: 'tr' }, h('b', null, v.devName || v.device || '?'), h('span', { class: 'muted small' }, [v.devName ? v.device : '', v.ip, v.place].filter(Boolean).join(' · ')), h('span', { class: 'muted small' }, dt(v.last) + ' · ' + v.n + ' ' + t('au_times'))))) : h('p', { class: 'muted small' }, t('au_no_dev')),
          h('button', { class: 'btn small', type: 'button', onclick: async e => { if (await confirmBox(t('au_logout_q'), t('au_logout_all'))) await busy(e.currentTarget, async () => { await api('userLogout', { username: u.username }); toast(t('au_logged_out'), 'ok'); }); } }, t('au_logout_all')))),
          d.failsUnknown.length ? h('p', { class: 'muted small' }, t('au_unknown_names') + ': ' + d.failsUnknown.map(x => x.user + ' (' + x.n + ')').join('، ')) : null);
      } catch (e) { box.replaceChildren(errorBox(e, load)); }
    }
    load();
  }
})();
