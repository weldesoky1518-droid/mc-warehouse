/* ===== v8 (Cloudflare): الأماكن يدويا + اسأل بالأدوات وزر التأكيد ===== */
(function () { const add = (L, o) => { for (const k in o) if (!(k in I18N[L])) I18N[L][k] = o[k]; };
add('ar', { loc_tab: 'الأماكن', loc_hint: 'كل مكان له كود (مثال: 001) ورقم المخزن والدولاب والرف. سجّل الأماكن بنفسك وبعدين اربط الأصناف بيها.', loc_code: 'كود المكان', loc_wh: 'مخزن', loc_cab: 'دولاب', loc_shelf: 'رف', loc_note: 'ملاحظة', loc_items: 'صنف', loc_del: 'حذف', loc_edit: 'تعديل', loc_scan: 'امسح كود المكان', loc_editing: 'بتعدّل المكان', loc_assign: 'ربط أصناف بمكان', loc_assign_h: 'اكتب كود المكان، وبعدين مقدمة الـ SKU (مثال: 003/W26) أو باركودات (واحد في كل سطر).', loc_prefix: 'مقدمة SKU', loc_upcs: 'باركودات', loc_link: 'ربط', loc_changed: 'اتربط {n} صنف', loc_none: 'لسه مفيش أماكن', ask_apply: 'تأكيد الترتيب', ask_applied: 'اتطبق الترتيب في قايمة التحضير', ask_clear: 'إلغاء الترتيب المخصص' });
add('en', { loc_tab: 'Locations', loc_hint: 'Each location has a code (e.g. 001) plus warehouse, cabinet and shelf numbers. Register locations yourself, then link items to them.', loc_code: 'Location code', loc_wh: 'Warehouse', loc_cab: 'Cabinet', loc_shelf: 'Shelf', loc_note: 'Note', loc_items: 'items', loc_del: 'Delete', loc_edit: 'Edit', loc_scan: 'Scan location code', loc_editing: 'Editing location', loc_assign: 'Link items to a location', loc_assign_h: 'Enter the location code, then an SKU prefix (e.g. 003/W26) or barcodes (one per line).', loc_prefix: 'SKU prefix', loc_upcs: 'Barcodes', loc_link: 'Link', loc_changed: '{n} items linked', loc_none: 'No locations yet', ask_apply: 'Confirm order', ask_applied: 'Order applied to the picking list', ask_clear: 'Clear custom order' }); })();
Routes.config.view = function (main, tab) {
  const tabs = h('div', { class: 'seg tabs' }, [['', 'loc_tab'], ['settings', 'cfg_settings']].map(x => h('a', { class: (tab || '') === x[0] ? 'on' : '', href: '#/config' + (x[0] ? '/' + x[0] : '') }, t(x[1]))));
  const box = h('div'); main.append(pageHead(t('config')), tabs, box);
  return tab === 'settings' ? cfgSettings(box) : locScreen(box);
};

