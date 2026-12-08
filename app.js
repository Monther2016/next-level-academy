/* ============ Next Level Academy — app core ============ */
'use strict';
const KEY = 'nla.db.v1';
const SNAPKEY = 'nla.snaps.v1';
const DAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const DAYS_S = ['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

const IC = {
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-6h5v6"/>',
  check:'<path d="M4 12.5 9 17.5 20 6.5"/>',
  clip:'<path d="M9 4h6v3H9z"/><path d="M8 5.5H6.5A1.5 1.5 0 0 0 5 7v13a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 20V7a1.5 1.5 0 0 0-1.5-1.5H16"/><path d="M9 13l2 2 4-4"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3.2 3.2 0 0 1 0 6.1"/><path d="M17.5 14.8c2.1.6 3.5 2.3 3.5 4.7"/>',
  money:'<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>',
  more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  wa:'<path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.6-4A8 8 0 1 1 20 11.5Z"/><path d="M8.8 8.6c.3-.1.6 0 .8.3l.8 1.4c.1.2.1.5-.1.7l-.5.5c.5 1 1.3 1.7 2.3 2.2l.5-.5c.2-.2.5-.2.7-.1l1.4.8c.3.2.4.5.3.8-.3.9-1.2 1.4-2.1 1.2-2.9-.6-5.2-2.9-5.8-5.8-.2-.9.3-1.8 1.2-2.1Z"/>',
  phone:'<path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  bell:'<path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5h-15S6 13 6 9Z"/><path d="M10 18.5a2 2 0 0 0 4 0"/>',
  save:'<path d="M12 3v11"/><path d="M7.5 10 12 14.5 16.5 10"/><path d="M4.5 17v2.5A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.5-1.5V17"/>',
  gear:'<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H2.8a2 2 0 1 1 0-4h.2A1.7 1.7 0 0 0 4.2 7l-.1-.1a2 2 0 1 1 2.8-2.8L7 4.2A1.7 1.7 0 0 0 9.9 3V2.8a2 2 0 1 1 4 0V3a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.4.9Z"/>',
  back:'<path d="M9 5l7 7-7 7"/>',
  chev:'<path d="M9 6l6 6-6 6"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  print:'<path d="M7 9V3.5h10V9"/><rect x="4" y="9" width="16" height="7" rx="2"/><path d="M7 14h10v6.5H7z"/>',
  edit:'<path d="M4 20h4L20 8l-4-4L4 16z"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  calendar:'<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  msg:'<path d="M4 5.5h16v11H9l-5 4z"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
  db:'<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6"/><path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
  up:'<path d="M4 17l6-6 4 4 6-7"/><path d="M20 8h-4m4 0v4"/>',
  cash:'<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.2"/>',
  card:'<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19"/>',
  wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2"/>',
  warn:'<path d="M12 3.5 21.5 20h-19z"/><path d="M12 9.5v5M12 17.2v.1"/>',
  info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.8v.1"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4H5.5A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
  undo:'<path d="M4 9h10a5 5 0 0 1 0 10H8"/><path d="M4 9l4-4M4 9l4 4"/>',
  lock:'<rect x="4.5" y="10" width="15" height="10.5" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  arrow:'<path d="M12 4v16"/><path d="M6 14l6 6 6-6"/>',
  list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1"/>',
  trend:'<path d="M3 16l5-5 3.5 3.5L21 5"/><path d="M15 5h6v6"/>'
};
function svg(name, cls) { return `<svg class="${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[name] || ''}</svg>`; }

/* ---------- small utils ---------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
function uid(p) { return (p || 'x') + '_' + Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 6); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function num(v, d) { const n = Number(String(v == null ? '' : v).replace(/[^\d.-]/g, '')); return isFinite(n) ? n : (d || 0); }
function fmt(n) { const v = Math.round(num(n) * 100) / 100; return v.toLocaleString('en-US', { maximumFractionDigits: 2 }); }
function money(n) { return fmt(n) + ' ' + DB.settings.currency; }
function ymd(d) { const x = d ? new Date(d) : new Date(); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
function today() { return ymd(); }
function parseYmd(s) { const p = String(s).split('-').map(Number); return new Date(p[0], (p[1] || 1) - 1, p[2] || 1); }
function fmtDate(s) { if (!s) return ''; const d = parseYmd(s); return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`; }
function fmtDateS(s) { if (!s) return ''; const d = parseYmd(s); return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; }
function fmtTime(ts) { const d = new Date(ts); return `${d.getDate()} ${MONTHS[d.getMonth()]} · ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }
function addDays(s, n) { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); }
function daysBetween(a, b) { return Math.round((parseYmd(b) - parseYmd(a)) / 86400000); }

/* ---------- storage ---------- */
let STORE_OK = true;
function blankDB() {
  return {
    v: 1, createdAt: Date.now(),
    settings: {
      brand: '', teacher: '', phone: '',
      currency: 'ج', defaultPrice: 60, theme: 'light', term: 'الترم الأول',
      backupEveryDays: 7, lastBackup: null
    },
    centers: [], groups: [], students: [], sessions: [], payments: [],
    terms: [], log: [], seq: { receipt: 1 }, opening: {}
  };
}
let DB = blankDB();
let DEMO = false;

function saveDB(silent) {
  if (DEMO || LOCKED) return;
  saveChain = saveChain.then(() => writeStore(silent)).catch(() => {});
  autoSnap();
}
function autoSnap() {
  if (DEMO || LOCKED) return;
  const d = today();
  const list = snaps();
  if (list.length && list[0].date === d) return;
  (async () => {
    try {
      const item = { date: d, ts: Date.now() };
      if (PIN_ON && KEYCRY && SALT) {
        const body = await encryptStr(KEYCRY, JSON.stringify(DB));
        Object.assign(item, { enc: true, salt: b64(SALT), iv: body.iv, ct: body.ct });
      } else {
        item.data = JSON.stringify(DB);
      }
      const l = snaps(); l.unshift(item);
      localStorage.setItem(SNAPKEY, JSON.stringify(l.slice(0, 5)));
    } catch (e) { /* quota */ }
  })();
}
function snaps() { try { return JSON.parse(localStorage.getItem(SNAPKEY) || '[]'); } catch (e) { return []; } }

/* ---------- log ---------- */
function logIt(type, text) {
  DB.log.unshift({ ts: Date.now(), type, text });
  if (DB.log.length > 400) DB.log.length = 400;
}

/* ---------- domain lookups ---------- */
function center(id) { return DB.centers.find(c => c.id === id) || null; }
function group(id) { return DB.groups.find(g => g.id === id) || null; }
function student(id) { return DB.students.find(s => s.id === id) || null; }
function groupsOf(cid) { return DB.groups.filter(g => g.centerId === cid); }
function studentsOf(gid, inclArchived) { return DB.students.filter(s => s.groupId === gid && (inclArchived || s.active !== false)); }
function activeStudents() { return DB.students.filter(s => s.active !== false); }
function priceFor(st) {
  if (!st) return 0;
  if (st.exempt) return 0;
  const g = group(st.groupId);
  let p = st.price != null && st.price !== '' ? num(st.price) : (g && g.price != null ? num(g.price) : num(DB.settings.defaultPrice));
  if (st.discount) p = p - (p * num(st.discount) / 100);
  return Math.max(0, Math.round(p * 100) / 100);
}
function sessionOf(gid, date) { return DB.sessions.find(s => s.groupId === gid && s.date === date) || null; }
function sessionsOf(gid) { return DB.sessions.filter(s => s.groupId === gid).sort((a, b) => a.date < b.date ? 1 : -1); }
function markOf(sess, sid) { if (!sess) return 'p'; return (sess.marks && sess.marks[sid]) || 'p'; }

/* money */
function chargesOf(sid) {
  const out = [];
  DB.sessions.forEach(s => {
    if (s.status !== 'approved' || !s.charges) return;
    const amt = num(s.charges[sid]);
    if (amt > 0) out.push({ id: s.id, date: s.date, amount: amt, kind: 'charge', session: s });
  });
  const op = num((DB.opening || {})[sid]);
  if (op) out.push({ id: 'op_' + sid, date: '2000-01-01', amount: op, kind: 'opening' });
  return out.sort((a, b) => a.date < b.date ? 1 : -1);
}
function paymentsOf(sid) { return DB.payments.filter(p => p.studentId === sid).sort((a, b) => (b.ts || 0) - (a.ts || 0)); }
function totalCharges(sid) { return chargesOf(sid).reduce((a, c) => a + c.amount, 0); }
function totalPaid(sid) { return paymentsOf(sid).filter(p => !p.voided).reduce((a, p) => a + num(p.amount), 0); }
function balance(sid) { return Math.round((totalCharges(sid) - totalPaid(sid)) * 100) / 100; }
function attendanceStats(sid, from, to) {
  let p = 0, a = 0;
  DB.sessions.forEach(s => {
    if (s.status !== 'approved') return;
    if (from && s.date < from) return;
    if (to && s.date > to) return;
    const m = markOf(s, sid);
    if (m === 'p') p++; else if (m === 'a') a++;
  });
  return { present: p, absent: a, total: p + a, rate: (p + a) ? Math.round(p * 100 / (p + a)) : 0 };
}
function balPill(sid) {
  const b = balance(sid);
  if (b > 0.5) return `<span class="pill bad num">عليه ${money(b)}</span>`;
  if (b < -0.5) return `<span class="pill ok num">رصيد له ${money(-b)}</span>`;
  return `<span class="pill ok">مسدد</span>`;
}
function totalDebt() { return activeStudents().reduce((a, s) => { const b = balance(s.id); return a + (b > 0 ? b : 0); }, 0); }
function totalCredit() { return activeStudents().reduce((a, s) => { const b = balance(s.id); return a + (b < 0 ? -b : 0); }, 0); }

/* ---------- phone / whatsapp ---------- */
function intlPhone(raw) {
  let p = String(raw || '').replace(/[^\d+]/g, '');
  if (!p) return '';
  if (p.startsWith('+')) p = p.slice(1);
  if (p.startsWith('00')) p = p.slice(2);
  if (p.startsWith('0')) p = '20' + p.slice(1);
  else if (p.length === 10 && p.startsWith('1')) p = '20' + p;
  return p;
}
function waLink(phone, text) { const p = intlPhone(phone); return p ? `https://wa.me/${p}?text=${encodeURIComponent(text)}` : ''; }
function telLink(phone) { const p = String(phone || '').replace(/[^\d+]/g, ''); return p ? 'tel:' + p : ''; }
function openWA(phone, text) {
  const u = waLink(phone, text);
  if (!u) { toast('رقم ولي الأمر غير صالح', 'bad'); return false; }
  const w = window.open(u, '_blank');
  if (!w) location.href = u;
  return true;
}

/* ---------- UI bits ---------- */
let toastTimer = null;
function toast(msg, type, actionLabel, actionFn) {
  const wrap = $('#toasts');
  const el = document.createElement('div');
  el.className = 'toast ' + (type || '');
  el.innerHTML = `<span>${esc(msg)}</span>`;
  if (actionLabel) {
    const b = document.createElement('button');
    b.textContent = actionLabel;
    b.onclick = () => { el.remove(); actionFn && actionFn(); };
    el.appendChild(b);
  }
  wrap.appendChild(el);
  setTimeout(() => el.remove(), actionLabel ? 6500 : 3200);
}
function openSheet(html, opts) {
  closeSheet();
  const bg = document.createElement('div');
  bg.className = 'sheet-bg';
  bg.id = 'sheetbg';
  bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  bg.addEventListener('click', e => { if (e.target === bg) closeSheet(); });
  document.body.appendChild(bg);
  const f = bg.querySelector('input,select,textarea');
  if (f && !(opts && opts.noFocus) && window.innerWidth > 700) setTimeout(() => f.focus(), 80);
}
function closeSheet() { const b = $('#sheetbg'); if (b) b.remove(); }
function sheetHead(title) {
  return `<div class="sheet-h"><h3>${esc(title)}</h3><button class="x" data-act="closeSheet" aria-label="إغلاق">${svg('x')}</button></div>`;
}
const FORMS = {};
function openConfirm(title, body, okLabel, onOk, danger) {
  openSheet(`${sheetHead(title)}
    <p class="tiny muted" style="margin-bottom:14px;line-height:1.7">${body}</p>
    <div class="btn-row"><button class="btn ${danger ? 'danger' : 'primary'}" data-act="confirmOk">${esc(okLabel || 'تأكيد')}</button>
    <button class="btn ghost" data-act="closeSheet">إلغاء</button></div>`);
  window.__confirmOk = onOk;
}

/* undo */
let lastUndo = null;
function snapshotForUndo(label) { lastUndo = { label, data: JSON.stringify(DB) }; }
function undoLast() {
  if (!lastUndo) return;
  DB = JSON.parse(lastUndo.data);
  const l = lastUndo.label; lastUndo = null;
  saveDB(); render(); toast('تم التراجع عن: ' + l, 'ok');
}

/* ---------- router ---------- */
const R = { path: '/', q: {} };
function parseHash() {
  let h = location.hash.replace(/^#/, '') || '/';
  const qi = h.indexOf('?');
  const qs = qi >= 0 ? h.slice(qi + 1) : '';
  const path = qi >= 0 ? h.slice(0, qi) : h;
  const q = {};
  qs.split('&').filter(Boolean).forEach(kv => { const [k, v] = kv.split('='); q[decodeURIComponent(k)] = decodeURIComponent(v || ''); });
  return { path: path || '/', q };
}
function go(hash) { if (location.hash === '#' + hash) { render(); } else location.hash = hash; }
function tabOf(path) {
  if (path === '/' ) return 'home';
  if (path.startsWith('/att')) return 'att';
  if (path.startsWith('/st')) return 'students';
  if (path.startsWith('/pay') || path.startsWith('/money')) return 'money';
  if (path.startsWith('/msgs')) return 'more';
  return 'more';
}
function render() {
  if (LOCKED) { renderLock(); return; }
  const { path, q } = parseHash();
  R.path = path; R.q = q;
  const parts = path.split('/').filter(Boolean);
  const root = parts[0] || 'home';
  let html = '';
  try {
    if (root === 'home') html = vHome();
    else if (root === 'att') html = vAtt(parts[1], q);
    else if (root === 'students') html = vStudents(q);
    else if (root === 'st') html = parts[2] === 'edit' ? studentForm(student(parts[1])) : vStudent(parts[1]);
    else if (root === 'money' || root === 'pay') html = vMoney(q);
    else if (root === 'msgs') html = vMsgs(q);
    else if (root === 'rep') html = vReport(parts[1], q);
    else if (root === 'reports') html = vReports();
    else if (root === 'groups') html = vGroups();
    else if (root === 'settings') html = vSettings();
    else if (root === 'backup') html = vBackup();
    else if (root === 'terms') html = vTerms();
    else if (root === 'log') html = vLog();
    else if (root === 'help') html = vHelp();
    else if (root === 'more') html = vMore();
    else html = vHome();
  } catch (e) {
    html = `<div class="card"><h3>حصل خطأ</h3><p class="tiny muted">${esc(e.message)}</p></div>`;
    console.error(e);
  }
  if (DEMO) html = demoBanner() + html;
  $('#view').innerHTML = html;
  const t = tabOf(path);
  $$('#tabbar a').forEach(a => a.classList.toggle('on', a.dataset.t === t));
  const nav = $('.tabbar');
  const hasFoot = !!document.querySelector('.footbar');
  if (nav) nav.style.display = hasFoot ? 'none' : '';
  document.body.classList.toggle('has-foot', hasFoot);
  window.scrollTo({ top: 0 });
  if (window.__afterRender) { const f = window.__afterRender; window.__afterRender = null; f(); }
}

/* ---------- app bar ---------- */
function appbar() {
  const s = DB.settings;
  return `<header class="appbar">
    <div class="mark">${logoSvg(26)}</div>
    <div class="who">
      <div class="brandline">${esc(s.brand || 'إدارة الحصص')}</div>
      <div class="subline">${esc(s.teacher || 'اضبط بياناتك من الإعدادات')}${s.phone ? ' · ' + esc(s.phone) : ''}</div>
    </div>
    <button class="ic" data-act="toggleTheme" aria-label="الوضع الليلي">${svg(DB.settings.theme === 'dark' ? 'sun' : 'moon')}</button>
    <a class="ic" href="#/backup" aria-label="نسخة احتياطية">${svg('save')}</a>
  </header>`;
}
function logoSvg(size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <path d="M7 29l8.5-8.5 5 5L31 13" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M31 13h-6.2M31 13v6.2" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}
function tabbar() {
  const items = [['home', 'الرئيسية', 'home', '#/'], ['att', 'الحضور', 'check', '#/att'], ['students', 'الطلاب', 'users', '#/students'], ['money', 'الفلوس', 'money', '#/money'], ['more', 'المزيد', 'more', '#/more']];
  return `<nav class="tabbar" id="tabbar">${items.map(([t, l, ic, h]) => `<a href="${h}" data-t="${t}">${svg(ic)}<span>${l}</span></a>`).join('')}</nav>`;
}
function footBrand() {
  const st = DB.settings;
  return `<div class="brandfoot"><b>${esc(st.brand || 'إدارة الحصص والتحصيل')}</b>${st.teacher ? ' · ' + esc(st.teacher) : ''}<br>${st.phone ? esc(st.phone) + ' · ' : ''}بياناتك محفوظة على جهازك</div>`;
}

/* ================= HOME ================= */
function todayGroups() {
  const d = new Date().getDay();
  return DB.groups.filter(g => g.active !== false && Array.isArray(g.days) && g.days.includes(d))
    .sort((a, b) => String(a.time || '').localeCompare(String(b.time || '')));
}
function collectedOn(date) {
  return DB.payments.filter(p => !p.voided && p.date === date).reduce((a, p) => a + num(p.amount), 0);
}
function vHome() {
  const s = DB.settings;
  const acts = activeStudents();
  if (!DB.centers.length && !DB.groups.length && !acts.length) return vWelcome();
  const tg = todayGroups();
  const t = today();
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'صباح الخير' : hour < 17 ? 'نهارك سعيد' : 'مساء الخير';
  const debt = totalDebt();
  const term = termTotals();
  const dueBackup = !s.lastBackup || daysBetween(String(s.lastBackup).slice(0, 10), t) >= num(s.backupEveryDays, 7);

  const sess = tg.map(g => {
    const ses = sessionOf(g.id, t);
    const st = studentsOf(g.id);
    return { g, ses, count: st.length, approved: ses && ses.status === 'approved' };
  });
  const pending = sess.filter(x => !x.approved && x.count > 0).length;

  return `
  ${dueBackup ? `<div class="sec"><div class="callout"><span>${svg('save')}</span><div>خد نسخة احتياطية دلوقتي — بياناتك على الموبايل بس. <a href="#/backup" style="color:inherit;text-decoration:underline;font-weight:800">افتح النسخ الاحتياطي</a></div></div></div>` : ''}
  <div class="sec"><div class="hero">
    <div class="hi">${greet} يا ${esc(s.teacher.replace('مستر ', ''))}</div>
    <div class="big">${tg.length ? `عندك ${tg.length} ${tg.length === 1 ? 'مجموعة' : 'مجموعات'} النهاردة` : 'مفيش حصص النهاردة'}</div>
    <div class="row2">
      <div class="kv"><div class="k">تحصيل النهاردة</div><div class="v num">${money(collectedOn(t))}</div></div>
      <div class="kv"><div class="k">إجمالي المتأخرات</div><div class="v num">${money(debt)}</div></div>
    </div>
  </div></div>

  <div class="sec"><div class="tiles">
    <div class="tile"><div class="tico t-b">${svg('users')}</div><div><div class="tk">طلاب نشطين</div><div class="tv num">${acts.length}</div></div></div>
    <div class="tile"><div class="tico t-g">${svg('clip')}</div><div><div class="tk">حصص محتاجة تسجيل</div><div class="tv num">${pending}</div></div></div>
    <div class="tile"><div class="tico t-o">${svg('trend')}</div><div><div class="tk">نسبة التحصيل</div><div class="tv num">${term.rate}%</div></div></div>
    <div class="tile"><div class="tico t-r">${svg('warn')}</div><div><div class="tk">متأخرين</div><div class="tv num">${debtors().length}</div></div></div>
  </div></div>

  <div class="sec">
    <div class="sec-h"><h2>حصص النهاردة · ${fmtDate(t)}</h2>${tg.length ? `<a class="more-l" href="#/att">كل المجموعات</a>` : ''}</div>
    ${tg.length ? `<div class="card pad0"><div class="list">${sess.map(x => `
      <a class="rowitem" href="#/att/${x.g.id}?d=${t}">
        <div class="av">${esc((x.g.name || '؟').slice(0, 1))}</div>
        <div class="rm">
          <div class="rn">${esc(x.g.name)}</div>
          <div class="rs">${esc(x.g.time || '')} · ${x.count} طالب ${x.g.stage ? '· ' + esc(x.g.stage) : ''}</div>
        </div>
        <div class="re">${x.approved ? '<span class="pill ok">تم ✓</span>' : '<span class="pill warn">سجّل</span>'}</div>
        <div class="chev">${svg('chev')}</div>
      </a>`).join('')}</div></div>`
      : `<div class="card"><div class="empty" style="padding:14px"><h3>مفيش حصص متسجلة النهاردة</h3><p>تقدر تسجل حصة أي مجموعة في أي وقت من زرار الحضور.</p><a class="btn primary sm" href="#/att">سجّل حضور</a></div></div>`}
  </div>

  <div class="sec"><div class="quick">
    <a href="#/att">${svg('check')}تسجيل حضور</a>
    <a href="#/money">${svg('cash')}تحصيل دفعة</a>
    <a href="#/st/new">${svg('plus')}إضافة طالب</a>
  </div></div>

  <div class="sec">
    <div class="sec-h"><h2>محتاج متابعة</h2><a class="more-l" href="#/money">الفلوس</a></div>
    <div class="card pad0"><div class="list">
      ${debtors().slice(0, 4).map(s2 => `
        <a class="rowitem" href="#/st/${s2.id}">
          <div class="av g">${esc(s2.name.slice(0, 1))}</div>
          <div class="rm"><div class="rn">${esc(s2.name)}</div><div class="rs">${esc(groupName(s2.groupId))}</div></div>
          <div class="re"><span class="pill bad num">${money(balance(s2.id))}</span></div>
        </a>`).join('') || `<div class="rowitem"><div class="rm"><div class="rs">مفيش متأخرات 👌</div></div></div>`}
    </div></div>
  </div>
  ${footBrand()}`;
}

function groupName(gid) { const g = group(gid); return g ? g.name : 'بدون مجموعة'; }
function termTotals() {
  const from = DB.settings.termStart || '';
  let ch = 0, pd = 0;
  DB.sessions.forEach(s => { if (s.status === 'approved' && (!from || s.date >= from) && s.charges) Object.values(s.charges).forEach(v => ch += num(v)); });
  DB.payments.forEach(p => { if (!p.voided && (!from || p.date >= from)) pd += num(p.amount); });
  return { charges: ch, paid: pd, rate: ch ? Math.round(pd * 100 / ch) : 0 };
}
function debtors() {
  return activeStudents().map(s => ({ ...s, bal: balance(s.id) })).filter(s => s.bal > 0.5).sort((a, b) => b.bal - a.bal);
}

function demoBanner() {
  return `<div class="sec" style="margin-top:0"><div class="callout" style="background:var(--gold-l);color:var(--warn)">
    <span>${svg('info')}</span><div><b>وضع التجربة</b> — البيانات دي وهمية للتجربة بس ومش بتتحفظ.
    <a href="${location.pathname}" style="color:inherit;text-decoration:underline;font-weight:800">ابدأ ببياناتك</a></div></div></div>`;
}
function vWelcome() {
  const s = DB.settings;
  return `<div class="sec"><div class="hero">
    <div class="hi">أهلاً بيك</div>
    <div class="big" style="font-size:1.32rem">تطبيق إدارة الحصص والتحصيل</div>
    <div class="hi" style="margin-top:6px">حضور، فلوس، ورسايل واتساب لأولياء الأمور — كله من موبايلك، وبدون إنترنت.</div>
  </div></div>
  <form data-form="setup" class="sec"><div class="card">
    <div class="card-h"><h3>بياناتك</h3><span class="pill brand">مرة واحدة</span></div>
    <div class="field"><label>اسمك (زي ما يظهر لأولياء الأمور)</label><input class="input" name="teacher" value="${esc(s.teacher)}" placeholder="مثال: مستر أحمد علي"></div>
    <div class="field"><label>رقم الموبايل / واتساب</label><input class="input num" name="phone" inputmode="tel" value="${esc(s.phone)}" placeholder="01xxxxxxxxx"></div>
    <div class="field"><label>اسم الأكاديمية أو السنتر</label><input class="input" name="brand" value="${esc(s.brand)}" placeholder="مثال: أكاديمية النخبة"></div>
    <div class="field"><label>سعر الحصة الافتراضي</label><input class="input num" name="defaultPrice" inputmode="decimal" value="${fmt(s.defaultPrice)}"></div>
    <button class="btn primary wide" type="submit">${svg('check')} يلا نبدأ</button>
  </div></form>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>وبعد كده 3 خطوات</h3></div>
    <ol style="padding-inline-start:20px;font-size:.9rem;line-height:2.1">
      <li>أضف <b>مركز</b> (أو اكتب اسم المكان)</li>
      <li>أضف <b>مجموعة</b>: الصف، أيام الحصة، سعر الحصة</li>
      <li>أضف <b>الطلاب</b> وأرقام أولياء الأمور</li>
    </ol>
    <button class="btn wide" data-act="startDemo" style="margin-top:10px">${svg('info')} شوف مثال ببيانات تجريبية</button>
  </div></div>
  <div class="sec"><div class="card">
    <div class="callout info"><span>${svg('info')}</span><div>كل بياناتك بتتحفظ على الموبايل بس — مفيش حساب ولا إنترنت، ومحدش بيشوفها غيرك. خد نسخة احتياطية كل فترة.</div></div>
  </div></div>
  ${footBrand()}`;
}

/* ================= ATTENDANCE ================= */
function vAtt(gid, q) {
  const date = q.d || today();
  if (!gid) return vAttPicker(date);
  const g = group(gid);
  if (!g) return `<div class="card"><div class="empty"><h3>المجموعة مش موجودة</h3><a class="btn sm" href="#/att">رجوع</a></div></div>`;
  const st = studentsOf(gid);
  const ses = sessionOf(gid, date);
  const approved = ses && ses.status === 'approved';
  const price = g.price != null ? num(g.price) : num(DB.settings.defaultPrice);

  if (!st.length) return `<div class="sec"><div class="card"><div class="empty">
      <div class="eic">${svg('users')}</div><h3>مفيش طلاب في ${esc(g.name)}</h3><p>ضيف الطلاب الأول وبعدها تسجيل الحضور يبقى بضغطة.</p>
      <a class="btn primary" href="#/st/new?g=${gid}">${svg('plus')} إضافة طالب</a></div></div></div>`;

  let present = 0, absent = 0, exempt = 0, expected = 0, collected = 0;
  st.forEach(s => {
    const m = markOf(ses, s.id);
    if (m === 'a') absent++; else if (m === 'e') exempt++; else { present++; expected += priceFor(s); }
  });
  const paidInSession = DB.payments.filter(p => !p.voided && p.sessionId === (ses && ses.id));
  collected = paidInSession.reduce((a, p) => a + num(p.amount), 0);
  const paidMap = {}; paidInSession.forEach(p => paidMap[p.studentId] = (paidMap[p.studentId] || 0) + num(p.amount));

  const dayChips = [];
  for (let i = 0; i < 7; i++) dayChips.push(addDays(date, -i));

  const rows = st.map(s => {
    const m = markOf(ses, s.id);
    const p = priceFor(s);
    const paid = paidMap[s.id] || 0;
    const cls = m === 'a' ? 'abs' : m === 'e' ? 'exm' : '';
    return `<div class="stu ${cls}" data-sid="${s.id}">
      <button class="tgl" data-act="toggleMark" data-sid="${s.id}" data-g="${gid}" data-d="${date}" aria-label="تغيير الحالة">${m === 'a' ? 'غايب' : m === 'e' ? 'معفى' : 'حاضر'}</button>
      <div class="sm" data-act="openStudent" data-id="${s.id}">
        <div class="sn">${esc(s.name)}</div>
        <div class="sb">${balance(s.id) > 0.5 ? `<span class="pill bad num mini">عليه ${money(balance(s.id))}</span>` : balance(s.id) < -0.5 ? `<span class="pill ok num mini">له ${money(-balance(s.id))}</span>` : `<span class="mini muted">مسدد</span>`}
        ${p ? `<span class="mini muted">· ${money(p)} للحصة</span>` : ''}</div>
      </div>
      <div class="pay">
        ${m === 'a' || m === 'e' || !p ? `<span class="mini muted">—</span>` :
        paid ? `<span class="pill ok mini">مدفوع ✓</span>` :
          `<button class="btn xs" data-act="quickPay" data-sid="${s.id}" data-g="${gid}" data-d="${date}" data-amt="${p}">دفع</button>`}
      </div>
    </div>`;
  }).join('');

  return `<div class="page-h" style="display:flex;gap:10px;align-items:flex-start">
      <button class="btn sm ghost" data-act="back" style="min-width:40px">${svg('back')}</button>
      <div style="flex:1;min-width:0"><h1 style="font-size:1.12rem">${esc(g.name)}</h1>
      <p>${[esc((center(g.centerId) || {}).name || ''), esc(g.stage || ''), 'الحصة ' + money(price)].filter(Boolean).join(' · ')}</p></div>
      ${approved ? '<span class="pill ok">معتمدة ✓</span>' : '<span class="pill warn">مسودة</span>'}
    </div>
  <div class="att-head">
    <div class="chips">${dayChips.map(d => `<a class="chip ${d === date ? 'on' : ''}" href="#/att/${gid}?d=${d}">${d === today() ? 'النهاردة' : fmtDate(d)}</a>`).join('')}</div>
    <div class="att-sum">
      <div class="s"><div class="k">حاضر</div><div class="v num" style="color:var(--ok)">${present}</div></div>
      <div class="s"><div class="k">غايب</div><div class="v num" style="color:var(--bad)">${absent}</div></div>
      <div class="s"><div class="k">متوقع تحصيله</div><div class="v num">${money(expected)}</div></div>
    </div>
  </div>
  <div class="sec">
    <div class="grid3" style="margin-bottom:10px">
      <button class="btn sm" data-act="allPresent" data-g="${gid}" data-d="${date}">الكل حاضر</button>
      <button class="btn sm" data-act="allAbsent" data-g="${gid}" data-d="${date}">الكل غايب</button>
      <a class="btn sm" href="#/st/new?g=${gid}">${svg('plus')} طالب</a>
    </div>
    <div class="att-list" id="attlist">${rows}</div>
    <p class="hint">دوس على الحالة: حاضر ← غايب ← معفى. زرار «دفع» بيسجل الدفعة فورًا ويفتحلك إيصال واتساب.</p>
  </div>
  <div class="footbar">
    <div class="fin"><div class="fk">محصّل في الحصة</div><div class="fv num">${money(collected)} <span class="mini muted">/ ${money(expected)}</span></div></div>
    ${approved
      ? `<button class="btn ghost sm" data-act="unapprove" data-g="${gid}" data-d="${date}">تعديل</button>
         <button class="btn sm" data-act="absenceQueue" data-g="${gid}" data-d="${date}">إشعار الغياب</button>`
      : `<button class="btn primary" data-act="approve" data-g="${gid}" data-d="${date}">اعتماد الحصة</button>`}
  </div>`;
}

function vAttPicker(date) {
  const t = date || today();
  const todays = todayGroups();
  const all = DB.groups.filter(g => g.active !== false);
  const card = (g) => {
    const n = studentsOf(g.id).length;
    const ses = sessionOf(g.id, t);
    const done = ses && ses.status === 'approved';
    return `<a class="rowitem" href="#/att/${g.id}?d=${t}">
      <div class="av">${esc((g.name || '؟').slice(0, 1))}</div>
      <div class="rm"><div class="rn">${esc(g.name)}</div>
      <div class="rs">${esc(g.stage || '')} ${g.time ? '· ' + esc(g.time) : ''} · ${n} طالب</div></div>
      <div class="re">${done ? '<span class="pill ok">تم ✓</span>' : '<span class="pill">لسه</span>'}</div>
      <div class="chev">${svg('chev')}</div></a>`;
  };
  return `<div class="page-h"><h1>تسجيل الحضور</h1><p>${fmtDate(t)} · اختار المجموعة</p></div>
  ${todays.length ? `<div class="sec"><div class="sec-h"><h2>مجموعات النهاردة</h2></div><div class="card pad0"><div class="list">${todays.map(card).join('')}</div></div></div>` : ''}
  <div class="sec"><div class="sec-h"><h2>كل المجموعات</h2><a class="more-l" href="#/groups">إدارة</a></div>
    ${all.length ? `<div class="card pad0"><div class="list">${all.map(card).join('')}</div></div>`
      : `<div class="card"><div class="empty"><div class="eic">${svg('users')}</div><h3>مفيش مجموعات</h3><p>ضيف مركز ومجموعة الأول.</p><a class="btn primary" href="#/groups">${svg('plus')} إضافة</a></div></div>`}
  </div>${footBrand()}`;
}

/* attendance mutations */
function ensureSession(gid, date) {
  let s = sessionOf(gid, date);
  if (!s) {
    s = { id: uid('ses'), groupId: gid, date, marks: {}, charges: {}, status: 'draft', createdAt: Date.now(), price: num((group(gid) || {}).price) };
    DB.sessions.push(s);
  }
  return s;
}
function setMark(gid, date, sid, m) {
  const s = ensureSession(gid, date);
  if (s.status === 'approved') { s.status = 'draft'; }
  s.marks[sid] = m;
  saveDB(true);
}
function approveSession(gid, date) {
  const s = ensureSession(gid, date);
  const g = group(gid);
  s.charges = {};
  let total = 0;
  studentsOf(gid).forEach(st => {
    const m = markOf(s, st.id);
    if (m === 'a' || m === 'e') return;
    const p = priceFor(st);
    if (p > 0) { s.charges[st.id] = p; total += p; }
  });
  s.status = 'approved'; s.approvedAt = Date.now(); s.price = num(g && g.price);
  logIt('session', `اعتماد حصة ${g ? g.name : ''} بتاريخ ${date} — ${money(total)}`);
  saveDB();
  return total;
}
function quickPay(sid, gid, date, amount) {
  const st = student(sid);
  const amt = num(amount);
  if (!amt) return;
  const p = {
    id: uid('pay'), studentId: sid, amount: amt, method: 'cash', date: date || today(),
    sessionId: (sessionOf(gid, date) || {}).id || null, note: 'تحصيل داخل الحصة',
    no: DB.seq.receipt++, ts: Date.now()
  };
  DB.payments.push(p);
  logIt('pay', `تحصيل ${money(amt)} من ${st ? st.name : ''}`);
  saveDB(); render();
  toast(`تم تسجيل ${money(amt)} من ${st ? st.name : ''}`, 'ok', 'إيصال واتساب', () => receiptSheet(p.id));
}

function receiptText(p) {
  const st = student(p.studentId);
  const bal = balance(p.studentId);
  return `تم استلام ${money(p.amount)} من ${st ? st.name : ''}.\nتاريخ ${fmtDateS(p.date)}\n${bal > 0.5 ? 'المتبقي: ' + money(bal) : 'الحساب مسدد بالكامل ✓'}\nشكرًا لتعاونكم — ${DB.settings.teacher}`;
}
function receiptSheet(pid) {
  const p = DB.payments.find(x => x.id === pid);
  if (!p) return;
  const st = student(p.studentId);
  const phone = st && st.phones && st.phones[0] ? st.phones[0].number : '';
  const txt = receiptText(p);
  openSheet(`${sheetHead('إيصال رقم ' + p.no)}
    <div class="card" style="box-shadow:none;background:var(--field);white-space:pre-wrap;font-size:.88rem;line-height:1.9">${esc(txt)}</div>
    <div class="btn-row" style="margin-top:12px">
      <button class="btn primary" data-act="waSend" data-phone="${esc(phone)}" data-text="${esc(txt)}">${svg('wa')} واتساب</button>
      <button class="btn" data-act="copy" data-text="${esc(txt)}">${svg('copy')} نسخ</button>
    </div>`);
}

/* ============ students · profile · money · messages ============ */
let UI = { moneyTab: 'debt', stuQ: '', msgTpl: 'absent', queue: null };

/* ---------- students list ---------- */
function vStudents(q) {
  const gid = q.g || '';
  const archived = q.a === '1';
  const list = DB.students.filter(s => (archived ? s.active === false : s.active !== false) && (!gid || s.groupId === gid));
  const gs = DB.groups.filter(g => g.active !== false);
  return `<div class="page-h"><h1>الطلاب</h1><p>${activeStudents().length} طالب نشط · ${debtors().length} عليهم متأخرات</p></div>
  <div class="sec">
    <div class="field" style="position:relative;margin-bottom:10px">
      <input class="input" id="stuSearch" placeholder="ابحث بالاسم أو رقم الموبايل" data-live="search" autocomplete="off" style="padding-inline-start:42px">
      <span class="inicon">${svg('search')}</span>
    </div>
    <div class="chips">
      <a class="chip ${!gid && !archived ? 'on' : ''}" href="#/students">الكل <span class="cnt">${activeStudents().length}</span></a>
      ${gs.map(g => `<a class="chip ${gid === g.id ? 'on' : ''}" href="#/students?g=${g.id}">${esc(g.name)}</a>`).join('')}
      <a class="chip ${archived ? 'on' : ''}" href="#/students?a=1">المؤرشفين</a>
    </div>
  </div>
  <div class="sec">
    ${list.length ? `<div class="card pad0"><div class="list" id="stulist">${list.map(s => `
      <a class="rowitem" href="#/st/${s.id}" data-search="${esc((s.name + ' ' + (s.phones || []).map(p => p.number).join(' ')).toLowerCase())}">
        <div class="av">${esc(s.name.slice(0, 1))}</div>
        <div class="rm"><div class="rn">${esc(s.name)}</div>
        <div class="rs"><span class="gname">${esc(groupName(s.groupId))}</span>${s.phones && s.phones[0] ? `<span class="ph">· ${esc(s.phones[0].number)}</span>` : ''}</div></div>
        <div class="re">${balPill(s.id)}</div>
      </a>`).join('')}</div></div>`
      : `<div class="card"><div class="empty"><div class="eic">${svg('users')}</div><h3>مفيش طلاب هنا</h3><p>ضيف طالب جديد وابدأ تسجيل الحضور.</p><a class="btn primary" href="#/st/new${gid ? '?g=' + gid : ''}">${svg('plus')} إضافة طالب</a></div></div>`}
  </div>
  <div style="position:fixed;inset-inline-end:16px;bottom:calc(90px + env(safe-area-inset-bottom));z-index:30">
    <a class="btn primary" href="#/st/new${gid ? '?g=' + gid : ''}" style="width:56px;height:56px;border-radius:18px;padding:0;box-shadow:0 12px 30px -8px rgba(14,124,102,.7)">${svg('plus')}</a>
  </div>
  ${footBrand()}`;
}
function filterStudentRows(term) {
  const t = term.trim().toLowerCase();
  $$('#stulist .rowitem').forEach(r => {
    const hay = (r.dataset.search || '') + ' ' + (r.querySelector('.rn') || {}).textContent;
    r.style.display = !t || hay.toLowerCase().includes(t) ? '' : 'none';
  });
}

/* ---------- student form ---------- */
function studentForm(st, gid) {
  const isNew = !st;
  const s = st || { name: '', groupId: gid || '', phones: [{ label: 'ولي الأمر', number: '' }], price: '', discount: '', exempt: false, notes: '' };
  const gs = DB.groups.filter(g => g.active !== false);
  const ph = s.phones || [];
  return `<div class="page-h" style="display:flex;gap:8px;align-items:center">
      <button class="btn sm ghost" data-act="back" style="min-width:40px">${svg('back')}</button>
      <div><h1 style="font-size:1.1rem">${isNew ? 'إضافة طالب' : 'تعديل بيانات الطالب'}</h1></div>
    </div>
  <form data-form="student" class="sec">
    <input type="hidden" name="id" value="${st ? st.id : ''}">
    <div class="card">
      <div class="field"><label>اسم الطالب *</label><input class="input" name="name" required value="${esc(s.name)}" placeholder="مثال: أحمد محمد"></div>
      <div class="field"><label>اسم ولي الأمر</label><input class="input" name="guardian" value="${esc(s.guardian || '')}" placeholder="مثال: أ. محمد سعيد"></div>
      <div class="field"><label>المجموعة</label>
        <select class="input" name="groupId">
          <option value="">— بدون مجموعة —</option>
          ${gs.map(g => `<option value="${g.id}" ${s.groupId === g.id ? 'selected' : ''}>${esc(g.name)}${g.stage ? ' — ' + esc(g.stage) : ''}</option>`).join('')}
        </select>
      </div>
      <div class="grid2">
        <div class="field"><label>سعر الحصة (اختياري)</label><input class="input num" name="price" inputmode="decimal" value="${s.price != null ? esc(s.price) : ''}" placeholder="${esc(num(DB.settings.defaultPrice))}"></div>
        <div class="field"><label>خصم %</label><input class="input num" name="discount" inputmode="decimal" value="${s.discount != null ? esc(s.discount) : ''}" placeholder="0"></div>
      </div>
      <label class="check"><input type="checkbox" name="exempt" ${s.exempt ? 'checked' : ''}><span>معفى من الرسوم</span></label>
    </div>
    <div class="card">
      <div class="card-h"><h3>أرقام التواصل</h3><span class="tiny muted">واتساب بيستخدم أول رقم</span></div>
      <div class="field"><label>رقم ولي الأمر</label><input class="input num" name="phone1" inputmode="tel" value="${esc((ph[0] || {}).number || '')}" placeholder="01xxxxxxxxx"></div>
      <div class="field"><label>رقم تاني (اختياري)</label><input class="input num" name="phone2" inputmode="tel" value="${esc((ph[1] || {}).number || '')}" placeholder=""></div>
      <div class="field"><label>ملاحظات</label><textarea class="input" name="notes" placeholder="مثال: بييجي متأخر، محتاج متابعة واجب...">${esc(s.notes || '')}</textarea></div>
    </div>
    <div class="btn-row"><button class="btn primary" type="submit">${svg('check')} ${isNew ? 'حفظ الطالب' : 'حفظ التعديلات'}</button>
    <button class="btn ghost" type="button" data-act="back">إلغاء</button></div>
  </form>`;
}

/* ---------- student profile ---------- */
function vStudent(id) {
  if (!id || id === 'new') return studentForm(null, R.q.g);
  const s = student(id);
  if (!s) return `<div class="card"><div class="empty"><h3>الطالب مش موجود</h3><a class="btn sm" href="#/students">رجوع</a></div></div>`;
  const g = group(s.groupId);
  const bal = balance(id);
  const stats = attendanceStats(id);
  const led = ledgerOf(id);
  const phones = (s.phones || []).filter(p => p.number);
  return `<div class="page-h" style="display:flex;gap:8px;align-items:center">
      <button class="btn sm ghost" data-act="back" style="min-width:40px">${svg('back')}</button>
      <div style="flex:1;min-width:0"><h1 style="font-size:1.15rem">${esc(s.name)}</h1>
      <p>${esc(g ? g.name : 'بدون مجموعة')}${s.active === false ? ' · مؤرشف' : ''}</p></div>
      <button class="btn sm" data-act="editStudent" data-id="${id}">${svg('edit')}</button>
    </div>
  ${s.active === false ? `<div class="sec"><div class="callout"><span>${svg('info')}</span><div>الطالب مؤرشف — مش ظاهر في الحضور ولا القوايم. <button class="btn xs" data-act="unarchive" data-id="${id}">استعادة</button></div></div></div>` : ''}
  <div class="sec"><div class="card">
    <div style="display:flex;align-items:center;gap:10px">
      <div class="big-money num" style="flex:1;color:${bal > 0.5 ? 'var(--bad)' : bal < -0.5 ? 'var(--ok)' : 'var(--ink)'}">${money(Math.abs(bal))}</div>
      <span class="pill ${bal > 0.5 ? 'bad' : 'ok'}">${bal > 0.5 ? 'متأخر عليه' : bal < -0.5 ? 'رصيد له' : 'مسدد بالكامل'}</span>
    </div>
    <div class="grid3" style="margin-top:12px">
      <div><div class="mini muted">المستحق</div><div class="b num">${money(totalCharges(id))}</div></div>
      <div><div class="mini muted">المدفوع</div><div class="b num">${money(totalPaid(id))}</div></div>
      <div><div class="mini muted">الحضور</div><div class="b num">${stats.rate}% <span class="mini muted">(${stats.present}/${stats.total})</span></div></div>
    </div>
  </div></div>
  <div class="sec"><div class="btn-row">
    <button class="btn primary" data-act="paySheet" data-id="${id}">${svg('cash')} تحصيل دفعة</button>
    <button class="btn" data-act="msgOne" data-id="${id}">${svg('wa')} رسالة واتساب</button>
  </div></div>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>أرقام التواصل</h3></div>
    ${phones.length ? phones.map(p => `<div class="kv-row"><div class="k">${esc(p.label || 'موبايل')} · ${esc(p.number)}</div>
      <div style="display:flex;gap:6px">
        <button class="btn xs" data-act="waSend" data-phone="${esc(p.number)}" data-text="${esc(msgFor(id, 'welcome'))}">${svg('wa')}</button>
        <a class="btn xs" href="${telLink(p.number)}">${svg('phone')}</a>
      </div></div>`).join('') : '<p class="tiny muted">مفيش أرقام مسجلة.</p>'}
    ${s.notes ? `<div class="kv-row" style="display:block"><div class="mini muted">ملاحظات</div><div style="font-size:.88rem">${esc(s.notes)}</div></div>` : ''}
    <div class="kv-row"><div class="k">سعر الحصة</div><div class="v num">${money(priceFor(s))}${s.discount ? ` <span class="mini muted">(خصم ${esc(s.discount)}%)</span>` : ''}${s.exempt ? ' <span class="pill warn">معفى</span>' : ''}</div></div>
  </div></div>
  <div class="sec">
    <div class="sec-h"><h2>كشف الحساب</h2><div style="display:flex;gap:6px">
      <button class="btn xs" data-act="printStatement" data-id="${id}">${svg('print')} طباعة</button>
      <button class="btn xs" data-act="csvStatement" data-id="${id}">CSV</button></div></div>
    <div class="card"><div class="ledger">
      ${led.length ? led.map(l => `<div class="led">
        <div class="li ${l.type === 'payment' ? 'in' : 'out'}">${svg(l.type === 'payment' ? 'arrow' : 'clip')}</div>
        <div class="lm"><div class="lt">${esc(l.label)}</div><div class="ld">${fmtDateS(l.date)}${l.sub ? ' · ' + esc(l.sub) : ''}</div></div>
        <div class="lv ${l.type === 'payment' ? 'in' : 'out'}">${l.type === 'payment' ? '−' : '+'}${money(l.amount)}</div>
      </div>`).join('') : '<p class="tiny muted" style="padding:8px 0">مفيش حركات لسه. أول حصة معتمدة هتظهر هنا.</p>'}
    </div></div>
  </div>
  <div class="sec"><div class="btn-row">
    ${s.active === false ? `<button class="btn ok" data-act="unarchive" data-id="${id}">استعادة الطالب</button>`
      : `<button class="btn" data-act="archive" data-id="${id}">${svg('lock')} أرشفة الطالب</button>`}
    <button class="btn danger" data-act="delStudent" data-id="${id}">${svg('trash')} حذف نهائي</button>
  </div></div>
  ${footBrand()}`;
}
function ledgerOf(sid) {
  const out = [];
  chargesOf(sid).forEach(c => out.push({
    type: 'charge', date: c.date, amount: c.amount,
    label: c.kind === 'opening' ? 'رصيد افتتاحي (دين سابق)' : 'حصة ' + (c.session ? (groupName(c.session.groupId)) : ''),
    sub: ''
  }));
  paymentsOf(sid).forEach(p => out.push({
    type: 'payment', date: p.date, amount: num(p.amount),
    label: (p.voided ? 'دفعة ملغاة' : 'دفعة') + ' #' + p.no, sub: p.method === 'cash' ? 'نقدي' : p.method === 'transfer' ? 'تحويل' : 'محفظة', p
  }));
  return out.sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
}

/* ---------- money ---------- */
function vMoney(q) {
  const tab = q.t || UI.moneyTab;
  UI.moneyTab = tab;
  const t = termTotals();
  const debt = totalDebt();
  const tdy = today();
  const ops = DB.payments.slice().sort((a, b) => (b.ts || 0) - (a.ts || 0));
  const days = {};
  DB.payments.filter(p => !p.voided).forEach(p => { days[p.date] = (days[p.date] || 0) + num(p.amount); });
  const dayKeys = Object.keys(days).sort().reverse().slice(0, 14);
  const maxDay = Math.max(1, ...dayKeys.map(d => days[d]));

  return `<div class="page-h"><h1>الفلوس</h1><p>التحصيل والمتأخرات · ${esc(DB.settings.term)}</p></div>
  <div class="sec"><div class="hero">
    <div class="hi">محصّل الترم</div>
    <div class="big num" style="font-size:1.6rem">${money(t.paid)}</div>
    <div class="row2">
      <div class="kv"><div class="k">مستحق الترم</div><div class="v num">${money(t.charges)}</div></div>
      <div class="kv"><div class="k">متأخرات (كل الفترات)</div><div class="v num">${money(debt)}</div></div>
    </div>
    <div style="margin-top:10px;background:rgba(255,255,255,.14);border-radius:12px;padding:8px 11px">
      <div style="display:flex;justify-content:space-between;font-size:.76rem"><span>نسبة التحصيل</span><b>${t.rate}%</b></div>
      <div style="height:7px;background:rgba(255,255,255,.25);border-radius:99px;margin-top:6px;overflow:hidden"><div style="height:100%;width:${Math.min(100, t.rate)}%;background:#fff;border-radius:99px"></div></div>
    </div>
  </div></div>

  <div class="sec"><button class="btn primary wide" data-act="payPick">${svg('cash')} تحصيل دفعة جديدة</button></div>

  <div class="sec">
    <div class="tabs2" style="margin-bottom:10px">
      <a href="#/money?t=debt"><button class="${tab === 'debt' ? 'on' : ''}">المتأخرون (${debtors().length})</button></a>
      <a href="#/money?t=ops"><button class="${tab === 'ops' ? 'on' : ''}">آخر العمليات</button></a>
      <a href="#/money?t=day"><button class="${tab === 'day' ? 'on' : ''}">باليوم</button></a>
    </div>
    ${tab === 'debt' ? `<div class="card pad0"><div class="list">
      ${debtors().length ? debtors().map(s => {
        const ch = chargesOf(s.id).filter(c => c.kind === 'charge');
        const oldest = ch.length ? ch[ch.length - 1].date : '';
        const age = oldest ? daysBetween(oldest, tdy) : 0;
        return `<div class="rowitem">
          <div class="av g">${esc(s.name.slice(0, 1))}</div>
          <a class="rm" href="#/st/${s.id}" style="color:inherit"><div class="rn">${esc(s.name)}</div>
            <div class="rs">${esc(groupName(s.groupId))}${age > 20 ? ` · أقدم دين ${age} يوم` : ''}</div></a>
          <div class="re" style="display:flex;gap:6px;align-items:center">
            <span class="pill bad num">${money(s.bal)}</span>
            <button class="btn xs primary" data-act="paySheet" data-id="${s.id}">تحصيل</button>
          </div></div>`;
      }).join('') : '<div class="empty" style="padding:18px"><h3>مفيش متأخرات 👌</h3><p>كل الحسابات مسددة.</p></div>'}
    </div></div>` : ''}
    ${tab === 'ops' ? `<div class="card pad0"><div class="list">
      ${ops.length ? ops.slice(0, 40).map(p => {
        const st = student(p.studentId);
        return `<div class="rowitem">
          <div class="av">${svg('cash')}</div>
          <a class="rm" href="#/st/${p.studentId}" style="color:inherit"><div class="rn ${p.voided ? 'strike' : ''}">${esc(st ? st.name : 'طالب محذوف')} · ${money(p.amount)}</div>
          <div class="rs">#${p.no} · ${fmtDateS(p.date)} · ${p.method === 'cash' ? 'نقدي' : p.method === 'transfer' ? 'تحويل' : 'محفظة'}</div></a>
          <div class="re">${p.voided ? '<span class="pill bad">ملغاة</span>' : `<button class="btn xs" data-act="voidPay" data-id="${p.id}">إلغاء</button>`}</div>
        </div>`;
      }).join('') : '<div class="empty" style="padding:18px"><h3>مفيش عمليات</h3></div>'}
    </div></div>` : ''}
    ${tab === 'day' ? `<div class="card">
      <div class="bars">${dayKeys.length ? dayKeys.map(d => `<div class="bar-row"><div class="bl">${d === tdy ? 'النهاردة' : fmtDate(d).replace(/^[^ ]+ /, '')}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.round(days[d] * 100 / maxDay)}%"></div></div>
        <div class="bv num">${fmt(days[d])}</div></div>`).join('') : '<p class="tiny muted">مفيش تحصيل لسه.</p>'}</div>
    </div>` : ''}
  </div>
  <div class="sec"><div class="btn-row">
    <a class="btn sm" href="#/rep/money">${svg('chart')} تقرير التحصيل</a>
    <a class="btn sm" href="#/rep/debt">${svg('list')} كشف المتأخرين</a>
  </div></div>
  ${footBrand()}`;
}

function payPickSheet() {
  const list = activeStudents().sort((a, b) => balance(b.id) - balance(a.id));
  openSheet(`${sheetHead('تحصيل دفعة')}
    <div class="field"><input class="input" id="pickSearch" placeholder="ابحث باسم الطالب..." data-live="pick"></div>
    <div class="list" id="picklist" style="max-height:52vh;overflow:auto;border:1px solid var(--line);border-radius:12px">
      ${list.map(s => `<button class="rowitem" style="width:100%;text-align:start" data-act="paySheet" data-id="${s.id}" data-search="${esc((s.name + ' ' + groupName(s.groupId)).toLowerCase())}">
        <div class="av">${esc(s.name.slice(0, 1))}</div>
        <div class="rm"><div class="rn">${esc(s.name)}</div><div class="rs">${esc(groupName(s.groupId))}</div></div>
        <div class="re">${balPill(s.id)}</div></button>`).join('') || '<p class="tiny muted" style="padding:12px">مفيش طلاب.</p>'}
    </div>`, { noFocus: true });
}
function paySheet(sid) {
  const s = student(sid);
  if (!s) return;
  const bal = balance(sid);
  const due = bal > 0 ? bal : priceFor(s);
  openSheet(`${sheetHead('تحصيل من ' + s.name)}
    <form data-form="pay">
      <input type="hidden" name="sid" value="${sid}">
      <input type="hidden" name="method" id="payMethod" value="cash">
      <div class="card" style="background:var(--field);box-shadow:none;margin-bottom:12px">
        <div class="kv-row"><div class="k">المتبقي عليه</div><div class="v num">${money(Math.max(0, bal))}</div></div>
        <div class="kv-row"><div class="k">سعر الحصة</div><div class="v num">${money(priceFor(s))}</div></div>
      </div>
      <div class="field"><label>المبلغ</label><input class="input num" name="amount" inputmode="decimal" value="${fmt(due)}" required></div>
      <div class="field"><label>طريقة الدفع</label>
        <div class="seg brand" data-seg="payMethod">
          <button type="button" class="on" data-v="cash">نقدي</button>
          <button type="button" data-v="transfer">تحويل</button>
          <button type="button" data-v="wallet">محفظة</button>
        </div>
      </div>
      <div class="field"><label>التاريخ</label><input class="input" type="date" name="date" value="${today()}"></div>
      <div class="field"><label>ملاحظة</label><input class="input" name="note" placeholder="اختياري"></div>
      <button class="btn primary wide" type="submit">${svg('check')} حفظ وإصدار إيصال</button>
    </form>`);
}

/* ---------- messages ---------- */
const VARS = ['{الاسم}', '{الولي}', '{المجموعة}', '{المركز}', '{التاريخ}', '{المبلغ}', '{المتبقي}', '{السعر}', '{الحضور}', '{الغياب}', '{الأيام}', '{الوقت}', '{المدرس}', '{الهاتف}'];
function tplOf(kind) { const t = DB.settings.tpl || {}; return t[kind] != null ? t[kind] : (TPL_DEF[kind] || ''); }
const TPL_DEF = {
  absent: 'أهلاً {الولي}،\n{الاسم} غاب النهاردة عن حصة {المجموعة} بتاريخ {التاريخ}.\nياريت نتابع مع بعض علشان ميتأخرش.\n— {المدرس}',
  debt: 'أهلاً {الولي}،\nتذكير ودّي: المتبقي على حساب {الاسم} هو {المتبقي} في مجموعة {المجموعة}.\nشكرًا لتعاونكم.\n— {المدرس} {الهاتف}',
  receipt: 'تم استلام {المبلغ} من {الاسم} بتاريخ {التاريخ}.\n{المتبقي_نص}\nشكرًا لتعاونكم — {المدرس}',
  welcome: 'أهلاً {الاسم}،\nنورت مجموعة {المجموعة} مع {المدرس}.\nسعر الحصة {السعر} · المواعيد: {الأيام} الساعة {الوقت}.\n— {الهاتف}',
  report: 'تقرير {الاسم} — {المجموعة}\nالحضور: {الحضور} · الغياب: {الغياب}\nالمتبقي: {المتبقي}\n— {المدرس}'
};
function varsFor(sid, extra) {
  const s = student(sid) || {};
  const g = group(s.groupId) || {};
  const c = center(g.centerId) || {};
  const bal = sid ? balance(sid) : 0;
  const st = sid ? attendanceStats(sid) : { present: 0, absent: 0 };
  const days = (g.days || []).map(d => DAYS_S[d]).join(' و');
  const v = {
    '{الاسم}': s.name || '', '{الولي}': s.guardian || 'ولي الأمر',
    '{المجموعة}': g.name || '', '{المركز}': c.name || '', '{التاريخ}': fmtDateS(extra && extra.date || today()),
    '{المبلغ}': money(extra && extra.amount != null ? extra.amount : 0),
    '{المتبقي}': money(Math.max(0, bal)),
    '{المتبقي_نص}': bal > 0.5 ? 'المتبقي: ' + money(bal) : 'الحساب مسدد بالكامل ✓',
    '{السعر}': money(priceFor(s)), '{الحضور}': st.present, '{الغياب}': st.absent,
    '{الأيام}': days, '{الوقت}': g.time || '', '{المدرس}': DB.settings.teacher, '{الهاتف}': DB.settings.phone
  };
  return v;
}
function fillTpl(tpl, sid, extra) {
  let out = tpl || '';
  const v = varsFor(sid, extra);
  Object.keys(v).forEach(k => { out = out.split(k).join(v[k]); });
  return out;
}
function msgFor(sid, kind, extra) { return fillTpl(tplOf(kind), sid, extra); }

function vMsgs(q) {
  const kind = q.k || UI.msgTpl;
  UI.msgTpl = kind;
  const kinds = [['absent', 'غياب'], ['debt', 'تذكير بالدفع'], ['receipt', 'إيصال'], ['welcome', 'ترحيب'], ['report', 'تقرير طالب']];
  const tpl = tplOf(kind);
  const sample = DB.students[0] ? DB.students[0].id : null;
  const preview = fillTpl(tpl, sample, { amount: 100 });
  const queue = UI.queue;

  return `<div class="page-h" style="display:flex;gap:8px;align-items:center">
      <button class="btn sm ghost" data-act="back" style="min-width:40px">${svg('back')}</button>
      <div><h1 style="font-size:1.1rem">رسايل واتساب</h1><p>تفتح رسالة جاهزة في واتساب وتراجعها قبل الإرسال</p></div>
    </div>
  <div class="sec"><div class="chips">${kinds.map(([k, l]) => `<a class="chip ${kind === k ? 'on' : ''}" href="#/msgs?k=${k}">${l}</a>`).join('')}</div></div>

  ${queue ? queueCard(queue) : ''}

  <div class="sec"><div class="card">
    <div class="card-h"><h3>نص الرسالة</h3><button class="btn xs" data-act="resetTpl" data-k="${kind}">استعادة الافتراضي</button></div>
    <form data-form="tpl">
      <input type="hidden" name="k" value="${kind}">
      <textarea class="input" name="text" style="min-height:132px" rows="6">${esc(tpl)}</textarea>
      <div class="hint" style="margin-bottom:10px">المتغيرات: ${VARS.map(v => `<code style="background:var(--field);padding:1px 5px;border-radius:5px;font-size:.72rem">${v}</code>`).join(' ')}</div>
      <button class="btn wide" type="submit">${svg('check')} حفظ القالب</button>
    </form>
  </div></div>

  <div class="sec"><div class="card">
    <div class="card-h"><h3>شكل الرسالة</h3><span class="pill brand">معاينة</span></div>
    <div style="background:var(--field);border-radius:14px;padding:12px;white-space:pre-wrap;font-size:.86rem;line-height:1.9">${esc(preview || 'اكتب نص الرسالة الأول')}</div>
  </div></div>

  <div class="sec"><div class="card">
    <div class="card-h"><h3>ابعت لمين؟</h3></div>
    <div class="q-list">
      <button class="q-item" data-act="queueBuild" data-kind="debt"><span class="n">1</span><span style="flex:1;text-align:start">كل اللي عليهم متأخرات (${debtors().length})</span>${svg('chev')}</button>
      <button class="q-item" data-act="queueBuild" data-kind="debt-group"><span class="n">2</span><span style="flex:1;text-align:start">متأخرات مجموعة معينة</span>${svg('chev')}</button>
      <button class="q-item" data-act="queueBuild" data-kind="welcome-group"><span class="n">3</span><span style="flex:1;text-align:start">رسالة لمجموعة كاملة</span>${svg('chev')}</button>
      <button class="q-item" data-act="queueBuild" data-kind="absent-last"><span class="n">4</span><span style="flex:1;text-align:start">غياب آخر حصة</span>${svg('chev')}</button>
    </div>
    <p class="hint">كل رسالة بتفتح في واتساب لوحدها — إنت اللي بتدوس إرسال.</p>
  </div></div>
  ${footBrand()}`;
}

function queueCard(q) {
  const done = q.i >= q.items.length;
  return `<div class="sec"><div class="card" style="border-color:var(--brand)">
    <div class="card-h"><h3>طابور الرسايل</h3><span class="pill brand">${Math.min(q.i, q.items.length)} / ${q.items.length}</span></div>
    <div class="q-list" style="max-height:240px;overflow:auto">
      ${q.items.map((it, i) => `<div class="q-item ${i < q.i ? 'done' : ''}">
        <span class="n">${i < q.i ? '✓' : i + 1}</span>
        <span style="flex:1;min-width:0"><b>${esc(it.name)}</b><br><span class="mini muted">${esc(it.phone || 'مفيش رقم')}</span></span>
        <button class="btn xs" data-act="queueOpen" data-i="${i}">${svg('wa')}</button>
      </div>`).join('')}
    </div>
    <div class="btn-row" style="margin-top:12px">
      <button class="btn primary" data-act="queueNext">${done ? 'خلصت ✓' : `${svg('wa')} التالي (${Math.min(q.i + 1, q.items.length)})`}</button>
      <button class="btn" data-act="queueCopyAll">${svg('copy')} نسخ الكل</button>
      <button class="btn ghost" data-act="queueClear">إغلاق</button>
    </div>
  </div></div>`;
}

/* build queues */
function buildQueue(kind) {
  const items = [];
  const push = (s, k, extra) => {
    const ph = (s.phones || []).map(p => p.number).filter(Boolean)[0] || '';
    items.push({ name: s.name, phone: ph, sid: s.id, text: msgFor(s.id, k, extra) });
  };
  if (kind === 'debt') { debtors().forEach(s => push(s, 'debt')); }
  else if (kind === 'debt-group') {
    const gs = DB.groups.filter(g => g.active !== false);
    openSheet(`${sheetHead('متأخرات مجموعة')}<div class="list">
      ${gs.map(g => {
        const n = studentsOf(g.id).filter(s => balance(s.id) > 0.5).length;
        return `<button class="rowitem" style="width:100%;text-align:start" data-act="queueGroup" data-kind="debt" data-g="${g.id}">
          <div class="av">${esc(g.name.slice(0, 1))}</div><div class="rm"><div class="rn">${esc(g.name)}</div><div class="rs">${n} طالب عليهم متأخرات</div></div>${svg('chev')}</button>`;
      }).join('')}</div>`);
    return;
  }
  else if (kind === 'welcome-group') {
    const gs = DB.groups.filter(g => g.active !== false);
    openSheet(`${sheetHead('رسالة لمجموعة')}<div class="list">
      ${gs.map(g => `<button class="rowitem" style="width:100%;text-align:start" data-act="queueGroup" data-kind="welcome" data-g="${g.id}">
        <div class="av">${esc(g.name.slice(0, 1))}</div><div class="rm"><div class="rn">${esc(g.name)}</div><div class="rs">${studentsOf(g.id).length} طالب</div></div>${svg('chev')}</button>`).join('')}</div>`);
    return;
  }
  else if (kind === 'absent-last') {
    const gs = DB.groups.filter(g => g.active !== false);
    openSheet(`${sheetHead('غياب آخر حصة')}<div class="list">
      ${gs.map(g => {
        const ses = sessionsOf(g.id).find(s => s.status === 'approved');
        const n = ses ? Object.keys(ses.marks || {}).filter(sid => ses.marks[sid] === 'a').length : 0;
        return `<button class="rowitem" style="width:100%;text-align:start" data-act="queueAbsent" data-g="${g.id}" data-d="${ses ? ses.date : ''}">
          <div class="av">${esc(g.name.slice(0, 1))}</div><div class="rm"><div class="rn">${esc(g.name)}</div>
          <div class="rs">${ses ? fmtDate(ses.date) + ' · ' + n + ' غايب' : 'مفيش حصة معتمدة'}</div></div>${svg('chev')}</button>`;
      }).join('')}</div>`);
    return;
  }
  startQueue(items);
}
function startQueue(items) {
  if (!items.length) { toast('مفيش حد يتبعتله رسالة', 'bad'); closeSheet(); return; }
  UI.queue = { items, i: 0, kind: UI.msgTpl };
  closeSheet();
  go('#/msgs');
  render();
  toast(`جاهز: ${items.length} رسالة`, 'ok');
}
function absentQueueFor(gid, date) {
  const ses = sessionOf(gid, date);
  if (!ses) return startQueue([]);
  const items = studentsOf(gid).filter(s => markOf(ses, s.id) === 'a').map(s => ({
    name: s.name, sid: s.id,
    phone: (s.phones || []).map(p => p.number).filter(Boolean)[0] || '',
    text: msgFor(s.id, 'absent', { date })
  }));
  if (!items.length) { toast('مفيش غياب في الحصة دي 👌', 'ok'); return; }
  startQueue(items);
}

/* ============ reports · groups · settings · backup · boot ============ */
function vReports() {
  const cards = [
    ['att', 'chart', 'الحضور والغياب', 'نسبة حضور كل طالب في مجموعة خلال فترة'],
    ['money', 'cash', 'التحصيل', 'المحصّل يوم بيوم وحسب طريقة الدفع'],
    ['debt', 'warn', 'المتأخرون', 'كل اللي عليهم فلوس مرتّبين بالأكبر'],
    ['groups', 'list', 'ملخص المجموعات', 'طلاب وحصص ومتوقع ومحصّل لكل مجموعة'],
    ['log', 'clock', 'سجل الحركات', 'كل اعتماد حصة وتحصيل وإلغاء']
  ];
  return `<div class="page-h" style="display:flex;gap:8px;align-items:center">
      <button class="btn sm ghost" data-act="back" style="min-width:40px">${svg('back')}</button>
      <div><h1 style="font-size:1.1rem">التقارير</h1><p>كل تقرير تقدر تطبعه أو تصدّره Excel</p></div></div>
  <div class="sec"><div class="list">${cards.map(([k, ic, t, d]) => `
    <a class="rowitem" href="#/rep/${k}">
      <div class="av">${svg(ic)}</div>
      <div class="rm"><div class="rn">${t}</div><div class="rs">${d}</div></div>
      <div class="chev">${svg('chev')}</div></a>`).join('')}</div></div>
  ${footBrand()}`;
}

let LASTREP = null;
function reportData(kind, q) {
  const to = q.to || today();
  const from = q.from || addDays(to, -30);
  if (kind === 'att') {
    const gid = q.g || (DB.groups[0] || {}).id;
    const g = group(gid);
    const rows = studentsOf(gid, true).map(s => {
      const st = attendanceStats(s.id, from, to);
      return { name: s.name, present: st.present, absent: st.absent, rate: st.rate, sid: s.id };
    });
    const tp = rows.reduce((a, r) => a + r.present, 0), ta = rows.reduce((a, r) => a + r.absent, 0);
    return { title: 'الحضور والغياب — ' + (g ? g.name : ''), from, to, rows, tp, ta, gid, rate: (tp + ta) ? Math.round(tp * 100 / (tp + ta)) : 0 };
  }
  if (kind === 'money') {
    const ps = DB.payments.filter(p => !p.voided && p.date >= from && p.date <= to);
    const byDay = {};
    ps.forEach(p => byDay[p.date] = (byDay[p.date] || 0) + num(p.amount));
    const byMethod = { cash: 0, transfer: 0, wallet: 0 };
    ps.forEach(p => byMethod[p.method || 'cash'] += num(p.amount));
    const byGroup = {};
    ps.forEach(p => { const s = student(p.studentId); const gn = s ? groupName(s.groupId) : 'محذوف'; byGroup[gn] = (byGroup[gn] || 0) + num(p.amount); });
    return { title: 'تقرير التحصيل', from, to, total: ps.reduce((a, p) => a + num(p.amount), 0), count: ps.length, byDay, byMethod, byGroup };
  }
  if (kind === 'debt') {
    const rows = debtors().map(s => {
      const ch = chargesOf(s.id).filter(c => c.kind === 'charge');
      const oldest = ch.length ? ch[ch.length - 1].date : '';
      return { name: s.name, sid: s.id, group: groupName(s.groupId), amount: s.bal, oldest, age: oldest ? daysBetween(oldest, today()) : 0 };
    });
    return { title: 'كشف المتأخرين', rows, total: rows.reduce((a, r) => a + r.amount, 0) };
  }
  if (kind === 'groups') {
    const rows = DB.groups.map(g => {
      const sts = studentsOf(g.id);
      const ses = DB.sessions.filter(s => s.groupId === g.id && s.status === 'approved');
      const exp = ses.reduce((a, s) => a + Object.values(s.charges || {}).reduce((x, v) => x + num(v), 0), 0);
      const col = sts.reduce((a, s) => a + totalPaid(s.id), 0);
      return { name: g.name, center: (center(g.centerId) || {}).name || '', students: sts.length, sessions: ses.length, exp, col };
    });
    return { title: 'ملخص المجموعات', rows };
  }
  if (kind === 'log') return { title: 'سجل الحركات', rows: DB.log.slice(0, 200) };
  return { title: '', rows: [] };
}

function vReport(kind, q) {
  const d = reportData(kind, q);
  LASTREP = { kind, q, d };
  const rangeBar = (k) => `<div class="card" style="margin-bottom:12px">
    <form data-form="range" data-k="${k}">
      <div class="grid2">
        <div class="field" style="margin:0"><label>من</label><input class="input" type="date" name="from" value="${d.from || addDays(today(), -30)}"></div>
        <div class="field" style="margin:0"><label>إلى</label><input class="input" type="date" name="to" value="${d.to || today()}"></div>
      </div>
      ${k === 'att' ? `<div class="field" style="margin-top:10px"><label>المجموعة</label>
        <select class="input" name="g">${DB.groups.map(g => `<option value="${g.id}" ${d.gid === g.id ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select></div>` : ''}
      <button class="btn sm wide" type="submit" style="margin-top:10px">تحديث التقرير</button>
    </form></div>`;

  let body = '';
  if (kind === 'att') {
    body = `<div class="card"><div class="card-h"><h3>${esc(d.title)}</h3><span class="pill brand num">${d.rate}%</span></div>
      <div class="tblwrap"><table class="tbl"><thead><tr><th>الطالب</th><th class="end">حضور</th><th class="end">غياب</th><th class="end">النسبة</th></tr></thead><tbody>
      ${d.rows.map(r => `<tr><td><a href="#/st/${r.sid}">${esc(r.name)}</a></td><td class="end num" style="color:var(--ok)">${r.present}</td><td class="end num" style="color:var(--bad)">${r.absent}</td>
      <td class="end num"><span class="pill ${r.rate >= 80 ? 'ok' : r.rate >= 60 ? 'warn' : 'bad'}">${r.rate}%</span></td></tr>`).join('')}
      </tbody><tfoot><tr><th>الإجمالي</th><th class="end num">${d.tp}</th><th class="end num">${d.ta}</th><th class="end num">${d.rate}%</th></tr></tfoot></table></div></div>`;
  } else if (kind === 'money') {
    const days = Object.keys(d.byDay).sort().reverse();
    const max = Math.max(1, ...days.map(x => d.byDay[x]));
    body = `<div class="card"><div class="big-money num" style="color:var(--brand)">${money(d.total)}</div>
      <div class="tiny muted" style="margin-bottom:12px">${d.count} دفعة من ${fmtDateS(d.from)} إلى ${fmtDateS(d.to)}</div>
      <div class="bars">${days.length ? days.map(x => `<div class="bar-row"><div class="bl">${fmtDate(x).replace(/^[^ ]+ /, '')}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.round(d.byDay[x] * 100 / max)}%"></div></div><div class="bv num">${fmt(d.byDay[x])}</div></div>`).join('') : '<p class="tiny muted">مفيش تحصيل في الفترة دي.</p>'}</div>
    </div>
    <div class="card"><div class="card-h"><h3>حسب طريقة الدفع</h3></div>
      <div class="kv-row"><div class="k">نقدي</div><div class="v num">${money(d.byMethod.cash)}</div></div>
      <div class="kv-row"><div class="k">تحويل</div><div class="v num">${money(d.byMethod.transfer)}</div></div>
      <div class="kv-row"><div class="k">محفظة</div><div class="v num">${money(d.byMethod.wallet)}</div></div>
    </div>
    <div class="card"><div class="card-h"><h3>حسب المجموعة</h3></div>
      ${Object.keys(d.byGroup).length ? Object.entries(d.byGroup).map(([k, v]) => `<div class="kv-row"><div class="k">${esc(k)}</div><div class="v num">${money(v)}</div></div>`).join('') : '<p class="tiny muted">—</p>'}
    </div>`;
  } else if (kind === 'debt') {
    body = `<div class="card"><div class="card-h"><h3>إجمالي المتأخرات</h3><span class="pill bad num">${money(d.total)}</span></div>
      <div class="tblwrap"><table class="tbl"><thead><tr><th>الطالب</th><th>المجموعة</th><th class="end">المبلغ</th><th class="end">أقدم دين</th></tr></thead><tbody>
      ${d.rows.map(r => `<tr><td><a href="#/st/${r.sid}">${esc(r.name)}</a></td><td class="mini">${esc(r.group)}</td><td class="end num b">${money(r.amount)}</td>
      <td class="end num mini">${r.age ? r.age + ' يوم' : '—'}</td></tr>`).join('') || '<tr><td colspan="4" class="tiny muted">مفيش متأخرات 👌</td></tr>'}
      </tbody></table></div></div>`;
  } else if (kind === 'groups') {
    body = `<div class="card"><div class="tblwrap"><table class="tbl"><thead><tr><th>المجموعة</th><th class="end">طلاب</th><th class="end">حصص</th><th class="end">متوقع</th><th class="end">محصّل</th></tr></thead><tbody>
      ${d.rows.map(r => `<tr><td>${esc(r.name)}<div class="mini muted">${esc(r.center)}</div></td><td class="end num">${r.students}</td><td class="end num">${r.sessions}</td>
      <td class="end num">${fmt(r.exp)}</td><td class="end num b">${fmt(r.col)}</td></tr>`).join('')}</tbody></table></div></div>`;
  } else if (kind === 'log') {
    body = `<div class="card"><div class="ledger">${d.rows.map(l => `<div class="led">
      <div class="li"><span class="mini">${l.type === 'pay' ? '💵' : l.type === 'session' ? '📋' : '•'}</span></div>
      <div class="lm"><div class="lt" style="font-weight:600;font-size:.84rem">${esc(l.text)}</div><div class="ld">${fmtTime(l.ts)}</div></div></div>`).join('') || '<p class="tiny muted">مفيش حركات.</p>'}</div></div>`;
  }
  return `<div class="page-h" style="display:flex;gap:8px;align-items:center">
      <button class="btn sm ghost" data-act="back" style="min-width:40px">${svg('back')}</button>
      <div style="flex:1"><h1 style="font-size:1.08rem">${esc(d.title || 'تقرير')}</h1></div>
      <button class="btn sm" data-act="printRep">${svg('print')}</button>
      <button class="btn sm" data-act="csvRep">CSV</button>
    </div>
  ${(kind === 'att' || kind === 'money') ? rangeBar(kind) : ''}
  <div class="sec">${body}</div>${footBrand()}`;
}

/* ---------- centers & groups ---------- */
function vGroups() {
  return `<div class="page-h" style="display:flex;gap:8px;align-items:center">
      <button class="btn sm ghost" data-act="back" style="min-width:40px">${svg('back')}</button>
      <div style="flex:1"><h1 style="font-size:1.1rem">المراكز والمجموعات</h1><p>${DB.groups.length} مجموعة · ${DB.centers.length} مركز</p></div>
    </div>
  ${DB.centers.map(c => `<div class="sec"><div class="card">
    <div class="card-h"><h3>${esc(c.name)}</h3>
      <div style="display:flex;gap:6px">
        <button class="btn xs" data-act="editCenter" data-id="${c.id}">${svg('edit')}</button>
        <button class="btn xs" data-act="addGroup" data-c="${c.id}">${svg('plus')} مجموعة</button>
      </div></div>
    ${groupsOf(c.id).length ? groupsOf(c.id).map(g => `<div class="kv-row">
      <div><b>${esc(g.name)}</b><div class="mini muted">${(g.days || []).map(d => DAYS_S[d]).join('، ')}${g.time ? ' · ' + esc(g.time) : ''} · ${studentsOf(g.id).length} طالب</div></div>
      <div style="display:flex;gap:6px;align-items:center"><span class="pill brand num">${money(g.price)}</span>
      <button class="btn xs" data-act="editGroup" data-id="${g.id}">${svg('edit')}</button></div></div>`).join('')
      : '<p class="tiny muted">مفيش مجموعات في المركز ده.</p>'}
  </div></div>`).join('')}
  ${DB.groups.filter(g => !g.centerId || !center(g.centerId)).length ? `<div class="sec"><div class="card">
    <div class="card-h"><h3>بدون مركز</h3></div>
    ${DB.groups.filter(g => !g.centerId || !center(g.centerId)).map(g => `<div class="kv-row"><div><b>${esc(g.name)}</b><div class="mini muted">${studentsOf(g.id).length} طالب</div></div>
      <button class="btn xs" data-act="editGroup" data-id="${g.id}">${svg('edit')}</button></div>`).join('')}
  </div></div>` : ''}
  <div class="sec"><div class="btn-row">
    <button class="btn primary" data-act="addCenter">${svg('plus')} مركز جديد</button>
    <button class="btn" data-act="addGroup">${svg('plus')} مجموعة جديدة</button>
  </div></div>
  ${footBrand()}`;
}
function centerSheet(id) {
  const c = id ? center(id) : { name: '', note: '' };
  openSheet(`${sheetHead(id ? 'تعديل المركز' : 'مركز جديد')}
    <form data-form="center"><input type="hidden" name="id" value="${id || ''}">
      <div class="field"><label>اسم المركز / المكان</label><input class="input" name="name" required value="${esc(c.name)}" placeholder="مثال: سنتر النخبة - الدقي"></div>
      <div class="field"><label>ملاحظة</label><input class="input" name="note" value="${esc(c.note || '')}" placeholder="اختياري"></div>
      <button class="btn primary wide" type="submit">حفظ</button>
      ${id ? `<button class="btn danger wide" type="button" data-act="delCenter" data-id="${id}" style="margin-top:8px">حذف المركز</button>` : ''}
    </form>`);
}
function groupSheet(id, cid) {
  const g = id ? group(id) : { name: '', stage: '', centerId: cid || (DB.centers[0] || {}).id || '', days: [], time: '', price: num(DB.settings.defaultPrice), active: true };
  const stages = ['', 'الصف الأول الإعدادي', 'الصف الثاني الإعدادي', 'الصف الثالث الإعدادي', 'الصف الأول الثانوي', 'الصف الثاني الثانوي', 'الصف الثالث الثانوي', 'ابتدائي'];
  openSheet(`${sheetHead(id ? 'تعديل المجموعة' : 'مجموعة جديدة')}
    <form data-form="group"><input type="hidden" name="id" value="${id || ''}">
      <div class="field"><label>اسم المجموعة *</label><input class="input" name="name" required value="${esc(g.name)}" placeholder="مثال: ثالثة إعدادي — سبت وثلاثاء"></div>
      <div class="field"><label>الصف / المرحلة</label>
        <select class="input" name="stage">${stages.map(s => `<option value="${s}" ${g.stage === s ? 'selected' : ''}>${s || '— بدون —'}</option>`).join('')}</select></div>
      <div class="field"><label>المركز</label>
        <select class="input" name="centerId"><option value="">— بدون —</option>${DB.centers.map(c => `<option value="${c.id}" ${g.centerId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
      <div class="field"><label>أيام الحصة</label>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${DAYS_S.map((d, i) => `<label class="chip" style="cursor:pointer;display:inline-flex;gap:5px;align-items:center">
            <input type="checkbox" name="days" value="${i}" ${(g.days || []).includes(i) ? 'checked' : ''} style="accent-color:var(--brand)"> ${d}</label>`).join('')}
        </div></div>
      <div class="grid2">
        <div class="field"><label>ميعاد الحصة</label><input class="input" name="time" value="${esc(g.time || '')}" placeholder="5:00 م"></div>
        <div class="field"><label>سعر الحصة</label><input class="input num" name="price" inputmode="decimal" value="${fmt(g.price)}"></div>
      </div>
      <button class="btn primary wide" type="submit">حفظ المجموعة</button>
      ${id ? `<button class="btn danger wide" type="button" data-act="delGroup" data-id="${id}" style="margin-top:8px">حذف المجموعة</button>` : ''}
    </form>`);
}

/* ---------- settings ---------- */
function vSettings() {
  const s = DB.settings;
  const size = (() => { try { return Math.round(new Blob([JSON.stringify(DB)]).size / 1024); } catch (e) { return 0; } })();
  return `<div class="page-h" style="display:flex;gap:8px;align-items:center">
      <button class="btn sm ghost" data-act="back" style="min-width:40px">${svg('back')}</button>
      <div><h1 style="font-size:1.1rem">الإعدادات</h1><p>بياناتك واسمك وسعر الحصة</p></div></div>
  <form data-form="settings" class="sec">
    <div class="card">
      <div class="field"><label>اسم الأكاديمية</label><input class="input" name="brand" value="${esc(s.brand)}"></div>
      <div class="field"><label>اسم المدرس</label><input class="input" name="teacher" value="${esc(s.teacher)}"></div>
      <div class="field"><label>رقم الموبايل (يظهر في رسايل أولياء الأمور)</label><input class="input num" name="phone" inputmode="tel" value="${esc(s.phone)}"></div>
      <div class="grid2">
        <div class="field"><label>سعر الحصة الافتراضي</label><input class="input num" name="defaultPrice" inputmode="decimal" value="${fmt(s.defaultPrice)}"></div>
        <div class="field"><label>العملة</label><input class="input" name="currency" value="${esc(s.currency)}"></div>
      </div>
      <div class="field"><label>تذكير النسخ الاحتياطي (كل كام يوم)</label><input class="input num" name="backupEveryDays" inputmode="numeric" value="${num(s.backupEveryDays, 7)}"></div>
      <button class="btn primary wide" type="submit">${svg('check')} حفظ الإعدادات</button>
    </div>
  </form>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>الترم</h3><a class="more-l" href="#/terms">إدارة الترمات</a></div>
    <div class="kv-row"><div class="k">الترم الحالي</div><div class="v">${esc(s.term)}</div></div>
    <div class="kv-row"><div class="k">بداية الترم</div><div class="v num">${s.termStart ? fmtDateS(s.termStart) : 'من أول التطبيق'}</div></div>
  </div></div>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>المظهر</h3></div>
    <div class="seg brand" data-seg="theme">
      <button type="button" class="${s.theme === 'light' ? 'on' : ''}" data-v="light">فاتح</button>
      <button type="button" class="${s.theme === 'dark' ? 'on' : ''}" data-v="dark">غامق</button>
    </div>
  </div></div>
  <div class="sec">${securityCard()}</div>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>البيانات</h3><span class="pill">${size} كيلوبايت</span></div>
    <p class="tiny muted" style="margin-bottom:10px">كل البيانات محفوظة على الموبايل ده بس (${STORE_OK ? 'التخزين شغال ✓' : 'التخزين مش شغال!'}). لو مسحت بيانات المتصفح أو غيّرت الموبايل هتحتاج النسخة الاحتياطية.</p>
    <div class="btn-row">
      <a class="btn sm" href="#/backup">${svg('save')} نسخة احتياطية</a>
      <button class="btn sm danger" type="button" data-act="clearAll">${svg('trash')} مسح كل البيانات</button>
    </div>
  </div></div>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>عن التطبيق</h3></div>
    <div class="kv-row"><div class="k">النسخة</div><div class="v num">1.0</div></div>
    <div class="kv-row"><div class="k">تطبيق ويب مثبّت (مش تطبيق أندرويد)</div><div class="v mini">PWA</div></div>
    <div class="kv-row"><div class="k">يشتغل بدون إنترنت</div><div class="v">✓</div></div>
    <a class="btn sm wide" href="#/help" style="margin-top:10px">طريقة التثبيت والاستخدام</a>
  </div></div>${footBrand()}`;
}

/* ---------- backup ---------- */
function vBackup() {
  const s = DB.settings;
  const size = (() => { try { return Math.round(new Blob([JSON.stringify(DB)]).size / 1024); } catch (e) { return 0; } })();
  const sn = snaps();
  const due = !s.lastBackup || daysBetween(String(s.lastBackup).slice(0, 10), today()) >= num(s.backupEveryDays, 7);
  return `<div class="page-h" style="display:flex;gap:8px;align-items:center">
      <button class="btn sm ghost" data-act="back" style="min-width:40px">${svg('back')}</button>
      <div><h1 style="font-size:1.1rem">النسخ الاحتياطي</h1><p>حافظ على بياناتك لو الموبايل اتغير</p></div></div>
  ${due ? `<div class="sec"><div class="callout"><span>${svg('warn')}</span><div>آخر نسخة: ${s.lastBackup ? fmtDateS(String(s.lastBackup).slice(0, 10)) : 'مفيش'}. خد نسخة دلوقتي.</div></div></div>` : ''}
  <div class="sec"><div class="card">
    <div class="card-h"><h3>تصدير نسخة</h3><span class="pill brand num">${size} ك.ب</span></div>
    <p class="tiny muted" style="margin-bottom:10px">${activeStudents().length} طالب · ${DB.sessions.filter(x => x.status === 'approved').length} حصة · ${DB.payments.length} دفعة</p>
    ${PIN_ON ? `<div class="callout ok" style="margin-bottom:10px"><span>${svg('lock')}</span><div>النسخة بتتحفظ <b>مشفرة</b> برقمك السري.</div></div>`
      : `<div class="callout" style="margin-bottom:10px"><span>${svg('warn')}</span><div>مفيش رقم سري على التطبيق — النسخة هتتحفظ غير مشفرة.</div></div>`}
    <div class="btn-row">
      <button class="btn primary" data-act="exportJSON">${svg('save')} حفظ ملف النسخة</button>
      <button class="btn" data-act="copyJSON">${svg('copy')} نسخ كنص</button>
    </div>
    <p class="hint">الملف بيتبعت لنفسك على واتساب (رسالة لنفسك) أو تحفظه في Drive. محدش تاني بيشوفه.</p>
  </div></div>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>استعادة نسخة</h3></div>
    <p class="tiny muted" style="margin-bottom:10px">هنفحص الملف الأول ونعرضلك اللي فيه قبل ما نستبدل بياناتك.</p>
    <div class="btn-row">
      <button class="btn" data-act="pickImport">${svg('up')} اختار ملف</button>
      <button class="btn" data-act="pasteImport">لصق نص</button>
    </div>
    <input type="file" id="importFile" accept=".json,application/json,text/plain" style="display:none">
  </div></div>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>نسخ تلقائية على الجهاز</h3><span class="tiny muted">آخر 5 أيام</span></div>
    ${sn.length ? `<div class="list">${sn.map((x, i) => `<div class="rowitem" style="padding:10px 0">
      <div class="av">${svg('db')}</div>
      <div class="rm"><div class="rn">${fmtDateS(x.date)}</div><div class="rs">${Math.round(x.data.length / 1024)} ك.ب</div></div>
      <div class="re"><button class="btn xs" data-act="restoreSnap" data-i="${i}">استعادة</button></div></div>`).join('')}</div>`
      : '<p class="tiny muted">لسه مفيش نسخ تلقائية.</p>'}
  </div></div>${footBrand()}`;
}
function exportJSON() {
  if (PIN_ON && KEYCRY) { exportEncrypted(); return; }
  openConfirm('نسخة غير مشفرة', 'مفيش رقم سري على التطبيق، فالملف هيتحفظ كنص عادي وأي حد يفتحه يشوف بيانات الطلاب. تحب تشغّل القفل الأول؟', 'حفظ عادي', () => {
    const data = JSON.stringify({ app: 'NextLevelAcademy', v: 1, exportedAt: new Date().toISOString(), db: DB }, null, 1);
    download(`next-level-backup-${today()}.json`, data);
    DB.settings.lastBackup = new Date().toISOString();
    saveDB(true); render();
    toast('تم حفظ ملف النسخة (غير مشفرة)', 'ok');
  });
}
function importPreview(obj, srcLabel) {
  if (obj && obj.enc) { askImportPin(obj, srcLabel); return; }
  const db = obj.db || obj;
  if (!db || !db.settings || !Array.isArray(db.students)) return toast('الملف مش نسخة صالحة من التطبيق', 'bad');
  const counts = { st: db.students.length, ses: (db.sessions || []).length, pay: (db.payments || []).length };
  openSheet(`${sheetHead('فحص النسخة')}
    <div class="card" style="box-shadow:none;background:var(--field);margin-bottom:12px">
      <div class="kv-row"><div class="k">المصدر</div><div class="v mini">${esc(srcLabel)}</div></div>
      <div class="kv-row"><div class="k">الطلاب</div><div class="v num">${counts.st}</div></div>
      <div class="kv-row"><div class="k">الحصص</div><div class="v num">${counts.ses}</div></div>
      <div class="kv-row"><div class="k">الدفعات</div><div class="v num">${counts.pay}</div></div>
      <div class="kv-row"><div class="k">تاريخ النسخة</div><div class="v mini">${esc(String(obj.exportedAt || 'غير معروف').slice(0, 10))}</div></div>
    </div>
    <div class="callout" style="margin-bottom:12px"><span>${svg('warn')}</span><div>الاستعادة هتستبدل البيانات الحالية كلها. خد نسخة من الحالية الأول لو محتاجها.</div></div>
    <button class="btn primary wide" data-act="doImport" data-idx="${window.__pendingImport = 1}">استبدال البيانات بالنسخة دي</button>`);
  window.__pendingDB = db;
}
function doImport() {
  if (!window.__pendingDB) return;
  snapshotForUndo('استعادة نسخة');
  DB = Object.assign(blankDB(), window.__pendingDB);
  DB.settings = Object.assign(blankDB().settings, window.__pendingDB.settings || {});
  window.__pendingDB = null;
  logIt('import', 'استعادة نسخة احتياطية');
  saveDB(); closeSheet(); render(); toast('تم استعادة النسخة', 'ok');
}

/* ---------- terms ---------- */
function vTerms() {
  const t = termTotals();
  return `<div class="page-h" style="display:flex;gap:8px;align-items:center">
      <button class="btn sm ghost" data-act="back" style="min-width:40px">${svg('back')}</button>
      <div><h1 style="font-size:1.1rem">الترمات</h1><p>أرشيف كل ترم وأرقامه</p></div></div>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>${esc(DB.settings.term)}</h3><span class="pill brand">الحالي</span></div>
    <div class="kv-row"><div class="k">مستحق</div><div class="v num">${money(t.charges)}</div></div>
    <div class="kv-row"><div class="k">محصّل</div><div class="v num">${money(t.paid)}</div></div>
    <div class="kv-row"><div class="k">نسبة التحصيل</div><div class="v num">${t.rate}%</div></div>
    <div class="kv-row"><div class="k">متأخرات دلوقتي</div><div class="v num" style="color:var(--bad)">${money(totalDebt())}</div></div>
    <button class="btn wide" data-act="closeTerm" style="margin-top:10px">${svg('lock')} قفل الترم وبدء ترم جديد</button>
    <p class="hint">القفل بيحفظ أرقام الترم في الأرشيف. الأرصدة والمتأخرات بتفضل على الطالب وتتنقل معاه.</p>
  </div></div>
  ${DB.terms.length ? `<div class="sec"><div class="sec-h"><h2>ترمات سابقة</h2></div>
    ${DB.terms.map(x => `<div class="card"><div class="card-h"><h3>${esc(x.name)}</h3><span class="tiny muted">${fmtDateS(String(x.closedAt).slice(0, 10))}</span></div>
      <div class="kv-row"><div class="k">مستحق / محصّل</div><div class="v num">${money(x.totals.charges)} / ${money(x.totals.paid)}</div></div>
      <div class="kv-row"><div class="k">متأخرات وقت القفل</div><div class="v num">${money(x.debt)}</div></div>
      <div class="kv-row"><div class="k">حصص معتمدة</div><div class="v num">${x.sessions}</div></div>
    </div>`).join('')}</div>` : ''}${footBrand()}`;
}
function closeTermSheet() {
  const t = termTotals();
  openSheet(`${sheetHead('قفل الترم')}
    <div class="card" style="box-shadow:none;background:var(--field);margin-bottom:12px">
      <div class="kv-row"><div class="k">الترم</div><div class="v">${esc(DB.settings.term)}</div></div>
      <div class="kv-row"><div class="k">مستحق / محصّل</div><div class="v num">${money(t.charges)} / ${money(t.paid)}</div></div>
      <div class="kv-row"><div class="k">متأخرات هتتنقل</div><div class="v num">${money(totalDebt())}</div></div>
    </div>
    <form data-form="closeTerm">
      <div class="field"><label>اسم الترم الجديد</label><input class="input" name="name" value="${esc(nextTermName())}" required></div>
      <button class="btn primary wide" type="submit">قفل وبدء الترم الجديد</button>
    </form>`);
}
function nextTermName() {
  const cur = DB.settings.term || 'الترم الأول';
  if (/الأول|الاول/.test(cur)) return 'الترم الثاني';
  if (/الثاني/.test(cur)) return 'الترم الأول';
  return cur + ' (جديد)';
}

/* ---------- log / help / more ---------- */
function vLog() { return vReport('log', {}); }
function vHelp() {
  return `<div class="page-h" style="display:flex;gap:8px;align-items:center">
      <button class="btn sm ghost" data-act="back" style="min-width:40px">${svg('back')}</button>
      <div><h1 style="font-size:1.1rem">طريقة التثبيت والاستخدام</h1></div></div>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>ثبّت التطبيق على الشاشة الرئيسية</h3></div>
    <ol style="padding-inline-start:20px;font-size:.88rem;line-height:2">
      <li>افتح التطبيق في <b>كروم</b> (لو فتحته من ملف، اختار «فتح باستخدام Chrome»).</li>
      <li>دوس على النقط الثلاثة فوق ⋮.</li>
      <li>اختار <b>«إضافة إلى الشاشة الرئيسية»</b> أو «تثبيت التطبيق».</li>
      <li>هتلاقي أيقونة الأكاديمية على شاشتك زي أي تطبيق.</li>
    </ol>
    <div class="callout info" style="margin-top:10px"><span>${svg('info')}</span><div>مهم: افتح الملف في <b>كروم</b> نفسه، ومش من معاينة واتساب. وافتح التطبيق دائمًا من نفس المكان علشان بياناتك تفضل موجودة.</div></div>
  </div></div>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>أسرع طريقة تسجيل حضور</h3></div>
    <ol style="padding-inline-start:20px;font-size:.88rem;line-height:2">
      <li>من الرئيسية دوس على المجموعة.</li>
      <li>كل الطلاب «حاضر» افتراضيًا — دوس بس على اللي غايب.</li>
      <li>لو حد دفع، دوس «دفع» جنبه — الدفعة تتسجل والإيصال جاهز.</li>
      <li>دوس <b>اعتماد الحصة</b> — كده الحسابات اتسجلت.</li>
      <li>من نفس الشاشة: <b>إشعار الغياب</b> يفتحلك رسايل واتساب لأولياء أمور الغايبين.</li>
    </ol>
  </div></div>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>البيانات والنسخ الاحتياطي</h3></div>
    <p style="font-size:.88rem;line-height:1.9">البيانات كلها على الموبايل ده بس. مفيش سيرفر ولا حساب، ومحدش بيشوفها غيرك.
    خد نسخة احتياطية كل أسبوع من صفحة «النسخ الاحتياطي» وابعت الملف لنفسك على واتساب.
    الرسايل بتفتح في واتساب كمسودة — إنت اللي بتراجعها وتدوس إرسال.</p>
  </div></div>
  <div class="sec"><div class="card">
    <div class="card-h"><h3>الحماية والقفل</h3>${PIN_ON ? '<span class="pill ok">مفعّل</span>' : '<span class="pill warn">غير مفعّل</span>'}</div>
    <ul style="font-size:.85rem;line-height:1.95;padding-inline-start:18px">
      <li>لو شغّلت الرقم السري، بياناتك بتتخزن <b>مشفرة</b> على الموبايل (AES-256)، ومفتاحها بيتولد من رقمك.</li>
      <li>التطبيق بيقفل لوحده بعد فترة من غير استخدام، أو أول ما ترجع له بعد غياب.</li>
      <li>مفيش أي بيانات بتطلع من الموبايل: مفيش سيرفر، مفيش حساب، مفيش تحليلات.</li>
      <li><b>لو نسيت الرقم</b>: مفيش استرجاع — النسخة الاحتياطية كمان بتتفتح بالرقم. اكتبه في مكان آمن.</li>
      <li>القفل بيحمي لو حد خد الموبايل. لكن لو حد شافك بتكتب الرقم، أو الموبايل مفتوح والتطبيق مفتوح، مفيش حماية مطلقة.</li>
    </ul>
  </div></div>${footBrand()}`;
}
function vMore() {
  const rows = [
    ['#/groups', 'users', 'المراكز والمجموعات', DB.groups.length + ' مجموعة'],
    ['#/reports', 'chart', 'التقارير', 'حضور · تحصيل · متأخرين'],
    ['#/msgs', 'wa', 'رسايل واتساب', 'قوالب جاهزة لأولياء الأمور'],
    ['#/terms', 'calendar', 'الترمات', DB.settings.term],
    ['#/backup', 'save', 'النسخ الاحتياطي', DB.settings.lastBackup ? 'آخر نسخة ' + fmtDateS(String(DB.settings.lastBackup).slice(0, 10)) : 'محتاج نسخة'],
    ['#/log', 'clock', 'سجل الحركات', DB.log.length + ' حركة'],
    ['#/settings', 'gear', 'الإعدادات', 'الاسم · السعر · المظهر'],
    ['#/help', 'info', 'طريقة التثبيت', 'شرح سريع']
  ];
  return `<div class="page-h"><h1>المزيد</h1><p>${esc(DB.settings.brand)} · ${esc(DB.settings.teacher)}</p></div>
  <div class="sec"><div class="card pad0"><div class="list">
    ${rows.map(([h, ic, t, d]) => `<a class="rowitem" href="${h}"><div class="av">${svg(ic)}</div>
      <div class="rm"><div class="rn">${t}</div><div class="rs">${esc(d)}</div></div><div class="chev">${svg('chev')}</div></a>`).join('')}
  </div></div></div>
  <div class="sec"><div class="card"><div class="card-h"><h3>أرقام سريعة</h3></div>
    <div class="kv-row"><div class="k">الطلاب النشطين</div><div class="v num">${activeStudents().length}</div></div>
    <div class="kv-row"><div class="k">إجمالي المتأخرات</div><div class="v num">${money(totalDebt())}</div></div>
    <div class="kv-row"><div class="k">أرصدة مقدمة للطلاب</div><div class="v num">${money(totalCredit())}</div></div>
  </div></div>${footBrand()}`;
}

/* ---------- files ---------- */
function download(name, text, mime) {
  try {
    const blob = new Blob([text], { type: mime || 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  } catch (e) { toast('المتصفح مش سامح بالتحميل — استخدم «نسخ كنص»', 'bad'); }
}
function copyText(t) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(() => toast('تم النسخ', 'ok'), () => fallbackCopy(t)); return; }
  } catch (e) { }
  fallbackCopy(t);
}
function fallbackCopy(t) {
  const ta = document.createElement('textarea');
  ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); toast('تم النسخ', 'ok'); } catch (e) { toast('مش قادر أنسخ — علّم وانسخ يدوي', 'bad'); }
  ta.remove();
}
function csvDownload(name, rows) {
  const body = rows.map(r => r.map(c => {
    const v = c == null ? '' : String(c);
    return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  }).join(',')).join('\r\n');
  download(name, '\uFEFF' + body, 'text/csv;charset=utf-8');
}
function printHTML(title, inner) {
  const pa = $('#printarea');
  pa.innerHTML = `<div class="print-head"><div style="display:flex;justify-content:space-between;align-items:flex-end">
      <div><b style="font-size:15pt">${esc(DB.settings.brand)}</b><div>${esc(DB.settings.teacher)} · ${esc(DB.settings.phone)}</div></div>
      <div style="text-align:end"><b>${esc(title)}</b><div>${fmtDateS(today())}</div></div></div></div>${inner}`;
  document.body.classList.add('printing');
  setTimeout(() => { window.print(); setTimeout(() => document.body.classList.remove('printing'), 500); }, 80);
}

/* ============ events · statements · demo · boot ============ */
function statementRows(sid) {
  const s = student(sid);
  const rows = [['التاريخ', 'البيان', 'عليه', 'دفع', 'الرصيد']];
  const items = ledgerOf(sid).slice().reverse();
  let run = 0;
  items.forEach(l => {
    if (l.type === 'charge') { run += l.amount; rows.push([l.date, l.label, l.amount, '', run]); }
    else { if (l.p && l.p.voided) { rows.push([l.date, 'دفعة ملغاة #' + l.p.no, '', 0, run]); } else { run -= l.amount; rows.push([l.date, l.label, '', l.amount, run]); } }
  });
  rows.push(['', 'الرصيد النهائي', '', '', run]);
  return { s, rows, run };
}
function statementHTML(sid) {
  const { s, rows } = statementRows(sid);
  const body = rows.slice(1).map(r => `<tr>${r.map((c, i) => `<td class="${i > 1 ? 'end num' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('');
  return `<h3 style="margin:8px 0">كشف حساب: ${esc(s.name)} — ${esc(groupName(s.groupId))}</h3>
  <table class="tbl"><thead><tr>${rows[0].map((h, i) => `<th class="${i > 1 ? 'end' : ''}">${esc(h)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>`;
}
function reportToHTML(kind, d) {
  if (kind === 'att') return `<h3>${esc(d.title)}</h3><p class="mini">${fmtDateS(d.from)} — ${fmtDateS(d.to)}</p>
    <table class="tbl"><thead><tr><th>الطالب</th><th class="end">حضور</th><th class="end">غياب</th><th class="end">النسبة</th></tr></thead><tbody>
    ${d.rows.map(r => `<tr><td>${esc(r.name)}</td><td class="end num">${r.present}</td><td class="end num">${r.absent}</td><td class="end num">${r.rate}%</td></tr>`).join('')}
    </tbody><tfoot><tr><th>الإجمالي</th><th class="end num">${d.tp}</th><th class="end num">${d.ta}</th><th class="end num">${d.rate}%</th></tr></tfoot></table>`;
  if (kind === 'money') return `<h3>تقرير التحصيل</h3><p class="mini">${fmtDateS(d.from)} — ${fmtDateS(d.to)}</p>
    <table class="tbl"><tbody><tr><td>الإجمالي</td><td class="end num"><b>${money(d.total)}</b></td></tr>
    <tr><td>عدد الدفعات</td><td class="end num">${d.count}</td></tr>
    <tr><td>نقدي</td><td class="end num">${money(d.byMethod.cash)}</td></tr>
    <tr><td>تحويل</td><td class="end num">${money(d.byMethod.transfer)}</td></tr>
    <tr><td>محفظة</td><td class="end num">${money(d.byMethod.wallet)}</td></tr></tbody></table>`;
  if (kind === 'debt') return `<h3>كشف المتأخرين</h3><table class="tbl"><thead><tr><th>الطالب</th><th>المجموعة</th><th class="end">المبلغ</th><th class="end">أيام</th></tr></thead><tbody>
    ${d.rows.map(r => `<tr><td>${esc(r.name)}</td><td>${esc(r.group)}</td><td class="end num">${money(r.amount)}</td><td class="end num">${r.age}</td></tr>`).join('')}
    </tbody><tfoot><tr><th colspan="2">الإجمالي</th><th class="end num">${money(d.total)}</th><th></th></tr></tfoot></table>`;
  if (kind === 'groups') return `<h3>ملخص المجموعات</h3><table class="tbl"><thead><tr><th>المجموعة</th><th class="end">طلاب</th><th class="end">حصص</th><th class="end">متوقع</th><th class="end">محصّل</th></tr></thead><tbody>
    ${d.rows.map(r => `<tr><td>${esc(r.name)}</td><td class="end num">${r.students}</td><td class="end num">${r.sessions}</td><td class="end num">${fmt(r.exp)}</td><td class="end num">${fmt(r.col)}</td></tr>`).join('')}</tbody></table>`;
  return '';
}

/* ---------- click dispatch ---------- */
document.addEventListener('click', function (e) {
  const seg = e.target.closest('[data-seg] button[data-v]');
  if (seg) {
    const wrap = seg.closest('[data-seg]');
    $$('button', wrap).forEach(b => b.classList.toggle('on', b === seg));
    const name = wrap.dataset.seg, v = seg.dataset.v;
    const hid = document.getElementById(name) || document.querySelector(`input[name="${name}"]`);
    if (hid) hid.value = v;
    if (name === 'theme') { DB.settings.theme = v; applyTheme(); saveDB(true); render(); }
    return;
  }
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const d = el.dataset, act = d.act;
  try {
    switch (act) {
      case 'closeSheet': closeSheet(); break;
      case 'pinEnable': pinSheet('enable'); break;
      case 'pinChange': pinSheet('change'); break;
      case 'pinDisable': pinSheet('disable'); break;
      case 'lockNow': lockApp(); break;
      case 'forgotPin': openSheet(`${sheetHead('نسيت الرقم السري')}
        <p style="font-size:.88rem;line-height:1.95">بياناتك على الموبايل متشفرة برقمك، ومفيش مفتاح احتياطي. لو الرقم ضاع:
        <br>1) جرّب النسخة الاحتياطية اللي عملتها — بس هي كمان بتتفتح بنفس الرقم.
        <br>2) لو مفيش حل، تقدر تمسح البيانات المشفرة وتبدأ من جديد.</p>
        <div class="btn-row" style="margin-top:12px"><button class="btn danger" data-act="wipeLocked">مسح البيانات والبدء من جديد</button>
        <button class="btn ghost" data-act="closeSheet">إلغاء</button></div>`); break;
      case 'wipeLocked': openConfirm('مسح كل البيانات', 'هيتم مسح البيانات المشفرة نهائيًا من الموبايل. مفيش رجوع.', 'امسح', () => {
        try { localStorage.removeItem(KEY); localStorage.removeItem(SNAPKEY); } catch (e) {}
        DB = blankDB(); PIN_ON = false; KEYCRY = null; SALT = null; LOCKED = false; ENVELOPE = null;
        go('#/'); render(); toast('تم المسح', 'ok');
      }, true); break;
      case 'startDemo': DEMO = true; seedDemo(); render(); toast('وضع التجربة — البيانات مش بتتحفظ', 'ok'); break;
      case 'confirmOk': { const fn = window.__confirmOk; window.__confirmOk = null; closeSheet(); fn && fn(); break; }
      case 'back': if (history.length > 1) history.back(); else go('#/'); break;
      case 'toggleTheme': DB.settings.theme = DB.settings.theme === 'dark' ? 'light' : 'dark'; applyTheme(); saveDB(true); render(); break;
      case 'openStudent': go('#/st/' + d.id); break;
      case 'toggleMark': {
        const cur = markOf(sessionOf(d.g, d.d), d.sid);
        const next = cur === 'p' ? 'a' : cur === 'a' ? 'e' : 'p';
        setMark(d.g, d.d, d.sid, next); render(); break;
      }
      case 'allPresent': case 'allAbsent': {
        const s = ensureSession(d.g, d.d);
        if (s.status === 'approved') s.status = 'draft';
        studentsOf(d.g).forEach(st => s.marks[st.id] = act === 'allPresent' ? 'p' : 'a');
        saveDB(true); render(); break;
      }
      case 'approve': {
        snapshotForUndo('اعتماد الحصة');
        const total = approveSession(d.g, d.d);
        render();
        toast('تم اعتماد الحصة · ' + money(total), 'ok', 'تراجع', undoLast);
        break;
      }
      case 'unapprove': {
        const s = sessionOf(d.g, d.d);
        openConfirm('تعديل حصة معتمدة', 'لو عدّلت الحضور، الحسابات هتتحدث بعد الاعتماد تاني. الدفعات المسجلة مش هتتأثر.', 'تمام، عدّل', () => {
          if (s) { s.status = 'draft'; saveDB(true); render(); }
        });
        break;
      }
      case 'quickPay': quickPay(d.sid, d.g, d.d, d.amt); break;
      case 'absenceQueue': absentQueueFor(d.g, d.d); break;
      case 'waSend': openWA(d.phone, d.text || ''); break;
      case 'copy': copyText(d.text || ''); break;
      case 'paySheet': paySheet(d.id); break;
      case 'payPick': payPickSheet(); break;
      case 'msgOne': {
        const s = student(d.id);
        const ph = (s.phones || []).map(p => p.number).filter(Boolean)[0] || '';
        openWA(ph, msgFor(d.id, 'debt'));
        break;
      }
      case 'editStudent': go('#/st/' + d.id + '/edit'); break;
      case 'archive': {
        const s = student(d.id);
        openConfirm('أرشفة الطالب', `هيختفي ${esc(s.name)} من الحضور والقوايم، وبياناته وحسابه بيفضلوا محفوظين.`, 'أرشفة', () => {
          s.active = false; logIt('student', 'أرشفة ' + s.name); saveDB(); render(); toast('تمت الأرشفة', 'ok');
        });
        break;
      }
      case 'unarchive': { const s = student(d.id); s.active = true; logIt('student', 'استعادة ' + s.name); saveDB(); render(); toast('تمت الاستعادة', 'ok'); break; }
      case 'delStudent': {
        const s = student(d.id);
        openConfirm('حذف نهائي', `هيتم حذف ${esc(s.name)} وكل حصصه ودفعاته نهائيًا. الإجراء مش بيرجع — الأرشفة أأمن.`, 'حذف نهائي', () => {
          DB.students = DB.students.filter(x => x.id !== d.id);
          DB.payments = DB.payments.filter(p => p.studentId !== d.id);
          DB.sessions.forEach(se => { delete se.marks[d.id]; delete se.charges[d.id]; });
          logIt('student', 'حذف نهائي ' + s.name);
          saveDB(); go('#/students'); render(); toast('تم الحذف', 'ok');
        }, true);
        break;
      }
      case 'voidPay': {
        const p = DB.payments.find(x => x.id === d.id);
        openConfirm('إلغاء الدفعة', `الدفعة #${p.no} بمبلغ ${money(p.amount)} هتتلغي والمبلغ هيرجع على حساب الطالب.`, 'إلغاء الدفعة', () => {
          p.voided = true; p.voidReason = 'إلغاء يدوي';
          logIt('pay', 'إلغاء دفعة #' + p.no + ' — ' + money(p.amount));
          saveDB(); render(); toast('تم إلغاء الدفعة', 'ok');
        }, true);
        break;
      }
      case 'printStatement': printHTML('كشف حساب', statementHTML(d.id)); break;
      case 'csvStatement': { const r = statementRows(d.id); csvDownload(`statement-${(r.s.name || 'student')}.csv`, r.rows); break; }
      case 'printRep': if (LASTREP) printHTML(LASTREP.d.title || 'تقرير', reportToHTML(LASTREP.kind, LASTREP.d)); break;
      case 'csvRep': {
        if (!LASTREP) break;
        const k = LASTREP.kind, dd = LASTREP.d;
        let rows = [];
        if (k === 'att') { rows = [['الطالب', 'حضور', 'غياب', 'النسبة']].concat(dd.rows.map(r => [r.name, r.present, r.absent, r.rate + '%'])); }
        else if (k === 'money') { rows = [['البند', 'القيمة'], ['الإجمالي', dd.total], ['عدد الدفعات', dd.count], ['نقدي', dd.byMethod.cash], ['تحويل', dd.byMethod.transfer], ['محفظة', dd.byMethod.wallet]]; }
        else if (k === 'debt') { rows = [['الطالب', 'المجموعة', 'المبلغ', 'أيام']].concat(dd.rows.map(r => [r.name, r.group, r.amount, r.age])); }
        else if (k === 'groups') { rows = [['المجموعة', 'طلاب', 'حصص', 'متوقع', 'محصّل']].concat(dd.rows.map(r => [r.name, r.students, r.sessions, r.exp, r.col])); }
        else { rows = [['الحركة', 'الوقت']].concat((dd.rows || []).map(r => [r.text, new Date(r.ts).toISOString()])); }
        csvDownload(`report-${k}-${today()}.csv`, rows);
        break;
      }
      case 'addCenter': centerSheet(null); break;
      case 'editCenter': centerSheet(d.id); break;
      case 'delCenter': {
        openConfirm('حذف المركز', 'المجموعات هتفضل موجودة بس من غير مركز.', 'حذف', () => {
          DB.centers = DB.centers.filter(c => c.id !== d.id);
          DB.groups.forEach(g => { if (g.centerId === d.id) g.centerId = ''; });
          saveDB(); closeSheet(); render();
        }, true); break;
      }
      case 'addGroup': groupSheet(null, d.c); break;
      case 'editGroup': groupSheet(d.id); break;
      case 'delGroup': {
        openConfirm('حذف المجموعة', 'الطلاب هيفضلوا موجودين بس من غير مجموعة، وحصصهم القديمة بتفضل في الحسابات.', 'حذف', () => {
          DB.groups = DB.groups.filter(g => g.id !== d.id);
          DB.students.forEach(s => { if (s.groupId === d.id) s.groupId = ''; });
          saveDB(); closeSheet(); render();
        }, true); break;
      }
      case 'clearAll': {
        openConfirm('مسح كل البيانات', 'هيتم مسح كل الطلاب والحصص والدفعات نهائيًا من الجهاز. متأكد؟', 'مسح الكل', () => {
          openConfirm('تأكيد أخير', 'ده آخر تأكيد. مفيش رجوع بعد كده إلا من نسخة احتياطية.', 'امسح خلاص', () => {
            DB = blankDB(); saveDB(); go('#/'); render(); toast('تم مسح البيانات', 'ok');
          }, true);
        }, true); break;
      }
      case 'exportJSON': exportJSON(); break;
      case 'copyJSON': copyText(JSON.stringify({ app: 'NextLevelAcademy', v: 1, exportedAt: new Date().toISOString(), db: DB })); break;
      case 'pickImport': $('#importFile').click(); break;
      case 'pasteImport': {
        openSheet(`${sheetHead('لصق نسخة')}<form data-form="import">
          <div class="field"><label>الصق نص النسخة الاحتياطية</label><textarea class="input" name="text" style="min-height:150px" required></textarea></div>
          <button class="btn primary wide" type="submit">فحص النص</button></form>`);
        break;
      }
      case 'doImport': doImport(); break;
      case 'restoreSnap': {
        const sn = snaps()[num(d.i)];
        if (!sn) break;
        openConfirm('استعادة نسخة تلقائية', `نسخة ${fmtDateS(sn.date)} هتستبدل البيانات الحالية.`, 'استعادة', async () => {
          try {
            let db;
            if (sn.enc) { db = JSON.parse(await decryptStr(KEYCRY, sn.iv, sn.ct)); }
            else db = JSON.parse(sn.data);
            DB = normalizeDB(db); saveDB(); render(); toast('تمت الاستعادة', 'ok');
          } catch (e) { toast('النسخة تالفة', 'bad'); }
        });
        break;
      }
      case 'closeTerm': closeTermSheet(); break;
      case 'resetTpl': {
        const t = DB.settings.tpl || {}; delete t[d.k]; DB.settings.tpl = t; saveDB(); render(); toast('رجعنا القالب الأصلي', 'ok'); break;
      }
      case 'queueBuild': buildQueue(d.kind); break;
      case 'queueGroup': {
        const items = studentsOf(d.g).filter(s => d.kind === 'debt' ? balance(s.id) > 0.5 : true).map(s => ({
          name: s.name, sid: s.id,
          phone: (s.phones || []).map(p => p.number).filter(Boolean)[0] || '',
          text: msgFor(s.id, d.kind === 'debt' ? 'debt' : 'welcome')
        }));
        startQueue(items); break;
      }
      case 'queueAbsent': absentQueueFor(d.g, d.d); break;
      case 'queueOpen': {
        const it = UI.queue.items[num(d.i)];
        if (it && openWA(it.phone, it.text)) { UI.queue.i = Math.max(UI.queue.i, num(d.i) + 1); render(); }
        break;
      }
      case 'queueNext': {
        const q = UI.queue;
        if (q.i >= q.items.length) { UI.queue = null; render(); break; }
        const it = q.items[q.i];
        if (openWA(it.phone, it.text)) { q.i++; render(); }
        break;
      }
      case 'queueCopyAll': copyText(UI.queue.items.map(i => i.name + ' — ' + i.phone + '\n' + i.text).join('\n\n')); break;
      case 'queueClear': UI.queue = null; render(); break;
      default: break;
    }
  } catch (err) {
    console.error(err);
    toast('حصل خطأ: ' + err.message, 'bad');
  }
});

