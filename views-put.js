/* التسكين: امسح الصنف يقولك يتحط فين (مكانه المسجّل، أو قاعدة الموج/القسم) */
(function () { const add = (L, o) => { for (const k in o) I18N[L][k] = o[k]; };
add('ar', { putaway: 'التسكين', pt_hint: 'امسح الصنف وهيقولك تحطه فين', pt_registered: 'مكانه المسجّل', pt_rule: 'حسب قاعدة الكود', pt_zone: 'المنطقة (مفيش مكان متسجّل جواها)', pt_none: 'مفيش قاعدة للصنف ده', pt_none_h: 'اكتب مكان القسم أو السيزون من «قواعد التسكين» تحت', pt_unknown: 'الصنف مش موجود في النظام', pt_placed: 'اتسكّن هنا', pt_other: 'أماكن تانية في المنطقة', pt_rules: 'قواعد التسكين', pt_rules_h: 'اكتب كود المنتج واللون (M202650OFFWHITE) أو المنتج كله (M202650) أو القسم (002) وحدد مكانه المسجّل. الأدق بيكسب، والباقي بيرث.', pl_l1: 'قسم', pl_l2: '+سيزون', pl_l3: '+كود', pl_l4: '+لون', pl_search: 'ابحث بالكود', pl_missing: 'من غير مكان بس', pl_bulk: 'لصق من إكسل', pl_bulk_h: 'كل سطر: الكود ثم المكان (مسافتين أو Tab). مثال: 002/S26   ستاند 3 رف 2', pl_more: 'أول 150 بس، استخدم البحث',pl_key_ph: 'الكود: M202650OFFWHITE أو M202650 أو 002', pl_loc_ph: 'المكان (مثلًا A1)', pl_add: 'إضافة', pl_rules_n: 'قاعدة', pl_nop: 'صنف من غير مكان', pl_bad: 'SKU شكله غريب', pl_inh: 'وارث:', pl_ph: 'اختار مكان', pl_skus: 'صنف', pl_pcs: 'قطعة', pl_empty: 'مفيش نتايج', pt_season: 'الموج (السيزون)', pt_cat: 'القسم', pt_zone_in: 'المنطقة (مقدمة الكود، مثلًا A)', pt_note: 'ملاحظة', pt_any: 'أي', pt_rule_add: 'قاعدة جديدة', pt_last: 'آخر اللي اتسكّن', pt_pin: 'ثبّت المكان للصنف' });
add('en', { putaway: 'Put-away', pt_hint: 'Scan an item to see where it goes', pt_registered: 'Its saved location', pt_rule: 'By wave rule', pt_zone: 'Zone (no saved location inside it)', pt_none: 'No rule for this item', pt_none_h: 'Add a rule by wave or category in "Put-away rules" below', pt_unknown: 'Item not found', pt_placed: 'Placed here', pt_other: 'Other spots in the zone', pt_rules: 'Put-away rules', pt_rules_h: 'Type a place against a category, season, product code or color. The most specific wins; the rest inherit.', pl_l1: 'Category', pl_l2: '+Season', pl_l3: '+Code', pl_l4: '+Color', pl_search: 'Search code', pl_missing: 'Missing only', pl_bulk: 'Paste from Excel', pl_bulk_h: 'One line each: code then place (two spaces or Tab). Example: 002/S26   Stand 3 shelf 2', pl_more: 'First 150 only, use search', pl_key_ph: 'Code: M202650OFFWHITE, M202650 or 002', pl_loc_ph: 'Location (e.g. A1)', pl_add: 'Add', pl_rules_n: 'rules', pl_nop: 'items without a place', pl_bad: 'odd SKUs', pl_inh: 'inherits:', pl_ph: 'Type a place', pl_skus: 'items', pl_pcs: 'pcs', pl_empty: 'No results', pt_season: 'Wave (season)', pt_cat: 'Category', pt_zone_in: 'Zone (location prefix, e.g. A)', pt_note: 'Note', pt_any: 'Any', pt_rule_add: 'New rule', pt_last: 'Recently placed', pt_pin: 'Save location for item' }); })();

