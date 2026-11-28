// DBMS practice app. Topic files push into window.TOPICS.
// Question shape: { l: level 1-3, q: text, o: [options, the FIRST one is correct], w: [explanation steps], tip, t: {h:[], r:[[]]} }
(function () {
  var BASE = 'dbms-practice-v1', USERS = ['Nikhil', 'Divya'], ROUND = 5, GOAL = 15;
  var app = document.getElementById('app');
  var USER = null, S = { q: {}, days: {} };
  var onKey = null;

  // Each user has their own saved progress in this browser.
  try {
    var old = localStorage.getItem(BASE);
    if (old && !localStorage.getItem(BASE + '-Nikhil')) localStorage.setItem(BASE + '-Nikhil', old);
    localStorage.removeItem(BASE);
    USER = localStorage.getItem('dbms-user');
    if (USERS.indexOf(USER) < 0) USER = null;
  } catch (e) {}
  function read(u) { try { return JSON.parse(localStorage.getItem(BASE + '-' + u)) || { q: {}, days: {} }; } catch (e) { return { q: {}, days: {} }; } }
  function load() { return read(USER); }
  function saveLocal() { try { localStorage.setItem(BASE + '-' + USER, JSON.stringify(S)); } catch (e) {} }
  function save() { saveLocal(); push(); }
  function setUser(u) { USER = u; try { localStorage.setItem('dbms-user', u); } catch (e) {} S = load(); synced = false; home(); pull(); }

  // Online sync (Supabase). Progress is always saved in this browser first, then copied to the server.
  // SB_KEY is the project's public (publishable/anon) key; it is safe to ship in the page.
  var SB_URL = 'https://ufrffnvybzvdxtlmhxbx.supabase.co', SB_KEY = 'sb_publishable_91wbGCc3cmXXRafDWPSLfA_Fsiz04ST';
  var synced = false, syncMsg = SB_KEY ? 'Connecting...' : 'Saved on this device only', pushT = null, atHome = false;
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
  function pull() {
    if (!SB_KEY || !USER) return;
    var u = USER; setMsg('Syncing...');
    sb('dbms_progress?select=data&username=eq.' + encodeURIComponent(u)).then(function (rows) {
      if (USER !== u) return;
      if (rows && rows[0]) { S = merge(S, rows[0].data); saveLocal(); }
      synced = true; push();
      if (atHome) home();
    }).catch(function () { setMsg('Offline. Saved on this device, will sync later.'); });
  }
  function push() {
    if (!SB_KEY || !USER) return;
    if (!synced) return pull();   // never upload before merging with what the server has
    clearTimeout(pushT);
    var u = USER, body = JSON.stringify({ username: u, data: S, updated_at: new Date().toISOString() });
    pushT = setTimeout(function () {
      sb('dbms_progress?on_conflict=username', { method: 'POST', body: body, keepalive: true, headers: { Prefer: 'resolution=merge-duplicates,return=minimal' } })
        .then(function () { if (USER === u) setMsg('Saved online'); })
        .catch(function () { setMsg('Offline. Saved on this device, will sync later.'); });
    }, 600);
  }

  function chooseUser() {
    onKey = null; atHome = false;
    var wrap = h('div', {});
    USERS.forEach(function (u) {
      var d = read(u), n = 0, k;
      for (k in d.q) if (d.q[k].ok) n++;
      wrap.appendChild(h('button', { class: 'big', style: 'margin:8px 0;text-align:left', onclick: function () { setUser(u); } },
        h('b', {}, u), h('span', { class: 'mute small' }, '  ' + n + ' solved')));
    });
    show(h('h1', {}, 'DBMS CE2 Practice'), h('div', { class: 'card' }, h('h2', {}, 'Who is practising?'), wrap,
      h('div', { class: 'mute small', style: 'margin-top:8px' }, 'Progress is saved separately for each person in this browser.')));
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
  function show() { app.classList.remove('wide'); app.innerHTML = ''; for (var i = 0; i < arguments.length; i++) if (arguments[i]) app.appendChild(arguments[i]); window.scrollTo(0, 0); }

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

  function bar(pct, cls) { var b = h('div', { class: 'bar ' + (cls || '') }, h('i')); b.firstChild.style.width = Math.min(100, pct) + '%'; return b; }

  // Official ST2 notice, shown inside the app in an overlay (no navigation away).
  function examDays() {
    var t = new Date(); t.setHours(0, 0, 0, 0);
    var d = Math.round((new Date(2026, 11, 5) - t) / 864e5);
    return d > 1 ? d + ' days left' : d === 1 ? 'tomorrow' : d === 0 ? 'today' : 'done';
  }
  function showNotice() {
    var box = h('div', { style: 'position:fixed;inset:0;z-index:10;background:var(--bg);display:flex;flex-direction:column' },
      h('div', { class: 'row', style: 'padding:10px 16px' },
        h('b', { class: 'grow' }, 'Official ST2 notice'),
        h('button', { class: 'primary', onclick: function () { box.remove(); } }, 'Close')),
      h('iframe', { src: 'st2-notice.pdf', title: 'Official ST2 notice', style: 'flex:1;width:100%;border:0;background:#fff' }));
    document.body.appendChild(box);
  }

  function home() {
    onKey = null; atHome = true;
    // Two views of the same question sets: the CHO lecture order, or the order of the videos watched (topics with a `vid` number).
    var tab = 'cho'; try { tab = localStorage.getItem('dbms-tab') || 'cho'; } catch (e) {}
    var list = tab === 'vid' ? TOPICS.filter(function (t) { return t.vid; }).sort(function (a, b) { return a.vid - b.vid; }) : TOPICS;
    var pool = [].concat.apply([], list.map(function (t) { return t.questions; }));
    function setTab(v) { try { localStorage.setItem('dbms-tab', v); } catch (e) {} home(); }
    var next = list.filter(function (t) { return doneCount(t) < t.questions.length; })[0] || list[0];
    var wrong = wrongList(), tc = todayCount();
    var solved = ALL.filter(function (q) { return st(q) && st(q).ok; }).length;
    show(
      h('div', { class: 'row' }, h('h1', { class: 'grow' }, 'DBMS CE2 Practice'),
        h('button', { class: 'small', onclick: showNotice }, 'Exam notice · ' + examDays()),
        h('button', { class: 'small', onclick: chooseUser }, USER + ' (switch)')),
      h('div', { class: 'mute small', id: 'sync' }, syncMsg),
      h('div', { class: 'mute' }, 'Small rounds of ' + ROUND + '. One question at a time. Answers explained simply.'),
      h('div', { class: 'stats' },
        h('div', { class: 'stat' }, h('b', {}, tc + ' / ' + GOAL), h('span', { class: 'mute small' }, 'today')),
        h('div', { class: 'stat' }, h('b', {}, streak()), h('span', { class: 'mute small' }, 'day streak')),
        h('div', { class: 'stat' }, h('b', {}, solved + ' / ' + ALL.length), h('span', { class: 'mute small' }, 'solved'))),
      h('div', { class: 'card' },
        h('h2', {}, tc ? 'Keep going' : 'Start with a short round'),
        h('div', { class: 'mute small', style: 'margin-bottom:12px' }, left(pool)
          ? 'Next up: ' + next.title + '. ' + left(pool) + ' unsolved question' + (left(pool) > 1 ? 's' : '') + ' left in this tab.'
          : 'You have solved every question in this tab. Rounds from here are repeats until new topics are added.'),
        h('button', { class: 'primary big', id: 'go', onclick: function () { startTopic(next); } }, left(pool) ? 'Start next round' : 'Repeat round'),
        bar(tc / GOAL * 100, 'good')),
      wrong.length ? h('div', { class: 'card' },
        h('div', { class: 'row' },
          h('div', { class: 'grow' }, h('h2', {}, 'Fix my mistakes'), h('div', { class: 'mute small' }, wrong.length + ' question' + (wrong.length > 1 ? 's' : '') + ' to retry')),
          h('button', { onclick: function () { quiz(shuffle(wrong).slice(0, ROUND), 'Mistakes', function () { return shuffle(wrongList()).slice(0, ROUND); }); } }, 'Retry'))) : null,
      TP ? h('div', { class: 'card' },
        h('div', { class: 'row' },
          h('div', { class: 'grow' }, h('h2', {}, 'TestPad practice set'),
            h('div', { class: 'mute small' }, TP.questions.length + ' SQL questions given for practice. Real MySQL, 1 visible and 5 hidden test cases each. ' + tpPassed() + ' / ' + TP.questions.length + ' solved.')),
          h('button', { class: 'primary', onclick: tpList }, 'Open'))) : null,
      window.SETUP_SQL ? h('div', { class: 'card' },
        h('div', { class: 'row' },
          h('div', { class: 'grow' }, h('h2', {}, 'Practice tables for MySQL'), h('div', { class: 'mute small' }, 'Coding questions use these tables. Run this once in MySQL so you can test your answers for real.')),
          h('button', { onclick: function (e) { var b = e.target; navigator.clipboard.writeText(window.SETUP_SQL).then(function () { b.textContent = 'Copied'; }, function () { prompt('Copy this SQL:', window.SETUP_SQL); }); } }, 'Copy SQL'))) : null,
      h('div', { class: 'row', style: 'margin-top:26px' },
        h('button', { class: tab === 'cho' ? 'primary' : '', onclick: function () { setTab('cho'); } }, 'Full CE2 syllabus (CHO)'),
        h('button', { class: tab === 'vid' ? 'primary' : '', onclick: function () { setTab('vid'); } }, 'My videos')),
      h('div', { class: 'mute small', style: 'margin-top:8px' }, tab === 'vid'
        ? 'Only the topics from the videos you have watched, in the order you watched them.'
        : 'Every CE2 lecture (CHO Lectures 14 to 26), MCQ and coding.'),
      h('div', {}, list.map(function (t) {
        var d = doneCount(t), n = t.questions.length;
        return h('div', { class: 'card' },
          h('div', { class: 'row' },
            h('div', { class: 'grow' },
              h('span', { class: 'chip' }, tab === 'vid' ? 'Video ' + t.vid : 'CHO Lect ' + t.lect),
              h('h2', { style: 'margin-top:6px' }, t.title),
              h('div', { class: 'mute small' }, t.sub),
              h('div', { class: 'mute small' }, d + ' / ' + n + ' solved' + (d === n ? ' (done)' : ''))),
            h('button', { onclick: function () { startTopic(t); } }, d === n ? 'Repeat (all solved)' : d ? 'Continue' : 'Start')),
          bar(d / n * 100, d === n ? 'good' : ''));
      }).reduce(function (f, el) { f.appendChild(el); return f; }, document.createDocumentFragment())),
      h('div', { class: 'row' },
        h('button', { class: 'link small', onclick: backup }, 'Back up my progress'),
        h('button', { class: 'link small', onclick: restore }, 'Restore from backup'),
        h('button', { class: 'link small', onclick: function () { if (confirm('Clear all progress for ' + USER + '?')) { S = { q: {}, days: {} }; synced = true; save(); home(); } } }, 'Reset progress'))
    );
    var go = document.getElementById('go'); if (go) go.focus();
  }

  function startTopic(t) { quiz(pick(t.questions, ROUND, true), t.title, function () { return pick(t.questions, ROUND); }); }

  function explainBox(q, kind) {
    var title = q.sol ? 'Model solution' : kind === 'ok' ? 'Correct' : kind === 'skip' ? 'No problem. Here is how it works:' : 'Not quite. Here is the easy way to see it:';
    var body = q.w.length > 1
      ? h('ol', {}, q.w.map(function (s) { return h('li', {}, s); }).reduce(function (f, el) { f.appendChild(el); return f; }, document.createDocumentFragment()))
      : h('p', {}, q.w[0]);
    return h('div', { class: 'explain ' + (q.sol ? '' : kind === 'ok' ? 'ok' : 'no') },
      h('h3', {}, title),
      q.sol ? h('pre', {}, q.sol) : kind !== 'ok' ? h('p', {}, h('b', {}, 'Answer: '), q.o[0]) : null,
      body,
      q.tip ? h('div', { class: 'tip' }, 'Remember: ' + q.tip) : null);
  }

  function tableEl(t) {
    var tb = h('table', {}), tr = h('tr', {});
    t.h.forEach(function (c) { tr.appendChild(h('th', {}, c)); }); tb.appendChild(tr);
    t.r.forEach(function (r) { var x = h('tr', {}); r.forEach(function (c) { x.appendChild(h('td', {}, c)); }); tb.appendChild(x); });
    return tb;
  }

  function quiz(list, label, more) {
    if (!list.length) return home();
    atHome = false;
    var i = 0, res = [];
    function render() {
      var q = list[i], opts = shuffle(q.o || []), answered = false, btns = [];
      var dots = h('div', { class: 'dots' });
      list.forEach(function (_, k) { dots.appendChild(h('i', { class: k < i ? (res[k] ? 'ok' : 'no') : k === i ? 'now' : '' })); });
      var after = h('div', {});
      function answer(choice) {
        if (answered) return; answered = true;
        var ok = q.sol ? choice === true : choice === q.o[0];
        btns.forEach(function (b) {
          b.disabled = true;
          if (b._v === q.o[0]) b.classList.add('right');
          else if (b._v === choice) b.classList.add('wrong');
        });
        skip.remove();
        res[i] = ok;
        var prev = S.q[q.id] || { n: 0 };
        S.q[q.id] = { n: prev.n + 1, ok: ok };
        var dk = dayKey(new Date()); S.days[dk] = (S.days[dk] || 0) + 1; save();
        var last = i === list.length - 1;
        var nb = h('button', { class: 'primary big', onclick: next }, last ? 'See results' : 'Next question');
        if (!q.sol) after.appendChild(explainBox(q, ok ? 'ok' : choice == null ? 'skip' : 'no'));
        after.appendChild(nb); nb.focus();
        dots.children[i].className = ok ? 'ok' : 'no';
      }
      function next() { i++; if (i < list.length) render(); else results(); }
      var skip = h('button', { class: 'link', onclick: function () { answer(null); } }, "I'm not sure, show me how");
      var optWrap = h('div', {});
      opts.forEach(function (o, k) {
        var b = h('button', { class: 'opt', onclick: function () { answer(o); } }, h('span', { class: 'k' }, k + 1), h('span', {}, o));
        b._v = o; btns.push(b); optWrap.appendChild(b);
      });
      onKey = q.sol ? null : function (e) {
        if (!answered && e.key >= '1' && e.key <= String(opts.length)) answer(opts[+e.key - 1]);
      };
      var codeUI = null;
      if (q.sol) {   // write the code, reveal the model solution, then mark yourself
        var marks = h('div', { class: 'row', style: 'margin-bottom:12px' },
          h('button', { class: 'primary grow', onclick: function () { marks.remove(); answer(true); } }, 'I got it right'),
          h('button', { class: 'grow', onclick: function () { marks.remove(); answer(false); } }, 'I missed something'));
        var reveal = h('button', { class: 'primary big', onclick: function () {
          reveal.remove(); after.appendChild(explainBox(q, 'ok'));
          after.appendChild(h('div', { class: 'mute small', style: 'margin-bottom:8px' }, 'Compare with your code line by line, then mark yourself honestly.'));
          after.appendChild(marks);
        } }, 'Show solution');
        codeUI = h('div', {}, h('textarea', { rows: 9, spellcheck: 'false', placeholder: 'Write your SQL here first (or in MySQL), then compare with the solution.' }), reveal);
      }
      show(
        h('div', { class: 'row' },
          h('button', { class: 'link small', onclick: home }, 'Home'),
          h('div', { class: 'grow' }),
          h('span', { class: 'chip' }, q.sol ? 'Coding · 3 marks' : ['', 'Easy', 'Medium', 'Tricky'][q.l]),
          h('span', { class: 'mute small' }, (i + 1) + ' of ' + list.length)),
        dots,
        h('div', { class: 'mute small' }, 'CHO Lect ' + q.topic.lect + ' · ' + q.topic.title),
        h('div', { class: 'q' }, q.q),
        q.t ? tableEl(q.t) : null,
        q.sol ? codeUI : optWrap, q.sol ? null : skip, after);
    }
    function results() {
      onKey = null;
      var right = res.filter(Boolean).length, n = list.length, tc = todayCount();
      var msg = right === n ? 'Perfect round.' : right >= n - 1 ? 'Nearly perfect.' : right >= n / 2 ? 'Good work. The missed ones will come back later.' : 'That is fine. Read the explanations below, they will come back later.';
      var missed = list.filter(function (_, k) { return !res[k]; });
      var nextList = more ? more() : [];
      var nb = nextList.length ? h('button', { class: 'primary big', onclick: function () { quiz(nextList, label, more); } }, 'Next ' + nextList.length + ' question' + (nextList.length > 1 ? 's' : '')) : null;
      var missWrap = h('div', {});
      missed.forEach(function (q) {
        missWrap.appendChild(h('div', { class: 'miss' }, h('div', { class: 'mq' }, q.q), q.t ? tableEl(q.t) : null, explainBox(q, 'no')));
      });
      show(
        h('div', { class: 'card', style: 'text-align:center' },
          h('div', { class: 'mute' }, label),
          h('div', { class: 'score' }, right + ' / ' + n),
          h('div', {}, msg),
          more && !nextList.length ? h('div', { style: 'margin-top:8px' }, h('b', {}, 'Nothing unsolved left here. Go Home for the next topic.')) : null,
          h('div', { class: 'mute small', style: 'margin-top:10px' }, 'Today: ' + tc + ' / ' + GOAL + (tc >= GOAL ? '. Daily goal done.' : '')),
          bar(tc / GOAL * 100, 'good')),
        nb,
        h('button', { class: 'big', style: 'margin-top:10px', onclick: home }, 'Home'),
        missed.length ? h('div', { class: 'card' }, h('h2', {}, 'What you missed'), missWrap) : null);
      (nb || app.querySelector('button')).focus();
    }
    render();
  }

  document.addEventListener('keydown', function (e) { if (onKey) onKey(e); });
  // ---- TestPad practice set: answers run on real MySQL through a small relay function ----
  // Each question has 6 test cases: case 1 is shown, 2 to 6 are hidden. Marks only when all 6 pass.
  var TP = window.TESTPAD;
  function tpState(q) { return S.q['tp-' + q.n]; }
  function tpPassed() { return TP.questions.filter(function (q) { return tpState(q) && tpState(q).ok; }).length; }
  function runSql(sql, again) {
    return fetch(SB_URL + '/functions/v1/run-sql', { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ sql: sql }) })
      .then(function (r) { return r.json().catch(function () { throw new Error('The MySQL runner is not reachable (HTTP ' + r.status + ').'); }); })
      .then(function (d) { if (d.error || d.message) throw new Error(d.error || d.message); return d; })
      .catch(function (e) { if (again) throw e; return runSql(sql, true); });   // the free runner sometimes drops a request: retry once
  }
  // outputs are compared ignoring trailing spaces and blank lines at the ends
  function tidy(s) { return s.replace(/\r/g, '').split('\n').map(function (l) { return l.replace(/\s+$/, ''); }).join('\n').trim(); }
  // One script per run. Same layout as script() in tools-build-testcases.js: keep the two in step.
  // Procedures/functions/views: tables, the answer once, then per case: marker, fresh tables, data change, check statements.
  // Plain queries: per case: fresh tables, data change, marker, the answer.
  function tpScript(q, code, ks) {
    var setup = TP.setups[q.setup] + '\n', out = TP.pre + '\n', skip = null;
    function mk(k) { return "SELECT '---CASE " + (k + 1) + "---' AS '';\n"; }
    if (q.type === 'object') { out += setup + '\n'; skip = out.split('\n').length - 1; out += code + '\nDELIMITER ;\n'; }
    ks.forEach(function (k) {
      var c = q.cases[k];
      if (q.type === 'object') out += mk(k) + setup + c.mut + '\n' + c.check + '\n';
      else { out += setup + c.mut + '\n' + mk(k); if (skip === null) skip = out.split('\n').length - 1; out += code + '\nDELIMITER ;\n'; }
    });
    return { sql: out, skip: skip };
  }
  function tpSplit(so) {
    var p = so.split(/^---CASE (\d+)---\n/m), seg = {}, last = 0;
    for (var i = 1; i < p.length; i += 2) { seg[p[i]] = p[i + 1]; last = +p[i]; }
    return { own: p[0], seg: seg, last: last };
  }

  function tpList() {
    onKey = null; atHome = false;
    var wrap = h('div', {}), last = '';
    TP.questions.forEach(function (q, i) {
      if (q.topic !== last) {
        last = q.topic;
        wrap.appendChild(h('h2', { style: 'margin-top:22px' }, q.topic, q.syl ? null : h('span', { class: 'chip', style: 'margin-left:8px' }, 'not in ST2 syllabus')));
      }
      var st = tpState(q);
      wrap.appendChild(h('button', { class: 'opt', onclick: function () { tpQuestion(i); } },
        h('span', { class: 'k' }, q.n), h('span', { class: 'grow' }, q.q.length > 110 ? q.q.slice(0, 110) + '...' : q.q),
        h('span', { class: 'chip' + (st && st.ok ? ' ok' : '') }, st ? (st.ok ? '3 / 3' : '0 / 3') : 'New')));
    });
    show(
      h('div', { class: 'row' }, h('button', { class: 'link small', onclick: home }, 'Home'), h('div', { class: 'grow' }),
        h('span', { class: 'mute small' }, tpPassed() + ' / ' + TP.questions.length + ' solved · ' + tpPassed() * 3 + ' marks')),
      h('h1', {}, 'TestPad practice set'),
      h('div', { class: 'mute' }, 'The ' + TP.questions.length + ' SQL questions given for practice, 3 marks each. One test case is shown and five are hidden. You get the marks only when all six pass.'),
      wrap);
  }

  function tpQuestion(i) {
    onKey = null; atHome = false;
    var q = TP.questions[i], dkey = 'tp-draft-' + USER + '-' + q.n, st = tpState(q), N = q.norun ? 0 : q.cases.length;
    var ta = h('textarea', { rows: 14, spellcheck: 'false', placeholder: 'Write your MySQL here' });
    try { ta.value = localStorage.getItem(dkey) || ''; } catch (e) {}
    ta.addEventListener('input', function () { try { localStorage.setItem(dkey, ta.value); } catch (e) {} });
    ta.addEventListener('keydown', function (e) { if (e.key === 'Tab') { e.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end'); } });

    var status = h('div', { class: 'small', style: 'margin:8px 0' }, N ? 'Run checks test case 1. Submit checks all ' + N + '.' : '');
    var chips = h('div', { class: 'cases' }), detail = h('div', {}), extra = h('div', {});
    var res = [];   // per case: undefined (not run), true, false
    function drawChips() {
      chips.innerHTML = '';
      for (var k = 0; k < N; k++) chips.appendChild(h('span', { class: 'case' + (res[k] === true ? ' ok' : res[k] === false ? ' no' : '') },
        'Test case ' + (k + 1) + (k ? ' (hidden)' : '') + (res[k] === true ? ': passed' : res[k] === false ? ': failed' : '')));
    }
    // the visible test case: what is run, the expected output, and the user's output once there is one
    function drawDetail(mine, err) {
      if (!N) return;
      var c = q.cases[0];
      detail.innerHTML = '';
      detail.appendChild(h('div', { class: 'tcbox' },
        h('b', {}, 'Test case 1'),
        h('div', { class: 'mute small', style: 'margin:4px 0 8px' }, q.type === 'object' ? 'After your code, this is run on the tables shown in the question:' : 'Your query is run on the tables shown in the question.'),
        q.type === 'object' ? h('pre', {}, c.check) : null,
        h('div', { class: 'small' }, h('b', {}, 'Expected output')), h('pre', {}, c.expected || '(no rows)'),
        mine != null || err ? h('div', { class: 'small' }, h('b', {}, 'Your output')) : null,
        err ? h('pre', { class: 'bad', style: 'white-space:pre-wrap' }, err) : mine != null ? h('pre', { class: res[0] ? 'good' : 'bad' }, mine || '(no rows)') : null));
    }
    function record(ok) {   // once solved, a question stays solved
      var id = 'tp-' + q.n, prev = S.q[id] || { n: 0 };
      S.q[id] = { n: prev.n + 1, ok: ok || !!prev.ok };
      var dk = dayKey(new Date()); S.days[dk] = (S.days[dk] || 0) + 1; save();
    }
    function go(submit) {
      var code = ta.value.trim();
      extra.innerHTML = '';
      if (!code) { status.textContent = 'Write your answer first.'; return; }
      var ks = []; for (var k = 0; k < (submit ? N : 1); k++) ks.push(k);
      var sc = tpScript(q, code, ks);
      res = []; drawChips(); drawDetail();
      status.textContent = 'Running on MySQL...';
      runBtn.disabled = subBtn.disabled = true;
      runSql(sc.sql).then(function (d) {
        var sp = tpSplit(d.stdout || ''), err = (d.stderr || '').trim(), errCase = 0, mine = null;
        if (err) {
          // an error stops the script: it belongs to the last case that had started (0 = the answer itself failed before any case)
          errCase = sp.last;
          err = err.replace(/at line (\d+)/g, function (m, n) { return errCase <= 1 && +n > sc.skip ? 'at line ' + (n - sc.skip) + ' of your answer' : m; });
        }
        ks.forEach(function (k) {
          var seg = sp.seg[k + 1];
          res[k] = seg !== undefined && !(err && (errCase === 0 || errCase === k + 1)) && tidy(seg) === q.cases[k].expected;
        });
        if (sp.seg[1] !== undefined) mine = tidy(sp.seg[1]);
        drawChips(); drawDetail(mine, err && errCase <= 1 ? err : null);
        var pass = res.filter(function (x) { return x === true; }).length;
        if (!submit) status.textContent = res[0] ? 'Test case 1 passed. Submit to check the hidden test cases.' : err ? 'MySQL error.' : 'Test case 1 failed: your output does not match the expected output.';
        else {
          var all = pass === N; record(all);
          status.textContent = (all ? 'All ' + N + ' test cases passed. Marks: 3 / 3.' : pass + ' of ' + N + ' test cases passed. Marks: 0 / 3.') +
            (err && errCase > 1 ? ' Your code raised a MySQL error in hidden test case ' + errCase + '.' : '');
        }
        status.className = 'small ' + ((submit ? pass === N : res[0]) ? 'goodtxt' : 'badtxt');
        // anything the answer printed by itself (its own SELECT or CALL) is shown, but not checked
        if (q.type === 'object' && tidy(sp.own)) extra.appendChild(h('div', { class: 'tcbox' }, h('b', {}, 'Output of your own statements (not checked)'), h('pre', {}, tidy(sp.own))));
      }).catch(function (e) { status.textContent = 'Could not run it: ' + String(e.message || e) + ' Try again in a moment.'; status.className = 'small badtxt'; })
        .then(function () { runBtn.disabled = subBtn.disabled = false; });
    }
    var runBtn = h('button', { onclick: function () { go(false); } }, 'Run');
    var subBtn = h('button', { class: 'primary', onclick: function () { go(true); } }, 'Submit');
    var selfMark = h('div', { class: 'row', style: 'margin-top:10px' },
      h('button', { class: 'primary grow', onclick: function () { record(true); status.textContent = 'Marked as solved.'; } }, 'I got it right'),
      h('button', { class: 'grow', onclick: function () { record(false); status.textContent = 'Marked as not solved yet.'; } }, 'I missed something'));
    var solBtn = h('button', { class: 'link', onclick: function () { extra.innerHTML = ''; extra.appendChild(h('div', { class: 'tcbox' }, h('b', {}, 'Model solution'), h('pre', {}, q.sol), q.norun ? selfMark : null)); } }, 'Show solution');

    show(
      h('div', { class: 'row', style: 'margin-bottom:12px' },
        h('button', { class: 'link small', onclick: tpList }, 'All questions'), h('div', { class: 'grow' }),
        st ? h('span', { class: 'chip' + (st.ok ? ' ok' : '') }, st.ok ? 'Solved · 3 / 3' : 'Tried · 0 / 3') : null,
        i > 0 ? h('button', { class: 'small', onclick: function () { tpQuestion(i - 1); } }, 'Previous') : null,
        i < TP.questions.length - 1 ? h('button', { class: 'small', onclick: function () { tpQuestion(i + 1); } }, 'Next') : null),
      h('div', { class: 'tp' },
        h('div', { class: 'pane left' },
          h('div', { class: 'mute small' }, 'CODING · 3 marks'),
          h('h2', { style: 'margin:2px 0 10px' }, 'Practice Question ' + q.n),
          h('div', { class: 'row', style: 'margin-bottom:10px' }, h('span', { class: 'chip' }, q.topic), q.syl ? null : h('span', { class: 'chip' }, 'not in ST2 syllabus')),
          h('div', { style: 'white-space:pre-line;margin-bottom:14px' }, q.q),
          h('div', { class: 'mute small', style: 'margin-bottom:6px' }, 'Tables and data (created automatically before your code runs)'),
          h('pre', { style: 'max-height:46vh;overflow:auto' }, TP.setups[q.setup])),
        h('div', {},
          h('div', { class: 'pane' },
            h('div', { class: 'row', style: 'margin-bottom:8px' }, h('span', { class: 'chip' }, 'MySQL'), h('div', { class: 'grow' }), solBtn),
            q.norun ? h('div', { class: 'mute small', style: 'margin-bottom:8px' }, 'This one cannot be run here: the MySQL runner does not allow CREATE USER, GRANT or REVOKE. Write it, compare with the solution and mark yourself.') : null,
            ta,
            h('div', { class: 'row' }, h('div', { class: 'grow' }), q.norun ? null : runBtn, q.norun ? null : subBtn)),
          h('div', { class: 'pane', style: 'margin-top:14px' },
            h('b', {}, N ? 'Test cases' : 'Result'), chips, status, detail, extra))));
    app.classList.add('wide');
    drawChips(); drawDetail();
  }

  if (USER) { S = load(); home(); pull(); } else chooseUser();
})();
