/* APEX project page: the teaser player, the results board and the small charts.
   All numbers are the ones reported in the paper. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag), k;
    for (k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function div(cls, parent, html) {
    var d = document.createElement('div');
    if (cls) d.className = cls;
    if (html !== undefined) d.innerHTML = html;
    if (parent) parent.appendChild(d);
    return d;
  }
  var C = { ink: '#211D18', muted: '#6F675C', line: '#D9D0C1', accent: '#0F5F5B', accent2: '#5F9C95', neutral: '#ADA596', panel: '#F3EDE0', surface: '#FFFDF8' };

  /* ───────── teaser player ───────── */
  (function () {
    var A = window.APEX, cfg = A && A.concepts.fullpaper;
    var root = $('#player'), stage = $('#stage'), pp = $('#pp'), scrub = $('#scrub'), time = $('#time');
    if (!cfg || !stage) return;
    var mq = window.matchMedia('(max-width: 700px)');
    var START = 3.1; /* the page header already shows the title card */
    var render, t = cfg.poster || 0, playing = false, last = null, started = false, userPaused = false;
    function fmt(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
    function draw() {
      render(t);
      var p = t / cfg.duration;
      scrub.value = Math.round(p * 1000);
      scrub.style.setProperty('--p', (p * 100).toFixed(2) + '%');
      time.textContent = fmt(t) + ' / ' + fmt(cfg.duration);
    }
    function build() {
      var tall = mq.matches;
      A.setFormat(cfg, tall);
      root.classList.toggle('tall', tall);
      stage.innerHTML = '';
      stage.style.aspectRatio = A.W + ' / ' + A.H;
      var svg = A.S('svg', { viewBox: '0 0 ' + A.W + ' ' + A.H, role: 'img', 'aria-label': cfg.label });
      stage.appendChild(svg);
      render = cfg.build(svg);
      draw();
    }
    function frame(now) {
      if (!playing) { last = null; return; }
      if (last !== null) { t += Math.min(0.1, (now - last) / 1000); if (t >= cfg.duration) t = START; }
      last = now;
      draw();
      requestAnimationFrame(frame);
    }
    function play() {
      if (playing) return;
      if (!started) { started = true; t = START; }
      playing = true; pp.classList.add('on'); pp.setAttribute('aria-label', 'Pause');
      requestAnimationFrame(frame);
    }
    function pause() { playing = false; pp.classList.remove('on'); pp.setAttribute('aria-label', 'Play'); }
    pp.addEventListener('click', function () { if (playing) { userPaused = true; pause(); } else { userPaused = false; play(); } });
    stage.addEventListener('click', function () { pp.click(); });
    scrub.addEventListener('input', function () { started = true; t = scrub.value / 1000 * cfg.duration; draw(); });
    build();
    if (mq.addEventListener) mq.addEventListener('change', build); else if (mq.addListener) mq.addListener(build);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    if ('IntersectionObserver' in window && !reduced) {
      new IntersectionObserver(function (es) {
        var vis = es[0].intersectionRatio >= 0.55;
        if (vis && !userPaused) play(); else if (!vis) pause();
      }, { threshold: [0, 0.55, 1] }).observe(stage);
    }
    window.apexSeek = function (x) { userPaused = true; started = true; pause(); t = x; draw(); };
  })();

  /* ───────── results board ───────── */
  var METHODS = [
    { g: 'APEX' },
    { id: 'apex', name: 'APEX', cls: 'apex', desc: 'Five rounds of two probes, selected by expected uncertainty reduction' },
    { g: 'Prior failure attribution, reading the recorded failed run' },
    { id: 'dcfa', name: 'DCFA', tag: 'EMNLP 2026' },
    { id: 'v7b', name: 'VerifyMAS-7B', tag: 'NeurIPS 2026', desc: 'With its authors\u2019 fine-tuned 7B verifier' },
    { id: 'vmas', name: 'VerifyMAS', tag: 'NeurIPS 2026' },
    { id: 'dover', name: 'DoVer-style', tag: 'ICLR 2026', desc: 'Our re-implementation of DoVer in AXE' },
    { id: 'aao', name: 'All-at-once', tag: 'Who&When, ICML 2025', desc: 'Reads the trajectory in one call' },
    { id: 'sbs', name: 'Step-by-step', tag: 'Who&When', desc: 'Walks the trajectory one step at a time' },
    { id: 'bin', name: 'Binary search', tag: 'Who&When', desc: 'Repeatedly halves the trajectory' },
    { g: 'Baselines given more than one run' },
    { id: 'any', name: 'Any-unit all-at-once', desc: 'Ten executions, the workflow specification and APEX\u2019s unit guidance; may name any unit' },
    { id: 'x10', name: 'All-at-once\u00d710', desc: 'Reads ten executions instead of one' },
    { g: 'Ablations and reference' },
    { id: 'rand', name: 'APEX-random', cls: 'abl', desc: 'APEX with probes selected at random' },
    { id: 'rule', name: 'APEX-rule', cls: 'abl', desc: 'APEX\u2019s localizer using failure scores alone' },
    { id: 'rnd', name: 'Random', desc: 'Names a unit at random' }
  ];
  /* overall, Wilson interval, agent, channel, memory, tool; null where a method cannot name that unit kind */
  var DATA = {
    mab: {
      apex: [63.6, [56.1, 70.6], 90.5, 53.7, 51.2, 58.5], rule: [31.5, [24.9, 39.0], 61.9, 34.1, 0.0, 29.3], rand: [46.7, [39.2, 54.3], 81.0, 24.4, 29.3, 51.2],
      aao: [14.5, [10.0, 20.7], 57.1, null, null, null], x10: [18.2, [13.0, 24.8], 71.4, null, null, null], sbs: [12.7, [8.5, 18.7], 50.0, null, null, null],
      bin: [11.5, [7.5, 17.3], 45.2, null, null, null], vmas: [16.4, [11.5, 22.8], 64.3, null, null, null], v7b: [17.0, [12.0, 23.4], 66.7, null, null, null],
      dcfa: [17.6, [12.5, 24.1], 69.0, null, null, null], dover: [16.4, [11.5, 22.8], 64.3, null, null, null], any: [28.5, [22.1, 35.8], 83.3, 4.9, 2.4, 22.0],
      rnd: [8.5, [5.1, 13.7], 4.8, 4.9, 17.1, 7.3]
    },
    he: {
      apex: [70.0, [59.2, 78.9], 95.0, 85.0, 40.0, 60.0], rule: [40.0, [30.0, 51.0], 75.0, 50.0, 0.0, 35.0], rand: [48.8, [38.1, 59.5], 85.0, 40.0, 25.0, 45.0],
      aao: [17.5, [10.7, 27.3], 70.0, null, null, null], x10: [21.2, [13.7, 31.4], 85.0, null, null, null], sbs: [16.2, [9.7, 25.8], 65.0, null, null, null],
      bin: [23.8, [15.8, 34.1], 95.0, null, null, null], vmas: [22.5, [14.7, 32.8], 90.0, null, null, null], v7b: [23.8, [15.8, 34.1], 95.0, null, null, null],
      dcfa: [18.8, [11.7, 28.7], 75.0, null, null, null], dover: [17.5, [10.7, 27.3], 70.0, null, null, null], any: [28.8, [20.0, 39.5], 95.0, 5.0, 5.0, 10.0],
      rnd: [13.8, [7.9, 23.0], 20.0, 10.0, 15.0, 10.0]
    }
  };
  var COL = { o: 0, a: 2, c: 3, m: 4, t: 5 }, KIND = { a: 'an agent', c: 'a channel', m: 'a memory', t: 'a tool' };
  var N = { mab: { o: 165, a: 42, c: 41, m: 41, t: 41 }, he: { o: 80, a: 20, c: 20, m: 20, t: 20 } };
  var NOTES = {
    mab: {
      o: 'Whiskers are Wilson 95% intervals. Prior methods can only name agents, so the 123 instances whose weak unit is a channel, a memory or a tool are out of their reach.',
      a: 'Agents are the only unit kind every method can name, so all methods choose among the same candidates here.',
      c: 'A broken channel fails to deliver one unit\u2019s work to another. Prior methods cannot name a channel.',
      m: 'A weak memory drops or truncates what was written to it. This is the hardest unit kind for APEX.',
      t: 'A broken tool discards its actions. Prior methods blame the agent that calls it.'
    },
    he: {
      o: 'Whiskers are Wilson 95% intervals. The four-agent chain is compiled by AXE from a natural-language description.',
      a: 'With 20 instances, several methods tie on agents at 95.0%; the differences appear on the other unit kinds.',
      c: 'Prior methods cannot name a channel.',
      m: 'Memory is again the hardest unit kind for APEX.',
      t: 'Prior methods blame the agent that calls the tool.'
    }
  };
  (function () {
    var rows = $('#rows'), note = $('#board-note');
    if (!rows) return;
    var state = { bench: 'mab', unit: 'o' }, refs = {};
    METHODS.forEach(function (m) {
      if (m.g) { div('grp', rows, m.g); return; }
      var r = div('row' + (m.cls ? ' ' + m.cls : ''), rows);
      var who = div('who', r);
      div('name', who, m.name + (m.tag ? '<small>' + m.tag + '</small>' : ''));
      if (m.desc) div('desc', who, m.desc);
      var tr = div('track', r);
      refs[m.id] = { row: r, bar: div('bar', tr), ci: div('ci', tr), val: div('val', r) };
      var s = document.createElement('span'); s.className = 'cant'; tr.appendChild(s); refs[m.id].cant = s;
    });
    function update() {
      var d = DATA[state.bench], col = COL[state.unit];
      Object.keys(refs).forEach(function (id) {
        var v = d[id][col], r = refs[id], na = v === null;
        r.row.classList.toggle('na', na);
        r.bar.style.width = (na ? 0 : v) + '%';
        r.val.textContent = na ? '\u2014' : v.toFixed(1);
        r.cant.textContent = na ? 'cannot name ' + KIND[state.unit] : '';
        if (state.unit === 'o') { var ci = d[id][1]; r.ci.style.left = ci[0] + '%'; r.ci.style.width = (ci[1] - ci[0]) + '%'; r.ci.style.opacity = ''; }
        else r.ci.style.opacity = 0;
      });
      note.textContent = NOTES[state.bench][state.unit] + ' n = ' + N[state.bench][state.unit] + '.';
    }
    $$('.seg').forEach(function (seg) {
      var key = seg.getAttribute('data-key');
      $$('button', seg).forEach(function (b) {
        b.addEventListener('click', function () {
          state[key] = b.getAttribute('data-v');
          $$('button', seg).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          update();
        });
      });
    });
    whenSeen($('#board'), update);
  })();

  /* ───────── repair dumbbells ───────── */
  (function () {
    var host = $('#dumb');
    if (!host) return;
    var D = [['overall', 0.22, 0.62, 'all', '0.22', '0.62'], ['agent', 0.025, 0.95, '', '0.03', '0.95'], ['memory', 0.306, 0.50, '', '0.31', '0.50'], ['channel', 0.0, 0.333, '', '0.00', '0.33'], ['tool', 0.425, 0.63, '', '0.43', '0.63']];
    var refs = D.map(function (d) {
      var r = div('drow' + (d[3] ? ' ' + d[3] : ''), host);
      div('k', r, d[0]);
      var tr = div('dtrack', r), seg = div('dseg', tr), a = div('dp a', tr), b = div('dp b', tr);
      div('v', r, d[4] + ' \u2192 <b>' + d[5] + '</b>');
      [seg, a, b].forEach(function (x) { x.style.left = '0%'; }); seg.style.width = '0%';
      return { d: d, seg: seg, a: a, b: b };
    });
    div('daxis', host, '<span></span><div><i>0 \u00b7 faulted</i><i>1 \u00b7 healthy</i></div><span></span>');
    whenSeen(host, function () {
      refs.forEach(function (r) {
        r.a.style.left = r.d[1] * 100 + '%'; r.b.style.left = r.d[2] * 100 + '%';
        r.seg.style.left = r.d[1] * 100 + '%'; r.seg.style.width = (r.d[2] - r.d[1]) * 100 + '%';
      });
    });
  })();

  /* ───────── severity lines ───────── */
  (function () {
    var host = $('#sev');
    if (!host) return;
    var W = 340, H = 250, L = 30, R = 98, T = 10, B = 46, pw = W - L - R, ph = H - T - B;
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Localization accuracy on agents as perturbation severity grows. APEX rises from 33.3% to 90.5%; the three post-hoc methods stay between 25% and 67%.' }, host);
    var X = function (i) { return L + pw * (i / 3); }, Y = function (v) { return T + ph * (1 - v / 100); };
    [0, 25, 50, 75, 100].forEach(function (v) {
      el('line', { x1: L, x2: L + pw, y1: Y(v), y2: Y(v), stroke: C.line, 'stroke-width': v ? 0.8 : 1.2 }, svg);
      el('text', { x: L - 7, y: Y(v) + 4, 'text-anchor': 'end', 'font-size': 11.5, fill: C.muted }, svg, v);
    });
    [['faint', 6], ['subtle', 11], ['moderate', 20], ['severe', 42]].forEach(function (c, i) {
      el('text', { x: X(i), y: H - B + 19, 'text-anchor': i === 0 ? 'start' : i === 3 ? 'end' : 'middle', 'font-size': 12.5, fill: C.ink }, svg, c[0]);
      el('text', { x: X(i), y: H - B + 34, 'text-anchor': i === 0 ? 'start' : i === 3 ? 'end' : 'middle', 'font-size': 10.5, fill: C.muted, 'font-family': 'IBM Plex Mono, monospace' }, svg, 'n=' + c[1]);
    });
    var S = [
      ['binary search', [50.0, 45.5, 25.0, 45.2], 0], ['step-by-step', [66.7, 63.6, 55.0, 50.0], 0], ['all-at-once', [66.7, 45.5, 65.0, 57.1], 0],
      ['APEX', [33.3, 72.7, 85.0, 90.5], 1]
    ];
    var labs = [];
    S.forEach(function (s) {
      var pts = s[1].map(function (v, i) { return X(i).toFixed(1) + ',' + Y(v).toFixed(1); }).join(' ');
      el('polyline', { points: pts, fill: 'none', stroke: s[2] ? C.accent : C.neutral, 'stroke-width': s[2] ? 2.6 : 1.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': s[2] ? '' : '4 3' }, svg);
      s[1].forEach(function (v, i) { el('circle', { cx: X(i), cy: Y(v), r: s[2] ? 4 : 2.6, fill: s[2] ? C.accent : C.surface, stroke: s[2] ? C.surface : C.neutral, 'stroke-width': 1.4 }, svg); });
      labs.push({ y: Y(s[1][3]), s: s });
    });
    labs.sort(function (a, b) { return a.y - b.y; });
    for (var i = 1; i < labs.length; i++) if (labs[i].y - labs[i - 1].y < 15) labs[i].y = labs[i - 1].y + 15;
    labs.forEach(function (l) {
      el('text', { x: L + pw + 10, y: l.y + 3.5, 'font-size': l.s[2] ? 13.5 : 12, 'font-weight': l.s[2] ? 600 : 400, fill: l.s[2] ? C.accent : C.muted }, svg, l.s[0] + (l.s[2] ? ' 90.5%' : ''));
    });
  })();

  /* ───────── ablation bars ───────── */
  (function () {
    var host = $('#abl');
    if (!host) return;
    var D = [['full APEX', 71.1, [56.6, 82.3], 1], ['single round', 57.8, [43.3, 71.0]], ['flat rubric', 55.6, [41.2, 69.1]], ['random probes', 48.9, [35.0, 63.0]]];
    var refs = D.map(function (d) {
      var r = div('mrow' + (d[3] ? ' apex' : ''), host);
      div('k', r, d[0]);
      var tr = div('track', r), bar = div('bar', tr), ci = div('ci', tr);
      ci.style.left = d[2][0] + '%'; ci.style.width = (d[2][1] - d[2][0]) + '%';
      div('val', r, d[1].toFixed(1));
      return { bar: bar, v: d[1] };
    });
    whenSeen(host, function () { refs.forEach(function (r) { r.bar.style.width = r.v + '%'; }); });
  })();

  /* ───────── cost against accuracy ───────── */
  (function () {
    var host = $('#cost');
    if (!host) return;
    var W = 340, H = 250, L = 30, R = 16, T = 10, B = 46, pw = W - L - R, ph = H - T - B, lo = Math.log(8000), hi = Math.log(68000);
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Accuracy against tokens per instance. Post-hoc methods spend 9 to 14 thousand tokens for 11.5 to 14.5%. APEX spends 24 to 34 thousand for 57.0 to 63.6%. All-at-once times ten spends 55 thousand for 18.2%.' }, host);
    var X = function (v) { return L + pw * (Math.log(v) - lo) / (hi - lo); }, Y = function (v) { return T + ph * (1 - v / 75); };
    [0, 25, 50, 75].forEach(function (v) {
      el('line', { x1: L, x2: L + pw, y1: Y(v), y2: Y(v), stroke: C.line, 'stroke-width': v ? 0.8 : 1.2 }, svg);
      el('text', { x: L - 7, y: Y(v) + 4, 'text-anchor': 'end', 'font-size': 11.5, fill: C.muted }, svg, v);
    });
    [10000, 20000, 40000].forEach(function (v) {
      el('line', { x1: X(v), x2: X(v), y1: Y(0), y2: Y(0) + 4, stroke: C.neutral }, svg);
      el('text', { x: X(v), y: H - B + 19, 'text-anchor': 'middle', 'font-size': 12.5, fill: C.ink }, svg, v / 1000 + 'k');
    });
    el('text', { x: L + pw, y: H - B + 34, 'text-anchor': 'end', 'font-size': 10.5, fill: C.muted, 'font-family': 'IBM Plex Mono, monospace' }, svg, 'tokens per instance');
    /* APEX-rule and APEX at B = 1 and B = 2 */
    el('polyline', { points: X(24302) + ',' + Y(27.3) + ' ' + X(34038) + ',' + Y(31.5), fill: 'none', stroke: C.accent2, 'stroke-width': 1.6 }, svg);
    el('polyline', { points: X(24302) + ',' + Y(57.0) + ' ' + X(34038) + ',' + Y(63.6), fill: 'none', stroke: C.accent, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, svg);
    [[24302, 27.3, C.accent2, 3], [34038, 31.5, C.accent2, 3], [24302, 57.0, C.accent, 4.2], [34038, 63.6, C.accent, 4.2]].forEach(function (p) {
      el('circle', { cx: X(p[0]), cy: Y(p[1]), r: p[3], fill: p[2], stroke: C.surface, 'stroke-width': 1.4 }, svg);
    });
    [[9323, 14.5], [13455, 12.7], [11003, 11.5], [55036, 18.2]].forEach(function (p) {
      el('circle', { cx: X(p[0]), cy: Y(p[1]), r: 3.4, fill: C.surface, stroke: C.neutral, 'stroke-width': 1.6 }, svg);
    });
    var tx = function (x, y, s, o) { o = o || {}; el('text', { x: x, y: y, 'font-size': o.size || 12, 'font-weight': o.w || 400, 'text-anchor': o.a || 'start', fill: o.fill || C.muted }, svg, s); };
    tx(X(34038) + 9, Y(63.6) + 4.5, 'APEX', { size: 13.5, w: 600, fill: C.accent });
    tx(X(34038), Y(63.6) - 11, 'B = 2', { a: 'middle' });
    tx(X(24302) - 4, Y(57.0) - 11, 'B = 1', { a: 'middle' });
    tx(X(34038) + 9, Y(31.5) + 4.5, 'APEX-rule');
    tx(X(9323) - 6, Y(14.5) - 13, 'post-hoc methods');
    tx(X(55036) + 6, Y(18.2) + 19, 'all-at-once\u00d710', { a: 'end' });
  })();

  /* ───────── benchmark composition ───────── */
  (function () {
    var host = $('#stack');
    if (!host) return;
    [['agents', 2636, C.accent], ['channels', 1584, C.accent2], ['tools', 1056, '#9DBFB9'], ['memory', 1056, '#C9D8D2']].forEach(function (d) {
      var c = div('', host, '<i style="background:' + d[2] + '"></i><b>' + d[1].toLocaleString('en-US') + '</b><span>' + d[0] + '</span>');
      c.style.flex = d[1] + ' 1 0';
    });
  })();

  /* ───────── small behaviours ───────── */
  /* Runs fn once the node has scrolled into view. Checked on scroll rather than with an
     observer, so nothing stays hidden if an observer is throttled. The charts above call
     this before this point is reached, so the queue is created on first use. */
  var pending;
  function whenSeen(node, fn) {
    if (reduced) { fn(); return; }
    (pending = pending || []).push({ node: node, fn: fn });
  }
  function check() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    pending = (pending || []).filter(function (p) {
      if (p.node.getBoundingClientRect().top < vh * 0.92) { p.fn(); return false; }
      return true;
    });
  }
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check);
  window.addEventListener('load', check);
  setTimeout(check, 60);
  $$('.stat, .sec > .eyebrow, .sec > h2, .sec > .lede, .two > *, .axeflow, .stage-card, .chips, .board, .takeaways > div, .sub > *, .grid3 > *, .bib').forEach(function (n) {
    n.classList.add('rv');
    whenSeen(n, function () { n.classList.add('in'); });
  });
  $$('[data-count]').forEach(function (n) {
    var v = parseFloat(n.getAttribute('data-count'));
    if (reduced) return;
    n.textContent = (0).toFixed(1);
    whenSeen(n, function () {
      var t0 = null;
      (function step(now) {
        if (t0 === null) t0 = now;
        var k = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - k, 3);
        n.textContent = (v * e).toFixed(1);
        if (k < 1) requestAnimationFrame(step);
      })(performance.now());
    });
  });
  requestAnimationFrame(function () { var m = $('.mark'); m.classList.add('draw'); setTimeout(function () { m.classList.remove('draw'); }, 2200); });
  var nav = $('#nav');
  function onScroll() { nav.classList.toggle('stuck', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if ('IntersectionObserver' in window) {
    var links = {};
    $$('.nav-links a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { Object.keys(links).forEach(function (k) { links[k].classList.toggle('on', k === e.target.id); }); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (k) { var s = document.getElementById(k); if (s) spy.observe(s); });
  }
  var copy = $('#copy');
  if (copy) copy.addEventListener('click', function () {
    var text = $('#bibtex').textContent;
    var done = function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy'; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () {});
    else { var r = document.createRange(); r.selectNodeContents($('#bibtex')); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand('copy'); done(); } catch (e) {} }
  });
})();
