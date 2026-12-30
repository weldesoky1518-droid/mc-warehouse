/* core: DOM helper, storage, API client, toast/modal, sounds, icons */
const $ = (s, r) => (r || document).querySelector(s);
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const k in (attrs || {})) {
    const v = attrs[k]; if (v === null || v === undefined || v === false) continue;
    if (k === 'class') el.className = v; else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'value') el.value = v; else if (k === 'checked' || k === 'disabled' || k === 'selected') el[k] = !!v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  kids.flat(Infinity).forEach(c => { if (c === null || c === undefined || c === false) return; el.append(c.nodeType ? c : document.createTextNode(String(c))); });
  return el;
}
/* replaceChildren بيقبل مصفوفات/null/false زي h() */
(function () {
  const orig = Element.prototype.replaceChildren;
  const clean = kids => kids.flat(Infinity).filter(k => k !== null && k !== undefined && k !== false).map(k => (k && k.nodeType) ? k : document.createTextNode(String(k)));
  Element.prototype.replaceChildren = function (...kids) { return orig.apply(this, clean(kids)); };
  const oa = Element.prototype.append; Element.prototype.append = function (...kids) { return oa.apply(this, clean(kids)); };
})();
const store = {
  get(k, d) { try { const v = localStorage.getItem('mcw:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('mcw:' + k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem('mcw:' + k); } catch (e) {} }
};
const App = { cfg: window.APP_CONFIG || {}, token: store.get('token', ''), exp: store.get('exp', 0), user: store.get('user', null), lookerUrl: '', apiUrl: '' };
App.apiUrl = store.get('api', '') || App.cfg.API_URL || '';
const can = p => !!(App.user && App.user.perms.indexOf(p) >= 0);


/* ---------- نسخة على الجهاز للاستعلام لما السيرفر أو قاعدة البيانات توقف ---------- */
const Snap = {
  data: null, busy: false,
  _db() { return new Promise((ok, no) => { try { const r = indexedDB.open('mcw-snap', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); } catch (e) { no(e); } }); },
  async _get() { const db = await this._db(); return new Promise((ok, no) => { const q = db.transaction('s').objectStore('s').get('snap'); q.onsuccess = () => ok(q.result || null); q.onerror = () => no(q.error); }); },
  async _put(v) { const db = await this._db(); return new Promise((ok, no) => { const tx = db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, 'snap'); tx.oncomplete = () => ok(); tx.onerror = () => no(tx.error); }); },
  async load() { if (!this.data) { try { this.data = await this._get(); } catch (e) { this.data = null; } } return this.data; },
  /** تحديث من السيرفر (مرة كل 8 ساعات كحد أقصى، وبس لو السيرفر شغال) */
  async sync(force) {
    if (this.busy || !App.token || !(can('lookup') || can('picking'))) return;
    const last = store.get('snapT', 0); if (!force && Date.now() - last < 8 * 3600000) return;
    this.busy = true;
    try { const d = await apiRaw('snapshot', {}, { timeout: 120000 }); await this._put(d); this.data = d; store.set('snapT', Date.now()); } catch (e) { /* مفيش مشكلة: هنحاول المرة الجاية */ } finally { this.busy = false; }
  },
  async lookup(q) {
    const d = await this.load(); if (!d) return null;
    const ql = String(q || '').trim().toLowerCase(); if (!ql) return null;
    const mk = r => ({ upc: r[0], sku: r[1], title: r[2], location: r[3], location2: r[4], erp: r[5] });
    let hits = d.p.filter(r => r[0] === ql || String(r[0]).replace(/^0+/, '') === ql.replace(/^0+/, ''));
    const exact = hits.length > 0;
    if (!hits.length) { const toks = ql.split(/\s+/).filter(Boolean).slice(0, 5); hits = d.p.filter(r => { const hay = (r[1] + ' ' + r[2] + ' ' + r[0]).toLowerCase(); return toks.every(x => hay.indexOf(x) >= 0); }).slice(0, 60); }
    const out = { query: q, total: hits.length, matches: hits.slice(0, 25).map(mk), _local: d.t };
    if (!hits.length) { out.notFound = true; return out; }
    if (hits.length === 1 || exact) { const p = mk(hits[0]); const dem = d.k.filter(k => k[9] === p.upc).reduce((a, k) => a + k[5], 0); out.detail = Object.assign({ category: '', season: '', model: '', rule: '', shopify: null, inErp: 'Yes', inShopify: 'No', opening: 0, received: 0, sold: 0, returned: 0, adjust: 0, actual: p.erp, gapActualErp: null, erpShopify: null, returnsArea: 0, pendingDemand: dem, movements: [], hasOpening: false }, p); }
    return out;
  },
  async picking(args) {
    const d = await this.load(); if (!d) return null;
    const q = String((args && args.q) || '').trim().toLowerCase(), loc = String((args && args.location) || '').trim().toLowerCase();
    let rows = d.k.map(r => ({ k: r[12], done: false, date: r[1], cat: r[2], loc: r[3], loc2: r[4], qty: r[5], sku: r[6], cs: r[7], title: r[8], order: r[0], upc: r[9], flags: '', short: r[10], ready: !!r[11], cust: '', oid: '' }));
    if (q) rows = rows.filter(r => (r.order + ' ' + r.sku + ' ' + r.title + ' ' + r.upc + ' ' + r.cs).toLowerCase().indexOf(q) >= 0);
    if (loc) rows = rows.filter(r => String(r.loc).toLowerCase().indexOf(loc) === 0);
    const ord = new Set(rows.map(r => r.order)), sh = new Set(rows.filter(r => !r.ready).map(r => r.order));
    return { total: rows.length, offset: 0, orders: ord.size, shortOrders: sh.size, pieces: rows.reduce((a, r) => a + r.qty, 0), openPieces: rows.reduce((a, r) => a + r.qty, 0), days: [], categories: [], handle: '', rows: rows.slice(0, 600), _cached: d.t, _local: d.t };
  }
};

/* ---------- API ---------- */
class ApiError extends Error { constructor(code, msg) { super(msg); this.code = code; } }
/* صندوق الصادر: عمليات متكررة الأمان بتتحفظ على الجهاز لو النت أو حد الكتابة وقف، وتتبعت لوحدها */
const OUTBOX_OK = ['pickingDone', 'handoverScan'];
const Outbox = {
  items: store.get('outbox', []), timer: null,
  save() { store.set('outbox', this.items); Outbox.banner(); },
  banner(on) { if (on !== undefined) this.degraded = !!on; document.body.classList.toggle('degraded', !!(this.degraded || this.items.length || this.sbOn)); const b = document.getElementById('deg-bar'); if (b) b.textContent = (this.sbOn && !this.degraded ? t('sb_on') : t('degraded')) + (this.items.length ? ' (' + this.items.length + ')' : '') + (this.cachedAt ? ' — ' + t('cached_at') + ' ' + new Date(this.cachedAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : ''); },
  add(action, args) { this.items.push({ action, args, t: Date.now() }); this.save(); this.kick(60000); },
  kick(ms) { clearTimeout(this.timer); this.timer = setTimeout(() => this.flush(), ms); },
  async flush() {
    if (!this.items.length) { this.banner(false); return; }
    while (this.items.length) {
      const it = this.items[0];
      try { await apiRaw(it.action, it.args); this.items.shift(); this.save(); }
      catch (e) { if (e.code === 'NET' || e.code === 'DB_LIMIT') { this.kick(60000); return; } this.items.shift(); this.save(); }
    }
    this.banner(false);
  }
};
/* قراءات بتتحفظ نسخة منها على الجهاز: لو النت أو حد قاعدة البيانات وقف نعرض آخر نسخة بدل ما الشاشة تفضى */
const READ_CACHE = ['pickingList'];
const rcKey = (action, args) => 'rc:' + action + ':' + JSON.stringify(args || {});
async function api(action, args, opts) {
  try {
    const d = await apiRaw(action, args, opts);
    if (READ_CACHE.includes(action) && !(args && args.offset)) { try { store.set(rcKey(action, args), { t: Date.now(), d }); } catch (x) {} if (Outbox.cachedAt) { Outbox.cachedAt = 0; Outbox.banner(false); } }
    return d;
  }
  catch (e) {
    if (e.code === 'NET' || e.code === 'DB_LIMIT') {
      let loc = null; try { loc = action === 'lookup' ? await Snap.lookup(args && args.q) : action === 'pickingList' && !(args && args.offset) ? await Snap.picking(args) : null; } catch (x) { loc = null; }
      if (loc) { Outbox.cachedAt = loc._local; Outbox.banner(e.code === 'DB_LIMIT'); return loc; }
    }
    if ((e.code === 'NET' || e.code === 'DB_LIMIT') && READ_CACHE.includes(action) && !(args && args.offset)) {
      const c = store.get(rcKey(action, args), null);
      if (c && c.d) { Outbox.banner(e.code === 'DB_LIMIT'); Outbox.cachedAt = c.t; Outbox.banner(); return Object.assign({}, c.d, { _cached: c.t }); }
    }
    if ((e.code === 'NET' || e.code === 'DB_LIMIT') && OUTBOX_OK.includes(action)) { Outbox.add(action, args); Outbox.banner(e.code === 'DB_LIMIT'); return { queued: true }; }
    if (e.code === 'DB_LIMIT') Outbox.banner(true);
    throw e;
  }
}

/** شكل المكان: MAIN,A3 -> Main, A3 / OFFICE1,B5 -> Office 1, B5 (الأكواد القديمة بتفضل زي ما هي) */
function LF(code) {
  const m = /^([A-Z]+)(\d*),(?:([^,]+),)?([A-Z]+\d+)$/.exec(String(code || '')); if (!m) return code;
  return m[1].charAt(0) + m[1].slice(1).toLowerCase() + (m[2] ? ' ' + m[2] : '') + (m[3] ? ', ' + m[3] : '') + ', ' + m[4];
}
const LOC_KEYS = { location: 1, loc: 1, where: 1, own: 1, place: 1 };
function locWalk(v) {
  if (Array.isArray(v)) { v.forEach((x, i) => { if (x && typeof x === 'object') locWalk(x); else if (typeof x === 'string' && i < 0) v[i] = x; }); return v; }
  if (v && typeof v === 'object') for (const k in v) { const x = v[k]; if (LOC_KEYS[k] && typeof x === 'string') v[k] = LF(x); else if (k === 'places' && Array.isArray(x)) v[k] = x.map(LF); else if (x && typeof x === 'object') locWalk(x); }
  return v;
}
// معرّف الجهاز: رقم عشوائي بيتحفظ على الجهاز، واسم بيكتبه المستخدم في شاشة الدخول. بيظهروا في سجل النشاط
const Device = {
  info() {
    let id = store.get('devId', ''); if (!id) { try { id = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)).replace(/[^\w-]/g, '').slice(0, 36); } catch (e) { id = 'd' + Date.now(); } store.set('devId', id); }
    return { id, name: store.get('devName', '') };
  }
};
async function apiRaw(action, args, opts) {
  opts = opts || {};
  if (!App.apiUrl) throw new ApiError('NO_API', t('api_setup'));
  let res;
  const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), opts.timeout || 90000);
  try {
    res = await fetch(App.apiUrl, { method: 'POST', body: JSON.stringify({ action, token: opts.noAuth ? '' : App.token, args: args || {}, dev: Device.info() }), redirect: 'follow', signal: ctl.signal });
  } catch (e) { throw new ApiError('NET', t('net_err') + ' [' + (e && e.name === 'AbortError' ? 'timeout' : navigator.onLine === false ? 'offline' : 'blocked') + ' · ' + String(App.apiUrl).replace(/^https?:\/\//, '').split('/')[0] + ']'); } finally { clearTimeout(to); }
  let j; try { j = await res.json(); } catch (e) { throw new ApiError('NET', t('net_err') + ' [HTTP ' + res.status + ']'); }
  if (!!j.sb !== !!Outbox.sbOn) { Outbox.sbOn = !!j.sb; Outbox.banner(); } // الرد جه من النسخة الاحتياطية؟
  if (!j.ok) {
    if (j.code === 'AUTH' && !opts.noAuth) { signOut(true); }
    if (j.code === 'MUST_CHANGE') { store.set('mustChange', true); Shell.render(); }
    throw new ApiError(j.code || 'ERROR', j.error || t('error'));
  }
  return locWalk(j.data);
}
function saveSession(d) { App.token = d.token; App.exp = d.exp; store.set('token', d.token); store.set('exp', d.exp); if (d.user) { App.user = d.user; store.set('user', d.user); } }
function signOut(expired) {
  App.token = ''; App.user = null; store.del('token'); store.del('user'); store.del('exp'); store.del('mustChange');
  if (expired) toast(t('session_end'), 'warn');
  location.hash = '#/login'; Shell.render();
}

/* ---------- feedback ---------- */
function toast(msg, kind, ms) {
  let box = $('#toasts'); if (!box) { box = h('div', { id: 'toasts', 'aria-live': 'polite' }); document.body.append(box); }
  const el = h('div', { class: 'toast ' + (kind || '') }, msg); box.append(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, ms || 3200);
}
let _ac;
function beep(kind) {
  try {
    if (!store.get('sound', true)) return;
    _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = _ac.createOscillator(), g = _ac.createGain(); o.connect(g); g.connect(_ac.destination);
    const f = { ok: [880, 0.09], warn: [520, 0.18], bad: [200, 0.35] }[kind] || [660, 0.08]; o.frequency.value = f[0]; o.type = kind === 'bad' ? 'sawtooth' : 'sine';
    g.gain.value = 0.08; o.start(); o.stop(_ac.currentTime + f[1]);
    if (navigator.vibrate) navigator.vibrate(kind === 'bad' ? [120, 60, 120] : 40);
  } catch (e) {}
}
/** رابط صورة الصنف بمقاس مناسب (Shopify CDN بيقبل width) */
const pimg = (u, w) => u ? u + '?width=' + (w || 240) : '';
/** عرض صورة بملء الشاشة (ضغطة أو Esc تقفل، والزووم بالقرص شغال على الموبايل) */
function lightbox(url, alt) {
  const back = h('div', { class: 'lb', role: 'dialog', 'aria-modal': 'true', 'aria-label': alt || '', onclick: () => close() });
  const close = () => { back.remove(); document.removeEventListener('keydown', esc, true); };
  const esc = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } }; document.addEventListener('keydown', esc, true);
  back.append(h('img', { src: pimg(url, 1600), alt: alt || '', onerror: () => { back.replaceChildren(h('div', { class: 'lb-err' }, t('pk_pics_none'))); } }),
    h('button', { class: 'lb-x', 'aria-label': t('close'), onclick: e => { e.stopPropagation(); close(); } }, icon('x', 22)),
    alt ? h('div', { class: 'lb-cap' }, alt) : null);
  document.body.append(back); return close;
}
function modal(title, body, actions) {
  const back = h('div', { class: 'modal-back', onclick: e => { if (e.target === back) close(); } });
  const close = () => { back.remove(); document.removeEventListener('keydown', esc); };
  const esc = e => { if (e.key === 'Escape') close(); }; document.addEventListener('keydown', esc);
  const box = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' },
    h('div', { class: 'modal-h' }, h('h3', null, title), h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: close }, icon('x'))),
    h('div', { class: 'modal-b' }, body), actions ? h('div', { class: 'modal-f' }, actions(close)) : null);
  back.append(box); document.body.append(back);
  const first = box.querySelector('input,textarea,select'); if (first) first.focus();
  return close;
}
function confirmBox(msg, okLabel) {
  return new Promise(res => {
    let done = false; const fin = v => { if (!done) { done = true; res(v); } };
    const close = modal(t('confirm'), h('p', null, msg), c => [h('button', { class: 'btn', onclick: () => { c(); fin(false); } }, t('cancel')), h('button', { class: 'btn primary', onclick: () => { c(); fin(true); } }, okLabel || t('confirm'))]);
  });
}
async function busy(btn, fn) {
  const old = btn && btn.textContent; if (btn) { btn.disabled = true; btn.classList.add('busy'); }
  try { return await fn(); } catch (e) { toast(e.message, 'bad', 5000); throw e; } finally { if (btn) { btn.disabled = false; btn.classList.remove('busy'); } }
}