/** سكان كود (باركود/QR) بالكاميرا وحطّه في خانة */
function scanInto(input) {
  const video = h('video', { class: 'cam-video', muted: true, playsinline: true }); let cam = null, close = null;
  const stop = () => { if (cam) cam.stop(); cam = null; };
  close = modal(t('loc_scan'), h('div', { class: 'cam-box' }, video, h('div', { class: 'cam-guide' })), () => [h('button', { class: 'btn', onclick: () => { stop(); close(); } }, t('close'))]);
  cam = new CameraScanner(video, c => { input.value = String(c || '').trim().toUpperCase(); input.dispatchEvent(new Event('change')); stop(); close(); beep('ok'); });
  cam.start().catch(() => { stop(); close(); toast(t('cam_fail'), 'bad', 5000); });
}
const scanBtn = inp => h('button', { class: 'btn small icon-text', type: 'button', 'aria-label': t('loc_scan'), onclick: () => scanInto(inp) }, icon('camera', 16));
function locScreen(box) {
  const f = {}; const mk = (k, ph, w) => (f[k] = h('input', { class: 'inp sm', placeholder: t(ph), 'aria-label': t(ph), dir: 'auto', style: w ? 'max-width:' + w : '' }));
  const list = h('div'), add = h('div', { class: 'rule-in' }, mk('code', 'loc_code', '110px'), scanBtn(f.code), mk('warehouse', 'loc_wh', '80px'), mk('cabinet', 'loc_cab', '80px'), mk('shelf', 'loc_shelf', '80px'), mk('note', 'loc_note'),
    h('button', { class: 'btn small primary', onclick: e => busy(e.currentTarget, async () => { await api('locSave', { code: f.code.value, warehouse: f.warehouse.value, cabinet: f.cabinet.value, shelf: f.shelf.value, note: f.note.value }); Object.values(f).forEach(i => i.value = ''); toast(t('saved'), 'ok'); load(); }) }, t('save')));
  const aCode = h('input', { class: 'inp sm', dir: 'ltr', placeholder: t('loc_code') }), aPre = h('input', { class: 'inp sm', dir: 'ltr', placeholder: t('loc_prefix') }), aUp = h('textarea', { class: 'inp', rows: 3, dir: 'ltr', placeholder: t('loc_upcs') });
  const link = h('button', { class: 'btn primary block', onclick: e => busy(e.currentTarget, async () => { const r = await api('setLocation', { code: aCode.value, skuPrefix: aPre.value, upcs: aUp.value.split(/[\s,;]+/).filter(Boolean) }); toast(t('loc_changed', { n: r.changed }), 'ok'); load(); }) }, t('loc_link'));
  box.append(h('div', { class: 'muted small' }, t('loc_hint')), h('div', { class: 'card' }, add), list, h('h3', null, t('loc_assign')), h('div', { class: 'muted small' }, t('loc_assign_h')), h('div', { class: 'card' }, h('div', { class: 'rule-in' }, aCode, scanBtn(aCode)), aPre, aUp, link));
  async function load() {
    list.replaceChildren(spinner());
    try { const d = await api('locList'); if (!d.rows.length) return list.replaceChildren(h('div', { class: 'card empty' }, t('loc_none')));
      list.replaceChildren(h('div', { class: 'list card' }, d.rows.map(r => h('div', { class: 'li static' }, h('div', { class: 'li-main' }, h('b', { class: 'ltr' }, r.code), h('div', { class: 'muted small' }, [r.warehouse && t('loc_wh') + ' ' + r.warehouse, r.cabinet && t('loc_cab') + ' ' + r.cabinet, r.shelf && t('loc_shelf') + ' ' + r.shelf, r.note].filter(Boolean).join(' · '))),
        h('div', { class: 'li-side' }, h('small', null, fmt(r.items) + ' ' + t('loc_items')), h('button', { class: 'btn small', onclick: () => { f.code.value = r.code; f.warehouse.value = r.warehouse || ''; f.cabinet.value = r.cabinet || ''; f.shelf.value = r.shelf || ''; f.note.value = r.note || ''; f.code.scrollIntoView({ block: 'center', behavior: 'smooth' }); toast(t('loc_editing') + ' ' + r.code, 'ok'); f.warehouse.focus(); } }, t('loc_edit')), h('button', { class: 'btn small', onclick: e => busy(e.currentTarget, async () => { await api('locDelete', { code: r.code }); load(); }) }, t('loc_del')))))));
    } catch (e) { list.replaceChildren(errorBox(e, load)); }
  }
  load();
}
Routes.ask.view = function (main) {
  const log = h('div', { class: 'ask-log' }), inp = h('textarea', { class: 'inp', rows: 2, maxlength: 500, placeholder: t('ask_ph'), 'aria-label': t('ask_ph') }), hist = [];
  const chips = h('div', { class: 'chips' }, ['ask_q1', 'ask_q2', 'ask_q3'].map(k => h('button', { class: 'chip-b', onclick: () => { inp.value = t(k); send(); } }, t(k))));
  const btn = h('button', { class: 'btn primary', onclick: () => send() }, t('ask_send'));
  main.append(pageHead(t('ask')), h('div', { class: 'banner' }, t('ask_note')), chips, log, h('div', { class: 'ask-in' }, inp, btn));
  async function send() {
    const q = inp.value.trim(); if (!q) return; inp.value = '';
    log.append(h('div', { class: 'ask-q' }, q)); const wait = h('div', { class: 'ask-a muted' }, '…'); log.append(wait); wait.scrollIntoView({ block: 'nearest' });
    try {
      const r = await busy(btn, () => api('ask', { q, hist }, { timeout: 85000 })); hist.push({ q, a: r.answer }); if (hist.length > 3) hist.shift();
      wait.className = 'ask-a'; wait.textContent = r.answer;
      if (r.proposal) wait.append(h('div', { class: 'card' }, h('b', null, r.proposal.summary), h('button', { class: 'btn primary block', onclick: e => { const bt = e.currentTarget; busy(bt, async () => { const x = await api('aiApply', { id: r.proposal.id }); toast(x.message || t('ask_applied'), 'ok', 6000); bt.disabled = true; }); } }, t('ask_apply'))));
      wait.append(h('div', { class: 'muted small' }, t('ask_left', { n: r.remaining })));
    } catch (e) { wait.className = 'ask-a err'; wait.textContent = e.message; }
  }
};