/* ---------- inputs ---------- */
document.addEventListener('input', function (e) {
  const t = e.target;
  if (t.dataset.live === 'search') filterStudentRows(t.value);
  if (t.dataset.live === 'pick') {
    const q = t.value.trim().toLowerCase();
    $$('#picklist .rowitem').forEach(r => { r.style.display = !q || (r.dataset.search || '').includes(q) ? '' : 'none'; });
  }
});

/* ---------- forms ---------- */
document.addEventListener('submit', function (e) {
  const f = e.target.closest('form[data-form]');
  if (!f) return;
  e.preventDefault();
  const fd = new FormData(f);
  const kind = f.dataset.form;
  try {
    if (kind === 'unlock') {
      const pin = String(fd.get('pin') || '');
      const errEl = document.getElementById('lockerr');
      tryUnlock(pin).then(ok => {
        if (ok) { initSecurity(); render(); toast('أهلاً بيك تاني', 'ok'); }
        else if (errEl) { errEl.textContent = 'الرقم غلط — جرّب تاني'; const i = document.querySelector('input[name="pin"]'); if (i) { i.value = ''; i.focus(); } }
      });
      return;
    }
    if (kind === 'pin') { handlePinForm(fd, f.dataset.mode); return; }
    if (kind === 'lock') { DB.settings.lockMinutes = num(fd.get('lockMinutes'), 5); saveDB(); render(); toast('تم الحفظ', 'ok'); return; }
    if (kind === 'importpin') {
      decryptImport(String(fd.get('pin') || '')).then(db => {
        if (!db) return toast('الرقم غلط أو النسخة تالفة', 'bad');
        const src = window.__impSrc || 'نسخة مشفرة';
        closeSheet(); importPreview({ db }, src);
      });
      return;
    }
    if (kind === 'setup') {
      const st = DB.settings;
      st.teacher = String(fd.get('teacher') || '').trim();
      st.phone = String(fd.get('phone') || '').trim();
      st.brand = String(fd.get('brand') || '').trim();
      st.defaultPrice = num(fd.get('defaultPrice'), 60);
      if (!st.teacher) return toast('اكتب اسمك الأول', 'bad');
      logIt('settings', 'ضبط بيانات المدرس');
      saveDB(); go('#/groups'); render(); toast('تمام يا ' + st.teacher, 'ok');
      setTimeout(() => {
        if (!PIN_ON) openConfirm('تحمي بياناتك؟', 'تقدر تقفل التطبيق برقم سري، وبيانات الطلاب تتخزن مشفرة على الموبايل. تحب تشغّله دلوقتي؟', 'شغّل القفل', () => pinSheet('enable'));
      }, 500);
    }
    if (kind === 'student') {
      const id = fd.get('id');
      const phones = [];
      if (String(fd.get('phone1') || '').trim()) phones.push({ label: 'ولي الأمر', number: String(fd.get('phone1')).trim() });
      if (String(fd.get('phone2') || '').trim()) phones.push({ label: 'رقم تاني', number: String(fd.get('phone2')).trim() });
      const payload = {
        name: String(fd.get('name') || '').trim(), guardian: String(fd.get('guardian') || '').trim(), groupId: fd.get('groupId') || '',
        price: fd.get('price') === '' ? '' : num(fd.get('price')), discount: num(fd.get('discount')),
        exempt: fd.get('exempt') === 'on', notes: String(fd.get('notes') || '').trim(), phones
      };
      if (!payload.name) return toast('اكتب اسم الطالب', 'bad');
      if (id) {
        const s = student(id); Object.assign(s, payload);
        logIt('student', 'تعديل بيانات ' + payload.name); saveDB(); go('#/st/' + id); render(); toast('تم الحفظ', 'ok');
      } else {
        const s = Object.assign({ id: uid('st'), active: true, createdAt: Date.now() }, payload);
        DB.students.push(s); logIt('student', 'إضافة طالب ' + s.name); saveDB();
        go('#/st/' + s.id); render(); toast('تمت إضافة ' + s.name, 'ok');
      }
    }
    if (kind === 'pay') {
      const sid = fd.get('sid');
      const amt = num(fd.get('amount'));
      if (amt <= 0) return toast('اكتب مبلغ صحيح', 'bad');
      const p = {
        id: uid('pay'), studentId: sid, amount: amt, method: fd.get('method') || 'cash',
        date: fd.get('date') || today(), note: String(fd.get('note') || ''), no: DB.seq.receipt++, ts: Date.now()
      };
      DB.payments.push(p);
      logIt('pay', 'تحصيل ' + money(amt) + ' من ' + (student(sid) || {}).name);
      saveDB(); closeSheet(); render(); toast('تم تسجيل الدفعة', 'ok', 'إيصال', () => receiptSheet(p.id));
    }
    if (kind === 'tpl') {
      DB.settings.tpl = DB.settings.tpl || {};
      DB.settings.tpl[fd.get('k')] = String(fd.get('text') || '');
      saveDB(); render(); toast('تم حفظ القالب', 'ok');
    }
    if (kind === 'center') {
      const id = fd.get('id');
      if (id) { const c = center(id); c.name = fd.get('name'); c.note = fd.get('note'); }
      else DB.centers.push({ id: uid('c'), name: String(fd.get('name') || '').trim(), note: String(fd.get('note') || '') });
      saveDB(); closeSheet(); render(); toast('تم الحفظ', 'ok');
    }
    if (kind === 'group') {
      const id = fd.get('id');
      const payload = {
        name: String(fd.get('name') || '').trim(), stage: fd.get('stage') || '', centerId: fd.get('centerId') || '',
        days: fd.getAll('days').map(Number), time: String(fd.get('time') || ''), price: num(fd.get('price')), active: true
      };
      if (!payload.name) return toast('اكتب اسم المجموعة', 'bad');
      if (id) Object.assign(group(id), payload);
      else DB.groups.push(Object.assign({ id: uid('g'), createdAt: Date.now() }, payload));
      saveDB(); closeSheet(); render(); toast('تم حفظ المجموعة', 'ok');
    }
    if (kind === 'settings') {
      const s = DB.settings;
      s.brand = String(fd.get('brand') || '').trim() || s.brand;
      s.teacher = String(fd.get('teacher') || '').trim();
      s.phone = String(fd.get('phone') || '').trim();
      s.defaultPrice = num(fd.get('defaultPrice'));
      s.currency = String(fd.get('currency') || 'ج').trim() || 'ج';
      s.backupEveryDays = num(fd.get('backupEveryDays'), 7);
      saveDB(); render(); toast('تم حفظ الإعدادات', 'ok');
    }
    if (kind === 'range') {
      const k = f.dataset.k;
      const q = 'from=' + fd.get('from') + '&to=' + fd.get('to') + (fd.get('g') ? '&g=' + fd.get('g') : '');
      go('#/rep/' + k + '?' + q); render();
    }
    if (kind === 'closeTerm') {
      const name = String(fd.get('name') || '').trim();
      const t = termTotals();
      DB.terms.unshift({
        id: uid('term'), name: DB.settings.term, closedAt: new Date().toISOString(),
        totals: t, debt: totalDebt(), students: activeStudents().length,
        sessions: DB.sessions.filter(s => s.status === 'approved').length
      });
      DB.settings.term = name || nextTermName();
      DB.settings.termStart = today();
      logIt('term', 'قفل ترم وبدء ' + DB.settings.term);
      saveDB(); closeSheet(); render(); toast('تم قفل الترم', 'ok');
    }
    if (kind === 'import') {
      let obj;
      try { obj = JSON.parse(String(fd.get('text') || '')); } catch (e) { return toast('النص مش JSON صالح', 'bad'); }
      closeSheet(); importPreview(obj, 'نص ملصوق');
    }
  } catch (err) { console.error(err); toast('حصل خطأ: ' + err.message, 'bad'); }
});