Routes.putaway = { icon: 'box', label: 'putaway', perm: 'putaway', view(main) {
  const fb = h('div', { class: 'fb-box' }), recent = h('div', { class: 'list card' }), rulesBox = h('div'); let last = store.get('pt:last', []).slice(0, 15);
  function card(r) {
    if (r.status === 'UNKNOWN') return h('div', { class: 'fb bad' }, h('div', { class: 'fb-t' }, t('pt_unknown')), h('div', { class: 'fb-s ltr' }, r.upc));
    const head = h('div', { class: 'muted small ltr' }, [r.upc, r.sku, r.season, r.category].filter(Boolean).join(' · '));
    if (r.status === 'NO_RULE') return h('div', { class: 'fb warn' }, h('div', { class: 'fb-t' }, r.title || r.upc), head, h('p', null, h('b', null, t('pt_none'))), h('p', { class: 'muted' }, t('pt_none_h')));
    const why = t(r.reason === 'registered' ? 'pt_registered' : r.reason === 'rule' ? 'pt_rule' : 'pt_zone');
    const pin = null;
    return h('div', { class: 'fb ok' }, h('div', { class: 'fb-t' }, r.title || r.upc), head,
      h('div', { class: 'pt-big ltr' }, r.where), h('div', { class: 'muted' }, why + (r.from ? ' · ' + r.from : '') + (r.note ? ' · ' + r.note : '')),
      r.location2 ? h('div', { class: 'muted small ltr' }, r.location2) : null,
      r.options && r.options.length > 1 ? h('div', { class: 'muted small' }, t('pt_other') + ': ', h('span', { class: 'ltr' }, r.options.slice(1).join(' · '))) : null, pin);
  }
  async function scan(raw) {
    const upc = raw.trim(); if (!BC_OK.test(upc)) { beep('bad'); fb.replaceChildren(h('div', { class: 'fb bad' }, h('div', { class: 'fb-t' }, t('st_INVALID')), h('div', { class: 'fb-s ltr' }, upc))); return; }
    try { const r = await api('putawaySuggest', { upc }); beep(r.status === 'OK' ? 'ok' : 'bad'); fb.replaceChildren(card(r));
      last.unshift({ upc: r.upc, title: r.title, where: r.where, time: new Date().toTimeString().slice(0, 5) }); last = last.slice(0, 15); store.set('pt:last', last); drawLast();
    } catch (e) { beep('bad'); toast(e.message, 'bad', 5000); }
  }
  const sp = scanPanel({ onScan: scan });
  function drawLast() { recent.replaceChildren(...(last.length ? last.map(l => h('div', { class: 'li static' }, h('div', { class: 'li-main' }, h('b', null, l.title || l.upc), h('div', { class: 'muted small ltr' }, l.upc)), h('div', { class: 'li-side' }, h('span', { class: 'loc' }, l.where || '—'), h('small', { class: 'muted' }, l.time)))) : [])); }
  main.append(pageHead(t('putaway')), h('p', { class: 'muted' }, t('pt_hint')), sp.el, fb, h('h4', { class: 'sec-h' }, t('pt_last')), recent);
  if (can('putaway')) main.append(h('h4', { class: 'sec-h' }, t('pt_rules')), h('p', { class: 'muted small' }, t('pt_rules_h')), rulesBox);
  drawLast(); sp.focus();
  let lvl = Number(store.get('pt:lvl', 2)) || 2, onlyMissing = true, qv = '', deptNames = {};
  async function loadRules() {
    if (!can('putaway')) return; const list = h('div', { class: 'list card' }), info = h('div', { class: 'muted small' });
    const lvls = [[1, t('pl_l1')], [2, t('pl_l2')], [3, t('pl_l3')], [4, t('pl_l4')]];
    const seg = h('div', { class: 'seg' }, lvls.map(([n, lab]) => h('button', { class: n === lvl ? 'on' : '', onclick: () => { lvl = n; store.set('pt:lvl', n); loadRules(); } }, lab)));
    const search = h('input', { class: 'inp ltr', placeholder: t('pl_search'), value: qv, oninput: e => { qv = e.target.value; clearTimeout(search._t); search._t = setTimeout(draw, 350); } });
    const miss = h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: onlyMissing, onchange: e => { onlyMissing = e.target.checked; draw(); } }), ' ', t('pl_missing'));
    const bulk = can('locations') ? h('button', { class: 'btn small', onclick: bulkModal }, t('pl_bulk')) : null;
    let locCodes = []; try { locCodes = (await api('locList')).rows.map(r => r.code); } catch (e) { }
    const dl = h('datalist', { id: 'pl-locs' }, locCodes.map(c => h('option', { value: c })));
    const nk = h('input', { class: 'inp ltr', placeholder: t('pl_key_ph'), autocapitalize: 'characters' }), np = h('input', { class: 'inp ltr', placeholder: t('pl_loc_ph'), list: 'pl-locs', autocapitalize: 'characters' });
    const add = can('locations') ? h('div', { class: 'row-gap' }, nk, np, h('button', { class: 'btn primary', onclick: e => busy(e.currentTarget, async () => { await api('placeSave', { prefix: nk.value, place: np.value }); toast(t('saved'), 'ok'); nk.value = ''; np.value = ''; draw(); }) }, t('pl_add'))) : null;
    rulesBox.replaceChildren(dl, add, h('div', { class: 'row-gap' }, search, miss, bulk), info, list);
    async function draw() {
      list.replaceChildren(spinner());
      try {
        const d = await api('placeTree', { level: lvl, missing: onlyMissing, q: qv }); deptNames = d.names || {};
        info.textContent = (d.hasMore ? t('pl_more') + ' · ' : '') + fmt(d.rulesCount) + ' ' + t('pl_rules_n') + ' · ' + fmt(d.noPlace) + ' ' + t('pl_nop') + (d.bad.length ? ' · ' + t('pl_bad') + ': ' + d.bad.slice(0, 3).join(' , ') : '');
        list.replaceChildren(...(d.rows.length ? d.rows.map(r => {
          const inh = !r.own && r.places.length ? t('pl_inh') + ' ' + r.places.join(' / ') : '';
          const inp = h('input', { class: 'inp pl-in ltr', list: 'pl-locs', value: r.own, placeholder: r.places.length ? r.places[0] : t('pl_ph'), disabled: !can('locations'),
            onchange: async e => { try { await api('placeSave', { prefix: r.key, place: e.target.value }); toast(t('saved'), 'ok'); draw(); } catch (x) { toast(x.message, 'bad', 5000); } } });
          return h('div', { class: 'li static' + (r.nop === r.skus ? ' warn' : ''), style: 'align-items:flex-start;flex-wrap:wrap' }, h('div', { class: 'li-main' }, h('b', { class: 'ltr' }, r.key), deptNames[r.key.split('/')[0]] ? h('span', { class: 'muted small' }, ' · ' + deptNames[r.key.split('/')[0]]) : null, h('div', { class: 'muted small' }, fmt(r.skus) + ' ' + t('pl_skus') + ' · ' + fmt(r.pieces) + ' ' + t('pl_pcs') + (r.nop && r.nop < r.skus ? ' · ' + fmt(r.nop) + ' ' + t('pl_nop') : '')), inh ? h('div', { class: 'muted small' }, inh) : null), inp);
        }) : [h('div', { class: 'muted', style: 'padding:12px' }, t('pl_empty'))]));
      } catch (e) { list.replaceChildren(errorBox(e, draw)); }
    }
    draw();
  }
  function bulkModal() {
    const ta = h('textarea', { class: 'inp', rows: 8, placeholder: '001   ستاند 1\n002/S26   ستاند 3 رف 2\n002/S26/M202650   ستاند 4', style: 'direction:ltr;width:100%' });
    modal(t('pl_bulk'), h('div', null, h('p', { class: 'muted small' }, t('pl_bulk_h')), ta), close => [h('button', { class: 'btn', onclick: close }, t('cancel')),
      h('button', { class: 'btn primary', onclick: e => busy(e.currentTarget, async () => { const r = await api('placeBulk', { text: ta.value }); toast(fmt(r.saved) + ' ' + t('saved'), r.bad.length ? 'warn' : 'ok', 4000); close(); loadRules(); }) }, t('save'))]);
  }
  loadRules();
  return () => sp.destroy();
} };
