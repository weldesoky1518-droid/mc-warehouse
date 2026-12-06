/* التسكين: امسح الصنف يقولك يتحط فين (مكانه المسجّل، أو قاعدة الموج/القسم) */
(function () { const add = (L, o) => { for (const k in o) I18N[L][k] = o[k]; };
add('ar', { putaway: 'التسكين', pt_hint: 'امسح الصنف وهيقولك تحطه فين', pt_registered: 'مكانه المسجّل', pt_rule: 'حسب قاعدة الموج', pt_zone: 'المنطقة (مفيش مكان متسجّل جواها)', pt_none: 'مفيش قاعدة للصنف ده', pt_none_h: 'ضيف قاعدة بالموج أو القسم من «قواعد التسكين» تحت', pt_unknown: 'الصنف مش موجود في النظام', pt_placed: 'اتسكّن هنا', pt_other: 'أماكن تانية في المنطقة', pt_rules: 'قواعد التسكين', pt_rules_h: 'كل قاعدة: الموج و/أو القسم ← مقدمة كود المكان. بيختار أقل مكان ممتلئ جوه المنطقة.', pt_season: 'الموج (السيزون)', pt_cat: 'القسم', pt_zone_in: 'المنطقة (مقدمة الكود، مثلًا A)', pt_note: 'ملاحظة', pt_any: 'أي', pt_rule_add: 'قاعدة جديدة', pt_last: 'آخر اللي اتسكّن', pt_pin: 'ثبّت المكان للصنف' });
add('en', { putaway: 'Put-away', pt_hint: 'Scan an item to see where it goes', pt_registered: 'Its saved location', pt_rule: 'By wave rule', pt_zone: 'Zone (no saved location inside it)', pt_none: 'No rule for this item', pt_none_h: 'Add a rule by wave or category in "Put-away rules" below', pt_unknown: 'Item not found', pt_placed: 'Placed here', pt_other: 'Other spots in the zone', pt_rules: 'Put-away rules', pt_rules_h: 'Each rule: wave and/or category → location prefix. Picks the least-filled location in the zone.', pt_season: 'Wave (season)', pt_cat: 'Category', pt_zone_in: 'Zone (location prefix, e.g. A)', pt_note: 'Note', pt_any: 'Any', pt_rule_add: 'New rule', pt_last: 'Recently placed', pt_pin: 'Save location for item' }); })();

Routes.putaway = { icon: 'box', label: 'putaway', perm: 'putaway', view(main) {
  const fb = h('div', { class: 'fb-box' }), recent = h('div', { class: 'list card' }), rulesBox = h('div'); let last = store.get('pt:last', []).slice(0, 15);
  function card(r) {
    if (r.status === 'UNKNOWN') return h('div', { class: 'fb bad' }, h('div', { class: 'fb-t' }, t('pt_unknown')), h('div', { class: 'fb-s ltr' }, r.upc));
    const head = h('div', { class: 'muted small ltr' }, [r.upc, r.sku, r.season, r.category].filter(Boolean).join(' · '));
    if (r.status === 'NO_RULE') return h('div', { class: 'fb warn' }, h('div', { class: 'fb-t' }, r.title || r.upc), head, h('p', null, h('b', null, t('pt_none'))), h('p', { class: 'muted' }, t('pt_none_h')));
    const why = t(r.reason === 'registered' ? 'pt_registered' : r.reason === 'rule' ? 'pt_rule' : 'pt_zone');
    const pin = r.reason !== 'registered' && r.reason !== 'zone' ? h('button', { class: 'btn ok', onclick: e => busy(e.currentTarget, async () => { await api('putawayAssign', { upc: r.upc, code: r.where }); beep('ok'); toast(t('saved'), 'ok'); fb.replaceChildren(); }) }, icon('check', 16), ' ', t('pt_placed') + ' ' + r.where) : null;
    return h('div', { class: 'fb ok' }, h('div', { class: 'fb-t' }, r.title || r.upc), head,
      h('div', { class: 'pt-big ltr' }, r.where), h('div', { class: 'muted' }, why + (r.detail ? ' · ' + r.detail : '') + (r.note ? ' · ' + r.note : '')),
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
  if (can('config')) main.append(h('h4', { class: 'sec-h' }, t('pt_rules')), h('p', { class: 'muted small' }, t('pt_rules_h')), rulesBox);
  drawLast(); sp.focus();
  async function loadRules() {
    if (!can('config')) return; rulesBox.replaceChildren(spinner());
    try {
      const d = await api('putRulesList'), mk = (list, v) => h('select', { class: 'inp' }, h('option', { value: '' }, t('pt_any')), list.map(x => h('option', { value: x, selected: x === v }, x)));
      const edit = r => { const se = mk(d.seasons, r && r.season), ca = mk(d.categories, r && r.category), zo = h('input', { class: 'inp ltr', placeholder: t('pt_zone_in'), value: r ? r.zone : '', autocapitalize: 'characters' }), no = h('input', { class: 'inp', placeholder: t('pt_note'), value: r ? r.note : '' });
        modal(t('pt_rule_add'), h('div', { class: 'form' }, h('label', null, t('pt_season')), se, h('label', null, t('pt_cat')), ca, h('label', null, t('pt_zone_in')), zo, no),
          close => [r ? h('button', { class: 'btn bad', onclick: e => busy(e.currentTarget, async () => { await api('putRuleDelete', { id: r.id }); close(); loadRules(); }) }, t('loc_del')) : null, h('button', { class: 'btn', onclick: close }, t('cancel')),
            h('button', { class: 'btn primary', onclick: e => busy(e.currentTarget, async () => { await api('putRuleSave', { id: r && r.id, season: se.value, category: ca.value, zone: zo.value, note: no.value }); toast(t('saved'), 'ok'); close(); loadRules(); }) }, t('save'))]); };
      rulesBox.replaceChildren(h('div', { class: 'list card' }, d.rows.map(r => h('button', { class: 'li', onclick: () => edit(r) }, h('div', { class: 'li-main' }, h('b', null, (r.season || t('pt_any')) + ' + ' + (r.category || t('pt_any'))), h('div', { class: 'muted small' }, r.note || '')), h('div', { class: 'li-side' }, h('span', { class: 'loc ltr' }, r.zone))))),
        h('button', { class: 'btn primary', onclick: () => edit(null) }, icon('plus', 16), ' ', t('pt_rule_add')));
    } catch (e) { rulesBox.replaceChildren(errorBox(e, loadRules)); }
  }
  loadRules();
  return () => sp.destroy();
} };
