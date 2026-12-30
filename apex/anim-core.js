/* Shared helpers for the APEX teaser animations.
   Every concept is a pure function of time, render(t), so a frame can be
   scrubbed in the page or stepped by a headless browser for video export. */
window.APEX = (function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var A = { concepts: {}, players: {} };

  A.S = function (tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  A.T = function (parent, x, y, str, attrs) {
    var e = A.S('text', attrs, parent);
    e.setAttribute('x', x);
    e.setAttribute('y', y);
    e.textContent = str;
    return e;
  };
  A.cl = function (x, a, b) {
    if (a === undefined) a = 0;
    if (b === undefined) b = 1;
    return Math.max(a, Math.min(b, x));
  };
  A.io = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  A.out = function (x) { return 1 - Math.pow(1 - x, 3); };
  A.sg = function (t, a, b, e) { return (e || A.io)(A.cl((t - a) / (b - a))); };
  A.win = function (t, a, b, fi, fo) {
    if (fi === undefined) fi = 0.45;
    if (fo === undefined) fo = 0.45;
    return Math.min(A.sg(t, a, a + fi, A.out), 1 - A.sg(t, b - fo, b, A.out));
  };
  A.lerp = function (a, b, k) { return a + (b - a) * k; };
  function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  A.mix = function (c1, c2, k) {
    var a = hex(c1), b = hex(c2);
    k = A.cl(k);
    return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(',') + ')';
  };
  A.op = function (e, v) { e.setAttribute('opacity', v < 0.003 ? 0 : v > 0.997 ? 1 : v.toFixed(3)); };
  A.show = function (e, on) { if (on) e.removeAttribute('display'); else e.setAttribute('display', 'none'); };

  /* Two frames: wide (1280x720) and tall for social feeds (1080 wide, 1350 or 1080 high).
     In the tall frame each block of a concept is moved and scaled as a whole. */
  A.W = 1280; A.H = 720; A.P = false;
  A.setFormat = function (cfg, tall) { A.P = !!tall; A.W = tall ? 1080 : 1280; A.H = tall ? (cfg.ph || 1350) : 720; };
  /* maps the point (x0, y0) of the wide layout to (X, Y) in the tall one, at scale s */
  A.at = function (x0, y0, X, Y, s) { return [X - x0 * s, Y - y0 * s, s]; };
  A.blk = function (parent, p) {
    return A.P ? A.S('g', { transform: 'translate(' + p[0].toFixed(2) + ',' + p[1].toFixed(2) + ') scale(' + p[2] + ')' }, parent) : parent;
  };
  function wrap(str, max) {
    if (str.length <= max) return [str];
    var words = str.split(' '), best = 1, bestGap = 1e9, i;
    for (i = 1; i < words.length; i++) {
      var gap = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length);
      if (gap < bestGap) { bestGap = gap; best = i; }
    }
    return [words.slice(0, best).join(' '), words.slice(best).join(' ')];
  }

  /* One line of narration at a time, set in the display face; two lines in the tall frame. */
  A.captions = function (parent, list, o) {
    var x = A.P ? 56 : o.x, y = A.P ? 112 : o.y, size = A.P ? 41 : (o.size || 30);
    var els = list.map(function (c) {
      var e = A.S('text', { 'class': 'f-serif', 'font-size': size, fill: o.fill }, parent);
      (A.P ? wrap(c.text, 46) : [c.text]).forEach(function (ln, i) {
        var s = A.S('tspan', { x: x, y: y + i * size * 1.25 }, e);
        s.textContent = ln;
      });
      A.op(e, 0);
      return e;
    });
    return function (t) {
      list.forEach(function (c, i) {
        var v = A.win(t, c.a, c.b, 0.5, 0.4);
        A.op(els[i], v);
        els[i].setAttribute('transform', 'translate(0,' + ((1 - A.sg(t, c.a, c.a + 0.5, A.out)) * 8).toFixed(2) + ')');
      });
    };
  };

  /* Palettes shared by the concepts. */
  A.LIGHT = { bg: '#FFFFFF', ink: '#17242F', muted: '#5D6C7B', line: '#C2C9D1', soft: '#F3F6F9', panel: '#F3F6F9', blue: '#1F4E79', blueSoft: '#E4ECF4', orange: '#C1531A', orangeSoft: '#FAEBE2', b1: '#6B8FA8', b2: '#9AA7B4', green: '#1E7F4E', red: '#B8322A' };
  A.DARK = { bg: '#0E2135', ink: '#EEF3F8', muted: '#93A6B8', line: '#2A4560', soft: '#132B44', panel: '#132B44', blue: '#8DB8DE', blueSoft: '#173654', orange: '#F08A4B', orangeSoft: '#3A2A22', b1: '#5E93C0', b2: '#3B5876', green: '#5CC98B', red: '#F0705F' };

  A.PAPER = { bg: '#FAF6EE', ink: '#211D18', muted: '#6F675C', line: '#D9D0C1', soft: '#F2EBDD', panel: '#F3EDE0', blue: '#0F5F5B', blueSoft: '#DBEAE5', orange: '#C2410C', orangeSoft: '#FBE5D6', b1: '#5F9C95', b2: '#ADA596', green: '#2E7D3A', red: '#B3261E' };

  /* The examined workflow of the larger example: five agents, four tools, five channels, one memory. */
  A.UNITS = [
    { k: 'pl', kind: 'agent', name: 'planner' }, { k: 'rs', kind: 'agent', name: 'researcher' }, { k: 'an', kind: 'agent', name: 'analyst' },
    { k: 'rv', kind: 'agent', name: 'reviewer' }, { k: 'wr', kind: 'agent', name: 'writer' },
    { k: 'ws', kind: 'tool', name: 'web search' }, { k: 'fd', kind: 'tool', name: 'filings database' },
    { k: 'ci', kind: 'tool', name: 'code interpreter' }, { k: 'ct', kind: 'tool', name: 'chart tool' },
    { k: 'c1', kind: 'channel', name: 'planner → researcher' }, { k: 'c2', kind: 'channel', name: 'researcher → analyst' },
    { k: 'c3', kind: 'channel', name: 'analyst → reviewer' }, { k: 'c4', kind: 'channel', name: 'reviewer → analyst' },
    { k: 'c5', kind: 'channel', name: 'reviewer → writer' },
    { k: 'me', kind: 'memory', name: 'shared memory' }
  ];

  /* Text made of differently styled runs. */
  A.rich = function (parent, x, y, parts, attrs) {
    var e = A.S('text', attrs, parent), spans = [];
    e.setAttribute('x', x); e.setAttribute('y', y);
    parts.forEach(function (p) {
      var s = A.S('tspan', p[1] || {}, e);
      s.textContent = p[0];
      spans.push(s);
    });
    return { el: e, spans: spans };
  };

  /* Beta(a, b) beliefs: density, Pr[theta > 1/2] and the entropy of that event. */
  function lg(z) {
    var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.001208650973866179, -0.000005395239384953];
    var x = z, y = z, tmp = x + 5.5, ser = 1.000000000190015;
    tmp -= (x + 0.5) * Math.log(tmp);
    for (var j = 0; j < 6; j++) { y += 1; ser += c[j] / y; }
    return -tmp + Math.log(2.5066282746310005 * ser / x);
  }
  A.betaPdf = function (x, a, b) {
    if (x <= 0 || x >= 1) return 0;
    return Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) + lg(a + b) - lg(a) - lg(b));
  };
  A.betaStats = function (a, b) {
    var n = 240, s = 0, hi = 0;
    for (var i = 0; i < n; i++) { var x = (i + 0.5) / n, p = A.betaPdf(x, a, b); s += p; if (x > 0.5) hi += p; }
    var q = hi / s, H = (q <= 1e-9 || q >= 1 - 1e-9) ? 0 : -(q * Math.log(q) + (1 - q) * Math.log(1 - q)) / Math.LN2;
    return { q: q, H: H, mean: a / (a + b) };
  };
  A.betaCurve = function (a, b, x0, yb, w, hpx, hmax) {
    var n = 56, pts = [];
    for (var i = 0; i <= n; i++) {
      var x = A.cl(i / n, 0.006, 0.994), v = Math.min(hmax, A.betaPdf(x, a, b) * hpx);
      pts.push((x0 + w * i / n).toFixed(1) + ',' + (yb - v).toFixed(1));
    }
    return { line: 'M' + pts.join(' L'), area: 'M' + x0 + ',' + yb + ' L' + pts.join(' L') + ' L' + (x0 + w) + ',' + yb + ' z' };
  };

  /* A small card that shows one belief as a density with the numbers computed from it.
     Given the belief of a moment earlier, it also draws that as a ghost curve and marks the numbers that moved. */
  A.postCard = function (parent, o) {
    var th = o.th, x = o.x, y = o.y, w = o.w, g = A.S('g', {}, parent);
    A.T(g, x, y, o.title || 'BELIEF ABOUT ONE ASSERTION', { 'class': 'f-sans', 'font-size': 12.5, 'font-weight': 600, 'letter-spacing': '0.1em', fill: th.muted });
    var name = A.T(g, x, y + 26, '', { 'class': 'f-sans', 'font-size': 16, 'font-weight': 500, fill: th.ink });
    var unit = A.T(g, x + w, y, '', { 'class': 'f-sans', 'font-size': 13.5, 'font-weight': 600, 'text-anchor': 'end', fill: th.blue });
    var yb = y + 124, fy = yb + (o.axis ? 66 : 50);
    var ghost = A.S('path', { fill: 'none', stroke: th.muted, 'stroke-width': 1.4, 'stroke-dasharray': '3 4', opacity: 0 }, g);
    var area = A.S('path', { opacity: 0.22 }, g), line = A.S('path', { fill: 'none', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
    A.S('line', { x1: x, y1: yb, x2: x + w, y2: yb, stroke: th.b2, 'stroke-width': 1.2 }, g);
    A.S('line', { x1: x + w / 2, y1: y + 40, x2: x + w / 2, y2: yb, stroke: th.b2, 'stroke-width': 1, 'stroke-dasharray': '2 5' }, g);
    [[0, '0'], [0.5, '½'], [1, '1']].forEach(function (k) {
      A.T(g, x + w * k[0], yb + 18, k[1], { 'class': 'f-sans', 'font-size': 12.5, 'text-anchor': k[0] === 0 ? 'start' : k[0] === 1 ? 'end' : 'middle', fill: th.muted });
    });
    if (o.axis) {
      A.T(g, x + w / 2, yb + 36, 'θ: probability that the assertion holds', { 'class': 'f-sans', 'font-size': 12.5, 'text-anchor': 'middle', fill: th.muted });
      A.S('line', { x1: x, y1: y + 44, x2: x, y2: yb, stroke: th.b2, 'stroke-width': 1.2 }, g);
      A.T(g, x - 8, yb - 40, 'density', { 'class': 'f-sans', 'font-size': 12, 'text-anchor': 'middle', fill: th.muted, transform: 'rotate(-90 ' + (x - 8) + ' ' + (yb - 40) + ')' });
    }
    var fa = { 'class': 'f-serif', 'font-size': 19, fill: th.ink, 'font-variant-numeric': 'tabular-nums' };
    function row(yy, pre, post) {
      var r = A.rich(g, x, yy, [[pre], [''], [post || ''], ['', { 'class': 'f-sans', 'font-size': 15, 'font-weight': 600 }]], fa);
      return { v: r.spans[1], arrow: r.spans[3] };
    }
    var l1 = row(fy, 'θ  ~  Beta('), l2 = row(fy + 28, 'Pr[θ > ½]  =  '), l3 = row(fy + 56, 'u  =  H(Pr[θ > ½])  =  ', ' bits');
    l1.v.nextSibling.textContent = ')';
    function mark(l, txt, k, dir) {
      l.v.textContent = txt;
      l.v.setAttribute('fill', A.mix(th.ink, th.blue, k));
      l.v.setAttribute('font-weight', k > 0.35 ? 600 : 400);
      l.arrow.textContent = dir && k > 0.2 ? (dir > 0 ? '  ↑' : '  ↓') : '';
      l.arrow.setAttribute('fill', th.blue);
    }
    function scale(a, b) {
      var pk = 0.01, i; for (i = 1; i < 40; i++) pk = Math.max(pk, A.betaPdf(i / 40, a, b));
      return Math.min(24, 80 / Math.max(pk, A.betaPdf(0.008, a, b), A.betaPdf(0.992, a, b)));
    }
    return {
      g: g,
      set: function (a, b, label, pa, pb) {
        var st = A.betaStats(a, b), c = A.betaCurve(a, b, x, yb, w, scale(a, b), 82), col = A.mix(th.orange, th.blue, A.cl((st.mean - 0.35) / 0.3));
        area.setAttribute('d', c.area); area.setAttribute('fill', col);
        line.setAttribute('d', c.line); line.setAttribute('stroke', col);
        var cut = o.split ? label.indexOf(' · ') : -1, nm = cut < 0 ? label : label.slice(cut + 3);
        if (name.textContent !== nm) { name.textContent = nm; unit.textContent = cut < 0 ? '' : label.slice(0, cut); }
        var k1 = 0, k2 = 0, k3 = 0, d2 = 0, d3 = 0;
        if (pa !== undefined) {
          var ps = A.betaStats(pa, pb);
          k1 = A.cl((Math.abs(a - pa) + Math.abs(b - pb)) / 0.25); k2 = A.cl(Math.abs(st.q - ps.q) / 0.025); k3 = A.cl(Math.abs(st.H - ps.H) / 0.025);
          d2 = st.q - ps.q; d3 = st.H - ps.H;
          ghost.setAttribute('d', A.betaCurve(pa, pb, x, yb, w, scale(pa, pb), 82).line);
          ghost.setAttribute('opacity', (0.7 * k1).toFixed(3));
        } else ghost.setAttribute('opacity', 0);
        mark(l1, a.toFixed(1) + ', ' + b.toFixed(1), k1, 0);
        mark(l2, st.q.toFixed(2), k2, d2);
        mark(l3, st.H.toFixed(2), k3, d3);
      }
    };
  };

  /* "Where did it fail?" corrected to "Where will it fail?". */
  A.hook = function (parent, o) {
    var th = o.th, x = o.x === undefined ? A.W / 2 : o.x, sz = o.size || 64, g = A.S('g', {}, parent);
    var base = { 'class': 'f-serif', 'font-size': sz, 'text-anchor': 'middle', fill: th.ink };
    var r1 = A.rich(g, x, o.y, [['Where '], ['did'], [' it fail?']], base);
    var strike = A.S('line', { stroke: th.red, 'stroke-width': Math.max(2.5, sz * 0.07), 'stroke-linecap': 'round' }, g);
    var r2 = A.rich(g, x, o.y, [['Where '], ['will', { fill: th.green, 'font-weight': 600 }], [' it fail?']], base);
    var subs = (o.sub || []).map(function (s) {
      return A.T(g, x, o.y + sz * 0.95, s, { 'class': 'f-sans', 'font-size': Math.max(17, sz * 0.32), 'text-anchor': 'middle', fill: th.muted });
    });
    return function (t) {
      var fades = o.fade !== false;
      if (t < o.a || (fades && t > o.b)) { A.show(g, false); return; }
      A.show(g, true);
      var vin = A.sg(t, o.a, o.a + 0.6, A.out), vout = fades ? 1 - A.sg(t, o.b - 0.5, o.b) : 1;
      var k = A.sg(t, o.a + 1.1, o.a + 1.6), sw = A.sg(t, o.a + 2.1, o.a + 2.7);
      A.op(r1.el, vin * vout * (1 - sw)); A.op(r2.el, vout * sw);
      r1.spans[1].setAttribute('fill', A.mix(th.ink, th.red, k));
      try {
        var s = r1.el.getStartPositionOfChar(6), e = r1.el.getEndPositionOfChar(8), x1 = s.x - sz * 0.05, yy = o.y - sz * 0.27;
        strike.setAttribute('x1', x1.toFixed(1)); strike.setAttribute('y1', yy.toFixed(1)); strike.setAttribute('y2', yy.toFixed(1));
        strike.setAttribute('x2', A.lerp(x1, e.x + sz * 0.05, k).toFixed(1));
      } catch (err) { k = 0; }
      A.op(strike, k > 0.01 ? vout * (1 - sw) : 0);
      r2.el.setAttribute('transform', 'translate(0,' + ((1 - sw) * 6).toFixed(2) + ')');
      if (subs[0]) A.op(subs[0], A.sg(t, o.a + 0.5, o.a + 1.1, A.out) * vout * (1 - sw));
      if (subs[1]) A.op(subs[1], A.sg(t, o.a + 2.5, o.a + 3.1, A.out) * vout);
    };
  };

  /* The finding, laid out for the tall frame: unit and aspect, then evidence and repair. */
  A.findCard = function (parent, o) {
    var th = o.th, x = 40, y = o.y, g = A.S('g', {}, parent);
    var caps = { 'class': 'f-sans', 'font-size': 14.5, 'font-weight': 600, 'letter-spacing': '0.1em', fill: th.muted };
    A.S('rect', { x: x, y: y, width: 1000, height: 152, rx: 10, fill: th.orangeSoft, stroke: th.orange, 'stroke-width': 1.6 }, g);
    A.T(g, x + 26, y + 31, 'WEAK UNIT', caps);
    A.T(g, x + 26, y + 66, o.unit || 'web search tool', { 'class': 'f-sans', 'font-size': 31, 'font-weight': 600, fill: th.orange });
    A.T(g, x + 330, y + 31, 'WEAK ASPECT', caps);
    A.T(g, x + 330, y + 66, o.aspect || 'inconsistent across calls', { 'class': 'f-sans', 'font-size': 31, 'font-weight': 500, fill: th.ink });
    A.S('line', { x1: x + 26, y1: y + 84, x2: x + 974, y2: y + 84, stroke: th.orange, 'stroke-width': 1, opacity: 0.35 }, g);
    A.T(g, x + 26, y + 108, o.evKey || 'EVIDENCE, ONE REQUEST', caps);
    A.T(g, x + 26, y + 136, o.ev || '$3.84 billion, then $4.21 billion', { 'class': 'f-mono', 'font-size': 20.5, 'font-weight': 500, fill: th.ink });
    if (o.repair) {
      A.T(g, x + 500, y + 108, 'SUGGESTED REPAIR', caps);
      A.T(g, x + 500, y + 136, o.fix || 'verify each figure with a second request', { 'class': 'f-sans', 'font-size': 21.5, fill: th.ink });
    }
    return g;
  };

  /* The measured difference an LLM agent makes with APEX, as three before-and-after rows. */
  A.dumbbells = function (parent, th, t0, alone, step, noLegend) {
    var P = A.P, AX0 = P ? 110 : 610, APX = P ? 8.2 : 5.4, yTop = P ? A.H / 2 - 320 : 212, yBot = P ? A.H / 2 + 350 : 520, g0 = A.S('g', {}, parent);
    [0, 25, 50, 75, 100].forEach(function (v) {
      A.S('line', { x1: AX0 + v * APX, y1: yTop, x2: AX0 + v * APX, y2: yBot, stroke: th.line, 'stroke-width': 1, 'stroke-dasharray': v ? '2 6' : 'none' }, g0);
      A.T(g0, AX0 + v * APX, yBot + (P ? 32 : 26), v + '%', { 'class': 'f-sans', 'font-size': P ? 19 : 14, 'text-anchor': 'middle', fill: th.muted });
    });
    var ly = P ? yTop - 62 : 170, lf = P ? 26 : 16.5, lx = P ? 118 : 86, lx2 = P ? 480 : 300;
    if (!noLegend) {
      A.S('circle', { cx: lx, cy: ly, r: P ? 10 : 8, fill: th.muted }, g0);
      A.T(g0, lx + (P ? 20 : 16), ly + lf / 3, alone, { 'class': 'f-sans', 'font-size': lf, fill: th.muted });
      A.S('circle', { cx: lx2, cy: ly, r: P ? 12 : 9.5, fill: th.blue }, g0);
      A.T(g0, lx2 + (P ? 22 : 17), ly + lf / 3, 'the same agent with APEX', { 'class': 'f-sans', 'font-size': lf, fill: th.ink });
    }
    var rows = [['names the weak unit', 28.5, 63.6], ['removes the weakness by its repair', 12.5, 68.8], ['restores healthy performance', 27.8, 61.1]].map(function (d, i) {
      var y = P ? yTop + 160 + i * 210 : 262 + i * 104, g = A.S('g', {}, parent), x0 = AX0 + d[1] * APX;
      A.T(g, P ? AX0 : 76, P ? y - 56 : y + 7, d[0], { 'class': 'f-sans', 'font-size': P ? 35 : 22, 'font-weight': 500, fill: th.ink });
      var bar = A.S('line', { x1: x0, y1: y, x2: x0, y2: y, stroke: th.blue, 'stroke-width': P ? 12 : 9, 'stroke-linecap': 'round', opacity: 0.28 }, g);
      A.S('circle', { cx: x0, cy: y, r: P ? 11 : 8, fill: th.muted }, g);
      A.T(g, x0, y + (P ? 46 : 34), d[1].toFixed(1) + '%', { 'class': 'f-sans', 'font-size': P ? 25 : 16, 'text-anchor': 'middle', fill: th.muted, 'font-variant-numeric': 'tabular-nums' });
      return {
        g: g, a: d[1], b: d[2], t0: t0 + i * (step || 1.5), bar: bar,
        d1: A.S('circle', { cy: y, r: P ? 14 : 10.5, fill: th.blue }, g),
        v1: A.T(g, 0, y + (P ? 13 : 9), '', { 'class': 'f-sans', 'font-size': P ? 44 : 26, 'font-weight': 600, fill: th.blue, 'font-variant-numeric': 'tabular-nums' })
      };
    });
    return function (t) {
      if (noLegend) A.op(g0, A.sg(t, t0 - 0.5, t0 - 0.1, A.out));
      rows.forEach(function (d) {
        A.op(d.g, A.sg(t, d.t0 - 0.5, d.t0, A.out));
        var k = A.sg(t, d.t0 + 0.3, d.t0 + 1.5), v = A.lerp(d.a, d.b, k), x = AX0 + v * APX;
        d.bar.setAttribute('x2', x.toFixed(1));
        d.d1.setAttribute('cx', x.toFixed(1)); A.op(d.d1, A.sg(t, d.t0 + 0.2, d.t0 + 0.5));
        d.v1.setAttribute('x', (x + (P ? 28 : 20)).toFixed(1)); d.v1.textContent = v.toFixed(1) + '%'; A.op(d.v1, A.sg(t, d.t0 + 0.2, d.t0 + 0.6));
      });
    };
  };

  /* The logo: the A is a rubric tree whose path from the root to the weak unit is lit. (cx, y) is the middle of
     the baseline and h the cap height; lit(k) lights the path from 0 to 1. */
  A.logo = function (parent, cx, y, h, c) {
    var g = A.S('g', {}, parent), k = h / 64;
    var m = A.S('g', { transform: 'translate(' + (cx - 120.5 * k).toFixed(2) + ',' + (y - h).toFixed(2) + ') scale(' + k.toFixed(4) + ')' }, g);
    A.S('path', { d: 'M28 5 42 33 54 59.5M14 33 2 59.5', fill: 'none', stroke: c.line, 'stroke-width': 3 }, m);
    [[42, 33], [2, 59.5], [54, 59.5]].forEach(function (q) { A.S('circle', { cx: q[0], cy: q[1], r: 4.5, fill: c.line }, m); });
    A.S('path', { d: 'M80 64V2H100a18 18 0 0 1 0 36H80M175 2H141V62H175M141 32H169', fill: 'none', stroke: c.ink, 'stroke-width': 4 }, m);
    A.S('path', { d: 'M192.5 0h5l46 64h-5zM238.5 0h5l-46 64h-5z', fill: c.ink }, m);
    var path = A.S('path', { d: 'M28 5 14 33 27 58.5', fill: 'none', stroke: c.weak, 'stroke-width': 5, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 2' }, m);
    var dots = [[28, 5, 5, 0], [14, 33, 5, 0.46], [27, 58.5, 6.5, 0.9]].map(function (q) { return { e: A.S('circle', { cx: q[0], cy: q[1], fill: c.weak }, m), r: q[2], at: q[3] }; });
    return { g: g, lit: function (v) {
      path.setAttribute('stroke-dashoffset', (1 - v).toFixed(4));
      dots.forEach(function (d) { d.e.setAttribute('r', (d.r * A.sg(v, d.at, d.at + 0.1, A.out)).toFixed(2)); });
    } };
  };

  /* Closing card shared by the concepts: the question, the wordmark and the two headline results. */
  A.endCard = function (svg, o) {
    var th = o.th, P = A.P, g = A.S('g', {}, svg), cx = A.W / 2, L;
    if (P) {
      var kk = A.H >= 1300 ? 1 : 0.84, up = o.tag ? 0 : 80;
      var py = function (y) { return A.H / 2 + (y - 675) * kk; };
      L = o.plain
        ? { hookY: py(480), hookS: 70, markY: py(700 - up), markS: 150, subY: py(772 - up), subS: 31, ruleY: py(826 - up), venueY: py(920 - up), venueS: 26 }
        : { hookY: py(270), hookS: 62, markY: py(480 - up), markS: 150, subY: py(552 - up), subS: 31, ruleY: py(604 - up), venueY: py(1190 - up), venueS: 26,
            cols: [{ x: 170, ty: py(710 - up), ry: [py(738 - up), py(804 - up)] }, { x: 170, ty: py(930 - up), ry: [py(958 - up), py(1024 - up)] }],
            lw: 280, px: 6.0, bh: 40, tf: 17.5, nf: 27, vf: 29 };
    } else {
      var dy = o.plain ? (o.tag ? 100 : 30) : o.tag ? 0 : -30;
      L = { hookY: o.plain ? 236 : 122, hookS: o.plain ? 48 : 40, markY: 268 + dy, markS: 96, subY: 314 + dy, subS: 23, ruleY: 350 + dy, venueY: (o.plain ? 420 : 604) + dy, venueS: 20,
            cols: o.plain ? null : [{ x: 104, ty: 408 + dy, ry: [430 + dy, 472 + dy] }, { x: 700, ty: 408 + dy, ry: [430 + dy, 472 + dy] }],
            lw: 168, px: 3.5, bh: 26, tf: 13, nf: 17.5, vf: 19, div: [394 + dy, 500 + dy] };
    }
    var bg = A.S('rect', { x: 0, y: 0, width: A.W, height: A.H, fill: th.bg }, g);
    var inner = A.S('g', {}, g);
    var hook = o.tag ? A.hook(inner, { a: o.a + 0.5, b: o.b, y: L.hookY, size: L.hookS, fade: false, th: { ink: th.ink, muted: th.muted, green: th.green || '#1E7F4E', red: th.red || '#B8322A' } }) : null;
    var t0 = o.a + (o.tag ? 3.1 : 0.3);
    var logo = A.logo(inner, cx, L.markY - (P ? 10 : 6), P ? 112 : 72, { ink: th.accent, line: th.line2 || '#ADA596', weak: th.weak || '#C2410C' }), mark = logo.g;
    var sub = A.T(inner, cx, L.subY, 'Adaptive Progressive Examination of Agentic Workflows', { 'class': 'f-sans', 'font-size': L.subS, 'text-anchor': 'middle', fill: th.muted });
    var rule = A.S('line', { x1: cx - 60, x2: cx + 60, y1: L.ruleY, y2: L.ruleY, stroke: th.track, 'stroke-width': 1.5 }, inner);
    var DATA = [['NAMES THE WEAK UNIT FIRST', [['APEX', 63.6, 1], ['Strongest baseline', 28.5, 0]]], ['AN LLM AGENT REMOVES THE WEAKNESS', [['With APEX', 68.8, 1], ['Alone', 12.5, 0]]]];
    var cols = (L.cols || []).map(function (c, j) {
      c.g = A.S('g', {}, inner);
      A.T(c.g, c.x, c.ty, DATA[j][0], { 'class': 'f-sans', 'font-size': L.tf, 'font-weight': 600, 'letter-spacing': '0.1em', fill: th.muted });
      c.rows = DATA[j][1].map(function (r, i) {
        var y = c.ry[i], ink = r[2] ? th.ink : th.muted;
        A.T(c.g, c.x, y + L.bh * 0.73, r[0], { 'class': 'f-sans', 'font-size': L.nf, 'font-weight': 500, fill: ink });
        return {
          v: r[1],
          bar: A.S('rect', { x: c.x + L.lw, y: y, height: L.bh, rx: 3, width: 0, fill: r[2] ? th.accent : th.bar2 }, c.g),
          val: A.T(c.g, c.x + L.lw, y + L.bh * 0.77, '', { 'class': 'f-sans', 'font-size': L.vf, 'font-weight': 600, fill: ink, 'font-variant-numeric': 'tabular-nums' })
        };
      });
      return c;
    });
    var div = L.div && L.cols ? A.S('line', { x1: cx, x2: cx, y1: L.div[0], y2: L.div[1], stroke: th.track, 'stroke-width': 1.2 }, inner) : null;
    var auth = null;
    if (o.authors) {
      var lines = [].concat(o.authors), af = P ? 28 : 20;
      auth = A.S('g', {}, inner);
      lines.forEach(function (ln, i) { A.T(auth, cx, L.ruleY + (P ? 66 : 46) + i * af * 1.45, ln, { 'class': 'f-sans', 'font-size': af, 'font-weight': 500, 'text-anchor': 'middle', fill: th.ink }); });
      L.venueY += (P ? 40 : 30) + (lines.length - 1) * af * 1.45;
    }
    var venue = A.T(inner, cx, L.venueY, 'ICLR 2027', { 'class': 'f-sans', 'font-size': L.venueS, 'font-weight': 600, 'text-anchor': 'middle', fill: th.ink, 'letter-spacing': '0.18em' });
    return function (t) {
      if (t < o.a) { A.show(g, false); return; }
      A.show(g, true);
      A.op(bg, A.sg(t, o.a, o.a + 0.7, A.out));
      A.op(inner, 1 - (o.hold ? A.sg(t, o.b - 0.35, o.b - 0.05) : A.sg(t, o.b - 0.6, o.b - 0.1)));
      if (hook) hook(t);
      var k1 = A.sg(t, t0, t0 + 0.8, A.out);
      A.op(mark, k1);
      logo.lit(A.sg(t, t0 + 0.5, t0 + 1.7));
      mark.setAttribute('transform', 'translate(0,' + ((1 - k1) * 14).toFixed(2) + ')');
      A.op(sub, A.sg(t, t0 + 0.4, t0 + 1.1, A.out));
      A.op(rule, A.sg(t, t0 + 0.7, t0 + 1.3, A.out));
      if (div) A.op(div, A.sg(t, t0 + 1.0, t0 + 1.6, A.out));
      if (auth) A.op(auth, A.sg(t, t0 + 0.9, t0 + 1.5, A.out));
      cols.forEach(function (c, j) {
        var s = t0 + 1.0 + j * 0.9;
        A.op(c.g, A.sg(t, s, s + 0.5, A.out));
        c.rows.forEach(function (r, i) {
          var k = A.sg(t, s + 0.2 + i * 0.2, s + 1.2 + i * 0.2), w = r.v * L.px * k;
          r.bar.setAttribute('width', w.toFixed(1));
          r.val.setAttribute('x', (c.x + L.lw + w + 10).toFixed(1));
          r.val.textContent = (r.v * k).toFixed(1) + '%';
        });
      });
      A.op(venue, A.sg(t, t0 + (L.cols ? 2.9 : 1.2), t0 + (L.cols ? 3.5 : 1.8), A.out));
    };
  };

  function fmt(s) { var m = Math.floor(s / 60), ss = Math.floor(s % 60); return m + ':' + (ss < 10 ? '0' : '') + ss; }

  /* Builds the stage and the transport controls inside a .player element. */
  A.mount = function (root) {
    var cfg = A.concepts[root.getAttribute('data-concept')];
    A.setFormat(cfg, root.getAttribute('data-format') === 'portrait');
    root.classList.toggle('tall', A.P);
    var stage = document.createElement('div');
    stage.className = 'stage';
    stage.style.aspectRatio = A.W + ' / ' + A.H;
    root.appendChild(stage);
    var svg = A.S('svg', { viewBox: '0 0 ' + A.W + ' ' + A.H, role: 'img', 'aria-label': cfg.label });
    stage.appendChild(svg);
    var render = cfg.build(svg);

    var bar = document.createElement('div');
    bar.className = 'controls';
    bar.innerHTML =
      '<button type="button" class="pp" id="' + cfg.id + '-play">Play</button>' +
      '<button type="button" class="rs" id="' + cfg.id + '-restart">Restart</button>' +
      '<input type="range" class="scrub" id="' + cfg.id + '-scrub" min="0" max="1000" value="0" aria-label="Position in the animation">' +
      '<span class="time" id="' + cfg.id + '-time"></span>';
    root.appendChild(bar);
    var btn = bar.querySelector('.pp'), rs = bar.querySelector('.rs'), scrub = bar.querySelector('.scrub'), time = bar.querySelector('.time');

    var t = cfg.poster || 0, playing = false, last = null, started = false, userPaused = false, visible = false;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function draw() {
      render(t);
      scrub.value = Math.round(t / cfg.duration * 1000);
      time.textContent = fmt(t) + ' / ' + fmt(cfg.duration);
    }
    function frame(now) {
      if (!playing) { last = null; return; }
      if (last !== null) { t += Math.min(0.1, (now - last) / 1000); if (t >= cfg.duration) t -= cfg.duration; }
      last = now;
      draw();
      requestAnimationFrame(frame);
    }
    function play() {
      if (playing) return;
      if (!started) { started = true; t = 0; }
      playing = true; btn.textContent = 'Pause';
      requestAnimationFrame(frame);
    }
    function pause() { playing = false; btn.textContent = 'Play'; }

    btn.addEventListener('click', function () { if (playing) { userPaused = true; pause(); } else { userPaused = false; play(); } });
    rs.addEventListener('click', function () { started = true; t = 0; userPaused = false; draw(); play(); });
    scrub.addEventListener('input', function () { started = true; t = scrub.value / 1000 * cfg.duration; draw(); });

    var io = null;
    if ('IntersectionObserver' in window && !reduced) {
      io = new IntersectionObserver(function (es) {
        visible = es[0].intersectionRatio >= 0.6;
        if (visible && !userPaused) play(); else if (!visible) pause();
      }, { threshold: [0, 0.6, 1] });
      io.observe(stage);
    }
    draw();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    A.players[cfg.id] = {
      seek: function (x) { userPaused = true; started = true; pause(); t = x; draw(); },
      play: play, pause: pause,
      destroy: function () { pause(); if (io) io.disconnect(); root.innerHTML = ''; }
    };
  };

  return A;
})();