/* ---------- icons (stroke) ---------- */
const ICONS = {
  home: 'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm9 16l-4-4',
  inbox: 'M3 13l3-8h12l3 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm0 0h5l1 3h6l1-3h5', undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01', alert: 'M12 3l10 18H2zM12 10v5M12 18h.01', chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8', cog: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z',
  x: 'M6 6l12 12M18 6L6 18', camera: 'M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  truck: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7.5 19a1.5 1.5 0 1 0 .01 0M17.5 19a1.5 1.5 0 1 0 .01 0',
  check: 'M5 12l5 5L20 7', pause: 'M8 5v14M16 5v14', refresh: 'M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5', ext: 'M14 3h7v7M21 3l-9 9M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5',
  box: 'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8', moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z', sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4', more: 'M5 12h.01M12 12h.01M19 12h.01', bolt: 'M13 2L4 14h7l-1 8 9-12h-7z', filter: 'M3 5h18l-7 8v6l-4 2v-8z', upload: 'M12 16V4M7 9l5-5 5 5M5 20h14', scale: 'M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z', clip: 'M9 4h6l1 2h3v15H5V6h3zM9 13l2 2 4-4', chat: 'M4 5h16v11H9l-5 4z', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14'
};
function icon(n, size) {
  const s = size || 20, ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('width', s); svg.setAttribute('height', s); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round'); svg.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS(ns, 'path'); p.setAttribute('d', ICONS[n] || ICONS.box); svg.append(p); return svg;
}
const fmt = n => (n === null || n === undefined || n === '') ? '—' : Number(n).toLocaleString('en-US');
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)).replace(/-/g, '').slice(0, 20);
const debounce = (fn, ms) => { let to; return (...a) => { clearTimeout(to); to = setTimeout(() => fn(...a), ms); }; };