document.addEventListener('change', function (e) {
  if (e.target.id === 'importFile') {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const fr = new FileReader();
    fr.onload = () => {
      try { importPreview(JSON.parse(String(fr.result)), f.name); }
      catch (err) { toast('الملف مش نسخة صالحة', 'bad'); }
    };
    fr.readAsText(f);
    e.target.value = '';
  }
});

/* ---------- theme ---------- */
function applyTheme() {
  document.documentElement.dataset.theme = DB.settings.theme === 'dark' ? 'dark' : 'light';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', DB.settings.theme === 'dark' ? '#0F2E28' : '#0E7C66');
}

/* ---------- demo data ---------- */
function seedDemo() {
  let seed = 20261208;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  DB = blankDB();
  DB.settings.teacher = 'مستر أحمد علي';
  DB.settings.brand = 'Next Level Academy';
  DB.settings.phone = '01091195235';
  DB.settings.term = 'الترم الأول';
  DB.settings.defaultPrice = 60;
  DB.settings.lastBackup = addDays(today(), -3);
  DB.centers = [
    { id: 'c1', name: 'سنتر النخبة — الدقي', note: '' },
    { id: 'c2', name: 'أكاديمية نكست ليفيل — فيصل', note: '' }
  ];
  DB.groups = [
    { id: 'g1', centerId: 'c1', name: 'ثالثة إعدادي — سبت وثلاثاء', stage: 'الصف الثالث الإعدادي', days: [6, 2], time: '5:00 م', price: 60, active: true },
    { id: 'g2', centerId: 'c1', name: 'تانية ثانوي — ثلاثاء وخميس', stage: 'الصف الثاني الثانوي', days: [2, 4], time: '7:00 م', price: 80, active: true },
    { id: 'g3', centerId: 'c2', name: 'أولى ثانوي — جمعة', stage: 'الصف الأول الثانوي', days: [5], time: '11:00 ص', price: 70, active: true }
  ];
  const names = ['أحمد محمد سعيد', 'مريم خالد', 'يوسف إبراهيم', 'سلمى عمرو', 'عمر حسام', 'نور الدين', 'حبيبة مصطفى', 'كريم عادل',
    'ملك طارق', 'زياد سمير', 'فاطمة ياسر', 'محمود عبد الله', 'جنى وليد', 'أدهم رامي', 'رقية أشرف', 'عبد الرحمن فتحي',
    'سارة منير', 'طه حمدي', 'لمار أيمن', 'بلال شريف', 'هنا مجدي', 'أنس صابر', 'توحة عماد', 'ياسين نبيل'];
  const groupsFor = ['g1', 'g1', 'g1', 'g1', 'g1', 'g1', 'g1', 'g1', 'g1',
    'g2', 'g2', 'g2', 'g2', 'g2', 'g2', 'g2', 'g2',
    'g3', 'g3', 'g3', 'g3', 'g3', 'g3', 'g3'];
  names.forEach((n, i) => {
    const gid = groupsFor[i];
    DB.students.push({
      id: 's' + (i + 1), name: n, guardian: 'أ. ' + n.split(' ').pop(), groupId: gid, active: true, price: '', discount: 0, exempt: false,
      phones: [{ label: 'ولي الأمر', number: '010' + String(20000000 + Math.floor(rnd() * 7999999)) }],
      notes: i % 7 === 0 ? 'محتاج متابعة في الواجب' : '', createdAt: Date.now() - i * 86400000
    });
  });
  /* sessions: last 6 occurrences of each group's days */
  const t0 = today();
  DB.groups.forEach(g => {
    const dates = [];
    let d = t0;
    let guard = 0;
    while (dates.length < 6 && guard++ < 60) {
      const dow = parseYmd(d).getDay();
      if ((g.days || []).includes(dow)) dates.push(d);
      d = addDays(d, -1);
    }
    dates.reverse();
    dates.forEach((dt, idx) => {
      const isToday = dt === t0;
      const ses = { id: 'ses_' + g.id + '_' + dt, groupId: g.id, date: dt, marks: {}, charges: {}, status: 'approved', createdAt: Date.now() - 1000, price: g.price };
      studentsOf(g.id).forEach((s, j) => {
        const r = rnd();
        ses.marks[s.id] = r < 0.10 ? 'a' : r < 0.13 ? 'e' : 'p';
        if (ses.marks[s.id] === 'p') ses.charges[s.id] = g.price;
      });
      if (isToday && idx === dates.length - 1) ses.status = 'draft';
      DB.sessions.push(ses);
    });
  });
  /* payments */
  DB.students.forEach(s => {
    const ch = chargesOf(s.id).reduce((a, c) => a + c.amount, 0);
    const mode = rnd();
    const ratio = mode < 0.5 ? 1 : mode < 0.75 ? 0.75 : mode < 0.9 ? 0.5 : 0;
    if (ratio === 0) return;
    const total = Math.round(ch * ratio / 10) * 10;
    const parts = ratio === 1 ? 2 : 1;
    for (let i = 0; i < parts; i++) {
      const amt = i === parts - 1 ? total - Math.floor(total / parts) * (parts - 1) : Math.floor(total / parts);
      if (amt <= 0) continue;
      DB.payments.push({
        id: uid('pay'), studentId: s.id, amount: amt, method: rnd() < 0.8 ? 'cash' : 'transfer',
        date: addDays(t0, -(2 + Math.floor(rnd() * 18))), note: '', no: DB.seq.receipt++, ts: Date.now() - Math.floor(rnd() * 9e8)
      });
    }
  });
  logIt('session', 'اعتماد حصة ثالثة إعدادي بتاريخ ' + addDays(t0, -3) + ' — 540 ج');
  logIt('pay', 'تحصيل 120 ج من أحمد محمد سعيد');
  logIt('term', 'بدء الترم الأول');
}

