/* ===== v8 (Cloudflare): الأماكن يدويا + اسأل بالأدوات وزر التأكيد ===== */
(function () { const add = (L, o) => { for (const k in o) if (!(k in I18N[L])) I18N[L][k] = o[k]; };
add('ar', { loc_tab: 'الأماكن', loc_hint: 'كل مكان له كود (مثال: 001) ورقم المخزن والدولاب والرف. سجّل الأماكن بنفسك وبعدين اربط الأصناف بيها.', loc_code: 'كود المكان', loc_wh: 'مخزن', loc_cab: 'دولاب', loc_shelf: 'رف', loc_note: 'ملاحظة', loc_items: 'صنف', loc_del: 'حذف', loc_edit: 'تعديل', loc_scan: 'امسح كود المكان', loc_editing: 'بتعدّل المكان', loc_assign: 'ربط أصناف بمكان', loc_assign_h: 'اكتب كود المكان، وبعدين مقدمة الـ SKU (مثال: 003/W26) أو باركودات (واحد في كل سطر).', loc_prefix: 'مقدمة SKU', loc_upcs: 'باركودات', loc_link: 'ربط', loc_changed: 'اتربط {n} صنف', loc_none: 'لسه مفيش أماكن', ask_apply: 'تأكيد الترتيب', ask_applied: 'اتطبق الترتيب في قايمة التحضير', ask_clear: 'إلغاء الترتيب المخصص' });
add('en', { loc_tab: 'Locations', loc_hint: 'Each location has a code (e.g. 001) plus warehouse, cabinet and shelf numbers. Register locations yourself, then link items to them.', loc_code: 'Location code', loc_wh: 'Warehouse', loc_cab: 'Cabinet', loc_shelf: 'Shelf', loc_note: 'Note', loc_items: 'items', loc_del: 'Delete', loc_edit: 'Edit', loc_scan: 'Scan location code', loc_editing: 'Editing location', loc_assign: 'Link items to a location', loc_assign_h: 'Enter the location code, then an SKU prefix (e.g. 003/W26) or barcodes (one per line).', loc_prefix: 'SKU prefix', loc_upcs: 'Barcodes', loc_link: 'Link', loc_changed: '{n} items linked', loc_none: 'No locations yet', ask_apply: 'Confirm order', ask_applied: 'Order applied to the picking list', ask_clear: 'Clear custom order' }); })();
// الأماكن صلاحية وشاشة لوحدها (locations)، والإعدادات والاستهلاك والنسخ الاحتياطي تحت config
Routes.locations = { icon: 'box', label: 'loc_tab', perm: 'locations', view(main) { const box = h('div'); main.append(pageHead(t('loc_tab')), box); return locScreen(box); } };
Routes.config.view = function (main, tab) {
  if (tab === 'settings') tab = '';
  const tabs = h('div', { class: 'seg tabs' }, [['', 'cfg_settings'], ['usage', 'cfg_usage'], ['standby', 'cfg_standby']].map(x => h('a', { class: (tab || '') === x[0] ? 'on' : '', href: '#/config' + (x[0] ? '/' + x[0] : '') }, t(x[1]))));
  const box = h('div'); main.append(pageHead(t('config')), tabs, box);
  return tab === 'standby' ? cfgStandby(box) : tab === 'usage' ? cfgUsage(box) : cfgSettings(box);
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
(function () { const add = (L, o) => { for (const k in o) if (!(k in I18N[L])) I18N[L][k] = o[k]; };
add('ar', { grp_wh: 'المخزن', grp_rep: 'الشحن والتقارير', grp_adj: 'التسويات', grp_loc: 'الأماكن', grp_sys: 'النظام', grp_other: 'أخرى', us_from_role: '(من الدور)', lc_all_codes: 'كل أكواد القسم', lc_places_h: 'الأماكن المسجّلة', lc_rules: 'قاعدة', lc_del_q: 'المكان {c} مربوط بـ {n} صنف و{m} قاعدة. لو مسحته الربط ده هيتفك والأصناف هترجع من غير مكان. تكمّل؟', lc_search: 'ابحث…', lc_need_all: 'اختار القسم والكود واللون والمخزن والدولاب والرف', lc_clear: 'امسح الاختيار', lc_sec: 'Section', lc_none_sec: 'بدون', lc_wh: 'المخزن', lc_cab: 'الدولاب', lc_sh: 'الرف', lc_opts: 'تعديل القايمة', lc_opts_h: 'اكتب كل خيار في سطر', lc_preview: 'الكود:', lc_pick_place: 'اختار المكان', lc_pick_dept: 'اختار القسم', lc_pick_item: 'اختار الكود واللون', lc_all_dept: 'كل القسم', lc_all_colors: 'كل الألوان', lc_find: 'دوّر على كود', lc_link_ok: 'اتربط', lc_link_h: 'اختار المكان، وبعدين القسم، وبعدين الكود باللون. كل المقاسات (UPC) بتتربط لوحدها، وأي مقاس جديد بيوصل بياخد نفس المكان.', lc_manual: 'ربط يدوي بباركودات', lc_filter: 'فلتر', lc_empty_f: 'مفيش أماكن بالفلتر ده', lc_need3: 'اختار المخزن والدولاب والرف', lc_moved: 'اتغيّر الكود. المكان القديم فيه أصناف، سيبته زي ما هو', lc_scan_bad: 'الكود ده مش بشكل «Main, A3»' });
add('en', { grp_wh: 'Warehouse', grp_rep: 'Shipping & reports', grp_adj: 'Adjustments', grp_loc: 'Locations', grp_sys: 'System', grp_other: 'Other', us_from_role: '(from role)', lc_all_codes: 'All codes in department', lc_places_h: 'Registered locations', lc_rules: 'rules', lc_del_q: 'Location {c} is linked to {n} items and {m} rules. Deleting it unlinks them and they return to no location. Continue?', lc_search: 'Search…', lc_need_all: 'Pick department, code and color, warehouse, cabinet and shelf', lc_clear: 'Clear', lc_sec: 'Section', lc_none_sec: 'None', lc_wh: 'Warehouse', lc_cab: 'Cabinet', lc_sh: 'Shelf', lc_opts: 'Edit list', lc_opts_h: 'One option per line', lc_preview: 'Code:', lc_pick_place: 'Pick location', lc_pick_dept: 'Pick department', lc_pick_item: 'Pick code and color', lc_all_dept: 'Whole department', lc_all_colors: 'All colors', lc_find: 'Find a code', lc_link_ok: 'Linked', lc_link_h: 'Pick the location, then the department, then the code with color. Every size (UPC) links automatically, and new sizes get the same location.', lc_manual: 'Link by barcodes', lc_filter: 'Filter', lc_empty_f: 'No locations match', lc_need3: 'Pick warehouse, cabinet and shelf', lc_moved: 'Code changed. The old location has items, so it was kept', lc_scan_bad: 'Code is not like "Main, A3"' }); })();

/** قايمة منسدلة فيها بحث جوّاها (أول حاجة في القايمة) */
function combo(ph) {
  let opts = [], val = '', lab = ''; const me = { value: '', onChange: null, focus: '', focusLabel: '' };
  const txt = h('span', { class: 'combo-t muted' }, ph), btn = h('button', { type: 'button', class: 'inp combo-b', 'aria-haspopup': 'listbox' }, txt, h('span', { class: 'combo-c' }, '▾')), x = h('button', { type: 'button', class: 'combo-x', 'aria-label': t('lc_clear'), title: t('lc_clear'), onclick: e => { e.stopPropagation(); me.clear(); if (me.onChange) me.onChange(''); } }, '✕'), wrap = h('div', { class: 'combo' }, btn, x); x.hidden = true;
  let pop = null;
  const label = () => { txt.textContent = lab || ph; txt.classList.toggle('muted', !lab); x.hidden = !lab; };
  const outside = e => { if (!wrap.contains(e.target)) close(); };
  function close() { if (pop) { pop.remove(); pop = null; document.removeEventListener('mousedown', outside, true); } }
  const pick = o => { val = o.value; lab = o.label; me.value = val; if (o.grp) { me.focus = o.grp; me.focusLabel = o.grpLabel || o.grp; } label(); close(); if (me.onChange) me.onChange(val); };
  btn.addEventListener('click', () => {
    if (pop) return close();
    const q = h('input', { class: 'inp combo-q', type: 'search', placeholder: t('lc_search'), dir: 'auto', 'aria-label': ph }), ul = h('div', { class: 'combo-l', role: 'listbox' });
    const draw = () => { const s = q.value.trim().toUpperCase(); ul.replaceChildren(); let n = 0;
      // لو في كود مختار والبحث فاضي: نعرض ألوان الكود ده بس، وكتابة في البحث بتدوّر في القسم كله
      const f = !s && me.focus && opts.some(o => o.grp === me.focus) ? me.focus : '';
      if (f) ul.append(h('div', { class: 'combo-o', role: 'option', onclick: () => { me.focus = ''; me.focusLabel = ''; draw(); } }, '↩ ' + t('lc_all_codes')));
      for (const o of opts) { if (f && o.grp !== f) continue; if (s && !(o.hay || o.label).toUpperCase().includes(s)) continue; if (++n > 200) break; ul.append(h('div', { class: 'combo-o' + (o.value === val ? ' on' : ''), role: 'option', onclick: () => pick(o) }, o.label)); } if (!n) ul.append(h('div', { class: 'combo-o muted' }, t('none_d'))); };
    q.addEventListener('input', draw); q.addEventListener('keydown', e => { if (e.key === 'Escape') close(); if (e.key === 'Enter') { e.preventDefault(); const f = ul.querySelector('.combo-o:not(.muted)'); if (f) f.click(); } });
    pop = h('div', { class: 'combo-p' }, q, ul); wrap.append(pop); draw(); q.focus(); document.addEventListener('mousedown', outside, true);
  });
  return Object.assign(me, { el: wrap, setOptions(o) { opts = o; if (val && !o.find(x => x.value === val)) me.clear(); }, clear() { val = ''; lab = ''; me.value = ''; me.focus = ''; me.focusLabel = ''; label(); } });
}
const placeCode = (w, sec, c, s) => String(w).toUpperCase().replace(/\s+/g, '') + (sec ? ',' + String(sec).replace(/,/g, ' ').toUpperCase().replace(/\s+/g, '') : '') + ',' + String(c).toUpperCase() + s;
function locScreen(box) {
  let opts = { warehouse: [], section: [], cabinet: [], shelf: [] }, rows = [], editCode = '';
  const mkSel = (ph, vals, cur) => { const s = h('select', { class: 'inp sm', 'aria-label': ph }, h('option', { value: '' }, ph), vals.map(v => h('option', { value: v }, v))); if (cur !== undefined) s.value = cur; return s; };
  const selW = h('select', { class: 'inp sm' }), selSec = h('select', { class: 'inp sm' }), selC = h('select', { class: 'inp sm' }), selS = h('select', { class: 'inp sm' }), note = h('input', { class: 'inp sm', placeholder: t('loc_note'), 'aria-label': t('loc_note'), dir: 'auto' }), pv = h('b', { class: 'ltr' });
  const fillSel = (s, ph, vals, cur) => { const keep = cur !== undefined ? cur : s.value; s.replaceChildren(h('option', { value: '' }, ph), ...vals.map(v => h('option', { value: v }, v))); if (keep && !vals.includes(keep)) s.append(h('option', { value: keep }, keep)); s.value = keep || ''; };
  const code = () => selW.value && selC.value && selS.value ? LF(placeCode(selW.value, selSec.value, selC.value, selS.value)) : '—';
  const upPv = () => { pv.textContent = code(); }; [selW, selSec, selC, selS].forEach(s => s.addEventListener('change', upPv));
  const mgr = (key, ph) => h('button', { class: 'btn small', type: 'button', 'aria-label': t('lc_opts') + ' ' + ph, title: t('lc_opts'), onclick: () => {
    const ta = h('textarea', { class: 'inp', rows: 10, dir: 'ltr' }); ta.value = opts[key].join('\n'); let close;
    close = modal(t('lc_opts') + ': ' + ph, h('div', { class: 'form' }, h('div', { class: 'muted small' }, t('lc_opts_h')), ta), () => [h('button', { class: 'btn primary', onclick: e => busy(e.currentTarget, async () => { opts = await api('locOptionsSave', { key, values: ta.value.split(/\r?\n/) }); drawSel(); close(); toast(t('saved'), 'ok'); }) }, t('save')), h('button', { class: 'btn', onclick: () => close() }, t('cancel'))]);
  } }, icon('cog', 16));
  const drawSel = () => { fillSel(selW, t('lc_wh'), opts.warehouse); fillSel(selSec, t('lc_sec') + ' (' + t('lc_none_sec') + ')', opts.section); cSec.setOptions(opts.section.map(v => ({ value: v, label: v }))); fillSel(selC, t('lc_cab'), opts.cabinet); fillSel(selS, t('lc_sh'), opts.shelf); fillSel(fW, t('lc_wh'), opts.warehouse); fillSel(fC, t('lc_cab'), opts.cabinet); fillSel(fS, t('lc_sh'), opts.shelf); cWh.setOptions(opts.warehouse.map(v => ({ value: v, label: v }))); cCab.setOptions(opts.cabinet.map(v => ({ value: v, label: v }))); cSh.setOptions(opts.shelf.map(v => ({ value: v, label: v }))); upPv(); };
  const scan = () => { const tmp = h('input'); tmp.addEventListener('change', () => { const m = /^(.+?)\s*[,\s-]\s*([A-Za-z])\s*(\d+)$/.exec(tmp.value.trim()); if (!m) return toast(t('lc_scan_bad'), 'bad'); const wh = opts.warehouse.find(w => w.toUpperCase().replace(/\s+/g, '') === m[1].toUpperCase().replace(/\s+/g, '')) || m[1]; fillSel(selW, t('lc_wh'), opts.warehouse, wh); fillSel(selC, t('lc_cab'), opts.cabinet, m[2].toUpperCase()); fillSel(selS, t('lc_sh'), opts.shelf, m[3]); upPv(); }); scanInto(tmp); };
  const saveBtn = h('button', { class: 'btn primary', onclick: e => busy(e.currentTarget, async () => {
    if (!(selW.value && selC.value && selS.value)) return toast(t('lc_need3'), 'bad');
    const old = rows.find(r => r.code === editCode), isNew = old && /,/.test(old.code), r = await api('locSave', { code: old && !isNew ? old.code : '', warehouse: selW.value, section: selSec.value, cabinet: selC.value, shelf: selS.value, note: note.value });
    if (old && isNew && r.code !== old.code) { if (!old.items) await api('locDelete', { code: old.code }); else toast(t('lc_moved'), 'warn', 6000); }
    editCode = ''; note.value = ''; toast(t('saved'), 'ok'); await load();
  }) }, t('save'));
  const addRow = h('div', { class: 'rule-in' }, selW, mgr('warehouse', t('lc_wh')), selSec, mgr('section', t('lc_sec')), selC, mgr('cabinet', t('lc_cab')), selS, mgr('shelf', t('lc_sh')), note, h('button', { class: 'btn small', type: 'button', 'aria-label': t('loc_scan'), onclick: scan }, icon('camera', 16)), h('span', { class: 'muted small' }, t('lc_preview') + ' '), pv, saveBtn);
  const fW = h('select', { class: 'inp sm' }), fC = h('select', { class: 'inp sm' }), fS = h('select', { class: 'inp sm' }), list = h('div');
  [fW, fC, fS].forEach(s => s.addEventListener('change', () => drawList()));
  const fbar = h('div', { class: 'fbar' }, h('span', { class: 'muted small' }, t('lc_filter')), fW, fC, fS);
  const cRow = (cb, key, ph) => h('div', { class: 'combo-row' }, cb.el, mgr(key, ph));
  // الربط: القسم > الكود واللون > المخزن > الدولاب > الرف (كل واحدة قايمة فيها بحث جواها)
  const cDept = combo(t('lc_pick_dept')), cItem = combo(t('lc_pick_item')), cWh = combo(t('lc_wh')), cSec = combo(t('lc_sec') + ' (' + t('lc_none_sec') + ')'), cCab = combo(t('lc_cab')), cSh = combo(t('lc_sh'));
  let itemRows = [];
  const drawItems = () => {
    const out = []; if (cDept.value) { out.push({ value: cDept.value, label: t('lc_all_dept') + ' ' + cDept.value }); const seen = new Set();
      for (const r of itemRows) { const ck = cDept.value + '/' + r.season + '/' + r.code; if (!seen.has(ck)) { seen.add(ck); out.push({ value: ck, label: r.code + ' · ' + t('lc_all_colors') + ' · ' + r.season, hay: r.code, grp: ck, grpLabel: r.code }); }
        out.push({ value: r.key, label: r.code + ' · ' + (r.color || '—') + ' · ' + r.season + ' — ' + r.upcs + ' UPC' + (r.place ? '  →  ' + r.place : ''), hay: r.code + ' ' + r.color, grp: ck, grpLabel: r.code }); } }
    cItem.setOptions(out);
  };
  cDept.onChange = async () => { cItem.clear(); itemRows = []; drawItems(); if (!cDept.value) return; try { const d = await api('skuOptions', { dept: cDept.value }); itemRows = d.rows; drawItems(); } catch (e) { toast(e.message, 'bad'); } };
  const linkBtn = h('button', { class: 'btn primary block', onclick: e => busy(e.currentTarget, async () => {
    if (!(cDept.value && cItem.value && cWh.value && cCab.value && cSh.value)) return toast(t('lc_need_all'), 'bad');
    const code = placeCode(cWh.value, cSec.value, cCab.value, cSh.value);
    if (!rows.find(r => r.code === code)) await api('locSave', { warehouse: cWh.value, section: cSec.value, cabinet: cCab.value, shelf: cSh.value, note: '' });
    await api('placeSave', { prefix: cItem.value, place: code }); toast(t('lc_link_ok') + ' → ' + LF(code), 'ok');
    const d = await api('skuOptions', { dept: cDept.value }); itemRows = d.rows; drawItems(); await load();
  }) }, t('loc_link'));
  const aUp = h('textarea', { class: 'inp', rows: 3, dir: 'ltr', placeholder: t('loc_upcs') });
  const manual = h('details', { class: 'card' }, h('summary', null, t('lc_manual')), aUp, h('button', { class: 'btn block', onclick: e => busy(e.currentTarget, async () => { if (!(cWh.value && cCab.value && cSh.value)) return toast(t('lc_need_all'), 'bad'); const r = await api('setLocation', { code: placeCode(cWh.value, cSec.value, cCab.value, cSh.value), skuPrefix: '', upcs: aUp.value.split(/[\s,;]+/).filter(Boolean) }); toast(t('loc_changed', { n: r.changed }), 'ok'); load(); }) }, t('loc_link')));
  box.append(h('h3', null, t('loc_assign')), h('div', { class: 'muted small' }, t('lc_link_h')), h('div', { class: 'card form linkf' }, cDept.el, cItem.el, cRow(cWh, 'warehouse', t('lc_wh')), cRow(cSec, 'section', t('lc_sec')), cRow(cCab, 'cabinet', t('lc_cab')), cRow(cSh, 'shelf', t('lc_sh')), linkBtn), manual,
    h('h3', null, t('lc_places_h')), h('div', { class: 'muted small' }, t('loc_hint')), h('div', { class: 'card' }, addRow), fbar, list);
  const drawList = () => {
    const r = rows.filter(x => (!fW.value || x.warehouse === fW.value) && (!fC.value || x.cabinet === fC.value) && (!fS.value || x.shelf === fS.value));
    list.replaceChildren(r.length ? h('div', { class: 'list card' }, r.map(x => h('div', { class: 'li static' }, h('div', { class: 'li-main' }, h('b', { class: 'ltr' }, LF(x.code)), h('div', { class: 'muted small' }, [x.warehouse, x.section && t('lc_sec') + ' ' + x.section, x.cabinet && t('lc_cab') + ' ' + x.cabinet, x.shelf && t('lc_sh') + ' ' + x.shelf, x.note].filter(Boolean).join(' · '))),
      h('div', { class: 'li-side' }, h('small', null, fmt(x.items) + ' ' + t('loc_items') + (x.rules ? ' · ' + x.rules + ' ' + t('lc_rules') : '')),
        h('button', { class: 'btn small', onclick: () => { editCode = x.code; fillSel(selW, t('lc_wh'), opts.warehouse, x.warehouse || ''); fillSel(selSec, t('lc_sec'), opts.section, x.section || ''); fillSel(selC, t('lc_cab'), opts.cabinet, x.cabinet || ''); fillSel(selS, t('lc_sh'), opts.shelf, x.shelf || ''); note.value = x.note || ''; upPv(); addRow.scrollIntoView({ block: 'center', behavior: 'smooth' }); toast(t('loc_editing') + ' ' + LF(x.code), 'ok'); } }, t('loc_edit')),
        h('button', { class: 'btn small', onclick: e => busy(e.currentTarget, async () => { if (x.items || x.rules) { if (!(await confirmBox(t('lc_del_q', { n: x.items || 0, m: x.rules || 0, c: LF(x.code) }), t('loc_del')))) return; await api('locDeleteForce', { code: x.code }); } else await api('locDelete', { code: x.code }); toast(t('saved'), 'ok'); load(); }) }, t('loc_del'))))) ) : h('div', { class: 'card empty' }, rows.length ? t('lc_empty_f') : t('loc_none')));
  };
  async function load() {
    list.replaceChildren(spinner());
    try { const [o, d] = await Promise.all([api('locOptions'), api('locList')]); opts = o; rows = d.rows; if (!selW.options.length || selW.options.length < 2) drawSel(); drawList(); }
    catch (e) { list.replaceChildren(errorBox(e, load)); }
  }
  (async () => { try { const d = await api('skuOptions', {}); cDept.setOptions(d.depts.map(x => ({ value: x.key, label: x.key + (x.name ? ' ' + x.name : '') + ' (' + x.upcs + ')', hay: x.key + ' ' + x.name }))); } catch (e) { } })();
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
