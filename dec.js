/* ===== v15: القرارات الذكية — تحليل أسبوعي بيربط كل الأقسام ويقترح قرارات، وبيتابع أثرها ===== */
(function () {
  Object.assign(ICONS, { bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z' });
  Object.assign(I18N.ar, {
    dec_t: 'القرارات', dec_h: 'القرارات الذكية', dec_sub: 'جيمينى بيقرا أرقام كل الأقسام ويربطها ببعض ويقترح القرارات اللازمة. بيشتغل تلقائي كل أسبوع.',
    dec_run: 'حلّل دلوقتي', dec_running: 'بيحلّل… ممكن ياخد لحد دقيقة', dec_story: 'سير الأمور', dec_all: 'الكل', dec_meaning: 'معنى الأرقام', dec_why: 'ليه بيحصل وبيتربط بإيه', dec_action: 'المطلوب', dec_impact: 'الأثر المتوقع',
    dec_p1: 'عاجل', dec_p2: 'مهم', dec_p3: 'تحسين', dec_new: 'جديد', dec_accepted: 'هنفذه', dec_done: 'اتنفذ', dec_dismissed: 'مرفوض', dec_old: 'قديم',
    dec_do_accept: 'هنفذه', dec_do_done: 'اتنفذ', dec_do_dismiss: 'رفض', dec_do_reopen: 'رجّعه جديد', dec_unver: 'فيه أرقام محتاجة مراجعة', dec_conf_high: 'ثقة عالية', dec_conf_medium: 'ثقة متوسطة', dec_conf_low: 'ثقة منخفضة',
    dec_empty_t: 'لسه ما اتعملش تحليل', dec_empty_d: 'اضغط «حلّل دلوقتي» وجيمينى هيقرا الأرقام ويطلّعلك القرارات. بعد كده هيتحلل لوحده كل أسبوع.', dec_empty_nopriv: 'لسه ما اتعملش تحليل. اطلب من الأدمن يشغّله.',
    dec_nokey: 'الذكاء الاصطناعي مش متظبط (محتاج مفتاح AI_KEY).', dec_period: 'الفترة', dec_better: 'اتحسّن', dec_worse: 'اتأخر', dec_same: 'ثابت تقريبًا', dec_before: 'قبل', dec_now: 'دلوقتي', dec_track: 'متابعة', dec_none: 'مفيش قرارات في الفلتر ده.', dec_prev: 'تحليلات سابقة'
  });
  const STAT = ['new', 'accepted', 'done', 'dismissed'], nf = v => typeof v === 'number' ? v.toLocaleString('en-US', { maximumFractionDigits: 1 }) : String(v);
  const when = ms => ms ? new Date(ms).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : '';

  function sec(label, text) { return text ? h('div', { class: 'dec-s' }, h('b', null, label), h('p', null, text)) : null; }
  function outcome(d) {
    if (!d.outcome || d.base === null || d.base === undefined) return null;
    const f = d.outcome.from, to = d.outcome.to, diff = to - f, rel = f ? Math.abs(diff / f) : 1;
    const k = rel < 0.02 ? 'same' : ((diff < 0) === (d.dir === 'down') ? 'better' : 'worse');
    return h('div', { class: 'dec-out ' + k }, h('b', null, t('dec_track') + ': '), (d.metricLabel || '') + ' — ' + t('dec_before') + ' ' + nf(f) + ' ← ' + t('dec_now') + ' ' + nf(to) + ' · ' + t('dec_' + (k === 'same' ? 'same' : k)));
  }
  function card(d, on) {
    const btn = (st, label, cls) => h('button', { type: 'button', class: 'btn small ' + (cls || ''), onclick: e => busy(e.currentTarget, async () => { try { await api('decSet', { id: d.id, status: st }); on(); } catch (err) { toast(err.message, 'bad', 6000); } }) }, label);
    const acts = d.status === 'new' ? [btn('accepted', t('dec_do_accept'), 'primary'), btn('dismissed', t('dec_do_dismiss'))] : d.status === 'accepted' ? [btn('done', t('dec_do_done'), 'primary'), btn('dismissed', t('dec_do_dismiss'))] : [btn('new', t('dec_do_reopen'))];
    return h('article', { class: 'dec-c p' + d.prio + ' st-' + d.status },
      h('div', { class: 'dec-top' }, h('span', { class: 'dec-p' }, t('dec_p' + d.prio)), d.area ? h('span', { class: 'dec-a' }, d.area) : null, h('span', { class: 'dec-cf' }, t('dec_conf_' + d.confidence)),
        d.unver ? h('span', { class: 'dec-uv', title: t('dec_unver') }, icon('alert', 14), t('dec_unver')) : null, h('span', { class: 'dec-st' }, t('dec_' + d.status))),
      h('h3', null, d.title), sec(t('dec_meaning'), d.meaning), sec(t('dec_why'), d.why), sec(t('dec_action'), d.action), sec(t('dec_impact'), d.impact),
      d.links && d.links.length ? h('div', { class: 'dec-l' }, d.links.map(x => h('span', { class: 'dec-chip' }, '↔ ' + x))) : null,
      d.evidence.length ? h('div', { class: 'dec-ev' }, d.evidence.map(e => h('span', { class: 'dec-chip ev', title: e.id }, e.label + ': ', h('b', null, nf(e.value) + (e.unit ? ' ' + e.unit : ''))))) : null,
      outcome(d), h('div', { class: 'dec-act' }, acts));
  }

  Routes.decisions = { icon: 'bulb', label: 'dec_t', perm: 'decisions', view(main, param) {
    const box = h('div', { class: 'dec-box' }); let filter = 'all', data = null, loading = false;
    const runBtn = can('decisions_run') ? h('button', { type: 'button', class: 'btn primary', onclick: e => busy(e.currentTarget, async () => { box.replaceChildren(h('div', { class: 'dec-wait' }, h('div', { class: 'spin' }), h('p', null, t('dec_running')))); try { data = await api('decRun', {}); draw(); } catch (err) { toast(err.message, 'bad', 9000); load(); } }) }, icon('refresh', 16), t('dec_run')) : null;
    main.append(h('div', { class: 'dash-h' }, h('div', null, h('h2', null, t('dec_h')), h('small', { class: 'muted' }, t('dec_sub'))), h('div', { class: 'dash-h-r' }, runBtn)), box);
    function draw() {
      const d = data; if (!d) return;
      if (!d.run) return box.replaceChildren(h('div', { class: 'sa-empty' }, h('div', { class: 'sa-empty-i' }, icon('bulb', 34)), h('h3', null, t('dec_empty_t')), h('p', { class: 'muted' }, can('decisions_run') ? t('dec_empty_d') : t('dec_empty_nopriv')), !d.hasKey ? h('p', { class: 'muted' }, t('dec_nokey')) : null));
      const list = d.decisions.filter(x => filter === 'all' ? x.status !== 'dismissed' : x.status === filter), counts = s => d.decisions.filter(x => x.status === s).length;
      const pills = h('div', { class: 'dec-f' }, [['all', t('dec_all') + ' (' + d.decisions.filter(x => x.status !== 'dismissed').length + ')'], ...STAT.map(s => [s, t('dec_' + s) + ' (' + counts(s) + ')'])].map(([k, l]) => h('button', { type: 'button', class: 'pill' + (filter === k ? ' on' : ''), 'aria-pressed': String(filter === k), onclick: () => { filter = k; draw(); } }, l)));
      const hist = d.runs.length > 1 ? h('select', { class: 'dec-sel', 'aria-label': t('dec_prev'), onchange: async e => { try { data = await api('decList', { run: e.target.value }); draw(); } catch (err) { toast(err.message, 'bad', 5000); } } }, d.runs.map(r => h('option', { value: r.id, selected: r.id === d.run.id }, when(r.created)))) : null;
      box.replaceChildren(
        h('section', { class: 'dh-card dec-story' }, h('div', { class: 'dh-ch' }, h('b', null, t('dec_story')), hist), h('p', null, d.run.story), h('small', { class: 'muted' }, t('dec_period') + ': ' + d.run.pfrom + ' → ' + d.run.pto + ' · ' + when(d.run.created)), d.run.note ? h('p', { class: 'sa-gap' }, d.run.note) : null),
        pills, h('div', { class: 'dec-list' }, list.length ? list.map(x => card(x, load)) : h('div', { class: 'viz-empty' }, t('dec_none'))));
    }
    async function load() { if (loading) return; loading = true; try { data = await api('decList', {}); draw(); } catch (e) { box.replaceChildren(errorBox(e, load)); } loading = false; }
    load();
  } };
})();