/* ---------- boot ---------- */
async function boot() {
  const params = new URLSearchParams(location.search);
  DEMO = params.get('demo') === '1';
  applyTheme();
  const app = document.getElementById('app');
  app.innerHTML = appbar() + `<main class="wrap" id="view"></main>` + tabbar() +
    `<div class="toast-wrap" id="toasts"></div><div id="printarea" aria-hidden="true"></div>`;
  window.addEventListener('hashchange', render);
  if (DEMO) {
    seedDemo(); render();
    toast('نسخة تجريبية ببيانات وهمية — للتجربة بس', 'ok');
    return;
  }
  const state = await openDB();
  if (state === 'locked') { LOCKED = true; renderLock(); return; }
  initSecurity();
  render();
  if (!STORE_OK) toast('المتصفح مانع حفظ البيانات. افتح التطبيق في كروم.', 'bad');
}
window.addEventListener('error', function (e) {
  const app = document.getElementById('app');
  if (app && !document.querySelector('.jserr')) {
    const d = document.createElement('div');
    d.className = 'jserr';
    d.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#BE123C;color:#fff;padding:10px;font-size:12px;z-index:999';
    d.textContent = 'خطأ: ' + (e.message || '');
    document.body.appendChild(d);
  }
});
document.addEventListener('DOMContentLoaded', boot);

