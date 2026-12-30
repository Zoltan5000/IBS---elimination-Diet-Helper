/*
 * IBS Domination: Migraine mode.
 * A headache diary built on NICE CG150 (what to record, for at least 8 weeks),
 * a trigger tracker built on the published trigger studies, a one-at-a-time
 * trigger test, a medication-day counter for medication overuse headache, and
 * a summary for the doctor. It never diagnoses. Sources: docs/SOURCES.md,
 * "Migraine". All data stays in this browser (localStorage key ibs-migraine-v1).
 */
(function () {
  'use strict';

  var KEY = 'ibs-migraine-v1', PROGRAM_KEY = 'ibs-program';
  var TABS = ['today', 'log', 'report', 'learn'];
  var DIARY_DAYS = 56, TEST_DAYS = 28;

  var SRC = {
    nice: 'https://www.nice.org.uk/guidance/cg150/chapter/Recommendations',
    snnoop: 'https://pubmed.ncbi.nlm.nih.gov/30587518/',
    kelman: 'https://pubmed.ncbi.nlm.nih.gov/17403039/',
    hindiyeh: 'https://pubmed.ncbi.nlm.nih.gov/32449944/',
    martin: 'https://pubmed.ncbi.nlm.nih.gov/27699780/',
    poboz: 'https://pubmed.ncbi.nlm.nih.gov/41228543/'
  };

  // Possible triggers. pct: share of 1,207 people with migraine who reported it (Kelman 2007).
  var TRIGGERS = [
    { id: 'stress', label: 'Stress', pct: 79.7, src: SRC.kelman },
    { id: 'period', label: 'Period', pct: 65.1, note: 'hormones, in women', src: SRC.kelman },
    { id: 'skipmeal', label: 'Skipped or late meal', pct: 57.3, note: 'not eating', src: SRC.kelman },
    { id: 'weather', label: 'Weather change', pct: 53.2, src: SRC.kelman },
    { id: 'sleep', label: 'Bad sleep', pct: 49.8, src: SRC.kelman },
    { id: 'smell', label: 'Strong smell or perfume', pct: 43.7, src: SRC.kelman },
    { id: 'neck', label: 'Neck pain', pct: 38.4, src: SRC.kelman },
    { id: 'light', label: 'Bright or flickering light', pct: 38.1, src: SRC.kelman },
    { id: 'alcohol', label: 'Alcohol', pct: 37.8, src: SRC.kelman, food: true },
    { id: 'smoke', label: 'Smoke', pct: 35.7, src: SRC.kelman },
    { id: 'lie', label: 'Slept in late', pct: 32.0, src: SRC.kelman },
    { id: 'heat', label: 'Heat', pct: 30.3, src: SRC.kelman },
    { id: 'exercise', label: 'Hard exercise', pct: 22.1, src: SRC.kelman },
    { id: 'cafmore', label: 'More caffeine than usual', src: SRC.hindiyeh, food: true },
    { id: 'cafless', label: 'Less caffeine than usual', note: 'caffeine withdrawal', src: SRC.martin, food: true },
    { id: 'msg', label: 'MSG', note: 'monosodium glutamate', src: SRC.martin, food: true },
    { id: 'aspartame', label: 'Aspartame (diet drinks)', src: SRC.martin, food: true }
  ];
  var T = {}; TRIGGERS.forEach(function (t) { T[t.id] = t; });

  var SYMS = [['nausea', 'Nausea'], ['vomit', 'Vomiting'], ['lightsens', 'Light hurts'], ['soundsens', 'Noise hurts']];
  // Typical aura symptoms, as NICE lists them
  var AURA = [['visual', 'Flickering lights, spots, lines or patchy vision'], ['numb', 'Numbness or pins and needles'], ['speech', 'Trouble speaking']];
  // Medicine groups NICE uses for medication overuse headache:
  // triptans, opioids, ergots or combination painkillers on 10+ days a month,
  // or paracetamol, aspirin or an NSAID on 15+ days a month.
  var MEDS = [
    ['simple', 'Paracetamol, aspirin or ibuprofen (or another NSAID)', 15],
    ['triptan', 'A triptan (like sumatriptan)', 10],
    ['combo', 'A combination painkiller (like one with codeine or caffeine)', 10],
    ['opioid', 'An opioid', 10],
    ['other', 'Something else', 0]
  ];
  var MEDLIMIT = {}; MEDS.forEach(function (m) { MEDLIMIT[m[0]] = m[2]; });
  // NICE 1.1.1 and the SNNOOP10 red flags: these need urgent medical help
  var URGENT = [
    ['sudden', 'Came on suddenly and was at its worst within 5 minutes'],
    ['deficit', 'New weakness, numbness, confusion or trouble speaking that isn\'t my usual aura'],
    ['fever', 'Getting worse, with a fever'],
    ['injury', 'Started after a recent head injury']
  ];

  var TIPS = [
    ['A headache diary works best when you keep it for at least 8 weeks. NICE recommends it.', SRC.nice],
    ['Log the days without a headache too. They\'re how the app tells triggers apart from coincidence.', ''],
    ['In a study of 1,207 people with migraine, stress was the most common trigger (about 80%), then hormones in women and not eating.', SRC.kelman],
    ['Try not to skip meals. "Not eating" was reported as a trigger by 57% of people in a large study.', SRC.kelman],
    ['Alcohol and caffeine are the diet triggers most often linked to more migraine attacks.', SRC.hindiyeh],
    ['Cutting caffeine suddenly can trigger headaches too. Change it slowly.', SRC.martin],
    ['Painkillers on too many days can cause their own headaches. The app counts your medicine days for you.', SRC.nice],
    ['Test one suspected trigger at a time. Change several things at once and you won\'t know which one helped.', ''],
    ['A Mediterranean-style diet is linked to fewer migraine days in observational studies.', SRC.poboz]
  ];
  var QUOTES = [
    { t: 'Begin at the beginning, and go on till you come to the end: then stop.', who: 'the King', src: 'Lewis Carroll, Alice\'s Adventures in Wonderland (1865)' },
    { t: 'Isn\'t it nice to think that tomorrow is a new day with no mistakes in it yet?', who: 'Anne', src: 'L. M. Montgomery, Anne of Green Gables (1908)' },
    { t: 'I\'m not afraid of storms, for I\'m learning how to sail my ship.', who: 'Amy', src: 'Louisa May Alcott, Little Women (1868)' },
    { t: 'You have plenty of courage, I am sure. All you need is confidence in yourself.', who: 'Oz', src: 'L. Frank Baum, The Wonderful Wizard of Oz (1900)' }
  ];

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function iso(d) { var m = d.getMonth() + 1, x = d.getDate(); return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (x < 10 ? '0' : '') + x; }
  function today() { return iso(new Date()); }
  function parse(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return iso(d); }
  function diff(a, b) { return Math.round((parse(b) - parse(a)) / 864e5); }
  function nice(s) { return parse(s).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }); }
  function readMore(url, text) { return url ? '<p class="read-more"><a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(text || 'Read more') + ' ↗</a></p>' : ''; }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function pct(x) { return Math.round(x * 100) + '%'; }

  /* ---------- state ---------- */
  function fresh() { return { v: 1, onboarded: false, periods: false, start: '', days: {}, test: null, tests: [], sound: false, apptDate: '' }; }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1 && s.days) return s; } catch (e) { /* ignore */ }
    return fresh();
  }
  var state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { toast('Not saving: open the app in a normal browser window.'); } }
  function blank() { return { headache: false, pain: 0, hours: '', sym: [], aura: [], meds: [], helped: '', trig: [], urgent: [], food: '', notes: '', logged: false }; }
  function peek(d) { return state.days[d]; }
  function logged() { return Object.keys(state.days).filter(function (d) { return state.days[d].logged; }).sort(); }
  function inLast(n) { var from = addDays(today(), -(n - 1)); return logged().filter(function (d) { return d >= from; }); }
  function hDays(list) { return list.filter(function (d) { return state.days[d].headache; }); }
  function medDays(list, id) { return list.filter(function (d) { return state.days[d].meds.indexOf(id) !== -1; }).length; }
  function freeStreak() {
    var n = 0, d = today();
    if (!peek(d) || !peek(d).logged) d = addDays(d, -1);
    while (peek(d) && peek(d).logged && !peek(d).headache) { n++; d = addDays(d, -1); }
    return n;
  }
  function diaryDay() { return state.start ? Math.min(DIARY_DAYS, diff(state.start, today()) + 1) : 0; }

  /* ---------- shared pixel bits ---------- */
  var SPRITE = ['...BBBBBB...', '..BBBBBBBB..', '.BBBBBBBBBB.', '.BWWBBBBWWB.', 'BBWKBBBBWKBB', 'BBBBBBBBBBBB', 'BPBBBKKBBBPB', 'BBBBBBBBBBBB', '.BBBBBBBBBB.', '..BBBBBBBB..', '..DD....DD..', '.DDD....DDD.'];
  var PAL = { B: '#c084fc', W: '#ffffff', K: '#1b1b2f', P: '#f9a8d4', D: '#6b21a8' };
  function sprite(size) {
    var r = '';
    SPRITE.forEach(function (row, y) { for (var x = 0; x < row.length; x++) if (PAL[row[x]]) r += '<rect x="' + x + '" y="' + y + '" width="1.02" height="1.02" fill="' + PAL[row[x]] + '"/>'; });
    return '<svg class="buddy" viewBox="0 0 12 12" width="' + size + '" height="' + size + '" shape-rendering="crispEdges" aria-hidden="true">' + r + '</svg>';
  }
  function ring(value, max, label, sub) {
    var r = 40, c = 2 * Math.PI * r, f = Math.max(0, Math.min(1, max ? value / max : 0));
    return '<svg class="ring" viewBox="0 0 96 96" aria-hidden="true"><circle class="track" cx="48" cy="48" r="' + r + '"/>' +
      '<circle class="bar" cx="48" cy="48" r="' + r + '" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - f)) + '"/>' +
      '<circle class="gaps" cx="48" cy="48" r="' + r + '" stroke-dasharray="2.4 ' + (c / 24 - 2.4).toFixed(2) + '"/>' +
      '<text x="48" y="' + (sub ? 44 : 48) + '">' + esc(label) + '</text>' + (sub ? '<text class="ring-sub" x="48" y="64">' + esc(sub) + '</text>' : '') + '</svg>';
  }
  function blocks(done, total, labels) {
    var n = total, at = Math.max(0, Math.min(n - 1, done - 1)), b = '';
    for (var i = 0; i < n; i++) b += '<i class="' + (i < done ? 'on' : '') + (i === at ? ' at' : '') + '"></i>';
    return '<div class="hero-track" style="--n:' + n + '"><div class="ht-runner" style="left:calc((100% / ' + n + ') * ' + at + ' + (100% / ' + n + ') / 2)">' + sprite(26) + '</div><div class="ht-blocks">' + b + '</div>' +
      (labels ? '<div class="ht-labels">' + labels.map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</div>' : '') + '</div>';
  }
  var toastTimer;
  function toast(msg) { var t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600); }
  function coinSound() {
    if (!state.sound) return;
    try {
      var A = window.AudioContext || window.webkitAudioContext, a = new A();
      [[988, 0, .08], [1319, .08, .25]].forEach(function (n) {
        var o = a.createOscillator(), g = a.createGain(); o.type = 'square'; o.frequency.value = n[0];
        g.gain.setValueAtTime(.06, a.currentTime + n[1]); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + n[1] + n[2]);
        o.connect(g); g.connect(a.destination); o.start(a.currentTime + n[1]); o.stop(a.currentTime + n[1] + n[2]);
      });
    } catch (e) { /* no audio */ }
  }
  function quoteCard() {
    var q = QUOTES[parse(today()).getDate() % QUOTES.length];
    return '<div class="quote-card"><figure class="quote"><blockquote>“' + esc(q.t) + '”</blockquote><figcaption>' + esc(q.who) + ', <cite>' + esc(q.src) + '</cite></figcaption></figure></div>';
  }
  function tipCard() {
    var t = TIPS[(logged().length + parse(today()).getDate()) % TIPS.length];
    return '<div class="say"><div class="say-who">' + sprite(40) + '</div><div class="say-box"><span class="say-name"><img class="bulb" src="icons/light-bulb.png" alt="" width="12" height="12">Tip</span><p>' + esc(t[0]) + '</p>' + readMore(t[1]) + '</div></div>';
  }

  /* ---------- warning cards ---------- */
  function urgentCard() {
    return '<div class="card alert k-alert"><h2>Get help now</h2>' +
      '<p><b>Call emergency services or go to an emergency department</b> if a headache:</p><ul>' +
      URGENT.map(function (u) { return '<li>' + esc(u[1]) + '</li>'; }).join('') + '</ul>' +
      '<p class="small">NICE lists these as signs that a headache needs checking for another cause. A headache that\'s very different from your usual ones counts too.</p>' +
      '<p class="read-more"><span>Read more:</span> <a href="' + SRC.nice + '" target="_blank" rel="noopener">NICE CG150, 1.1.1 ↗</a> <a href="' + SRC.snnoop + '" target="_blank" rel="noopener">Red flags for headaches (Neurology, 2019) ↗</a></p></div>';
  }
  function medCheck() {
    var last = inLast(30), warn = [];
    MEDS.forEach(function (m) {
      if (!m[2]) return;
      var n = medDays(last, m[0]);
      if (n >= m[2] - 2) warn.push({ m: m, n: n, over: n >= m[2] });
    });
    return warn;
  }
  function medCard() {
    var w = medCheck(); if (!w.length) return '';
    var over = w.some(function (x) { return x.over; });
    return '<div class="card warn"><h2>' + (over ? 'Talk to your doctor about your medicine days' : 'Heads up: medicine days') + '</h2>' +
      '<p>In the last 30 days: ' + w.map(function (x) { return esc(x.m[1].split(' (')[0]) + ' on ' + plural(x.n, 'day'); }).join('; ') + '.</p>' +
      '<p class="small">NICE says taking triptans, opioids or combination painkillers on 10 or more days a month, or paracetamol, aspirin or an NSAID on 15 or more days a month, for 3 months or more, can cause <b>medication overuse headache</b>. Don\'t stop a prescribed medicine on your own: ask your doctor.</p>' + readMore(SRC.nice, 'NICE CG150, 1.2.7') + '</div>';
  }

  /* ---------- Today ---------- */
  function onboarding() {
    return '<div class="welcome"><h1>Find your migraine triggers</h1>' +
      '<p>Migraine mode is a headache diary that looks for patterns for you. Log every day for 8 weeks, as the UK\'s NICE guideline recommends, then test your top suspect one at a time. You\'ll finish with a clear summary for your doctor.</p></div>' +
      '<div class="card"><h2>Be honest with yourself about the evidence</h2><p class="small">Most of what\'s known about migraine triggers comes from surveys, and food triggers are the least certain part. That\'s why the app tests one thing at a time instead of handing you a list of foods to cut.</p>' + readMore(SRC.hindiyeh, 'Systematic review (Headache, 2020)') + '</div>' +
      urgentCard() +
      '<form class="card task" id="mSetup"><h2>One quick question</h2>' +
      '<label class="switch"><span><b>Track my period too</b><br><span class="muted small">NICE uses at least 2 cycles of diary to spot period-related migraine</span></span><input type="checkbox" name="periods"></label>' +
      '<button type="submit" class="btn accent block">Start my 8-week diary</button>' +
      '<p class="muted small">This app doesn\'t diagnose anything. It helps you notice patterns and talk to your doctor.</p></form>';
  }
  function hud() {
    return '<div class="hud"><span>NO-ACHE<b>' + freeStreak() + '</b></span><span><i class="px-coin"></i>×<b>' + logged().length + '</b></span><span>DAY<b>' + diaryDay() + '/' + DIARY_DAYS + '</b></span></div>';
  }
  function logCard() {
    var d = peek(today());
    if (d && d.logged) return '<div class="card task"><h2>You logged today</h2><p class="done-today">✓ ' + (d.headache ? 'Headache, ' + d.pain + ' / 10' : 'No headache') + '</p><div class="btn-row"><a class="btn ghost" href="#log" data-goto="log">Update log</a></div></div>';
    return '<div class="card task"><h2>Any headache today?</h2><p class="muted">Log it even if the answer is no. Headache-free days are what make the patterns work.</p>' +
      '<div class="btn-row"><button type="button" class="btn accent" data-act="quickno">No headache today</button><a class="btn ghost" href="#log" data-goto="log">Log a headache</a></div></div>';
  }
  function testCard() {
    var t = state.test;
    if (!t) {
      var top = suspects()[0];
      if (diaryDay() < 28 || !top) return '<div class="card"><h2>Trigger test</h2><p class="muted small">After 4 weeks of logging, the app suggests your top suspect to test. You have ' + plural(logged().length, 'day') + ' logged.</p></div>';
      return '<div class="card task"><h2>Ready to test a trigger?</h2><p>Your top suspect is <b>' + esc(T[top.id].label) + '</b>: headaches on ' + pct(top.a) + ' of days with it, ' + pct(top.b) + ' without.</p>' +
        '<p class="muted small">Avoid it for 4 weeks while you keep logging. The app compares your headache days with the 4 weeks before. Test one thing at a time.</p>' +
        '<div class="btn-row"><button type="button" class="btn accent" data-act="starttest" data-id="' + top.id + '">Test ' + esc(T[top.id].label.toLowerCase()) + '</button><a class="btn ghost" href="#report" data-goto="report">Pick another</a></div></div>';
    }
    var n = Math.min(TEST_DAYS, diff(t.start, today()) + 1);
    return '<div class="card task"><div class="card-head"><h2>Testing: ' + esc(T[t.id].label) + '</h2><span class="muted small">Day ' + n + ' of ' + TEST_DAYS + '</span></div>' +
      blocks(n, TEST_DAYS) +
      (n >= TEST_DAYS ? '<p>The 4 weeks are up.</p><div class="btn-row"><button type="button" class="btn accent" data-act="endtest">See the result</button></div>'
        : '<p class="muted small">Avoid it and keep logging every day. Slip-ups happen: log them and keep going.</p><div class="btn-row"><button type="button" class="btn ghost" data-act="endtest">End the test early</button></div>') + '</div>';
  }
  function renderToday() {
    if (!state.onboarded) { $('mToday').innerHTML = onboarding(); return; }
    var last = inLast(30), hd = hDays(last).length, d = peek(today()) || blank(), html = '';
    var weeks = Math.ceil(diaryDay() / 7);
    html += '<div class="hero" style="--phase:#7c3aed"><div class="hero-row"><div style="flex:1"><div class="eyebrow">Migraine mode · Week ' + weeks + ' of 8</div>' +
      '<h1>' + plural(hd, 'headache day') + '</h1><p>in the last 30 days, from ' + plural(last.length, 'logged day') + '.</p></div>' +
      ring(hd, 30, String(hd), 'of 30') + '</div>' + blocks(weeks, 8, ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8']) + '</div><!--/hero-->' + hud();
    if (d.urgent && d.urgent.length) html += urgentCard();
    html += medCard() + quoteCard() + tipCard() + logCard() + testCard();
    html += '<div class="features"><button type="button" class="feature" data-goto="report"><span class="f-icon">🩺</span><b>For your doctor</b><span>Patterns, summary and questions</span></button>' +
      '<button type="button" class="feature" data-goto="learn"><span class="f-icon">📘</span><b>What helps</b><span>What the research says</span></button></div>';
    if (state.apptDate) html += '<p class="muted small center">Doctor\'s appointment: ' + esc(nice(state.apptDate)) + '</p>';
    $('mToday').innerHTML = html;
  }

  /* ---------- Log ---------- */
  function chips(name, list, sel) {
    return '<div class="k-chips">' + list.map(function (o) {
      return '<label class="k-chip"><input type="checkbox" name="' + name + '" value="' + o[0] + '"' + (sel.indexOf(o[0]) !== -1 ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
    }).join('') + '</div>';
  }
  function renderLog() {
    var date = $('mDate').value || today(), d = peek(date) || blank();
    var trig = TRIGGERS.filter(function (t) { return t.id !== 'period' || state.periods; });
    $('mLogBody').innerHTML =
      '<fieldset><legend>Headache today?</legend><div class="seg seg-2"><label><input type="radio" name="headache" value="0"' + (!d.headache ? ' checked' : '') + '><span>No</span></label><label><input type="radio" name="headache" value="1"' + (d.headache ? ' checked' : '') + '><span>Yes</span></label></div></fieldset>' +
      '<div id="mAche"' + (d.headache ? '' : ' hidden') + '>' +
      '<label class="slider"><span>Pain</span><input type="range" name="pain" min="0" max="10" value="' + d.pain + '" aria-label="Pain, 0 to 10"><output>' + d.pain + '</output></label>' +
      '<label class="field">How long did it last? (hours)<input type="number" name="hours" min="0" max="72" step="0.5" inputmode="decimal" value="' + esc(d.hours) + '"></label>' +
      '<fieldset><legend>Symptoms</legend>' + chips('sym', SYMS, d.sym) + '</fieldset>' +
      '<fieldset><legend>Aura <span class="muted">(before or during)</span></legend>' + chips('aura', AURA, d.aura) + '</fieldset>' +
      '<fieldset><legend>Medicine taken for it</legend>' + chips('meds', MEDS.map(function (m) { return [m[0], m[1]]; }), d.meds) + '</fieldset>' +
      '<fieldset><legend>Did it help?</legend><div class="seg seg-3">' + [['yes', 'Yes'], ['some', 'A bit'], ['no', 'No']].map(function (o) { return '<label><input type="radio" name="helped" value="' + o[0] + '"' + (d.helped === o[0] ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') + '</div></fieldset>' +
      '<fieldset class="urgent-q"><legend>Was anything different this time?</legend>' + chips('urgent', URGENT, d.urgent) + '</fieldset></div>' +
      '<fieldset><legend>Today I had… <span class="muted">(tick on headache days and on good days)</span></legend>' + chips('trig', trig.map(function (t) { return [t.id, t.label]; }), d.trig) + '</fieldset>' +
      '<label class="field">Food or drink I\'m suspicious of <input type="text" name="food" value="' + esc(d.food) + '" placeholder="e.g. red wine, aged cheese"></label>' +
      '<label class="field">Notes <textarea name="notes" rows="2" placeholder="Anything else: screen time, travel, illness…">' + esc(d.notes) + '</textarea></label>';
    var r = $('mLogBody').querySelector('input[type=range]');
    r.addEventListener('input', function () { r.nextElementSibling.textContent = r.value; });
    Array.prototype.forEach.call($('mLogBody').querySelectorAll('input[name=headache]'), function (i) {
      i.addEventListener('change', function () { $('mAche').hidden = i.value !== '1'; });
    });
  }
  function readForm() {
    var f = $('mLog'), out = {}, ache = f.querySelector('input[name=headache]:checked');
    out.headache = !!ache && ache.value === '1';
    out.pain = out.headache ? +f.pain.value : 0;
    out.hours = out.headache ? f.hours.value : '';
    ['sym', 'aura', 'meds', 'urgent', 'trig'].forEach(function (n) {
      out[n] = Array.prototype.filter.call(f.querySelectorAll('input[name=' + n + ']'), function (i) { return i.checked; }).map(function (i) { return i.value; });
      if (!out.headache && n !== 'trig') out[n] = [];
    });
    var h = f.querySelector('input[name=helped]:checked'); out.helped = out.headache && h ? h.value : '';
    out.food = f.food.value.trim(); out.notes = f.notes.value.trim();
    return out;
  }

  /* ---------- patterns ---------- */
  // A trigger counts for a headache on the same day or the next day.
  function suspects() {
    var days = logged(); if (days.length < 14) return [];
    var ache = function (d) { var a = peek(d), b = peek(addDays(d, 1)); return (a && a.headache) || (b && b.logged && b.headache); };
    var out = [];
    TRIGGERS.forEach(function (t) {
      var w = days.filter(function (d) { return state.days[d].trig.indexOf(t.id) !== -1; }), wo = days.filter(function (d) { return state.days[d].trig.indexOf(t.id) === -1; });
      if (w.length >= 3 && wo.length >= 3) {
        var a = w.filter(ache).length / w.length, b = wo.filter(ache).length / wo.length;
        if (a > b) out.push({ id: t.id, n: w.length, a: a, b: b });
      }
    });
    return out.sort(function (x, y) { return (y.a - y.b) - (x.a - x.b); });
  }
  function testResult(t) {
    var before = [], during = [];
    for (var i = 1; i <= TEST_DAYS; i++) {
      var b = addDays(t.start, -i), d = addDays(t.start, i - 1);
      if (peek(b) && peek(b).logged) before.push(b);
      if (d <= (t.end || today()) && peek(d) && peek(d).logged) during.push(d);
    }
    var rate = function (l) { return l.length ? hDays(l).length / l.length : null; };
    return { before: rate(before), during: rate(during), nb: before.length, nd: during.length };
  }
  function resultText(r) {
    if (r.before == null || r.during == null || r.nb < 14 || r.nd < 14) return 'Not enough logged days to compare (need about 2 weeks before and 2 weeks during).';
    var b = Math.round(r.before * 28), d = Math.round(r.during * 28);
    return 'About ' + b + ' headache days per 4 weeks before, ' + d + ' while avoiding it. ' +
      (d <= b * 0.5 ? 'That\'s a big drop. Worth telling your doctor.' : d < b ? 'A small drop. It may be chance, so you could test it again later.' : 'No drop, so it probably isn\'t a big trigger for you.');
  }

  /* ---------- report ---------- */
  var QUESTIONS = [
    ['Is this migraine, and what kind?', 'NICE uses a headache diary to help diagnose headache types.', SRC.nice],
    ['Am I at risk of medication overuse headache?', 'NICE asks doctors to explain this risk to everyone using pain relief for headaches.', SRC.nice],
    ['Would a preventive treatment help me?', 'NICE covers preventive options for people with frequent migraines.', SRC.nice],
    ['Could my headaches be linked to my period?', 'NICE diagnoses menstrual-related migraine from at least 2 cycles of diary.', SRC.nice],
    ['I get aura. Does that change which contraception is safe for me?', 'NICE says not to routinely offer combined hormonal contraception to people who have migraine with aura.', SRC.nice],
    ['Is my top trigger worth avoiding, or should I test it again?', 'The research on single triggers is mostly surveys, so your own test matters.', SRC.hindiyeh]
  ];
  function reportText() {
    var days = logged(), L = [];
    L.push('Headache diary: summary for my doctor');
    L.push('Made with IBS Domination (migraine mode). These are my own notes.');
    L.push('');
    if (!days.length) { L.push('No days logged yet.'); return L.join('\n'); }
    var h = hDays(days), first = days[0], span = diff(first, days[days.length - 1]) + 1;
    L.push('Diary: ' + plural(days.length, 'day') + ' logged over ' + plural(span, 'day') + ' (' + nice(first) + ' to ' + nice(days[days.length - 1]) + ').');
    L.push('Headache days: ' + h.length + ' (about ' + Math.round(h.length / days.length * 30) + ' per 30 days).');
    if (h.length) {
      var pains = h.map(function (d) { return state.days[d].pain; }), hrs = h.map(function (d) { return parseFloat(state.days[d].hours); }).filter(function (x) { return !isNaN(x); });
      L.push('Pain: average ' + (Math.round(pains.reduce(function (a, b) { return a + b; }, 0) / pains.length * 10) / 10) + '/10, worst ' + Math.max.apply(null, pains) + '/10.');
      if (hrs.length) L.push('Length: average ' + (Math.round(hrs.reduce(function (a, b) { return a + b; }, 0) / hrs.length * 10) / 10) + ' hours.');
      var count = function (key, list) { return list.map(function (o) { var n = h.filter(function (d) { return state.days[d][key].indexOf(o[0]) !== -1; }).length; return n ? o[1] + ' (' + n + ')' : ''; }).filter(Boolean).join(', '); };
      L.push('Symptoms: ' + (count('sym', SYMS) || 'none logged'));
      L.push('Aura: ' + (count('aura', AURA) || 'none logged'));
      L.push('Medicine days: ' + (count('meds', MEDS) || 'none logged'));
      var helped = h.filter(function (d) { return state.days[d].helped; });
      if (helped.length) L.push('Medicine helped: yes ' + helped.filter(function (d) { return state.days[d].helped === 'yes'; }).length + ', a bit ' + helped.filter(function (d) { return state.days[d].helped === 'some'; }).length + ', no ' + helped.filter(function (d) { return state.days[d].helped === 'no'; }).length + '.');
      var urg = h.filter(function (d) { return state.days[d].urgent.length; });
      if (urg.length) L.push('Warning signs logged on: ' + urg.map(function (d) { return nice(d) + ' (' + state.days[d].urgent.map(function (u) { return URGENT.filter(function (x) { return x[0] === u; })[0][1]; }).join('; ') + ')'; }).join(', '));
    }
    var last = inLast(30), meds = MEDS.filter(function (m) { return medDays(last, m[0]); }).map(function (m) { return m[1].split(' (')[0] + ': ' + medDays(last, m[0]) + ' days'; });
    if (meds.length) L.push('Medicine days in the last 30 days: ' + meds.join('; ') + '.');
    if (state.periods) {
      var per = days.filter(function (d) { return state.days[d].trig.indexOf('period') !== -1; });
      if (per.length) L.push('Headaches on period days: ' + hDays(per).length + ' of ' + per.length + '. On other days: ' + (h.length - hDays(per).length) + ' of ' + (days.length - per.length) + '.');
    }
    var s = suspects();
    if (s.length) { L.push(''); L.push('Possible triggers (headache the same day or next day):'); s.slice(0, 5).forEach(function (x) { L.push('- ' + T[x.id].label + ': ' + pct(x.a) + ' of ' + x.n + ' days with it, ' + pct(x.b) + ' of days without.'); }); }
    var tests = state.tests.concat(state.test ? [state.test] : []);
    if (tests.length) { L.push(''); L.push('Trigger tests:'); tests.forEach(function (t) { L.push('- ' + T[t.id].label + ' (from ' + nice(t.start) + '): ' + resultText(testResult(t))); }); }
    var foods = days.filter(function (d) { return state.days[d].food; });
    if (foods.length) { L.push(''); L.push('Foods I suspected: ' + foods.slice(-10).map(function (d) { return nice(d) + ': ' + state.days[d].food; }).join('; ')); }
    L.push(''); L.push('Questions I want to ask:');
    QUESTIONS.forEach(function (q) { L.push('- ' + q[0]); });
    return L.join('\n');
  }
  function renderReport() {
    var s = suspects(), html = '<div class="card"><h2>Possible triggers</h2>';
    if (!s.length) html += '<p>After 2 weeks of logging, with a few headache days and a few good days, the app compares them for you. You have ' + plural(logged().length, 'day') + ' logged.</p>';
    else {
      html += '<p class="small muted">Headache the same day or the next day, when you had it vs when you didn\'t.</p><div class="k-bars">' + s.slice(0, 6).map(function (x) {
        return '<div class="k-bar"><span>' + esc(T[x.id].label) + '</span><div class="k-bar-track" aria-hidden="true"><i style="width:' + pct(x.a) + '"></i><i class="calm" style="width:' + pct(x.b) + '"></i></div><small>' + pct(x.a) + ' of ' + x.n + ' days with it, ' + pct(x.b) + ' without</small>' +
          (state.test ? '' : '<button type="button" class="btn ghost small" data-act="starttest" data-id="' + x.id + '">Test this one</button>') + '</div>';
      }).join('') + '</div><p class="muted small">These are patterns, not proof. Testing one at a time is how you find out.</p>';
    }
    html += '</div>';
    if (state.tests.length) html += '<div class="card"><h2>Finished tests</h2><ul>' + state.tests.map(function (t) { return '<li><b>' + esc(T[t.id].label) + '</b>: ' + esc(resultText(testResult(t))) + '</li>'; }).join('') + '</ul></div>';
    html += '<div class="card"><h2>Questions to ask</h2><ol class="k-q">' + QUESTIONS.map(function (q) { return '<li><b>' + esc(q[0]) + '</b><br><span class="muted small">' + esc(q[1]) + ' <a href="' + esc(q[2]) + '" target="_blank" rel="noopener">Source ↗</a></span></li>'; }).join('') + '</ol></div>';
    html += '<div class="card"><h2>Summary to share</h2><p class="muted small">NICE suggests doctors use a headache diary as the basis for the conversation. Copy it or print it and bring it along.</p><pre class="k-report" id="mReportText">' + esc(reportText()) + '</pre>' +
      '<div class="btn-row"><button type="button" class="btn accent" data-act="copy">Copy summary</button><button type="button" class="btn ghost" data-act="print">Print</button></div></div>';
    html += '<label class="card field">When is your appointment? <input type="date" id="mAppt" value="' + esc(state.apptDate) + '"></label>';
    $('mReport').innerHTML = html;
  }

  /* ---------- Learn ---------- */
  function renderLearn() {
    $('mLearn').innerHTML =
      '<details class="lesson" open><summary><span class="lesson-num">1</span><span>Keep a headache diary for 8 weeks</span></summary><div class="lesson-body">' +
      '<p>NICE recommends recording, for at least 8 weeks:</p><ul><li>how often you get headaches, how long they last and how bad they are</li><li>other symptoms</li><li>every medicine you take for them, prescribed or over the counter</li><li>possible triggers</li><li>whether they\'re linked to your period</li></ul>' +
      '<p>That\'s exactly what the Log tab asks. Doctors also use the diary to see whether a treatment is working.</p>' + readMore(SRC.nice, 'NICE CG150, 1.1.4 and 1.3.1') + '</div></details>' +

      '<details class="lesson" open><summary><span class="lesson-num">2</span><span>Common triggers</span></summary><div class="lesson-body">' +
      '<p>In a study of 1,207 people with migraine, 76% said something triggers their attacks. How many reported each one:</p>' +
      '<div class="k-bars">' + TRIGGERS.filter(function (t) { return t.pct; }).map(function (t) { return '<div class="k-bar"><span>' + esc(t.label) + (t.note ? ' <span class="muted small">(' + esc(t.note) + ')</span>' : '') + '</span><div class="k-bar-track" aria-hidden="true"><i class="m" style="width:' + t.pct + '%"></i></div><small>' + t.pct + '%</small></div>'; }).join('') + '<div class="k-bar"><span>Food</span><div class="k-bar-track" aria-hidden="true"><i class="m" style="width:26.9%"></i></div><small>26.9%</small></div></div>' +
      '<p class="small">Everyone\'s list is different, which is why the app tracks your own.</p>' + readMore(SRC.kelman, 'Kelman L. Cephalalgia, 2007') + '</div></details>' +

      '<details class="lesson"><summary><span class="lesson-num">3</span><span>Food and drink: what the research says</span></summary><div class="lesson-body">' +
      '<ul><li><b>Alcohol and caffeine</b> are the diet triggers most often linked to more migraine attacks. But a 2020 systematic review of 43 studies rated the overall evidence as low quality, mostly surveys.</li>' +
      '<li><b>Caffeine withdrawal and MSG</b> (dissolved in a drink) have the strongest evidence of triggering headaches in testing studies. <b>Aspartame</b> has mixed results: two studies found an effect and two didn\'t.</li>' +
      '<li><b>Gluten, histamine-rich foods and alcohol</b> may trigger headaches in some people, based on observational studies.</li>' +
      '<li><b>A Mediterranean-style diet</b> is linked to fewer migraine days, in observational studies.</li></ul>' +
      '<p>So there\'s no single "migraine diet". Cutting lots of foods at once makes it impossible to tell what helped. Test one suspect at a time, with the diary running.</p>' +
      '<p class="read-more"><span>Read more:</span> <a href="' + SRC.hindiyeh + '" target="_blank" rel="noopener">Hindiyeh et al., Headache 2020 ↗</a> <a href="' + SRC.martin + '" target="_blank" rel="noopener">Martin and Vij, Headache 2016 ↗</a> <a href="' + SRC.poboz + '" target="_blank" rel="noopener">Poboży et al., Nutrients 2025 ↗</a></p></div></details>' +

      '<details class="lesson"><summary><span class="lesson-num">4</span><span>Too many painkiller days</span></summary><div class="lesson-body">' +
      '<p>Taking headache medicine too often can cause medication overuse headache. NICE says to watch for it when someone has taken, for 3 months or more:</p>' +
      '<ul><li>triptans, opioids, ergots or combination painkillers on <b>10 or more days a month</b>, or</li><li>paracetamol, aspirin or an NSAID like ibuprofen on <b>15 or more days a month</b>.</li></ul>' +
      '<p>The Today screen warns you as you get close. It\'s treated by stopping the overused medicine, with your doctor\'s help, so don\'t stop a prescription on your own.</p>' + readMore(SRC.nice, 'NICE CG150: medication overuse headache') + '</div></details>' +

      '<details class="lesson"><summary><span class="lesson-num">5</span><span>Warning signs</span></summary><div class="lesson-body">' + urgentCard() + '</div></details>' +

      '<h2 class="section-title">Sources</h2><div class="card sources small"><ol>' +
      '<li>National Institute for Health and Care Excellence. <em>Headaches in over 12s: diagnosis and management</em> (CG150, 2012, updated June 2025). <a href="' + SRC.nice + '" target="_blank" rel="noopener">nice.org.uk ↗</a></li>' +
      '<li>Kelman L. <em>The triggers or precipitants of the acute migraine attack.</em> Cephalalgia. 2007;27(5):394–402. <a href="' + SRC.kelman + '" target="_blank" rel="noopener">PubMed 17403039 ↗</a></li>' +
      '<li>Hindiyeh NA, Zhang N, Farrar M, Banerjee P, Lombard L, Aurora SK. <em>The Role of Diet and Nutrition in Migraine Triggers and Treatment: A Systematic Literature Review.</em> Headache. 2020;60(7):1300–1316. <a href="' + SRC.hindiyeh + '" target="_blank" rel="noopener">PubMed 32449944 ↗</a></li>' +
      '<li>Martin VT, Vij B. <em>Diet and Headache: Part 1.</em> Headache. 2016;56(9):1543–1552. <a href="' + SRC.martin + '" target="_blank" rel="noopener">PubMed 27699780 ↗</a></li>' +
      '<li>Poboży T, Janowski K, Michalak K, Poboży K, Domańska-Poboża J, Konarski W, Chuść I. <em>Food in Migraine Management: Dietary Interventions in the Pathophysiology and Prevention of Headaches. A Narrative Review.</em> Nutrients. 2025;17(21):3471. <a href="' + SRC.poboz + '" target="_blank" rel="noopener">PubMed 41228543 ↗</a></li>' +
      '<li>Do TP, Remmers A, Schytz HW, Schankin C, Nelson SE, Obermann M, Hansen JM, Sinclair AJ, Gantenbein AR, Schoonman GG. <em>Red and orange flags for secondary headaches in clinical practice: SNNOOP10 list.</em> Neurology. 2019;92(3):134–144. <a href="' + SRC.snnoop + '" target="_blank" rel="noopener">PubMed 30587518 ↗</a></li>' +
      '</ol><p>This is general information, not medical advice. It doesn\'t replace your doctor.</p></div>' +
      '<div class="card"><h2>Switch program</h2><p class="muted small">Your migraine logs stay saved when you switch.</p><div class="mode-switch"><a class="btn ghost" href="index.html?program=ibs">IBS mode</a><a class="btn ghost" href="kidney.html">Kidney mode</a></div></div>';
  }

  /* ---------- routing and events ---------- */
  function go(tab) {
    if (TABS.indexOf(tab) === -1) tab = 'today';
    TABS.forEach(function (t) { $('m-' + t).hidden = t !== tab; });
    Array.prototype.forEach.call(document.querySelectorAll('.tabbar a'), function (a) {
      if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (location.hash !== '#' + tab) history.replaceState(null, '', '#' + tab);
    if (tab === 'log') renderLog();
    if (tab === 'report') renderReport();
    window.scrollTo(0, 0);
  }
  function render() { renderToday(); renderLearn(); if (!$('m-report').hidden) renderReport(); }
  function markLogged(date, v) {
    var d = state.days[date] || (state.days[date] = blank()), first = !d.logged;
    for (var k in v) d[k] = v[k];
    d.logged = true; save(); return first;
  }

  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-goto]');
    if (g) { e.preventDefault(); go(g.dataset.goto); return; }
    var b = e.target.closest('[data-act]'); if (!b) return;
    var act = b.dataset.act;
    if (act === 'quickno') {
      var first = markLogged(today(), { headache: false, pain: 0, sym: [], aura: [], meds: [], urgent: [], helped: '' });
      render(); toast(first ? 'Headache-free day logged! +1 coin' : 'Updated'); if (first) coinSound();
    } else if (act === 'starttest') {
      if (state.test) { toast('Finish your current test first'); return; }
      state.test = { id: b.dataset.id, start: today() }; save(); render(); go('today'); toast('Test started: avoid ' + T[b.dataset.id].label.toLowerCase() + ' for 4 weeks');
    } else if (act === 'endtest') {
      if (!state.test) return;
      state.test.end = today(); var r = resultText(testResult(state.test));
      state.tests.push(state.test); state.test = null; save(); render(); alert(r);
    } else if (act === 'copy') {
      var txt = reportText();
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast('Summary copied'); }, function () {
        var rg = document.createRange(); rg.selectNodeContents($('mReportText')); var s = getSelection(); s.removeAllRanges(); s.addRange(rg); toast('Selected: press copy');
      });
    } else if (act === 'print') window.print();
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id === 'mSetup') {
      e.preventDefault();
      state.periods = e.target.periods.checked; state.onboarded = true; state.start = today(); save(); render(); toast('Day 1 of your diary');
    } else if (e.target.id === 'mLog') {
      e.preventDefault();
      var date = $('mDate').value || today(), v = readForm(), first = markLogged(date, v);
      render();
      if (v.urgent.length) { toast('That needs checking: get help now'); go('today'); return; }
      toast(first ? 'Saved! +1 coin' : 'Log updated'); if (first) coinSound();
      go('today');
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'mAppt') { state.apptDate = e.target.value; save(); renderToday(); }
    else if (e.target.id === 'mDate') renderLog();
  });
  Array.prototype.forEach.call(document.querySelectorAll('.tabbar a'), function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); go(a.dataset.tab); });
  });
  window.addEventListener('hashchange', function () { var h = location.hash.slice(1); if (TABS.indexOf(h) !== -1) go(h); });

  function openSettings() { $('settings').hidden = false; $('soundToggle').checked = !!state.sound; $('mPeriods').checked = !!state.periods; }
  $('openSettings').addEventListener('click', openSettings);
  $('settings').addEventListener('click', function (e) { if (e.target === this || e.target.hasAttribute('data-close')) this.hidden = true; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $('settings').hidden = true; });
  $('soundToggle').addEventListener('change', function () { state.sound = this.checked; save(); coinSound(); });
  $('mPeriods').addEventListener('change', function () { state.periods = this.checked; save(); render(); });
  $('mBackup').addEventListener('click', function () {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 1)], { type: 'application/json' }));
    a.download = 'migraine-backup-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove(); toast('Backup saved');
  });
  $('mRestore').addEventListener('change', function () {
    var f = this.files[0], input = this; if (!f) return;
    f.text().then(function (t) {
      var s = JSON.parse(t); if (!s || s.v !== 1 || !s.days || !('tests' in s)) throw new Error('bad');
      if (!confirm('Replace your migraine logs on this device with this backup?')) return;
      state = s; save(); render(); toast('Backup restored'); $('settings').hidden = true;
    }).catch(function () { toast('That file isn\'t a migraine mode backup.'); }).then(function () { input.value = ''; });
  });
  $('mReset').addEventListener('click', function () {
    if (!confirm('Erase all your migraine logs on this device? Save a backup first if you might want them.')) return;
    state = fresh(); save(); render(); $('settings').hidden = true; go('today');
  });

  try { localStorage.setItem(PROGRAM_KEY, 'migraine'); } catch (e) { /* private window */ }
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(function () {});
  $('mDate').value = today(); $('mDate').max = today();
  render();
  go(location.hash.slice(1) || 'today');
})();