/* ===== الوضع الفاتح/الغامق: auto (حسب الجهاز) ← light ← dark ===== */
const Theme = {
  get() { try { return localStorage.getItem('theme') || 'auto'; } catch (e) { return 'auto'; } },
  apply() { const m = this.get(), r = document.documentElement; if (m === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', m);
    const dark = m === 'dark' || (m === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches); const tc = document.querySelector('meta[name=theme-color]'); if (tc) tc.content = dark ? '#070D18' : '#0F1B2D'; },
  isDark() { const m = this.get(); return m === 'dark' || (m === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches); },
  toggle() { try { localStorage.setItem('theme', this.isDark() ? 'light' : 'dark'); } catch (e) { } this.apply(); }
};
Theme.apply();
/** لوجو Raff: ثلاث رفوف وعلبة */
function raffLogo(size, dark) {
  const ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), mk = (n, a) => { const e = document.createElementNS(ns, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  s.setAttribute('viewBox', '0 0 132 132'); s.setAttribute('width', size || 34); s.setAttribute('height', size || 34); s.setAttribute('aria-hidden', 'true');
  s.append(mk('rect', { width: 132, height: 132, rx: 34, fill: dark ? '#0F1B2D' : '#FFC93C' }), mk('rect', { x: 26, y: 34, width: 80, height: 10, rx: 5, fill: dark ? '#FFC93C' : '#0F1B2D' }), mk('rect', { x: 26, y: 61, width: 80, height: 10, rx: 5, fill: dark ? '#fff' : '#0F1B2D', opacity: .85 }), mk('rect', { x: 26, y: 88, width: 80, height: 10, rx: 5, fill: dark ? '#fff' : '#0F1B2D', opacity: .85 }), mk('rect', { x: 40, y: 14, width: 28, height: 20, rx: 5, fill: dark ? '#FFC93C' : '#0F1B2D' }));
  return s;
}
