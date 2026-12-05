// DBMS practice app. Topic files push into window.TOPICS; the TestPad set is window.TESTPAD.
// MCQ shape:    { l: level 1-3, q: text, o: [options, the FIRST one is correct], w: [explanation steps], tip, t: {h:[], r:[[]]} }
// Coding shape: { l, q: task, sol: model solution, w: [key points] }   (self-marked)
(function () {
  var BASE = 'dbms-practice-v1', USERS = [], ROUND = 5, GOAL = 15;
  var app = document.getElementById('app');
  var USER = null, S = { q: {}, days: {} };
  var onKey = null, goBack = null;   // goBack: where Escape leads from the current screen

  // Each profile has its own saved progress in this browser. The profile names come from the server once the PIN is accepted.
  try { USERS = JSON.parse(localStorage.getItem('dbms-users')) || []; USER = localStorage.getItem('dbms-user') || null; } catch (e) {}
  function read(u) { try { return JSON.parse(localStorage.getItem(BASE + '-' + u)) || { q: {}, days: {} }; } catch (e) { return { q: {}, days: {} }; } }
  function load() { return read(USER); }
  function saveLocal() { try { localStorage.setItem(BASE + '-' + USER, JSON.stringify(S)); } catch (e) {} }
  function save() { saveLocal(); push(); }
  function setUser(u) { USER = u; try { localStorage.setItem('dbms-user', u); } catch (e) {} S = load(); synced = false; home(); pull(); }

  // Online sync (Supabase). Progress is always saved in this browser first, then copied to the server.
  // SB_KEY is the project's public (publishable/anon) key; it is safe to ship in the page.
  var SB_URL = 'https://ufrffnvybzvdxtlmhxbx.supabase.co', SB_KEY = 'sb_publishable_91wbGCc3cmXXRafDWPSLfA_Fsiz04ST';
  // Only the hosted site (served over https) syncs and asks for the PIN. A local copy, whether on a local server
  // (http) or opened straight from the file system (file:), has no PIN and keeps progress in the browser only.
  var SYNC = !!SB_KEY && location.protocol === 'https:' && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  try { if (localStorage.getItem('dbms-sync-local') === '1') SYNC = true; } catch (e) {}   // opt-in, for testing the PIN screen locally
  var synced = false, syncMsg = SYNC ? 'Connecting...' : 'Saved on this device only', pushT = null, atHome = false;
  function setMsg(m) { syncMsg = m; var el = document.getElementById('sync'); if (el) el.textContent = m; }
  function sb(path, opt) {
    opt = opt || {};
    opt.headers = Object.assign({ apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, opt.headers || {});
    return fetch(SB_URL + '/rest/v1/' + path, opt).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (t) { return t ? JSON.parse(t) : null; });
  }
  // Combine two copies of progress without losing anything: the copy with more attempts wins per question.
  function merge(a, b) {
    var out = { q: {}, days: {} }, k;
    [a, b].forEach(function (s) {
      if (!s) return;
      for (k in (s.q || {})) { var x = s.q[k], y = out.q[k]; if (!y || x.n > y.n || (x.n === y.n && x.ok && !y.ok)) out.q[k] = x; }
      for (k in (s.days || {})) out.days[k] = Math.max(out.days[k] || 0, s.days[k]);
    });
    return out;
  }
  // One shared PIN locks the whole site. The server checks it (see supabase.sql) and only then hands out the profile
  // names and their progress, so the page and the repo contain no names. The PIN is kept in this browser after the first entry.
  function getPin() { try { return localStorage.getItem('dbms-gate') || ''; } catch (e) { return ''; } }
  function rpc(fn, body, opt) { return sb('rpc/' + fn, Object.assign({ method: 'POST', body: JSON.stringify(body) }, opt || {})); }
  function gotUsers(users) {   // remember the names so the chooser also works offline
    USERS = Object.keys(users).sort();
    try { localStorage.setItem('dbms-users', JSON.stringify(USERS)); } catch (e) {}
  }
  function pull() {
    if (!SYNC || !USER) return;
    var u = USER; setMsg('Syncing...');
    rpc('progress_open', { p_pin: getPin() }).then(function (r) {
      if (r.status !== 'ok') { try { localStorage.removeItem('dbms-gate'); } catch (e) {} return gate('The PIN saved on this device no longer works. Enter it again.'); }
      gotUsers(r.users);
      if (USER !== u) return;
      if (r.users[u]) { S = merge(S, r.users[u]); saveLocal(); }
      synced = true; push();
      if (atHome) home();
    }).catch(function () { setMsg('Offline. Saved on this device, will sync later.'); });
  }
  function push() {
    if (!SYNC || !USER) return;
    if (!synced) return pull();   // never upload before merging with what the server has
    clearTimeout(pushT);
    var u = USER, body = { p_pin: getPin(), p_user: u, p_data: S };
    pushT = setTimeout(function () {
      rpc('progress_put', body, { keepalive: true })
        .then(function (r) { if (USER === u) setMsg(r.status === 'ok' ? 'Saved online' : 'Not saved online. Saved on this device.'); })
        .catch(function () { setMsg('Offline. Saved on this device, will sync later.'); });
    }, 600);
  }
  // The PIN screen. If no PIN has been set yet, the first one entered becomes the PIN.
  function gate(note) {
    onKey = null; atHome = false; goBack = null;
    var msg = h('p', { class: 'status' + (note ? ' bad' : ''), role: 'status' }, note || '');
    function say(t, bad) { msg.textContent = t; msg.className = 'status' + (bad ? ' bad' : ''); }
    var pin = h('input', { type: 'password', class: 'pin', autocomplete: 'off', maxlength: '64', 'aria-label': 'PIN', placeholder: 'PIN' });
    var go = h('button', { class: 'btn primary', type: 'submit' }, 'Open');
    show(top('w-narrow'), h('main', { class: 'sheet narrow' }, paperHead(),
      h('h2', { class: 'sub-h' }, 'Enter the PIN'),
      h('form', { class: 'pinform', onsubmit: function (e) {
        e.preventDefault();
        if (pin.value.length < 4) return say('The PIN has at least 4 characters.', true);
        go.disabled = true; say('Checking...');
        rpc('progress_open', { p_pin: pin.value }).then(function (r) {
          go.disabled = false;
          if (r.status !== 'ok') return say('Wrong PIN. After 5 wrong tries the site stays locked for 10 minutes.', true);
          try { localStorage.setItem('dbms-gate', pin.value); } catch (e2) {}
          gotUsers(r.users);
          if (USER && USERS.indexOf(USER) >= 0) { S = merge(load(), r.users[USER]); saveLocal(); synced = true; home(); push(); }
          else { USER = null; chooseUser(); }
        }).catch(function () { go.disabled = false; say('Cannot reach the server. Check your connection and try again.', true); });
      } }, pin, h('div', { class: 'acts' }, go)),
      msg));
    pin.focus();
  }

  // Backup code: lets you move progress to another browser or device.
  function backup() {
    var code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
    var done = function () { alert('Backup code for ' + USER + ' copied. Paste it somewhere safe (notes, WhatsApp to yourself).'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, function () { prompt('Copy this backup code:', code); });
    else prompt('Copy this backup code:', code);
  }
  function restore() {
    var code = prompt('Paste the backup code for ' + USER + '. It is merged into the current progress of ' + USER + '; nothing is lost.');
    if (!code) return;
    try {
      var d = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
      if (!d || typeof d.q !== 'object' || typeof d.days !== 'object') throw 0;
      S = merge(S, d); save(); home();
    } catch (e) { alert('That code is not valid. Nothing was changed.'); }
  }
  function dayKey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function todayCount() { return S.days[dayKey(new Date())] || 0; }
  function streak() {
    var d = new Date(), n = 0;
    if (!S.days[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (S.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  // ---- Building blocks ----
  function h(tag, attrs) {
    var el = document.createElement(tag), i, k;
    attrs = attrs || {};
    for (k in attrs) {
      if (k === 'class') el.className = attrs[k];
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) el.setAttribute(k, attrs[k]);
    }
    for (i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      el.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
    }
    return el;
  }
  function frag(list) { var f = document.createDocumentFragment(); list.forEach(function (el) { if (el) f.appendChild(el); }); return f; }
  function show() { app.innerHTML = ''; for (var i = 0; i < arguments.length; i++) if (arguments[i]) app.appendChild(arguments[i]); window.scrollTo(0, 0); }
  function bar(pct, cls) { var b = h('div', { class: 'bar ' + (cls || '') }, h('i')); b.firstChild.style.width = Math.min(100, pct) + '%'; return b; }
  function tag(t) { return h('span', { class: 'tag' }, t); }

  // The examiner's pen: ticks, crosses and circled marks are pen strokes (SVG). `drawn` plays the stroke once, when a result appears.
  var NS = 'http://www.w3.org/2000/svg';
  function pen(d, cls, drawn) {
    var s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'pen ' + cls + (drawn ? ' drawn' : '')); s.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', d); p.setAttribute('pathLength', '1'); s.appendChild(p);
    return s;
  }
  function tick(drawn) { return pen('M4 13.5c2 1.6 3.4 3.4 4.6 5.6C11.5 12.6 15 8 20.5 4', 'tick', drawn); }
  function cross(drawn) { return pen('M5 5.5c4.2 4 8.6 8.2 13.5 13M19 5c-4.5 4.4-9 8.8-13.6 13.6', 'cross', drawn); }
  function marks(text, cls) {
    var ring = pen('M13.5 2.6C6.8 2.2 1.8 6.4 2 12.2c.2 5.6 4.9 9.6 10.6 9.4 5.9-.2 9.8-4.6 9.4-10C21.6 6.2 17.4 2.4 11 3.2', 'ring');
    ring.setAttribute('preserveAspectRatio', 'none');
    return h('span', { class: 'marks ' + (cls || ''), 'aria-label': text + ' marks' }, ring, h('span', {}, text));
  }

  // SQL colouring, built as text nodes (never innerHTML).
  var KW = /^(ADD|AFTER|ALL|ALTER|AND|AS|ASC|BEFORE|BEGIN|BETWEEN|BY|CALL|CASE|CHECK|CLOSE|COMMIT|CONTINUE|CREATE|CURSOR|DATA|DATABASE|DECLARE|DEFAULT|DELETE|DELIMITER|DESC|DETERMINISTIC|DISTINCT|DO|DROP|EACH|ELSE|ELSEIF|END|EXCEPT|EXISTS|EXIT|FETCH|FOR|FOREIGN|FOUND|FROM|FUNCTION|GRANT|GROUP|HANDLER|HAVING|IDENTIFIED|IF|IN|INDEX|INNER|INOUT|INSERT|INTERSECT|INTO|IS|ITERATE|JOIN|KEY|LEAVE|LEFT|LIKE|LIMIT|LOOP|NEW|NOT|NULL|OLD|ON|OPEN|OPTION|OR|ORDER|OUT|OUTER|PRIMARY|PROCEDURE|READS|REFERENCES|REPEAT|REPLACE|RETURN|RETURNS|REVOKE|RIGHT|ROLLBACK|ROW|SAVEPOINT|SELECT|SET|SHOW|SIGNAL|SQL|SQLEXCEPTION|SQLSTATE|SQLWARNING|START|TABLE|THEN|TO|TRANSACTION|TRIGGER|UNION|UNIQUE|UNTIL|UPDATE|USE|USER|VALUES|VIEW|WHEN|WHERE|WHILE|WITH)$/i;
  var TY = /^(INT|INTEGER|BIGINT|SMALLINT|TINYINT|DECIMAL|NUMERIC|FLOAT|DOUBLE|VARCHAR|CHAR|TEXT|DATE|DATETIME|TIMESTAMP|TIME|BOOLEAN|BOOL)$/i;
  function sqlInto(el, src) {
    var re = /(--[^\n]*)|('(?:[^'\\\n]|\\.|'')*'?|"(?:[^"\\\n]|\\.)*"?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z_0-9]*)/g, last = 0, m, cls;
    el.textContent = '';
    while ((m = re.exec(src))) {
      if (m.index > last) el.appendChild(document.createTextNode(src.slice(last, m.index)));
      cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'n' : KW.test(m[4]) ? 'k' : TY.test(m[4]) ? 't' : '';
      el.appendChild(cls ? h('span', { class: 'sql-' + cls }, m[0]) : document.createTextNode(m[0]));
      last = re.lastIndex;
    }
    if (last < src.length) el.appendChild(document.createTextNode(src.slice(last)));
    return el;
  }
  function sqlPre(src) { return sqlInto(h('pre', { class: 'sql' }), src); }

  // A small SQL editor: line numbers and colouring behind a plain textarea (the textarea's own text is transparent).
  function editor(o) {
    var ta = h('textarea', { spellcheck: 'false', wrap: 'off', autocapitalize: 'off', autocomplete: 'off', placeholder: o.placeholder || '', 'aria-label': 'Your SQL' });
    var hl = h('pre', { class: 'ed-hl', 'aria-hidden': 'true' }), nums = h('div', { class: 'ed-nums', 'aria-hidden': 'true' });
    var box = h('div', { class: 'ed' + (o.short ? ' short' : '') }, nums, h('div', { class: 'ed-body' }, hl, ta));
    ta.value = o.value || '';
    function paint() {
      sqlInto(hl, ta.value + '\n');   // the extra newline keeps a last empty line as tall as the textarea's
      for (var n = ta.value.split('\n').length, s = '', i = 1; i <= n; i++) s += i + '\n';
      nums.textContent = s;
    }
    function changed() { paint(); if (o.oninput) o.oninput(ta.value); }
    // Our own undo/redo: the browser's undo merges a whole burst of typing into one step and is broken by Tab and Reset.
    // One step per word, per line, or per pause of more than a second; Reset and Tab are steps of their own.
    var hist = [{ v: ta.value, s: 0, e: 0 }], at = 0, lastT = 0, lastKind = '';
    function snap(kind) {
      var cur = { v: ta.value, s: ta.selectionStart, e: ta.selectionEnd }, now = Date.now();
      if (cur.v === hist[at].v) return;
      hist.length = at + 1;
      if (kind && kind === lastKind && now - lastT < 1000 && at > 0) hist[at] = cur;   // same word still being typed or deleted
      else { hist.push(cur); at++; if (hist.length > 500) { hist.shift(); at--; } }
      lastT = now; lastKind = kind;
    }
    function go(d) {
      if (at + d < 0 || at + d >= hist.length) return;
      at += d; lastKind = '';
      var x = hist[at]; ta.value = x.v; ta.setSelectionRange(x.s, x.e); changed();
    }
    ta.addEventListener('input', function (e) {
      var t = e.inputType || '', ch = e.data;
      // typing a letter continues the step; a space, newline, paste, cut or Reset starts a new one
      snap(t === 'insertText' && ch && !/\s/.test(ch) ? 'type' : /^delete(Content|Word)/.test(t) ? 'del' : '');
      changed();
    });
    ta.addEventListener('scroll', function () { hl.scrollTop = ta.scrollTop; hl.scrollLeft = ta.scrollLeft; nums.scrollTop = ta.scrollTop; });
    ta.addEventListener('keydown', function (e) {
      var k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
      if (mod && !e.altKey && k === 'z') { e.preventDefault(); go(e.shiftKey ? 1 : -1); return; }
      if (mod && !e.altKey && k === 'y') { e.preventDefault(); go(1); return; }
      if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end'); snap(''); changed(); }
    });
    paint();
    box.ta = ta;
    return box;
  }

  // MySQL prints results as tab-separated lines. Pad the columns so they line up, and mark the lines that differ from `expected`.
  function outPre(text, expected) {
    var raw = text.split('\n'), exp = expected == null ? null : expected.split('\n'), w = [], pre = h('pre', { class: 'out' });
    var rows = raw.map(function (l) { return l.split('\t'); });
    rows.forEach(function (r) { if (r.length > 1) r.forEach(function (c, i) { w[i] = Math.max(w[i] || 0, c.length); }); });
    if (!text) { pre.appendChild(h('span', { class: exp && expected ? 'diffline' : '' }, '(no rows)')); return pre; }
    rows.forEach(function (r, i) {
      var line = r.map(function (c, j) { return j < r.length - 1 ? c + new Array(w[j] - c.length + 3).join(' ') : c; }).join('');
      pre.appendChild(h('span', { class: exp && raw[i] !== exp[i] ? 'diffline' : '' }, line || ' '));
    });
    if (exp && exp.length > raw.length) pre.appendChild(h('span', { class: 'diffline' }, '(' + plural(exp.length - raw.length, 'more line') + ' expected)'));
    return pre;
  }

  // Theme: follows the device until the user picks one; the pick is remembered in this browser (index.html applies it before first paint).
  try { var savedTheme = localStorage.getItem('dbms-theme'); if (savedTheme === 'light' || savedTheme === 'dark') document.documentElement.setAttribute('data-theme', savedTheme); } catch (e) {}
  function theme() { return document.documentElement.getAttribute('data-theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
  function themeBtn() {
    var to = theme() === 'dark' ? 'light' : 'dark';
    var svg = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', to === 'light'
      ? 'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'
      : 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z');
    svg.appendChild(p);
    var b = h('button', { class: 'btn small icon', 'aria-label': 'Switch to the ' + to + ' theme', onclick: function () {
      document.documentElement.setAttribute('data-theme', to);
      try { localStorage.setItem('dbms-theme', to); } catch (e) {}
      b.replaceWith(themeBtn());
    } }, svg, h('span', { class: 'hide-s' }, to === 'light' ? 'Light' : 'Dark'));
    return b;
  }

  function top(width) {   // remaining arguments go on the right of the bar, before the theme switch
    var right = h('div', { class: 'top-r' });
    for (var i = 1; i < arguments.length; i++) if (arguments[i]) right.appendChild(arguments[i]);
    right.appendChild(themeBtn());
    return h('header', { class: 'top' }, h('div', { class: 'top-in ' + (width || '') },
      h('button', { class: 'brand', onclick: function () { if (USER) home(); } }, 'DBMS ST2 practice'), right));
  }
  function homeBtn() { return h('button', { class: 'btn small', onclick: home }, 'Home'); }

  // Facts from the official ST2 notice (CUIET/CSE/ACAD/2026/391).
  function examDays() {
    var t = new Date(); t.setHours(0, 0, 0, 0);
    var d = Math.round((new Date(2026, 11, 5) - t) / 864e5);
    return d > 1 ? d + ' days left' : d === 1 ? 'Tomorrow' : d === 0 ? 'Today' : '';
  }
  function paperHead() {
    var d = examDays();
    return h('div', { class: 'phead has-mg' },
      d ? h('span', { class: 'mg note' }, d) : null,
      h('div', { class: 'faded' }, '24CSE0209, B.E. CSE, 3rd semester'),
      h('h1', {}, 'Database Management System'),
      h('div', { class: 'phead-sub' }, 'ST2 on Saturday, 5 December 2026, on TestPad'),
      h('div', { class: 'phead-row' }, h('span', {}, 'Time: 60 minutes'), h('span', {}, 'Max. marks: 25')));
  }
  // The notice PDF opens inside the app (no navigation away).
  function showNotice() {
    var box = h('div', { class: 'overlay' },
      h('div', { class: 'overlay-h' }, h('span', {}, 'Official ST2 notice'), h('button', { class: 'btn small primary', onclick: function () { box.remove(); } }, 'Close')),
      h('iframe', { src: 'st2-notice.pdf', title: 'Official ST2 notice' }));
    document.body.appendChild(box);
    box.querySelector('button').focus();
  }

  // Topics follow the course handout (CHO) lecture order.
  TOPICS.forEach(function (t, i) { t._i = i; });
  TOPICS.sort(function (a, b) { return a.lect - b.lect || a._i - b._i; });
  TOPICS.forEach(function (t) { t.questions.forEach(function (q, i) { q.id = t.id + '-' + i; q.topic = t; }); });
  var ALL = [].concat.apply([], TOPICS.map(function (t) { return t.questions; }));
  function st(q) { return S.q[q.id]; }
  function doneCount(t) { return t.questions.filter(function (q) { return st(q) && st(q).ok; }).length; }
  function wrongList() { return ALL.filter(function (q) { return st(q) && !st(q).ok; }); }

  // Pick a small round: up to 2 old mistakes, then unseen questions easiest first, then repeats.
  // Solved questions are never mixed in. They only repeat when the whole pool is solved and `again` is set.
  function left(pool) { return pool.filter(function (q) { return !st(q) || !st(q).ok; }).length; }
  function pick(pool, n, again) {
    var fresh = pool.filter(function (q) { return !st(q); }).sort(function (a, b) { return a.l - b.l; });
    var wrong = shuffle(pool.filter(function (q) { return st(q) && !st(q).ok; })).slice(0, fresh.length ? 2 : n);
    var list = wrong.concat(fresh).slice(0, n);
    if (!list.length && again) list = shuffle(pool).slice(0, n);
    return list.sort(function (a, b) { return a.l - b.l; });
  }
  // Mock paper like ST2: 10 random MCQs from the whole syllabus, then 5 exam-level SQL questions, one per area.
  var MOCK = 'Mock paper, Section A';
  var MOCK_SQL = [['View', ['V7', 35, 36, 37, 38, 39]], ['Procedure', ['B6', 14, 'F8', 27, 'P6', 'P7', 25, 26, 28, 29]],
    ['Function', ['N5', 'N6', 30, 31, 32, 33, 34]], ['Handler or cursor', ['E3', 'C3', 20, 21, 22, 23, 24]], ['Trigger or transaction', ['T3', 'T4', 'X3']]];
  var mockPicks = null;
  function mockA() { mockPicks = null; quiz(shuffle(ALL).slice(0, 10), MOCK, null); }
  function mockB() {
    atHome = false; goBack = home; onKey = null;
    if (!mockPicks) mockPicks = MOCK_SQL.map(function (a) { return [a[0], shuffle(a[1].slice())[0]]; });
    var list = h('div', { class: 'who-list' });
    mockPicks.forEach(function (p, k) {
      var i = TP.questions.findIndex(function (q) { return String(q.n) === String(p[1]); });
      if (i < 0) return;
      list.appendChild(h('button', { class: 'who', onclick: function () { tpQuestion(i); goBack = mockB; } },
        h('span', { class: 'who-n' }, 'Q' + (k + 1) + '. ' + p[0] + ' (step ' + (i + 1) + ')'), h('span', { class: 'faded' }, tpSolved(TP.questions[i]) ? 'solved' : '3 marks')));
    });
    show(top('w-narrow', homeBtn()), h('main', { class: 'sheet narrow' }, paperHead(),
      h('h2', { class: 'sub-h' }, 'Section B: 5 SQL queries, 3 marks each'),
      h('p', { class: 'lead' }, 'Write each answer in full without the hint or the solution, then Submit. All test cases passing = 3 marks. Escape brings you back to this list.'),
      list, h('div', { class: 'acts' }, h('button', { class: 'btn', onclick: function () { mockPicks = null; mockB(); } }, 'Pick 5 other queries'))));
  }
  function startTopic(t) { quiz(pick(t.questions, ROUND, true), t.title, function () { return pick(t.questions, ROUND); }); }

  // ---- Screens ----
  function chooseUser() {
    onKey = null; atHome = false; goBack = USER ? home : null;
    var list = h('div', { class: 'who-list' });
    USERS.forEach(function (u) {
      var d = read(u), n = 0, k;
      for (k in d.q) if (d.q[k].ok) n++;
      list.appendChild(h('button', { class: 'who', onclick: function () { setUser(u); } }, h('span', { class: 'who-n' }, u), h('span', { class: 'faded' }, n + ' solved')));
    });
    show(top('w-narrow'), h('main', { class: 'sheet narrow' }, paperHead(),
      h('h2', { class: 'sub-h' }, 'Who is practising?'), list,
      h('p', { class: 'faded', style: 'margin-top:14px;font-size:14.5px' }, 'Each person has their own progress.')));
  }

  function home() {
    onKey = null; atHome = true; goBack = null;
    // Two views of the same question sets: the CHO lecture order, or the order of the videos watched (topics with a `vid` number).
    var tab = 'cho'; try { tab = localStorage.getItem('dbms-tab') || 'cho'; } catch (e) {}
    var list = tab === 'vid' ? TOPICS.filter(function (t) { return t.vid; }).sort(function (a, b) { return a.vid - b.vid; }) : TOPICS;
    var pool = [].concat.apply([], list.map(function (t) { return t.questions; }));
    function setTab(v) { try { localStorage.setItem('dbms-tab', v); } catch (e) {} home(); }
    var next = list.filter(function (t) { return doneCount(t) < t.questions.length; })[0] || list[0];
    var wrong = wrongList(), tc = todayCount(), days = streak(), todo = left(pool);

    var secA = h('section', { class: 'sec has-mg' },
      h('span', { class: 'mg letter' }, 'A'),
      h('div', { class: 'sec-h' }, h('h2', {}, 'Multiple choice questions'), h('span', { class: 'scheme' }, '10 × 1 = 10 marks')),
      h('p', { class: 'lead' }, todo
        ? 'Next up: ' + next.title + '. A round is ' + ROUND + ' questions, one at a time, with every answer explained.'
        : 'Every question in this list is solved. Rounds from here repeat them until new topics are added.'),
      h('div', { class: 'acts' },
        h('button', { class: 'btn primary', id: 'go', onclick: function () { startTopic(next); } }, todo ? 'Start next round' : 'Repeat a round'),
        h('button', { class: 'btn', onclick: mockA }, 'Mock paper (10 + 5)'),
        wrong.length ? h('button', { class: 'btn', onclick: function () { quiz(shuffle(wrong).slice(0, ROUND), 'Mistakes', function () { return shuffle(wrongList()).slice(0, ROUND); }); } }, 'Fix ' + plural(wrong.length, 'mistake')) : null),
      h('div', { class: 'today' }, h('span', {}, 'Today: ' + tc + ' of ' + GOAL + ' questions'), bar(tc / GOAL * 100, tc >= GOAL ? 'full' : ''),
        h('span', { class: 'faded' }, days > 1 ? days + '-day streak' : days === 1 ? 'First day of a streak' : 'No streak yet')));

    var flow = TP ? tpFlow() : [], doneB = flow.filter(tpSolved).length, nextB = TP ? tpNext() : 0;
    var secB = TP ? h('section', { class: 'sec has-mg' },
      h('span', { class: 'mg letter' }, 'B'),
      h('div', { class: 'sec-h' }, h('h2', {}, 'SQL queries'), h('span', { class: 'scheme' }, '5 × 3 = 15 marks')),
      h('p', { class: 'lead' }, 'One path, coding only. Every topic starts with code you just complete and climbs in small steps to the level of your paper. Next: ' + tpName(TP.questions[nextB]) + '.'),
      h('div', { class: 'acts' },
        h('button', { class: 'btn primary', onclick: function () { tpQuestion(nextB); } }, doneB ? 'Continue with step ' + (nextB + 1) : 'Start with step 1'),
        h('button', { class: 'btn', onclick: tpList }, 'See all steps')),
      h('div', { class: 'today' }, h('span', {}, doneB + ' of ' + flow.length + ' steps done'), bar(doneB / flow.length * 100, doneB === flow.length ? 'full' : ''))) : null;

    var rows = h('div', { class: 'syl' }), lastKey = null;
    rows.appendChild(h('div', { class: 'syl-r head has-mg' }, h('span', { class: 'mg lbl' }, tab === 'vid' ? 'Video' : 'Lect'), h('span', {}, 'Topic'), h('span', {}, 'Solved'), h('span', {})));
    list.forEach(function (t) {
      var d = doneCount(t), n = t.questions.length, key = tab === 'vid' ? t.vid : t.lect;
      rows.appendChild(h('div', { class: 'syl-r has-mg' },
        key !== lastKey ? h('span', { class: 'mg num' }, key) : null,
        h('div', { class: 'syl-t' }, h('div', { class: 'syl-title' }, t.title), h('div', { class: 'ui faded' }, t.sub)),
        h('div', { class: 'syl-n' }, h('span', {}, d + ' / ' + n, d === n ? tick() : null), bar(d / n * 100, d === n ? 'full' : '')),
        h('button', { class: 'btn small', 'aria-label': (d === n ? 'Repeat ' : d ? 'Continue ' : 'Start ') + t.title, onclick: function () { startTopic(t); } }, d === n ? 'Repeat' : d ? 'Continue' : 'Start')));
      lastKey = key;
    });
    rows.appendChild(h('div', { class: 'syl-r total' }, h('span', {}, 'Total'), h('span', {}, (pool.length - todo) + ' / ' + pool.length), h('span', {})));

    show(
      top('',
        h('span', { class: 'sync faded', id: 'sync', role: 'status' }, syncMsg),
        h('button', { class: 'btn small', onclick: showNotice }, 'Exam notice'),
        h('button', { class: 'btn small', 'aria-label': 'Switch user, now ' + USER, onclick: chooseUser }, USER, h('span', { class: 'hide-s' }, ' (switch)'))),
      h('main', { class: 'sheet' },
        paperHead(), secA, secB,
        h('div', { class: 'syl-h' }, h('h2', {}, 'Syllabus'),
          h('div', { class: 'seg' },
            h('button', { class: tab === 'cho' ? 'on' : '', 'aria-pressed': String(tab === 'cho'), onclick: function () { setTab('cho'); } }, 'Full syllabus'),
            h('button', { class: tab === 'vid' ? 'on' : '', 'aria-pressed': String(tab === 'vid'), onclick: function () { setTab('vid'); } }, 'My videos'))),
        h('p', { class: 'syl-note faded' }, tab === 'vid'
          ? 'Only the topics from the videos you have watched, in the order you watched them.'
          : 'Every ST2 lecture from the course handout, Lectures 14 to 26. ',
          tab !== 'vid' && window.SETUP_SQL ? h('span', {}, 'The coding sets use three small tables: ', h('button', { class: 'btn link', onclick: copyTables }, 'copy them for MySQL Workbench'), '.') : null),
        rows,
        h('footer', { class: 'foot' },
          h('button', { onclick: backup }, 'Back up my progress'),
          h('button', { onclick: restore }, 'Restore from a backup'),
          h('button', { onclick: function () { if (confirm('Clear all progress for ' + USER + '?')) { S = { q: {}, days: {} }; synced = true; save(); home(); } } }, 'Reset my progress'))));
  }
  function copyTables(e) {
    var b = e.currentTarget, sql = window.SETUP_SQL;
    (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(sql) : Promise.reject())
      .then(function () { b.textContent = 'copied'; }, function () { prompt('Copy this SQL:', sql); });
  }

  function explainBox(q, kind) {
    var title = q.sol ? 'Model solution' : kind === 'ok' ? 'Correct' : kind === 'skip' ? 'Here is how it works' : 'Not quite. Here is the easy way to see it';
    var body = q.w.length > 1 ? h('ol', {}, frag(q.w.map(function (s) { return h('li', {}, s); }))) : h('p', {}, q.w[0]);
    return h('div', { class: 'fb ' + (q.sol ? '' : kind === 'ok' ? 'ok' : 'no') },
      h('h3', {}, title),
      q.sol ? sqlPre(q.sol) : kind !== 'ok' ? h('p', {}, h('b', {}, 'Answer: '), q.o[0]) : null,
      body,
      q.tip ? h('p', { class: 'tip' }, h('mark', {}, 'Remember: ' + q.tip)) : null);
  }
  function tableEl(t) {
    var tb = h('table', { class: 'data' }), tr = h('tr', {});
    t.h.forEach(function (c) { tr.appendChild(h('th', {}, c)); }); tb.appendChild(tr);
    t.r.forEach(function (r) { var x = h('tr', {}); r.forEach(function (c) { x.appendChild(h('td', {}, c)); }); tb.appendChild(x); });
    return tb;
  }

  function quiz(list, label, more) {
    if (!list.length) return home();
    atHome = false; goBack = home;
    var i = 0, res = [];
    function render() {
      var q = list[i], opts = shuffle(q.o || []), answered = false, btns = [];
      var dots = h('div', { class: 'dots', role: 'img', 'aria-label': 'Question ' + (i + 1) + ' of ' + list.length });
      list.forEach(function (_, k) { dots.appendChild(h('i', { class: k < i ? (res[k] ? 'ok' : 'no') : k === i ? 'now' : '' })); });
      var after = h('div', {}), qmark = h('div', {});
      function answer(choice) {
        if (answered) return; answered = true;
        var ok = q.sol ? choice === true : choice === q.o[0];
        btns.forEach(function (b) {
          b.disabled = true;
          if (b._v === choice) b.classList.add('picked');
          if (b._v === q.o[0]) { b.classList.add('right'); b.lastChild.appendChild(tick(true)); }
          else if (b._v === choice) { b.classList.add('wrong'); b.lastChild.appendChild(cross(true)); }
        });
        skip.remove();
        qmark.appendChild(ok ? tick(true) : cross(true));   // the examiner's mark, in the margin
        res[i] = ok;
        var prev = S.q[q.id] || { n: 0 };
        S.q[q.id] = { n: prev.n + 1, ok: ok };
        var dk = dayKey(new Date()); S.days[dk] = (S.days[dk] || 0) + 1; save();
        var nb = h('button', { class: 'btn primary', onclick: next }, i === list.length - 1 ? 'See results' : 'Next question');
        if (!q.sol) after.appendChild(explainBox(q, ok ? 'ok' : choice == null ? 'skip' : 'no'));
        after.appendChild(nb); nb.focus();
        dots.children[i].className = ok ? 'ok' : 'no';
      }
      function next() { i++; if (i < list.length) render(); else results(); }
      var skip = h('button', { class: 'btn link skip', onclick: function () { answer(null); } }, "I'm not sure, show me how");
      var optWrap = h('div', { class: 'opts' });
      opts.forEach(function (o, k) {
        var b = h('button', { class: 'opt', onclick: function () { answer(o); } }, h('span', { class: 'bub' }, 'ABCD'.charAt(k)), h('span', { class: 'opt-t' }, o), h('span', { class: 'opt-m' }));
        b._v = o; btns.push(b); optWrap.appendChild(b);
      });
      onKey = q.sol ? null : function (e) {   // answer with A to D or 1 to 4
        if (answered || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
        var k = '1234'.indexOf(e.key); if (k < 0) k = 'abcd'.indexOf(e.key.toLowerCase());
        if (k >= 0 && k < opts.length) answer(opts[k]);
      };
      var codeUI = null;
      if (q.sol) {   // write the code, reveal the model solution, then mark yourself
        var selfMark = h('div', { class: 'acts' },
          h('button', { class: 'btn primary', onclick: function () { selfMark.remove(); answer(true); } }, 'I got it right'),
          h('button', { class: 'btn', onclick: function () { selfMark.remove(); answer(false); } }, 'I missed something'));
        var reveal = h('button', { class: 'btn primary', onclick: function () {
          reveal.remove(); after.appendChild(explainBox(q, 'ok'));
          after.appendChild(h('p', { class: 'faded', style: 'margin:0 0 12px;font-size:14.5px' }, 'Compare with your code line by line, then mark yourself honestly.'));
          after.appendChild(selfMark);
        } }, 'Show the solution');
        codeUI = h('div', {}, editor({ short: true, placeholder: 'Write your SQL here first (or in MySQL), then compare with the solution.' }), h('div', { class: 'acts', style: 'margin-top:12px' }, reveal));
      }
      show(
        top('w-narrow', homeBtn()),
        h('main', { class: 'sheet narrow' },
          dots,
          h('div', { class: 'qmeta faded' }, h('span', {}, 'Lect ' + q.topic.lect + ', ' + q.topic.title), h('span', {}, q.sol ? 'Coding, 3 marks' : ['', 'Easy', 'Medium', 'Tricky'][q.l] + ', 1 mark')),
          h('div', { class: 'has-mg' },
            h('div', { class: 'mg qno' }, h('b', {}, 'Q' + (i + 1)), h('span', {}, 'of ' + list.length), qmark),
            h('div', { class: 'q' }, q.q),
            q.t ? tableEl(q.t) : null,
            q.sol ? codeUI : optWrap, q.sol ? null : skip, after)));
    }
    function results() {
      onKey = null;
      var right = res.filter(Boolean).length, n = list.length, tc = todayCount();
      var title = right === n ? 'Perfect round' : right >= n - 1 ? 'Nearly perfect' : right >= n / 2 ? 'Good work' : 'Round done';
      var msg = right === n ? 'Every answer was right.' : right >= n / 2 ? 'The ones you missed will come back in later rounds.' : 'That is fine. Read the explanations below; these questions will come back in later rounds.';
      var missed = list.filter(function (_, k) { return !res[k]; });
      var nextList = more ? more() : [];
      var nb = nextList.length ? h('button', { class: 'btn primary', onclick: function () { quiz(nextList, label, more); } }, 'Next ' + plural(nextList.length, 'question')) : null;
      show(
        top('w-narrow', homeBtn()),
        h('main', { class: 'sheet narrow' },
          h('div', { class: 'res-h' }, h('div', {}, h('div', { class: 'faded' }, label), h('h1', {}, title)), marks(right + '/' + n, 'big')),
          h('p', { class: 'lead' }, msg + (more && !nextList.length ? ' Nothing unsolved is left here, so go Home for the next topic.' : '')),
          h('div', { class: 'acts' }, label === MOCK ? h('button', { class: 'btn primary', onclick: mockB }, 'Section B: 5 SQL queries') : nb, h('button', { class: 'btn', onclick: home }, 'Home')),
          h('div', { class: 'today' }, h('span', {}, 'Today: ' + tc + ' of ' + GOAL + ' questions'), bar(tc / GOAL * 100, tc >= GOAL ? 'full' : ''), tc >= GOAL ? h('span', { class: 'faded' }, 'Daily goal done') : null),
          missed.length ? h('h2', { class: 'miss-h' }, 'What you missed') : null,
          frag(missed.map(function (q) {
            return h('div', { class: 'miss has-mg' }, h('span', { class: 'mg' }, cross()), h('div', { class: 'q' }, q.q), q.t ? tableEl(q.t) : null, explainBox(q, 'no'));
          }))));
      (nb || app.querySelector('.acts button')).focus({ preventScroll: true });
    }
    render();
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {   // Escape goes one screen back: close the notice, else leave the current screen
      var ov = document.querySelector('.overlay');
      if (ov) ov.remove(); else if (goBack) goBack();
      return;
    }
    if (onKey) onKey(e);
  });

  // ---- SQL practice: one step-by-step flow. Answers run on real MySQL through a small relay function. ----
  // Steps start with code to complete and climb to exam level. Questions with tp:true are the photographed practice questions
  // (two sit inside the flow, the rest are optional extras at the end). Each question has test cases: case 1 is shown, the rest hidden.
  var TP = window.TESTPAD;
  function tpState(q) { return S.q['tp-' + q.n]; }
  function tpSolved(q) { var s = tpState(q); return !!(s && s.ok); }
  function tpFlow() { return TP.questions.filter(function (q) { return !q.extra; }); }
  function tpNext() { for (var i = 0; i < TP.questions.length; i++) if (!tpSolved(TP.questions[i])) return i; return 0; }   // first unsolved, flow before extras
  function tpName(q) { return q.tp ? 'Practice Question ' + q.n : q.title; }
  function runSql(sql, again) {
    return fetch(SB_URL + '/functions/v1/run-sql', { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ sql: sql }) })
      .then(function (r) { return r.json().catch(function () { throw new Error('The MySQL runner is not reachable (HTTP ' + r.status + ').'); }); })
      .then(function (d) { if (d.error || d.message) throw new Error(d.error || d.message); return d; })
      .catch(function (e) { if (again) throw e; return runSql(sql, true); });   // the free runner sometimes drops a request: retry once
  }
  // outputs are compared ignoring trailing spaces and blank lines at the ends
  function tidy(s) { return s.replace(/\r/g, '').split('\n').map(function (l) { return l.replace(/\s+$/, ''); }).join('\n').trim(); }
  // One script per run. Same layout as script() in tools-build-ladder.js: keep the two in step.
  // object (procedure/function/view): tables, the answer once, then per case: marker, fresh tables, data change, check statements.
  // each (trigger/index/transaction): per case: fresh tables, data change, the answer, marker, check statements.
  // query: per case: fresh tables, data change, marker, the answer.
  function tpScript(q, code, ks) {
    var setup = TP.setups[q.setup] + '\n', out = TP.pre + '\n', skip = null;
    function mk(k) { return "SELECT '---CASE " + (k + 1) + "---' AS '';\n"; }
    function answer() { if (skip === null) skip = out.split('\n').length - 1; out += code + '\nDELIMITER ;\n'; }
    if (q.type === 'object') { out += setup + '\n'; answer(); }
    ks.forEach(function (k) {
      var c = q.cases[k];
      if (q.type === 'object') out += mk(k) + setup + c.mut + '\n' + c.check + '\n';
      else if (q.type === 'each') { out += setup + c.mut + '\n'; answer(); out += mk(k) + c.check + '\n'; }
      else { out += setup + c.mut + '\n' + mk(k); answer(); }
    });
    return { sql: out, skip: skip };
  }
  function tpSplit(so) {
    var p = so.split(/^---CASE (\d+)---\n/m), seg = {}, last = 0;
    for (var i = 1; i < p.length; i += 2) { seg[p[i]] = p[i + 1]; last = +p[i]; }
    return { own: p[0], seg: seg, last: last };
  }

  function tpList() {
    onKey = null; atHome = false; goBack = home;
    var wrap = h('div', {}), last = '', flow = tpFlow(), done = flow.filter(tpSolved).length, next = tpNext();
    TP.questions.forEach(function (q, i) {
      if (q.stage !== last) { last = q.stage; wrap.appendChild(h('h3', { class: 'grp' }, q.stage)); }
      var s = tpState(q);
      wrap.appendChild(h('button', { class: 'tq has-mg', onclick: function () { tpQuestion(i); goBack = mockB; } },
        h('span', { class: 'mg num' }, i + 1),
        h('span', { class: 'tq-t' }, h('b', {}, tpName(q) + '. '), q.q),
        h('span', { class: 'tq-s' }, s && s.ok ? (q.tp ? marks('3/3') : tick()) : s ? h('span', { class: 'faded' }, 'tried') : i === next ? h('span', { class: 'faded' }, 'next') : null)));
    });
    show(
      top('', homeBtn()),
      h('main', { class: 'sheet' },
        h('div', { class: 'res-h' },
          h('div', {}, h('div', { class: 'faded' }, 'Section B, SQL queries'), h('h1', {}, 'SQL, step by step')),
          done ? marks(done + '/' + flow.length, 'big') : null),
        h('p', { class: 'lead' }, 'Every topic starts with code you only have to complete and climbs, one small step at a time, to the level of your paper. Your code runs on real MySQL.'),
        h('div', { class: 'acts' }, h('button', { class: 'btn primary', onclick: function () { tpQuestion(next); } }, done ? 'Continue with step ' + (next + 1) : 'Start with step 1')),
        wrap));
  }

  function tpQuestion(i) {
    onKey = null; atHome = false; goBack = tpList;
    var q = TP.questions[i], dkey = 'tp-draft-' + USER + '-' + q.n, N = q.norun ? 0 : q.cases.length, draft = null;
    try { draft = localStorage.getItem(dkey); } catch (e) {}
    var ed = editor({ value: draft != null ? draft : (q.start || ''), placeholder: 'Write your MySQL here', oninput: function (v) { try { localStorage.setItem(dkey, v); } catch (e) {} } });
    var status = h('p', { class: 'status', role: 'status' }), grid = h('div', { class: 'tgrid' + (N === 6 ? '' : ' few') }), detail = h('div', {}), extra = h('div', {}), nextBox = h('div', {});
    var res = [], solved = tpSolved(q), fresh = false;   // res per case: undefined (not run), true, false
    grid.style.gridTemplateColumns = 'repeat(' + N + ', minmax(0, 1fr)) minmax(0, 1.5fr)';
    function say(text, cls) { status.textContent = text; status.className = 'status ' + (cls || ''); }
    function drawGrid() {
      grid.innerHTML = '';
      for (var k = 0; k < N; k++) {
        var r = res[k];
        grid.appendChild(h('div', { class: 'tc' + (r === true ? ' ok' : r === false ? ' no' : ''), role: 'img', 'aria-label': 'Test case ' + (k + 1) + (k ? ', hidden' : ', shown') + (r === true ? ': passed' : r === false ? ': failed' : ': not run') },
          h('span', { class: 'tc-n' }, 'Case ' + (k + 1)), h('span', { class: 'tc-s' }, k ? 'hidden' : 'shown'),
          h('span', { class: 'tc-m' }, r === true ? tick(fresh) : r === false ? cross(fresh) : null)));
      }
      // the photographed practice questions carry marks; the steps are simply done or not
      grid.appendChild(q.tp
        ? h('div', { class: 'tc total' }, h('span', { class: 'tc-n' }, 'Marks'), h('span', { class: 'tc-s' }, 'out of 3'), h('span', { class: 'tc-m' }, solved ? marks('3') : null))
        : h('div', { class: 'tc total' }, h('span', { class: 'tc-n' }, 'Step'), h('span', { class: 'tc-s' }, solved ? 'done' : 'not done yet'), h('span', { class: 'tc-m' }, solved ? tick(fresh) : null)));
    }
    function drawNext() {   // once a step is done, the way forward is one button
      nextBox.innerHTML = '';
      if (solved && i < TP.questions.length - 1) nextBox.appendChild(h('div', { class: 'acts', style: 'margin-top:12px' }, h('button', { class: 'btn primary', onclick: function () { tpQuestion(i + 1); } }, 'Next step')));
    }
    // the shown test case: what is run, the expected output, and the user's output once there is one
    function drawDetail(mine, err) {
      if (!N) return;
      var c = q.cases[0];
      detail.innerHTML = '';
      detail.appendChild(h('div', { class: 'tcd' },
        h('h3', {}, 'Test case 1'),
        h('p', { class: 'faded' }, q.type === 'query' ? 'Your query runs on the tables shown in the question.' : 'After your code, these statements run on the tables shown in the question:'),
        q.type === 'query' ? null : sqlPre(c.check),
        h('div', { class: 'cmp' },
          h('div', {}, h('div', { class: 'cap' }, 'Expected output'), outPre(c.expected)),
          err ? h('div', {}, h('div', { class: 'cap' }, 'Your output'), h('pre', { class: 'out bad wrap' }, err))
            : mine != null ? h('div', {}, h('div', { class: 'cap' }, 'Your output'), outPre(mine, c.expected)) : null)));
    }
    function record(ok) {   // once solved, a question stays solved
      var id = 'tp-' + q.n, prev = S.q[id] || { n: 0 };
      S.q[id] = { n: prev.n + 1, ok: ok || !!prev.ok };
      var dk = dayKey(new Date()); S.days[dk] = (S.days[dk] || 0) + 1; save();
      solved = tpSolved(q);
    }
    function go(submit) {
      var code = ed.ta.value.trim();
      extra.innerHTML = '';
      if (!code) { say('Write your answer first.', 'bad'); ed.ta.focus(); return; }
      if (code.indexOf('____') >= 0) { say('Replace every ____ with your own code first.', 'bad'); ed.ta.focus(); return; }
      var ks = []; for (var k = 0; k < (submit ? N : 1); k++) ks.push(k);
      var sc = tpScript(q, code, ks);
      res = []; fresh = false; drawGrid(); drawDetail();
      say('Running on MySQL...');
      runBtn.disabled = subBtn.disabled = true;
      runSql(sc.sql).then(function (d) {
        var sp = tpSplit(d.stdout || ''), err = (d.stderr || '').trim(), errCase = 0, mine = null;
        if (err) {
          // an error stops the script. For 'each' the answer runs before its case's marker, so the error belongs to the case after the last marker;
          // otherwise it belongs to the last case that had started (0 = the answer itself failed before any case).
          errCase = q.type === 'each' ? sp.last + 1 : sp.last;
          err = err.replace(/at line (\d+)/g, function (m, n) { return errCase <= 1 && +n > sc.skip ? 'at line ' + (n - sc.skip) + ' of your answer' : m; });
        }
        ks.forEach(function (k) {
          var seg = sp.seg[k + 1];
          res[k] = seg !== undefined && !(err && (errCase === 0 || errCase === k + 1)) && tidy(seg) === q.cases[k].expected;
        });
        if (sp.seg[1] !== undefined) mine = tidy(sp.seg[1]);
        var pass = res.filter(function (x) { return x === true; }).length;
        if (submit) record(pass === N);
        else if (SYNC && USER) rpc('progress_run', { p_pin: getPin(), p_user: USER, p_qid: 'tp-' + q.n, p_ok: !!res[0] }).catch(function () {});   // backend-only count of Runs
        fresh = true; drawGrid(); drawDetail(mine, err && errCase <= 1 ? err : null); drawNext();
        if (!submit) say(res[0] ? 'Test case 1 passed. Submit to check the hidden test cases.' : err ? 'MySQL reported an error.' : 'Test case 1 failed: your output does not match the expected output.', res[0] ? 'good' : 'bad');
        else say((pass === N ? 'All ' + plural(N, 'test case') + ' passed.' + (q.tp ? ' Marks: 3 out of 3.' : ' Step done.') : pass + ' of ' + N + ' test cases passed.' + (q.tp ? ' Marks: 0 out of 3.' : ' Use the hint, or look at the solution and try again.')) +
          (err && errCase > 1 ? ' Your code raised a MySQL error in hidden test case ' + errCase + '.' : ''), pass === N ? 'good' : 'bad');
        // anything the answer printed by itself (its own SELECT or CALL) is shown, but not checked
        if (q.type === 'object' && tidy(sp.own)) extra.appendChild(h('div', { class: 'tcd' }, h('h3', {}, 'Output of your own statements'), h('p', { class: 'faded' }, 'Shown for you, not checked.'), outPre(tidy(sp.own))));
      }).catch(function (e) { say('Could not run it: ' + String(e.message || e) + ' Try again in a moment.', 'bad'); })
        .then(function () { runBtn.disabled = subBtn.disabled = false; });
    }
    var runBtn = h('button', { class: 'btn', onclick: function () { go(false); } }, 'Run');
    var subBtn = h('button', { class: 'btn primary', onclick: function () { go(true); } }, 'Submit');
    function selfMarked(ok) { record(ok); drawGrid(); drawNext(); say(ok ? 'Marked as solved.' : 'Marked as not solved yet.', ok ? 'good' : 'bad'); }
    var selfMark = h('div', { class: 'acts', style: 'margin-top:12px' },
      h('button', { class: 'btn primary', onclick: function () { selfMarked(true); } }, 'I got it right'),
      h('button', { class: 'btn', onclick: function () { selfMarked(false); } }, 'I missed something'));
    var hintBox = h('div', {});
    var hintBtn = q.hint ? h('button', { class: 'btn link', onclick: function () { hintBox.innerHTML = ''; hintBox.appendChild(h('p', { class: 'hintp' }, h('mark', {}, 'Hint: ' + q.hint))); } }, 'Show a hint') : null;
    var solBtn = h('button', { class: 'btn link', onclick: function () {
      extra.innerHTML = '';
      extra.appendChild(h('div', { class: 'tcd' }, h('h3', {}, 'Model solution'), h('p', { class: 'faded' }, q.norun ? '' : 'Read it, then close the gap in your own code and submit.'), sqlPre(q.sol), q.norun ? selfMark : null));
    } }, 'Show the solution');
    var resetBtn = q.start ? h('button', { class: 'btn link', onclick: function () { ed.ta.value = q.start; ed.ta.dispatchEvent(new Event('input')); } }, 'Reset the code') : null;

    show(
      top('w-lab',
        h('span', { class: 'faded', style: 'font-size:14px;margin-right:4px' }, 'Step ' + (i + 1) + ' of ' + TP.questions.length),
        i > 0 ? h('button', { class: 'btn small', onclick: function () { tpQuestion(i - 1); } }, 'Previous') : null,
        i < TP.questions.length - 1 ? h('button', { class: 'btn small', onclick: function () { tpQuestion(i + 1); } }, 'Next') : null,
        h('button', { class: 'btn small', onclick: tpList }, 'All steps')),
      h('div', { class: 'labbg' }, h('main', { class: 'lab' },
        h('section', { class: 'pane qpane' },
          h('div', { class: 'faded', style: 'font-size:14px' }, q.tp ? 'Practice question from your photos, 3 marks' : 'Step ' + (i + 1)),
          h('h1', { class: 'tp-h' }, tpName(q)),
          h('div', { class: 'tags' }, tag(q.stage), q.syl ? null : tag('not in the ST2 syllabus')),
          // the lesson comes before the task: what is new in this step, and its pattern
          q.learn ? h('div', { class: 'learn' }, h('b', {}, 'New in this step'), h('p', {}, q.learn.t), sqlPre(q.learn.c)) : null,
          q.learn ? h('h3', { style: 'margin-top:16px' }, 'Your task') : null,
          h('p', { class: 'tp-q' }, q.q),
          q.start ? h('p', { class: 'faded startnote' }, 'Part of the code is already in the editor. Replace each ____ with your own code.') : null,
          hintBtn, hintBox,
          h('h3', { style: 'margin-top:18px' }, 'Tables and data'), h('p', { class: 'faded' }, 'Created automatically before your code runs.'),
          sqlPre(TP.setups[q.setup])),
        h('div', { class: 'rcol' },
          h('section', { class: 'pane' },
            h('div', { class: 'pane-h' }, h('span', {}, 'MySQL'), h('span', { class: 'acts' }, resetBtn, solBtn)),
            q.norun ? h('p', { class: 'norun faded' }, 'This one cannot be run here: the MySQL runner does not allow CREATE USER, GRANT or REVOKE. Write it, compare with the solution and mark yourself.') : null,
            ed,
            q.norun ? null : h('div', { class: 'pane-f' }, h('span', { class: 'hint' }, N > 1 ? 'Run checks test case 1. Submit checks all ' + N + '.' : 'Submit checks your answer.'), runBtn, subBtn)),
          h('section', { class: 'pane' },
            h('div', { class: 'pane-h' }, h('span', {}, N ? 'Test cases' : 'Self-marked')), grid, status, nextBox, detail, extra)))));
    drawGrid(); drawDetail(); drawNext();
  }

  if (!SYNC && !USERS.length) USERS = ['Student 1', 'Student 2'];   // local preview: no server, placeholder profiles
  if (SYNC && !getPin()) gate();
  else if (USER) { S = load(); home(); pull(); }
  else chooseUser();
})();
