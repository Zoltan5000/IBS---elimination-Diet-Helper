/*
 * IBS Domination: Kidney stone mode.
 * Helps someone who has had a kidney stone drink enough, notice which days
 * their pain comes back, and walk into their doctor's appointment with a
 * clear summary. It follows NIDDK and NICE NG118 (see docs/SOURCES.md,
 * "Kidney stones"). It never diagnoses: warning signs send people to care.
 * All data stays in this browser (localStorage key ibs-kidney-v1).
 */
(function () {
  'use strict';

  var KEY = 'ibs-kidney-v1', PROGRAM_KEY = 'ibs-program';
  var TABS = ['today', 'log', 'report', 'learn'];

  /* ---------- sources (all checked against the pages themselves) ---------- */
  var SRC = {
    niddkDiet: 'https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/eating-diet-nutrition',
    niddkSym: 'https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/symptoms-causes',
    niddkTx: 'https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/treatment',
    nice: 'https://www.nice.org.uk/guidance/ng118/chapter/Recommendations',
    aua: 'https://pubmed.ncbi.nlm.nih.gov/24857648/',
    infected: 'https://pubmed.ncbi.nlm.nih.gov/37950981/'
  };

  // Stone types, and the NIDDK food advice for each one
  var TYPES = {
    unknown: { name: 'I don\'t know yet', short: 'Type not known yet' },
    caox: { name: 'Calcium oxalate', short: 'Calcium oxalate' },
    caphos: { name: 'Calcium phosphate', short: 'Calcium phosphate' },
    uric: { name: 'Uric acid', short: 'Uric acid' },
    cystine: { name: 'Cystine', short: 'Cystine' },
    struvite: { name: 'Struvite (infection stone)', short: 'Struvite' }
  };

  // Things to tick in the daily log. good: true means it helps.
  var FOODS = [
    { id: 'salty', label: 'Salty or processed food', ex: 'fast food, chips, deli meat, canned soup, instant noodles', why: 'More sodium raises the chance of stones (NIDDK). NICE advises no more than 6 g of salt a day.', src: SRC.niddkDiet },
    { id: 'oxalate', label: 'High-oxalate food', ex: 'spinach, rhubarb, nuts, peanuts, wheat bran', why: 'NIDDK lists these for people who\'ve had calcium oxalate stones.', src: SRC.niddkDiet },
    { id: 'protein', label: 'A big serve of meat, fish or eggs', ex: 'steak, burgers, organ meats, shellfish', why: 'Animal protein may raise the chance of stones (NIDDK). NICE says the evidence is unclear.', src: SRC.niddkDiet },
    { id: 'fizzy', label: 'Fizzy drinks', ex: 'soda, cola, sparkling drinks', why: 'NICE advises avoiding carbonated drinks.', src: SRC.nice },
    { id: 'lemon', label: 'Lemon juice in my water', ex: 'fresh lemon', why: 'NICE suggests adding fresh lemon juice to water. Lemon is high in citrate.', src: SRC.nice, good: true }
  ];
  var F = {}; FOODS.forEach(function (f) { F[f.id] = f; });

  var WHERE = [['left', 'Left side or back'], ['right', 'Right side or back'], ['belly', 'Lower belly'], ['groin', 'Groin']];
  var KIND = [['waves', 'Comes in waves'], ['constant', 'Constant'], ['peeing', 'When I pee']];

  // NIDDK: "See a health care professional right away if you have any of these symptoms."
  var SEE = [
    ['blood', 'Pink, red or brown pee'],
    ['burn', 'Pain when I pee'],
    ['often', 'Need to pee all the time'],
    ['little', 'Can only pee a small amount, or can\'t pee'],
    ['cloudy', 'Cloudy or bad-smelling pee'],
    ['nausea', 'Feeling sick (nausea)'],
    ['vomit', 'Throwing up']
  ];
  // Fever or chills with a stone can mean an infected stone, which carries a
  // risk of sepsis (PubMed 37950981; NIDDK lists fever and chills).
  var URGENT = [['fever', 'Fever or chills']];
  var ALLSYM = SEE.concat(URGENT);
  var SYMLABEL = {}; ALLSYM.forEach(function (s) { SYMLABEL[s[0]] = s[1]; });

  var TIPS = [
    ['Drinking enough, mainly water, is the most important thing you can do to prevent kidney stones.', SRC.niddkDiet],
    ['NICE advises adults who\'ve had a stone to drink 2.5 to 3 litres of water a day. That\'s 10 to 12 cups of 250 ml.', SRC.nice],
    ['A squeeze of fresh lemon in your water: NICE suggests it. Lemon is high in citrate, which can stop crystals from turning into stones.', SRC.nice],
    ['Don\'t cut out calcium. NICE advises a normal 700 to 1,200 mg a day for adults. In the right amounts, calcium blocks other things that cause stones.', SRC.niddkDiet],
    ['Hot day or a workout? You need more water to replace what you sweat out.', SRC.niddkTx],
    ['Check labels for hidden sodium: baking soda, baking powder, MSG, disodium phosphate, sodium nitrate or nitrite.', SRC.niddkDiet],
    ['Low in sodium is 5% Daily Value or less on the label. High is 20% or more.', SRC.niddkDiet],
    ['Swapping some meat for beans, dried peas or lentils keeps your protein up. NIDDK says they\'re low in oxalate too.', SRC.niddkDiet],
    ['Ask which type of stone you had. The right food changes depend on it.', SRC.niddkDiet],
    ['The DASH diet has been shown to lower the risk of kidney stones.', SRC.niddkDiet]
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
  function nice(s) { return parse(s).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }); }
  function readMore(url, text) { return '<p class="read-more"><a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(text || 'Read more') + ' ↗</a></p>'; }

  /* ---------- state ---------- */
  function fresh() { return { v: 1, type: 'unknown', goal: 10, cup: 250, onboarded: false, limitFluids: false, days: {}, sound: false, apptDate: '' }; }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1 && s.days) return s; } catch (e) { /* ignore */ }
    return fresh();
  }
  var state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { toast('Not saving: open the app in a normal browser window.'); } }
  function day(d) { return state.days[d] || (state.days[d] = { cups: 0, pain: 0, where: [], kind: [], sym: [], foods: [], notes: '', logged: false }); }
  function peek(d) { return state.days[d]; }
  function loggedDays() { return Object.keys(state.days).filter(function (d) { return state.days[d].logged; }).sort(); }
  function goalHit(d) { var x = peek(d); return !!x && x.cups >= state.goal; }
  function waterStreak() {
    var n = 0, d = today();
    if (!goalHit(d)) d = addDays(d, -1);
    while (goalHit(d)) { n++; d = addDays(d, -1); }
    return n;
  }
  function coins() { return loggedDays().length + Object.keys(state.days).filter(goalHit).length; }

  /* ---------- UI bits shared with the IBS screens ---------- */
  var SPRITE = ['...BBBBBB...', '..BBBBBBBB..', '.BBBBBBBBBB.', '.BWWBBBBWWB.', 'BBWKBBBBWKBB', 'BBBBBBBBBBBB', 'BPBBBKKBBBPB', 'BBBBBBBBBBBB', '.BBBBBBBBBB.', '..BBBBBBBB..', '..DD....DD..', '.DDD....DDD.'];
  var PAL = { B: '#60a5fa', W: '#ffffff', K: '#1b1b2f', P: '#f9a8d4', D: '#1e40af' };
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

  function warningCard() {
    return '<div class="card alert k-alert"><h2>Get help now</h2>' +
      '<p><b>Go to an emergency department or call emergency services</b> if you have kidney or stone pain with a <b>fever or chills</b>, you <b>can\'t pee</b>, or you\'re <b>throwing up and can\'t keep fluids down</b>.</p>' +
      '<p class="small">A fever with a stone can mean the stone is infected. That can lead to sepsis, so emergency doctors treat it as high risk.</p>' +
      '<p class="read-more"><span>Read more:</span> <a href="' + SRC.niddkSym + '" target="_blank" rel="noopener">NIDDK: symptoms ↗</a> <a href="' + SRC.niddkTx + '" target="_blank" rel="noopener">NIDDK: treatment ↗</a> <a href="' + SRC.infected + '" target="_blank" rel="noopener">Infected kidney stones (Am J Emerg Med, 2024) ↗</a></p></div>';
  }
  function seeSoonCard() {
    return '<div class="card warn"><h2>See a doctor soon</h2><p>NIDDK says to see a health care professional <b>right away</b> if you have sharp pain in your back, side, lower belly or groin, or any of these:</p>' +
      '<ul>' + SEE.map(function (s) { return '<li>' + esc(s[1]) + '</li>'; }).join('') + '</ul>' +
      '<p class="small">These can mean a stone or something more serious. If you can\'t get an appointment soon, go to urgent care.</p>' + readMore(SRC.niddkSym, 'NIDDK: symptoms of kidney stones') + '</div>';
  }

  /* ---------- Today ---------- */
  function waterCard() {
    var d = day(today()), ml = d.cups * state.cup, goalMl = state.goal * state.cup, cups = '';
    for (var i = 0; i < Math.max(state.goal, d.cups); i++) cups += '<i class="' + (i < d.cups ? 'on' : '') + '"></i>';
    return '<div class="card task k-water"><div class="card-head"><h2>Water today</h2><span class="muted small">' + (ml / 1000).toFixed(2).replace(/0$/, '') + ' of ' + (goalMl / 1000).toFixed(1) + ' L</span></div>' +
      '<div class="k-cups" role="img" aria-label="' + d.cups + ' of ' + state.goal + ' cups">' + cups + '</div>' +
      '<div class="btn-row"><button type="button" class="btn accent" data-act="cup" data-n="1">+ 1 cup (' + state.cup + ' ml)</button><button type="button" class="btn ghost" data-act="cup" data-n="-1" aria-label="Remove a cup">− 1</button></div>' +
      (d.cups >= state.goal ? '<p class="done-today">✓ Goal reached. Nice work.</p>' : '<p class="muted small">Water is best. A squeeze of fresh lemon counts too.</p>') + '</div>';
  }
  function logCard() {
    var d = peek(today());
    if (d && d.logged) {
      return '<div class="card task"><h2>You logged today</h2><p class="done-today">✓ Pain ' + d.pain + ' / 10' + (d.sym.length ? ' · ' + d.sym.length + ' symptom' + (d.sym.length === 1 ? '' : 's') : '') + '</p>' +
        '<div class="btn-row"><a class="btn ghost" href="#log" data-goto="log">Update log</a></div></div>';
    }
    return '<div class="card task"><h2>How are your kidneys today?</h2><p class="muted">Log pain, symptoms and what you ate. It takes about 30 seconds and earns you a coin.</p>' +
      '<div class="btn-row"><a class="btn accent" href="#log" data-goto="log">Log today</a></div></div>';
  }
  function tipCard() {
    var t = TIPS[(loggedDays().length + parse(today()).getDate()) % TIPS.length];
    return '<div class="say"><div class="say-who">' + sprite(40) + '</div><div class="say-box"><span class="say-name"><img class="bulb" src="icons/light-bulb.png" alt="" width="12" height="12">Tip</span><p>' + esc(t[0]) + '</p>' + readMore(t[1]) + '</div></div>';
  }
  function quoteCard() {
    var q = QUOTES[parse(today()).getDate() % QUOTES.length];
    return '<div class="quote-card"><figure class="quote"><blockquote>“' + esc(q.t) + '”</blockquote><figcaption>' + (q.who ? esc(q.who) + ', ' : '') + '<cite>' + esc(q.src) + '</cite></figcaption></figure></div>';
  }
  function hud() {
    return '<div class="hud"><span>STREAK<b>' + waterStreak() + '</b></span><span><i class="px-coin"></i>×<b>' + coins() + '</b></span><span>LOGS<b>' + loggedDays().length + '</b></span></div>';
  }
  function weekTrack() {
    var b = '', labels = '';
    for (var i = 6; i >= 0; i--) {
      var d = addDays(today(), -i);
      b += '<i class="' + (goalHit(d) ? 'on' : '') + (i === 0 ? ' at' : '') + '"></i>';
      labels += '<span>' + esc(parse(d).toLocaleDateString(undefined, { weekday: 'narrow' })) + '</span>';
    }
    return '<div class="hero-track" style="--n:7"><div class="ht-runner" style="left:calc((100% / 7) * 6 + (100% / 7) / 2)">' + sprite(26) + '</div><div class="ht-blocks">' + b + '</div><div class="ht-labels">' + labels + '</div></div>';
  }
  function onboarding() {
    return '<div class="welcome"><h1>Keep your kidneys happy until your appointment</h1>' +
      '<p>Kidney mode helps you drink enough, spot which days your pain comes back, and take a clear summary to your doctor. The advice comes from the US National Institutes of Health (NIDDK) and the UK\'s NICE guideline on kidney stones.</p></div>' +
      warningCard() +
      '<form class="card task" id="kSetup"><h2>Two quick questions</h2>' +
      '<label class="field">Do you know what type of stone you had?<select name="type">' + Object.keys(TYPES).map(function (k) { return '<option value="' + k + '">' + esc(TYPES[k].name) + '</option>'; }).join('') + '</select></label>' +
      '<p class="muted small">If it was caught and tested, your doctor will know. Food advice depends on the type, so it\'s worth asking.</p>' +
      '<label class="switch"><span><b>A doctor told me to limit how much I drink</b><br><span class="muted small">For example because of heart or kidney failure</span></span><input type="checkbox" name="limit"></label>' +
      '<button type="submit" class="btn accent block">Start</button>' +
      '<p class="muted small">This app doesn\'t diagnose anything. It helps you notice patterns and talk to your doctor.</p></form>';
  }
  function renderToday() {
    var html = '';
    if (!state.onboarded) { $('kToday').innerHTML = onboarding(); return; }
    var d = peek(today()) || { cups: 0 };
    var urgent = d.sym && d.sym.indexOf('fever') !== -1, see = d.sym && d.sym.some(function (s) { return s !== 'fever'; });
    html += '<div class="hero" style="--phase:#2563eb"><div class="hero-row"><div style="flex:1"><div class="eyebrow">Kidney mode · ' + esc(TYPES[state.type].short) + '</div>' +
      '<h1>' + (state.limitFluids ? 'Today' : d.cups >= state.goal ? 'Goal reached' : (state.goal - d.cups) + ' cups to go') + '</h1>' +
      '<p>' + (state.limitFluids ? 'Follow the fluid limit your doctor gave you.' : 'Your goal is ' + state.goal + ' cups (' + (state.goal * state.cup / 1000).toFixed(1) + ' L), spread through the day.') + '</p></div>' +
      ring(state.limitFluids ? 0 : d.cups, state.goal, String(d.cups), 'cups') + '</div>' + weekTrack() + '</div><!--/hero-->' + hud();
    if (urgent) html += warningCard();
    else if (see) html += seeSoonCard();
    html += quoteCard() + tipCard();
    if (!state.limitFluids) html += waterCard();
    html += logCard();
    html += '<div class="features">' +
      '<button type="button" class="feature" data-goto="report"><span class="f-icon">🩺</span><b>For your doctor</b><span>Summary and questions to ask</span></button>' +
      '<button type="button" class="feature" data-goto="learn"><span class="f-icon">📘</span><b>What to eat</b><span>Food advice by stone type</span></button></div>';
    if (state.apptDate) html += '<p class="muted small center">Doctor\'s appointment: ' + esc(nice(state.apptDate)) + '</p>';
    $('kToday').innerHTML = html;
  }

  /* ---------- Log ---------- */
  function chips(name, list, sel) {
    return '<div class="k-chips">' + list.map(function (o) {
      return '<label class="k-chip"><input type="checkbox" name="' + name + '" value="' + o[0] + '"' + (sel.indexOf(o[0]) !== -1 ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
    }).join('') + '</div>';
  }
  function renderLog() {
    var date = $('kDate').value || today(), d = peek(date) || { cups: 0, pain: 0, where: [], kind: [], sym: [], foods: [], notes: '' };
    $('kLogBody').innerHTML =
      '<label class="slider"><span>Pain</span><input type="range" name="pain" min="0" max="10" value="' + d.pain + '" aria-label="Pain, 0 to 10"><output>' + d.pain + '</output></label>' +
      '<fieldset><legend>Where?</legend>' + chips('where', WHERE, d.where) + '</fieldset>' +
      '<fieldset><legend>What was it like?</legend>' + chips('kind', KIND, d.kind) + '</fieldset>' +
      '<fieldset><legend>Anything else? <span class="muted">(tick all that apply)</span></legend>' + chips('sym', ALLSYM, d.sym) + '</fieldset>' +
      '<label class="field">Cups of water (' + state.cup + ' ml each)<input type="number" name="cups" min="0" max="40" inputmode="numeric" value="' + d.cups + '"></label>' +
      '<fieldset><legend>What did you have today?</legend><div class="checks">' + FOODS.map(function (f) {
        return '<label><input type="checkbox" name="foods" value="' + f.id + '"' + (d.foods.indexOf(f.id) !== -1 ? ' checked' : '') + '><span><b>' + esc(f.label) + '</b><br><span class="muted small">' + esc(f.ex) + '</span></span></label>';
      }).join('') + '</div></fieldset>' +
      '<label class="field">Notes <textarea name="notes" rows="2" placeholder="Other food, exercise, heat, medicine, how you slept…">' + esc(d.notes) + '</textarea></label>';
    var r = $('kLogBody').querySelector('input[type=range]');
    r.addEventListener('input', function () { r.nextElementSibling.textContent = r.value; });
  }
  function readForm() {
    var f = $('kLog'), out = {};
    out.pain = +f.pain.value;
    out.cups = Math.max(0, Math.min(40, parseInt(f.cups.value, 10) || 0));
    ['where', 'kind', 'sym', 'foods'].forEach(function (n) {
      out[n] = Array.prototype.filter.call(f.querySelectorAll('input[name=' + n + ']'), function (i) { return i.checked; }).map(function (i) { return i.value; });
    });
    out.notes = f.notes.value.trim();
    return out;
  }

  /* ---------- patterns and the doctor report ---------- */
  function painDay(d) { return d.pain >= 3; }
  function patterns() {
    var days = loggedDays().map(function (k) { var x = state.days[k]; x._d = k; return x; });
    var pain = days.filter(painDay), calm = days.filter(function (x) { return !painDay(x); });
    var out = { n: days.length, pain: pain.length, calm: calm.length, water: null, foods: [] };
    if (pain.length >= 2 && calm.length >= 2) {
      var m = function (a) { return a.reduce(function (s, x) { return s + x.cups; }, 0) / a.length; };
      // Pain often shows up the day after a dry day, so look at the day before too
      var prev = function (a) { var v = a.map(function (x) { var p = peek(addDays(x._d, -1)); return p ? p.cups : null; }).filter(function (v) { return v != null; }); return v.length ? v.reduce(function (s, x) { return s + x; }, 0) / v.length : null; };
      out.water = { pain: m(pain), calm: m(calm), painPrev: prev(pain), calmPrev: prev(calm) };
      FOODS.forEach(function (f) {
        var with_ = days.filter(function (x) { return x.foods.indexOf(f.id) !== -1; }), without = days.filter(function (x) { return x.foods.indexOf(f.id) === -1; });
        if (with_.length >= 2 && without.length >= 2) {
          var a = with_.filter(painDay).length / with_.length, b = without.filter(painDay).length / without.length;
          out.foods.push({ f: f, with: with_.length, a: a, b: b });
        }
      });
      out.foods.sort(function (x, y) { return (y.a - y.b) - (x.a - x.b); });
    }
    return out;
  }
  function pct(x) { return Math.round(x * 100) + '%'; }
  function cupsTxt(x) { return x == null ? 'n/a' : (Math.round(x * 10) / 10) + ' cups'; }

  function reportText() {
    var days = loggedDays(), p = patterns(), L = [];
    L.push('Kidney stone log: summary for my doctor');
    L.push('Made with IBS Domination (kidney mode). These are my own notes, not test results.');
    L.push('');
    L.push('Stone type: ' + TYPES[state.type].name);
    if (!days.length) { L.push('No days logged yet.'); return L.join('\n'); }
    L.push('Days logged: ' + days.length + ' (' + nice(days[0]) + ' to ' + nice(days[days.length - 1]) + ')');
    L.push('Days with pain 3/10 or more: ' + p.pain);
    var worst = days.reduce(function (a, k) { return state.days[k].pain > (a ? state.days[a].pain : -1) ? k : a; }, '');
    if (worst && state.days[worst].pain) L.push('Worst pain: ' + state.days[worst].pain + '/10 on ' + nice(worst));
    var where = {}, kind = {}, sym = {};
    days.forEach(function (k) { var x = state.days[k]; x.where.forEach(function (w) { where[w] = (where[w] || 0) + 1; }); x.kind.forEach(function (w) { kind[w] = (kind[w] || 0) + 1; }); x.sym.forEach(function (w) { sym[w] = (sym[w] || 0) + 1; }); });
    var lbl = function (list, o) { return list.filter(function (x) { return o[x[0]]; }).map(function (x) { return x[1] + ' (' + o[x[0]] + ' days)'; }).join(', '); };
    if (Object.keys(where).length) L.push('Where it hurt: ' + lbl(WHERE, where));
    if (Object.keys(kind).length) L.push('What it was like: ' + lbl(KIND, kind));
    L.push('Other symptoms: ' + (Object.keys(sym).length ? lbl(ALLSYM, sym) : 'none logged'));
    var cups = days.map(function (k) { return state.days[k].cups; });
    L.push('Water: average ' + cupsTxt(cups.reduce(function (a, b) { return a + b; }, 0) / cups.length) + ' a day (' + state.cup + ' ml cups). Goal met on ' + days.filter(goalHit).length + ' of ' + days.length + ' days.');
    if (p.water) L.push('Water on pain days: ' + cupsTxt(p.water.pain) + ' (day before: ' + cupsTxt(p.water.painPrev) + '). On days without pain: ' + cupsTxt(p.water.calm) + ' (day before: ' + cupsTxt(p.water.calmPrev) + ').');
    p.foods.forEach(function (r) { L.push(r.f.label + ': pain on ' + pct(r.a) + ' of days I had it, ' + pct(r.b) + ' of days I didn\'t (' + r.with + ' days).'); });
    L.push('');
    L.push('Questions I want to ask:');
    QUESTIONS.forEach(function (q) { L.push('- ' + q[0]); });
    var notes = days.filter(function (k) { return state.days[k].notes; });
    if (notes.length) { L.push(''); L.push('My notes:'); notes.slice(-10).forEach(function (k) { L.push('- ' + nice(k) + ': ' + state.days[k].notes); }); }
    return L.join('\n');
  }

  // Each question is tied to what the guidance says doctors can do
  var QUESTIONS = [
    ['What type of stone did I have, and can it be tested?', 'NICE says to consider stone analysis, and NIDDK says the type decides which food changes help.', SRC.nice],
    ['Should I have a blood test for calcium?', 'NICE recommends measuring blood calcium in adults with kidney stones. It can find an overactive parathyroid gland.', SRC.nice],
    ['Should I do a 24-hour urine test?', 'It measures how much urine you make and the minerals in it (NIDDK).', SRC.niddkTx],
    ['Is there still a stone or a piece of one? Could that be why it hurts when I don\'t drink enough?', 'Your own question, based on what you\'ve noticed. Your doctor can check with a scan.', ''],
    ['How much should I drink each day?', 'NICE advises 2.5 to 3 litres for adults, but your doctor may set a different amount.', SRC.nice],
    ['Would a medicine like potassium citrate help me?', 'NIDDK and NICE list it for some people with repeat calcium stones.', SRC.niddkTx],
    ['Should I see a dietitian?', 'NIDDK suggests a dietitian who specialises in kidney stones.', SRC.niddkDiet]
  ];

  function renderReport() {
    var p = patterns(), html = '';
    html += '<div class="card"><h2>Your patterns</h2>';
    if (p.n < 4 || p.pain < 2 || p.calm < 2) {
      html += '<p>Log at least a week, with some pain days and some calm days, and the app will compare them for you. You have ' + p.n + ' day' + (p.n === 1 ? '' : 's') + ' logged.</p>';
    } else {
      if (p.water) {
        var less = p.water.painPrev != null && p.water.calmPrev != null && p.water.painPrev < p.water.calmPrev;
        html += '<p><b>Water.</b> On pain days you drank ' + cupsTxt(p.water.pain) + ', and ' + cupsTxt(p.water.painPrev) + ' the day before. On calm days: ' + cupsTxt(p.water.calm) + ' (' + cupsTxt(p.water.calmPrev) + ' the day before).' +
          (less ? ' You tend to drink less before pain days. Tell your doctor.' : '') + '</p>';
      }
      if (p.foods.length) {
        html += '<div class="k-bars">' + p.foods.map(function (r) {
          return '<div class="k-bar"><span>' + esc(r.f.label) + '</span><div class="k-bar-track" aria-hidden="true"><i style="width:' + pct(r.a) + '"></i><i class="calm" style="width:' + pct(r.b) + '"></i></div><small>Pain on ' + pct(r.a) + ' of days with it, ' + pct(r.b) + ' without (' + r.with + ' days)</small></div>';
        }).join('') + '</div>';
      }
      html += '<p class="muted small">These are patterns, not proof. A pattern is something to show your doctor, not a reason to cut out a food on your own.</p>';
    }
    html += '</div>';
    html += '<div class="card"><h2>Questions to ask</h2><ol class="k-q">' + QUESTIONS.map(function (q) {
      return '<li><b>' + esc(q[0]) + '</b><br><span class="muted small">' + esc(q[1]) + (q[2] ? ' <a href="' + esc(q[2]) + '" target="_blank" rel="noopener">Source ↗</a>' : '') + '</span></li>';
    }).join('') + '</ol></div>';
    html += '<div class="card"><h2>Summary to share</h2><p class="muted small">Copy it into a message to your doctor, or print it and bring it along.</p><pre class="k-report" id="kReportText">' + esc(reportText()) + '</pre>' +
      '<div class="btn-row"><button type="button" class="btn accent" data-act="copy">Copy summary</button><button type="button" class="btn ghost" data-act="print">Print</button></div></div>';
    html += '<label class="card field">When is your appointment? <input type="date" id="kAppt" value="' + esc(state.apptDate) + '"></label>';
    $('kReport').innerHTML = html;
  }

  /* ---------- Learn ---------- */
  function typeAdvice() {
    var protein = '<li><b>Limit animal protein</b> if your doctor says to: beef, chicken, pork (especially organ meats), eggs, fish and shellfish, milk, cheese and other dairy. You still need enough protein, so swap some for beans, dried peas and lentils.</li>';
    var sodium = '<li><b>Cut down on sodium (salt).</b> Aim for under 2,300 mg of sodium a day (NIDDK), or no more than 6 g of salt (NICE). It hides in canned, packaged and fast food, condiments, seasonings and meats.</li>';
    var calcium = '<li><b>Keep eating calcium.</b> Calcium doesn\'t cause calcium stones. In the right amounts it blocks other things that do. NICE advises a normal 700 to 1,200 mg a day for adults.</li>';
    var t = state.type, out = '';
    if (t === 'caox' || t === 'unknown') out += '<li><b>Calcium oxalate stones: cut down on high-oxalate foods.</b> NIDDK names nuts and nut products, peanuts, rhubarb, spinach and wheat bran.</li>';
    if (t === 'uric') out += '<li><b>Uric acid stones: losing weight matters most</b> if you\'re overweight, NIDDK says, along with limiting animal protein.</li>';
    if (t === 'cystine') out += '<li><b>Cystine stones: drinking enough is the most important change.</b> You may need even more than other people. Ask your doctor how much.</li>';
    if (t === 'struvite') out += '<li><b>Struvite stones are linked to infections.</b> NIDDK says they\'re treated with antibiotics, sometimes for weeks. Food changes are less of the story, so follow your doctor\'s plan.</li>';
    if (t !== 'cystine' && t !== 'struvite') out += sodium + (t !== 'uric' ? calcium : '') + protein;
    return '<ul>' + out + '</ul>';
  }
  function renderLearn() {
    var t = state.type;
    $('kLearn').innerHTML =
      '<details class="lesson" open><summary><span class="lesson-num">1</span><span>Drink enough: the number one thing</span></summary><div class="lesson-body">' +
      '<p>Drinking enough liquid, mainly water, is the most important thing you can do to prevent kidney stones (NIDDK). It keeps your urine diluted and flushes away the minerals that form stones.</p>' +
      '<ul><li><b>How much:</b> NICE advises adults to drink 2.5 to 3 litres of water a day. NIDDK says six to eight 8-ounce glasses a day, unless you have kidney failure. The American Urological Association aims for at least 2.5 litres of <i>urine</i> a day, which means drinking a bit more than that.</li>' +
      '<li><b>More when it\'s hot</b> or when you exercise, to replace sweat (NIDDK).</li>' +
      '<li><b>Add fresh lemon juice</b> to your water (NICE). Citrus drinks like lemonade and orange juice contain citrate, which stops crystals turning into stones (NIDDK).</li>' +
      '<li><b>Skip fizzy drinks.</b> NICE advises avoiding carbonated drinks.</li></ul>' +
      '<p class="small">If a doctor has told you to limit fluids, follow their advice instead.</p>' +
      '<p class="read-more"><span>Read more:</span> <a href="' + SRC.nice + '" target="_blank" rel="noopener">NICE NG118, section 1.5 ↗</a> <a href="' + SRC.niddkTx + '" target="_blank" rel="noopener">NIDDK: treatment and prevention ↗</a> <a href="' + SRC.aua + '" target="_blank" rel="noopener">AUA guideline (J Urol, 2014) ↗</a></p></div></details>' +

      '<details class="lesson" open><summary><span class="lesson-num">2</span><span>What to eat' + (t === 'unknown' ? '' : ': ' + esc(TYPES[t].name.toLowerCase())) + '</span></summary><div class="lesson-body">' +
      (t === 'unknown' ? '<p>Food advice depends on the type of stone you had, so ask your doctor. Until then, here is the advice for calcium oxalate stones, the most common kind (NIDDK), which also covers the basics that help most people.</p>' : '') +
      typeAdvice() +
      '<p>Studies have also shown that the <b>DASH diet</b> can lower the risk of stones, and that being overweight raises it (NIDDK).</p>' +
      '<label class="field">Change stone type <select id="kType">' + Object.keys(TYPES).map(function (k) { return '<option value="' + k + '"' + (k === t ? ' selected' : '') + '>' + esc(TYPES[k].name) + '</option>'; }).join('') + '</select></label>' +
      readMore(SRC.niddkDiet, 'NIDDK: eating, diet and nutrition for kidney stones') + '</div></details>' +

      '<details class="lesson"><summary><span class="lesson-num">3</span><span>Warning signs</span></summary><div class="lesson-body">' + warningCard() + seeSoonCard() + '</div></details>' +

      '<details class="lesson"><summary><span class="lesson-num">4</span><span>What your doctor may do</span></summary><div class="lesson-body">' +
      '<ul><li><b>Find out the stone type.</b> If you pass a stone, you may be asked to catch it so a lab can test it (NIDDK). NICE says to consider stone analysis.</li>' +
      '<li><b>Blood test for calcium.</b> NICE recommends it for adults with stones.</li>' +
      '<li><b>24-hour urine test</b> to see how much urine you make and what minerals are in it (NIDDK).</li>' +
      '<li><b>Medicines</b> for some people with repeat stones, like potassium citrate (NIDDK, NICE).</li>' +
      '<li><b>Treatment for bigger stones,</b> such as shock wave lithotripsy or ureteroscopy (NIDDK).</li></ul>' +
      readMore(SRC.niddkTx, 'NIDDK: treatment for kidney stones') + '</div></details>' +

      '<h2 class="section-title" id="k-sources">Sources</h2><div class="card sources small"><ol>' +
      '<li>National Institute of Diabetes and Digestive and Kidney Diseases (NIH). <em>Eating, Diet, &amp; Nutrition for Kidney Stones</em>; <em>Symptoms &amp; Causes of Kidney Stones</em>; <em>Treatment for Kidney Stones</em>. <a href="' + SRC.niddkDiet + '" target="_blank" rel="noopener">niddk.nih.gov ↗</a></li>' +
      '<li>National Institute for Health and Care Excellence. <em>Renal and ureteric stones: assessment and management</em> (NG118, 2019). <a href="' + SRC.nice + '" target="_blank" rel="noopener">nice.org.uk ↗</a></li>' +
      '<li>Pearle MS, Goldfarb DS, Assimos DG, Curhan G, Denu-Ciocca CJ, Matlaga BR, Monga M, Penniston KL, Preminger GM, Turk TM, White JR. <em>Medical management of kidney stones: AUA guideline.</em> J Urol. 2014;192(2):316–324. <a href="' + SRC.aua + '" target="_blank" rel="noopener">PubMed 24857648 ↗</a> (The AUA published an updated guideline in 2026.)</li>' +
      '<li>Yoo MJ, Pelletier J, Koyfman A, Long B. <em>High risk and low prevalence diseases: Infected urolithiasis.</em> Am J Emerg Med. 2024;75:137–142. <a href="' + SRC.infected + '" target="_blank" rel="noopener">PubMed 37950981 ↗</a></li>' +
      '</ol><p>This is general information, not medical advice. It doesn\'t replace your doctor.</p></div>' +
      '<div class="card"><h2>Switch program</h2><p class="muted small">Your kidney logs stay saved when you switch.</p><div class="mode-switch"><a class="btn ghost" href="index.html?program=ibs">IBS mode</a><a class="btn ghost" href="migraine.html">Migraine mode</a></div></div>';
  }

  /* ---------- routing and events ---------- */
  function go(tab) {
    if (TABS.indexOf(tab) === -1) tab = 'today';
    TABS.forEach(function (t) { $('k-' + t).hidden = t !== tab; });
    Array.prototype.forEach.call(document.querySelectorAll('.tabbar a'), function (a) {
      if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (location.hash !== '#' + tab) history.replaceState(null, '', '#' + tab);
    if (tab === 'log') renderLog();
    if (tab === 'report') renderReport();
    window.scrollTo(0, 0);
  }
  function render() { renderToday(); renderLearn(); if (!$('k-report').hidden) renderReport(); }

  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-goto]');
    if (g) { e.preventDefault(); go(g.dataset.goto); return; }
    var b = e.target.closest('[data-act]'); if (!b) return;
    var act = b.dataset.act;
    if (act === 'cup') {
      var d = day(today()), was = d.cups >= state.goal;
      d.cups = Math.max(0, Math.min(40, d.cups + +b.dataset.n)); save(); renderToday();
      if (!was && d.cups >= state.goal) { toast('Water goal reached! +1 coin'); coinSound(); }
    } else if (act === 'copy') {
      var txt = reportText();
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast('Summary copied'); }, function () {
        var r = document.createRange(); r.selectNodeContents($('kReportText')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); toast('Selected: press copy');
      });
    } else if (act === 'print') window.print();
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id === 'kSetup') {
      e.preventDefault();
      state.type = e.target.type.value; state.limitFluids = e.target.limit.checked; state.onboarded = true; save(); render(); toast('Kidney mode is ready');
    } else if (e.target.id === 'kLog') {
      e.preventDefault();
      var date = $('kDate').value || today(), d = day(date), first = !d.logged, v = readForm();
      for (var k in v) d[k] = v[k];
      d.logged = true; save(); render();
      if (d.sym.indexOf('fever') !== -1) { toast('Fever with kidney pain: get help now'); go('today'); return; }
      toast(first ? 'Saved! +1 coin' : 'Log updated'); if (first) coinSound();
      go('today');
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'kType') { state.type = e.target.value; save(); render(); }
    else if (e.target.id === 'kAppt') { state.apptDate = e.target.value; save(); renderToday(); }
    else if (e.target.id === 'kDate') renderLog();
  });
  Array.prototype.forEach.call(document.querySelectorAll('.tabbar a'), function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); go(a.dataset.tab); });
  });
  window.addEventListener('hashchange', function () { var h = location.hash.slice(1); if (TABS.indexOf(h) !== -1) go(h); });

  // Settings sheet
  function openSettings() { $('settings').hidden = false; $('soundToggle').checked = !!state.sound; $('kGoal').value = state.goal; $('kCup').value = state.cup; $('kLimit').checked = state.limitFluids; }
  $('openSettings').addEventListener('click', openSettings);
  $('settings').addEventListener('click', function (e) { if (e.target === this || e.target.hasAttribute('data-close')) this.hidden = true; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $('settings').hidden = true; });
  $('soundToggle').addEventListener('change', function () { state.sound = this.checked; save(); coinSound(); });
  $('kGoal').addEventListener('change', function () { state.goal = Math.max(1, Math.min(30, parseInt(this.value, 10) || 10)); save(); render(); });
  $('kCup').addEventListener('change', function () { state.cup = +this.value; save(); render(); });
  $('kLimit').addEventListener('change', function () { state.limitFluids = this.checked; save(); render(); });
  $('kBackup').addEventListener('click', function () {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 1)], { type: 'application/json' }));
    a.download = 'kidney-backup-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove(); toast('Backup saved');
  });
  $('kRestore').addEventListener('change', function () {
    var f = this.files[0], input = this; if (!f) return;
    f.text().then(function (t) {
      var s = JSON.parse(t); if (!s || s.v !== 1 || !s.days) throw new Error('bad');
      if (!confirm('Replace your kidney logs on this device with this backup?')) return;
      state = s; save(); render(); toast('Backup restored'); $('settings').hidden = true;
    }).catch(function () { toast('That file isn\'t a kidney mode backup.'); }).then(function () { input.value = ''; });
  });
  $('kReset').addEventListener('click', function () {
    if (!confirm('Erase all your kidney logs on this device? Save a backup first if you might want them.')) return;
    state = fresh(); save(); render(); $('settings').hidden = true; go('today');
  });

  try { localStorage.setItem(PROGRAM_KEY, 'kidney'); } catch (e) { /* private window */ }
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(function () {});
  $('kDate').value = today();
  $('kDate').max = today();
  render();
  go(location.hash.slice(1) || 'today');
})();