/* ============ security: PIN lock + encrypted local data ============ */
let KEYCRY = null;      // AES-GCM key while unlocked
let PIN_ON = false;     // storage is encrypted
let LOCKED = false;
let ENVELOPE = null;    // parsed stored envelope
let SALT = null;        // Uint8Array salt of the current key
let saveChain = Promise.resolve();
let hiddenAt = 0;
let lastAct = Date.now();
const TE = new TextEncoder();
const TD = new TextDecoder();

function b64(buf) {
  const u = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
  return btoa(s);
}
function unb64(s) {
  const bin = atob(String(s || ''));
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}
function rnd(n) { return crypto.getRandomValues(new Uint8Array(n)); }
const ITER = 200000;
async function deriveKey(pin, saltU8) {
  const base = await crypto.subtle.importKey('raw', TE.encode(String(pin)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: saltU8, iterations: ITER, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function encryptStr(key, text) {
  const iv = rnd(12);
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, TE.encode(text));
  return { iv: b64(iv), ct: b64(ct) };
}
async function decryptStr(key, ivB64, ctB64) {
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(ivB64) }, key, unb64(ctB64));
  return TD.decode(pt);
}
function normalizeDB(d) {
  const b = blankDB();
  const out = Object.assign(b, d || {});
  out.settings = Object.assign(b.settings, (d && d.settings) || {});
  out.centers = out.centers || []; out.groups = out.groups || []; out.students = out.students || [];
  out.sessions = out.sessions || []; out.payments = out.payments || []; out.terms = out.terms || [];
  out.log = out.log || []; out.seq = out.seq || { receipt: 1 }; out.opening = out.opening || {};
  return out;
}

