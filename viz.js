/* ===== v15: مكتبة شارتس تفاعلية (SVG بدون مكتبات) + حالة فلتر مشتركة =====
   كل شارت بيسمع للتاني: الوقوف على يوم في شارت بيعلّم نفس اليوم في باقي الشارتس. */
const Viz = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const C = { pet: 'var(--v-pet)', pet2: 'var(--v-pet2)', pet3: 'var(--v-pet3)', amb: 'var(--v-amb)', red: 'var(--v-red)', mist: 'var(--v-mist)', grid: 'var(--v-grid)', mut: 'var(--v-mut)', ink: 'var(--v-ink)' };
  const PAL = [C.pet, C.amb, C.pet3, C.red, 'var(--v-g1)', 'var(--v-g2)'];
  const sv = (tag, attrs, ...kids) => { const e = document.createElementNS(NS, tag); for (const k in (attrs || {})) { const v = attrs[k]; if (v === null || v === undefined) continue; if (typeof v === 'string' && v.startsWith('var(')) e.style.setProperty(k, v); else if (k === 'style' && typeof v === 'string') e.style.cssText += ';' + v; else e.setAttribute(k, v); } kids.flat().forEach(c => c && e.append(c)); return e; };
  const txt = (x, y, s, o) => { const e = sv('text', Object.assign({ x, y, 'font-size': 11, fill: C.mut }, o || {})); e.textContent = s; return e; };
  const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const nf = n => (n === null || n === undefined || isNaN(n)) ? '—' : (typeof fmt === 'function' ? fmt(Math.round(n * 10) / 10) : String(n));
  const short = n => { n = Number(n) || 0; const a = Math.abs(n); return a >= 1e6 ? (n / 1e6).toFixed(a >= 1e7 ? 0 : 1) + 'M' : a >= 1e3 ? (n / 1e3).toFixed(a >= 1e4 ? 0 : 1) + 'K' : String(Math.round(n * 10) / 10); };
  const niceMax = v => { if (v <= 0) return 4; const p = Math.pow(10, Math.floor(Math.log10(v))), f = v / p, m = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10; return m * p; };

  /* ---- تلميح واحد عائم ---- */
  let tipEl = null;
  const tip = () => tipEl || (tipEl = document.body.appendChild(h('div', { class: 'viz-tip', hidden: true, role: 'status' })));
  const showTip = (ev, nodes) => { const t_ = tip(); t_.replaceChildren(...nodes); t_.hidden = false; const w = t_.offsetWidth, hh = t_.offsetHeight; let x = ev.clientX + 14, y = ev.clientY - hh - 10; if (x + w > innerWidth - 8) x = ev.clientX - w - 14; if (y < 8) y = ev.clientY + 16; t_.style.left = Math.max(8, x) + 'px'; t_.style.top = y + 'px'; };
  const hideTip = () => { if (tipEl) tipEl.hidden = true; };
  const sw = (c, dash) => h('i', { class: 'sw' + (dash ? ' dot' : ''), style: { background: c } });

  /* ---- بث "التركيز" المشترك (يوم/مفتاح) ---- */
  const bus = { subs: new Set(), cur: null };
  const focus = k => { if (bus.cur === k) return; bus.cur = k; bus.subs.forEach(f => { try { f(k); } catch (e) {} }); };
  const onFocus = f => { bus.subs.add(f); return () => bus.subs.delete(f); };
  const reset = () => { bus.subs.clear(); bus.cur = null; hideTip(); };

  /* ---- عدّاد أرقام ---- */
  function countUp(el, to, f, dur) {
    f = f || nf; to = Number(to);
    if (isNaN(to) || reduced()) { el.textContent = isNaN(to) ? '—' : f(to); return; }
    const t0 = performance.now(); dur = dur || 700;
    const step = now => { const p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = f(to * e); if (p < 1 && document.body.contains(el)) requestAnimationFrame(step); else el.textContent = f(to); };
    requestAnimationFrame(step);
  }

  /* ---- خط/مساحة ---- */
  function line(o) {
    const rows = o.rows || [], W = o.w || 720, H = o.h || 260, L = 46, R = 14, T = 14, B = 30, pw = W - L - R, ph = H - T - B, X = o.x || 'd', S = o.series.filter(s => !s.off), f = o.fmt || nf;
    if (!rows.length) return h('div', { class: 'viz-empty' }, t('dh_nodata'));
    const mx = niceMax(Math.max.apply(null, S.map(s => Math.max.apply(null, rows.map(r => Number(r[s.key]) || 0))).concat([1])));
    const x = i => L + (rows.length < 2 ? pw / 2 : i * pw / (rows.length - 1)), y = v => T + ph - (v / mx) * ph;
    const g = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'viz-svg', role: 'img', 'aria-label': o.label || '' });
    for (let i = 0; i <= 4; i++) { const v = mx / 4 * i, yy = y(v); g.append(sv('line', { x1: L, x2: W - R, y1: yy, y2: yy, stroke: C.grid }), txt(L - 8, yy + 4, short(v), { 'text-anchor': 'end' })); }
    const step = Math.max(1, Math.ceil(rows.length / 8));
    rows.forEach((r, i) => { const last = rows.length - 1; if (i !== last && (i % step || last - i < step * .6)) return; g.append(txt(x(i), H - 8, String(r[X]).length > 7 ? String(r[X]).slice(5).replace('-', '/') : r[X], { 'text-anchor': 'middle' })); });
    const path = (s) => rows.map((r, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(Number(r[s.key]) || 0).toFixed(1)).join('');
    S.forEach((s, si) => {
      if (s.area) g.append(sv('path', { d: path(s) + `L${x(rows.length - 1)} ${y(0)}L${x(0)} ${y(0)}Z`, fill: s.color, opacity: .1 }));
      const p = sv('path', { d: path(s), fill: 'none', stroke: s.color, 'stroke-width': si ? 2 : 2.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': s.dash ? '2 5' : null });
      g.append(p);
      if (!reduced() && p.getTotalLength) { try { const len = p.getTotalLength(); if (!s.dash) { p.style.strokeDasharray = len; p.style.strokeDashoffset = len; p.getBoundingClientRect(); p.style.transition = 'stroke-dashoffset .9s cubic-bezier(.77,0,.175,1)'; requestAnimationFrame(() => { p.style.strokeDashoffset = 0; }); } } catch (e) {} }
    });
    const guide = sv('line', { y1: T, y2: T + ph, stroke: C.pet, 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0 }), dots = S.map(s => sv('circle', { r: 5, fill: s.color, stroke: '#fff', 'stroke-width': 2, opacity: 0 }));
    g.append(guide, ...dots);
    const mark = i => { if (i < 0) { guide.setAttribute('opacity', 0); dots.forEach(d => d.setAttribute('opacity', 0)); return; } guide.setAttribute('x1', x(i)); guide.setAttribute('x2', x(i)); guide.setAttribute('opacity', .8); dots.forEach((d, k) => { d.setAttribute('cx', x(i)); d.setAttribute('cy', y(Number(rows[i][S[k].key]) || 0)); d.setAttribute('opacity', 1); }); };
    const idx = ev => { const r = g.getBoundingClientRect(), px = (ev.clientX - r.left) / r.width * W; return Math.max(0, Math.min(rows.length - 1, Math.round((px - L) / (pw / Math.max(rows.length - 1, 1))))); };
    g.addEventListener('pointermove', ev => { const i = idx(ev); mark(i); if (o.link !== false) focus(rows[i][X]); showTip(ev, [h('b', null, rows[i][X]), ...S.map(s => h('div', null, sw(s.color, s.dash), s.label + ': ' + (s.fmt || f)(rows[i][s.key])))]); });
    g.addEventListener('pointerleave', () => { mark(-1); hideTip(); if (o.link !== false) focus(null); });
    g.addEventListener('click', ev => { if (o.onPick) o.onPick(rows[idx(ev)]); });
    if (o.link !== false) onFocus(k => { const i = k === null ? -1 : rows.findIndex(r => r[X] === k); mark(i); });
    return g;
  }

  /* ---- أعمدة رأسية (عادية أو متراكمة) ---- */
  function bars(o) {
    const rows = o.rows || [], W = o.w || 720, H = o.h || 240, L = 46, R = 10, T = 14, B = 34, pw = W - L - R, ph = H - T - B, X = o.x, S = o.series, f = o.fmt || nf;
    if (!rows.length) return h('div', { class: 'viz-empty' }, t('dh_nodata'));
    const tot = r => o.stacked ? S.reduce((s, k) => s + (Number(r[k.key]) || 0), 0) : Math.max.apply(null, S.map(k => Number(r[k.key]) || 0));
    const mx = niceMax(Math.max.apply(null, rows.map(tot).concat([1]))), band = pw / rows.length, bw = Math.min(46, band * (o.stacked ? .62 : .7) / (o.stacked ? 1 : S.length)), y = v => T + ph - v / mx * ph;
    const g = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'viz-svg', role: 'img', 'aria-label': o.label || '' });
    for (let i = 0; i <= 4; i++) { const v = mx / 4 * i, yy = y(v); g.append(sv('line', { x1: L, x2: W - R, y1: yy, y2: yy, stroke: C.grid }), txt(L - 8, yy + 4, short(v), { 'text-anchor': 'end' })); }
    const step = Math.max(1, Math.ceil(rows.length / 12)), top = o.highlightMax ? rows.reduce((b, r, i) => tot(r) > tot(rows[b]) ? i : b, 0) : -1, rects = [];
    rows.forEach((r, i) => {
      const cx = L + band * i + band / 2; let acc = 0;
      if (i % step === 0) g.append(txt(cx, H - 12, r.lbl || r[X], { 'text-anchor': 'middle' }));
      S.forEach((s, si) => {
        const v = Number(r[s.key]) || 0, hgt = v / mx * ph, rx = o.stacked ? cx - bw / 2 : cx - (bw * S.length) / 2 + si * bw, ry = o.stacked ? y(acc + v) : y(v);
        const col = (i === top && si === 0) ? C.amb : (o.sel !== undefined && o.sel !== null && o.sel !== r[X] ? s.color + '55' : s.color);
        const rc = sv('rect', { x: rx, y: ry, width: Math.max(bw - (o.stacked ? 0 : 2), 2), height: Math.max(hgt, v ? 1 : 0), rx: 4, fill: col, 'data-i': i, style: 'cursor:' + (o.onPick ? 'pointer' : 'default') });
        if (!reduced()) { rc.style.transformOrigin = `${rx + bw / 2}px ${y(0)}px`; rc.style.transform = 'scaleY(0)'; rc.style.transition = `transform .6s cubic-bezier(.77,0,.175,1) ${Math.min(i * 18, 360)}ms`; requestAnimationFrame(() => requestAnimationFrame(() => { rc.style.transform = 'scaleY(1)'; })); }
        g.append(rc); rects.push(rc); if (o.stacked) acc += v;
      });
    });
    const hover = i => rects.forEach(rc => rc.style.opacity = i < 0 || +rc.getAttribute('data-i') === i ? 1 : .45);
    g.addEventListener('pointermove', ev => { const r = g.getBoundingClientRect(), px = (ev.clientX - r.left) / r.width * W, i = Math.floor((px - L) / band); if (i < 0 || i >= rows.length) return hover(-1); hover(i); showTip(ev, [h('b', null, rows[i].lbl || rows[i][X]), ...S.map(s => h('div', null, sw(s.color), s.label + ': ' + (s.fmt || f)(rows[i][s.key])))]); });
    g.addEventListener('pointerleave', () => { hover(-1); hideTip(); });
    g.addEventListener('click', ev => { if (!o.onPick) return; const r = g.getBoundingClientRect(), i = Math.floor(((ev.clientX - r.left) / r.width * W - L) / band); if (i >= 0 && i < rows.length) o.onPick(rows[i]); });
    if (o.linkKey) onFocus(k => { const i = k === null ? -1 : rows.findIndex(r => r[o.linkKey] === k); hover(i); });
    return g;
  }

  /* ---- أعمدة أفقية (DOM) ---- */
  function hbars(o) {
    const rows = o.rows || [], max = Math.max.apply(null, rows.map(r => Number(r[o.value]) || 0).concat([1])), f = o.fmt || nf;
    if (!rows.length) return h('div', { class: 'viz-empty' }, t('dh_nodata'));
    return h('div', { class: 'viz-hb' }, rows.map((r, i) => {
      const key = r[o.key || o.label], on = o.sel === key, lbl = r[o.label] === '' || r[o.label] === null ? '—' : String(r[o.label]);
      const bar = h('i', { style: { width: '0%', background: o.color || C.pet } });
      requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = Math.max((Number(r[o.value]) || 0) / max * 100, 2) + '%'; }));
      return h(o.onPick ? 'button' : 'div', { type: o.onPick ? 'button' : null, class: 'viz-hb-r' + (on ? ' on' : '') + (o.sel && !on ? ' dim' : ''), onclick: o.onPick ? () => o.onPick(r) : null, 'aria-pressed': o.onPick ? String(on) : null,
        onpointermove: ev => showTip(ev, [h('b', null, lbl), h('div', null, (o.vlabel || '') + ' ' + f(r[o.value])), ...(o.extra ? o.extra(r) : [])]), onpointerleave: hideTip },
        h('span', { class: 'viz-hb-l' }, lbl), h('span', { class: 'viz-hb-t' }, bar), h('b', { class: 'viz-hb-v' }, f(r[o.value])));
    }));
  }

  /* ---- دونات ---- */
  function donut(o) {
    const parts = o.parts.filter(p => p.n > 0), total = o.total || parts.reduce((s, p) => s + p.n, 0), S = 200, r = 74, c = 2 * Math.PI * r, wrap = h('div', { class: 'viz-dn' });
    const g = sv('svg', { viewBox: `0 0 ${S} ${S}`, class: 'viz-donut', role: 'img', 'aria-label': o.label || '' });
    g.append(sv('circle', { cx: S / 2, cy: S / 2, r, fill: 'none', stroke: 'var(--v-track)', 'stroke-width': 26 }));
    const big = sv('text', { x: S / 2, y: S / 2 + 6, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 600, fill: C.ink }), cap = sv('text', { x: S / 2, y: S / 2 + 26, 'text-anchor': 'middle', 'font-size': 12, fill: C.mut });
    const rest = () => { big.textContent = nf(total); cap.textContent = o.unit || ''; };
    let off = 0; const arcs = [], items = [], hasSel = o.sel !== undefined && o.sel !== null && o.sel !== '';
    const base = () => { arcs.forEach((x, k) => { x.style.opacity = hasSel && parts[k].l !== o.sel ? .3 : 1; x.setAttribute('stroke-width', hasSel && parts[k].l === o.sel ? 30 : 26); }); items.forEach((x, k) => x.classList.toggle('on', hasSel && parts[k].l === o.sel)); };
    parts.forEach((p, i) => {
      const len = p.n / total * c, gap = parts.length > 1 ? 3 : 0, col = p.c || PAL[i % PAL.length];
      const a = sv('circle', { cx: S / 2, cy: S / 2, r, fill: 'none', stroke: col, 'stroke-width': 26, 'stroke-dasharray': `${Math.max(len - gap, .5)} ${c}`, 'stroke-dashoffset': -off, transform: `rotate(-90 ${S / 2} ${S / 2})`, style: 'cursor:pointer;transition:opacity .2s,stroke-width .2s', tabindex: 0, role: 'button', 'aria-label': p.l + ' ' + p.n });
      off += len; arcs.push(a);
      const li = h('li', { class: 'viz-dl-i', tabindex: 0 }, sw(col), h('span', null, p.l), h('b', null, nf(p.n)), h('small', null, Math.round(p.n / total * 100) + '%')); items.push(li);
      const on = () => { arcs.forEach((x, k) => { x.style.opacity = k === i ? 1 : .3; x.setAttribute('stroke-width', k === i ? 30 : 26); }); items.forEach((x, k) => x.classList.toggle('on', k === i)); big.textContent = Math.round(p.n / total * 100) + '%'; cap.textContent = p.l; };
      const offf = () => { base(); rest(); };
      [a, li].forEach(e => { e.addEventListener('pointerenter', on); e.addEventListener('pointerleave', offf); e.addEventListener('focus', on); e.addEventListener('blur', offf); e.addEventListener('click', () => o.onPick && o.onPick(p)); });
      g.append(a);
    });
    base(); rest(); g.append(big, cap);
    return wrap.appendChild(g) && wrap.append(h('ul', { class: 'viz-dl' }, items)), wrap;
  }

  /* ---- خريطة حرارية: يوم × ساعة ---- */
  function heat(o) {
    const m = new Map((o.data || []).map(d => [d.w + ':' + d.h, d.n])), mx = Math.max.apply(null, (o.data || []).map(d => d.n).concat([1])), days = o.days || ['', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'];
    const rows = [1, 2, 3, 4, 5, 6, 7].map(w => h('div', { class: 'viz-hm-r' }, h('span', { class: 'viz-hm-l' }, days[w]), h('div', { class: 'viz-hm-c' }, Array.from({ length: 24 }, (_, hr) => { const n = m.get(w + ':' + hr) || 0; return h('i', { style: { background: n ? `color-mix(in srgb, var(--v-pet) ${Math.round(14 + 86 * n / mx)}%, var(--v-track))` : 'var(--v-track)' }, onpointermove: ev => showTip(ev, [h('b', null, days[w] + ' · ' + hr + ':00'), h('div', null, nf(n) + ' ' + (o.unit || ''))]), onpointerleave: hideTip }); }))));
    return h('div', { class: 'viz-hm' }, rows, h('div', { class: 'viz-hm-x' }, [0, 6, 12, 18, 23].map(x => h('span', { style: { insetInlineStart: x / 23 * 100 + '%' } }, x + ':00'))));
  }

  const spark = (vals, color) => { const W = 90, H = 28, mx = Math.max.apply(null, vals.concat([1])), mn = Math.min.apply(null, vals.concat([0])); if (vals.length < 2) return h('span'); const d = vals.map((v, i) => (i ? 'L' : 'M') + (i * W / (vals.length - 1)).toFixed(1) + ' ' + (H - 3 - (v - mn) / ((mx - mn) || 1) * (H - 6)).toFixed(1)).join(''); return sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'viz-spark', 'aria-hidden': 'true' }, sv('path', { d, fill: 'none', stroke: color || C.pet, 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })); };

  /* ---- جدول: ترتيب + بحث + صفحات + تصدير CSV ---- */
  function table(o) {
    let rows = o.rows || [], q = '', sk = o.sort || null, dir = -1, page = 0, ps = o.pageSize || 10, sel = o.sel || null;
    const wrap = h('div', { class: 'viz-tb' }), body = h('div'), mk = () => {
      let r = rows.filter(x => !q || o.cols.some(c => String(x[c.k] === null || x[c.k] === undefined ? '' : x[c.k]).toLowerCase().includes(q)));
      if (sk) r = r.slice().sort((a, b) => { const x = a[sk], y = b[sk]; return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'ar')) * dir; });
      const pages = Math.max(1, Math.ceil(r.length / ps)); page = Math.min(page, pages - 1);
      const shown = r.slice(page * ps, page * ps + ps);
      body.replaceChildren(h('div', { class: 'viz-tb-sc' }, h('table', { class: 'dh-t viz-t' }, h('thead', null, h('tr', null, o.cols.map(c => h('th', { class: c.num ? 'num' : '', 'aria-sort': sk === c.k ? (dir > 0 ? 'ascending' : 'descending') : 'none' }, h('button', { type: 'button', class: 'viz-th', onclick: () => { if (sk === c.k) dir = -dir; else { sk = c.k; dir = c.num ? -1 : 1; } mk(); } }, c.label, sk === c.k ? (dir > 0 ? ' ↑' : ' ↓') : ''))))),
        h('tbody', null, shown.length ? shown.map(x => h('tr', { class: sel && o.rowKey && x[o.rowKey] === sel ? 'on' : '', onclick: o.onRow ? () => o.onRow(x) : null, style: o.onRow ? 'cursor:pointer' : null }, o.cols.map(c => h('td', { class: (c.num ? 'num' : '') + (c.cls ? ' ' + c.cls(x) : '') }, c.f ? c.f(x[c.k], x) : (x[c.k] === null || x[c.k] === undefined || x[c.k] === '' ? '—' : String(x[c.k])))))) : h('tr', null, h('td', { colspan: o.cols.length, class: 'viz-empty' }, t('dh_nodata')))))),
      h('div', { class: 'viz-pg' }, h('small', { class: 'muted' }, nf(r.length) + ' ' + (o.unit || '')), pages > 1 ? h('span', null, h('button', { type: 'button', class: 'pill', disabled: page === 0, onclick: () => { page--; mk(); } }, '‹'), h('small', null, ' ' + (page + 1) + ' / ' + pages + ' '), h('button', { type: 'button', class: 'pill', disabled: page >= pages - 1, onclick: () => { page++; mk(); } }, '›')) : null));
    };
    const csv = () => { const esc = v => '"' + String(v === null || v === undefined ? '' : v).replace(/"/g, '""') + '"', lines = [o.cols.map(c => esc(c.label)).join(',')].concat(rows.map(r => o.cols.map(c => esc(r[c.k])).join(','))), b = new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8' }), a = h('a', { href: URL.createObjectURL(b), download: (o.name || 'export') + '.csv' }); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); };
    wrap.append(h('div', { class: 'viz-tb-h' }, o.search === false ? h('span') : h('input', { class: 'inp sm', type: 'search', placeholder: t('search_n'), 'aria-label': t('search_n'), oninput: e => { q = e.target.value.trim().toLowerCase(); page = 0; mk(); } }), o.csv === false ? null : h('button', { type: 'button', class: 'pill', onclick: csv }, 'CSV')), body); mk();
    wrap.update = (r, s) => { rows = r; sel = s; mk(); };
    return wrap;
  }

  return { C, PAL, sv, line, bars, hbars, donut, heat, spark, table, countUp, focus, onFocus, reset, nf, short, showTip, hideTip, sw };
})();