/* ---------- store ---------- */
async function writeStore(silent) {
  try {
    if (PIN_ON && KEYCRY && SALT) {
      const body = await encryptStr(KEYCRY, JSON.stringify(DB));
      localStorage.setItem(KEY, JSON.stringify({ v: 2, enc: true, salt: b64(SALT), iv: body.iv, ct: body.ct, ts: Date.now() }));
    } else {
      localStorage.setItem(KEY, JSON.stringify({ v: 2, enc: false, db: DB, ts: Date.now() }));
    }
    STORE_OK = true;
  } catch (e) {
    STORE_OK = false;
    if (!silent) toast('المتصفح رافض يحفظ البيانات. افتح التطبيق في كروم.', 'bad');
  }
}
async function openDB() {
  let raw = null;
  try { raw = localStorage.getItem(KEY); } catch (e) { STORE_OK = false; return 'ready'; }
  if (!raw) return 'ready';
  let env;
  try { env = JSON.parse(raw); } catch (e) { return 'ready'; }
  if (env && env.enc === true && env.ct) { ENVELOPE = env; PIN_ON = true; return 'locked'; }
  if (env && env.db) { DB = normalizeDB(env.db); return 'ready'; }
  if (env && env.settings) { DB = normalizeDB(env); return 'ready'; } // very old shape
  return 'ready';
}

/* ---------- lock / unlock ---------- */
function lockApp() {
  if (!PIN_ON || LOCKED) return;
  LOCKED = true; KEYCRY = null; DB = blankDB();
  closeSheet();
  render();
}
async function tryUnlock(pin) {
  if (!ENVELOPE) return false;
  try {
    const salt = unb64(ENVELOPE.salt);
    const key = await deriveKey(pin, salt);
    const text = await decryptStr(key, ENVELOPE.iv, ENVELOPE.ct);
    const db = normalizeDB(JSON.parse(text));
    DB = db; KEYCRY = key; SALT = salt; LOCKED = false;
    return true;
  } catch (e) { return false; }
}
function lockMinutes() { return num(DB.settings.lockMinutes, 5); }
function initSecurity() {
  ['click', 'keydown', 'touchstart', 'scroll', 'input'].forEach(ev =>
    document.addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true, capture: true }));
  setInterval(() => {
    if (!PIN_ON || LOCKED) return;
    const m = lockMinutes();
    if (m > 0 && Date.now() - lastAct > m * 60000) lockApp();
  }, 15000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (PIN_ON && !LOCKED && hiddenAt) {
      const m = lockMinutes();
      if (m > 0 && Date.now() - hiddenAt > m * 60000) lockApp();
    }
  });
}

/* ---------- lock screen ---------- */
function renderLock() {
  document.body.classList.remove('has-foot');
  document.getElementById('app').innerHTML = `<header class="appbar">
      <div class="mark">${logoSvg(26)}</div>
      <div class="who"><div class="brandline">${esc((DB.settings && DB.settings.brand) || 'إدارة الحصص')}</div>
      <div class="subline">التطبيق مقفول</div></div></header>
    <main class="wrap" id="view">${lockScreen()}</main>
    <div class="toast-wrap" id="toasts"></div>`;
  const f = document.querySelector('form[data-form="unlock"] input[name="pin"]');
  if (f) setTimeout(() => f.focus(), 150);
}
function lockScreen() {
  return `<div class="sec" style="margin-top:34px"><div class="card" style="text-align:center;padding:26px 18px">
    <div style="width:66px;height:66px;border-radius:22px;background:var(--brand);display:grid;place-items:center;margin:0 auto 14px">${logoSvg(36)}</div>
    <h2 style="font-size:1.12rem">التطبيق مقفول</h2>
    <p class="tiny muted" style="margin:6px 0 16px">ادخل الرقم السري علشان تفتح بياناتك</p>
    <form data-form="unlock">
      <input class="input num" name="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="12"
        placeholder="••••" style="text-align:center;letter-spacing:10px;font-size:1.35rem">
      <p id="lockerr" class="tiny" style="color:var(--bad);min-height:20px;margin:8px 0 0"></p>
      <button class="btn primary wide" type="submit">${svg('lock')} فتح التطبيق</button>
    </form>
    <p class="mini muted" style="margin-top:16px;line-height:1.9">نسيت الرقم؟ البيانات مشفرة بالرقم ده، ومفيش طريقة لاسترجاعها من غيره —
    <a href="#/help" data-act="forgotPin" style="text-decoration:underline">اعرف تفاصيل الحماية</a></p>
  </div></div>`;
}

/* ---------- pin dialogs ---------- */
function pinSheet(mode) {
  const titles = { enable: 'تشغيل القفل', change: 'تغيير الرقم السري', disable: 'إلغاء القفل' };
  const body = mode === 'enable'
    ? `<div class="field"><label>الرقم السري (4 أرقام أو أكثر)</label><input class="input num" name="p1" type="password" inputmode="numeric" autocomplete="off" maxlength="12" required></div>
       <div class="field"><label>أكد الرقم</label><input class="input num" name="p2" type="password" inputmode="numeric" autocomplete="off" maxlength="12" required></div>
       <div class="callout" style="margin-bottom:12px"><span>${svg('warn')}</span><div>لو نسيت الرقم مفيش طريقة تفتح البيانات. اكتبه في مكان آمن، وخد نسخة احتياطية.</div></div>`
    : `<div class="field"><label>الرقم الحالي</label><input class="input num" name="p0" type="password" inputmode="numeric" autocomplete="off" maxlength="12" required></div>
       ${mode === 'change' ? `<div class="field"><label>الرقم الجديد</label><input class="input num" name="p1" type="password" inputmode="numeric" autocomplete="off" maxlength="12" required></div>
       <div class="field"><label>أكد الرقم الجديد</label><input class="input num" name="p2" type="password" inputmode="numeric" autocomplete="off" maxlength="12" required></div>` : ''}`;
  openSheet(`${sheetHead(titles[mode])}
    <form data-form="pin" data-mode="${mode}">
      ${body}
      <button class="btn ${mode === 'disable' ? 'danger' : 'primary'} wide" type="submit">${mode === 'disable' ? 'إلغاء القفل' : 'حفظ'}</button>
    </form>`);
}
async function verifyPin(pin) {
  if (!PIN_ON) return true;
  try {
    const key = await deriveKey(pin, SALT);
    await decryptStr(key, ENVELOPE.iv, ENVELOPE.ct);
    return true;
  } catch (e) { return false; }
}

/* ---------- security card (settings) ---------- */
function securityCard() {
  return `<div class="card">
    <div class="card-h"><h3>القفل والحماية</h3>${PIN_ON ? '<span class="pill ok">مفعّل</span>' : '<span class="pill warn">غير مفعّل</span>'}</div>
    <p class="tiny muted" style="margin-bottom:10px">${PIN_ON
      ? 'بياناتك متشفرة على الجهاز برقمك السري، والتطبيق بيقفل لوحده بعد فترة من غير استخدام.'
      : 'من غير رقم سري، أي حد يفتح الموبايل ويشوف التطبيق هيشوف بيانات الطلاب.'}</p>
    ${PIN_ON ? `<div class="btn-row">
        <button class="btn sm" data-act="pinChange">تغيير الرقم</button>
        <button class="btn sm danger" data-act="pinDisable">إلغاء القفل</button>
      </div>
      <form data-form="lock" style="margin-top:12px">
        <div class="field" style="margin:0"><label>يقفل لوحده بعد</label>
          <select class="input" name="lockMinutes">
            ${[[1, 'دقيقة'], [5, '5 دقايق'], [15, 'ربع ساعة'], [30, 'نص ساعة'], [0, 'بدون قفل تلقائي']].map(([v, l]) => `<option value="${v}" ${lockMinutes() === v ? 'selected' : ''}>${l}</option>`).join('')}
          </select></div>
        <button class="btn sm wide" type="submit" style="margin-top:8px">حفظ</button>
      </form>
      <button class="btn sm wide ghost" data-act="lockNow" style="margin-top:8px">${svg('lock')} اقفل دلوقتي</button>`
      : `<button class="btn primary wide" data-act="pinEnable">${svg('lock')} شغّل القفل برقم سري</button>`}
  </div>`;
}

/* ---------- pin form handler ---------- */
async function handlePinForm(fd, mode) {
  const p1 = String(fd.get('p1') || ''), p2 = String(fd.get('p2') || ''), p0 = String(fd.get('p0') || '');
  if (mode !== 'disable') {
    if (p1.length < 4) return toast('الرقم لازم 4 أرقام على الأقل', 'bad');
    if (p1 !== p2) return toast('الرقمين مش زي بعض', 'bad');
  }
  if (mode === 'enable') {
    SALT = rnd(16);
    KEYCRY = await deriveKey(p1, SALT);
    PIN_ON = true; DB.settings.pinSet = true;
    logIt('security', 'تشغيل قفل التطبيق');
    try { localStorage.removeItem(SNAPKEY); } catch (e) {}
      await writeStore(true); saveDB(true);
    closeSheet(); render(); toast('تم تشغيل القفل', 'ok');
  }
  if (mode === 'change' || mode === 'disable') {
    const ok = await verifyPin(p0);
    if (!ok) return toast('الرقم الحالي غلط', 'bad');
    if (mode === 'change') {
      SALT = rnd(16);
      KEYCRY = await deriveKey(p1, SALT);
      logIt('security', 'تغيير الرقم السري');
      try { localStorage.removeItem(SNAPKEY); } catch (e) {}
      await writeStore(true); saveDB(true);
      closeSheet(); render(); toast('تم تغيير الرقم', 'ok');
    } else {
      KEYCRY = null; PIN_ON = false; SALT = null; DB.settings.pinSet = false;
      logIt('security', 'إلغاء قفل التطبيق');
      try { localStorage.removeItem(SNAPKEY); } catch (e) {}
      await writeStore(true); saveDB(true);
      closeSheet(); render(); toast('تم إلغاء القفل — البيانات بقت غير مشفرة', 'bad');
    }
  }
}

/* ---------- backup with pin ---------- */
async function exportEncrypted() {
  const body = await encryptStr(KEYCRY, JSON.stringify(DB));
  const payload = { app: 'NextLevelAcademy', v: 2, enc: true, salt: b64(SALT), iv: body.iv, ct: body.ct, exportedAt: new Date().toISOString() };
  download(`next-level-backup-${today()}.json`, JSON.stringify(payload));
  DB.settings.lastBackup = new Date().toISOString();
  saveDB(true); render();
  toast('تم حفظ نسخة مشفرة برقمك السري', 'ok');
}
function askImportPin(obj, srcLabel) {
  openSheet(`${sheetHead('النسخة مشفرة')}
    <p class="tiny muted" style="margin-bottom:12px">ادخل الرقم السري اللي اتعملت بيه النسخة (نفس رقم التطبيق عادةً).</p>
    <form data-form="importpin">
      <div class="field"><input class="input num" name="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="12" required placeholder="الرقم السري"></div>
      <button class="btn primary wide" type="submit">فتح النسخة</button>
    </form>`);
  window.__impObj = obj; window.__impSrc = srcLabel;
}
async function decryptImport(pin) {
  const obj = window.__impObj;
  if (!obj) return null;
  try {
    const key = await deriveKey(pin, unb64(obj.salt));
    const text = await decryptStr(key, obj.iv, obj.ct);
    return JSON.parse(text);
  } catch (e) { return null; }
                                                   }
