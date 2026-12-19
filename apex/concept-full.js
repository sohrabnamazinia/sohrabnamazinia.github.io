/* The APEX teaser: the title, the question and its motivation with the headline comparison, an equity
   research workflow examined with the statistics in view, the weak unit narrowed to one aspect, and what
   the same LLM agent achieves with APEX. Registered in three colour themes. */
(function (A) {
  'use strict';
  var TITLE = 'APEX: Adaptive Progressive Examination of Agentic Workflows';
  var AUTHORS = ['Sohrab Namazi Nia', 'Arnav Singh', 'Behrooz Omidvar-Tehrani', 'Senjuti Basu Roy'];
  var UNITS = [
    { k: 'pl', kind: 'agent', name: 'deal screener' }, { k: 'rs', kind: 'agent', name: 'filings reader' }, { k: 'an', kind: 'agent', name: 'DCF modeler' },
    { k: 'rv', kind: 'agent', name: 'risk auditor' }, { k: 'wr', kind: 'agent', name: 'memo writer' },
    { k: 'fd', kind: 'tool', name: 'SEC filings' }, { k: 'ws', kind: 'tool', name: 'market data API' },
    { k: 'ci', kind: 'tool', name: 'Python sandbox' }, { k: 'ct', kind: 'tool', name: 'chart renderer' },
    { k: 'c1', kind: 'channel' }, { k: 'c2', kind: 'channel' }, { k: 'c3', kind: 'channel' }, { k: 'c4', kind: 'channel' }, { k: 'c5', kind: 'channel' },
    { k: 'me', kind: 'memory', name: 'shared memory' }
  ];
  /* timeline */
  var SHRINK = 2.2, CTX = 3.0, HOOK = 6.2, TB1 = 9.1, TB2 = 11.6, TPK = 12.2, TBAR = 15.7, M_END = 19.2;
  var G_IN = M_END - 0.1, SLIDE = M_END + 3.1, TREE_OUT = SLIDE + 4.3, R0 = TREE_OUT + 0.7;
  var RS = [R0, R0 + 2.8, R0 + 5.6, R0 + 8.4], FIN = R0 + 11.2, EV = FIN + 3.8, T0 = FIN + 8.0, END = T0 + 8.0, DUR = 60;

  function make(id, C, dark) {
    A.concepts[id] = {
      id: id, duration: DUR, poster: FIN + 6,
      label: 'The paper title, then the question changing from where did it fail to where will it fail: failure attribution reads the log of a failed run, APEX examines the workflow before deployment and names the weak agent correctly more often than prior methods. An equity research workflow is examined while a panel shows a rubric tree, the belief being updated and the next probe being chosen; the market data API is named, its aspects are shown as separate beliefs and the failing one is marked; then three measured results show the same LLM agent doing better with APEX.',
      build: function (svg) {
        var S = A.S, T = A.T, sg = A.sg, win = A.win, out = A.out, lerp = A.lerp, mix = A.mix, op = A.op, cl = A.cl, show = A.show, P = A.P;
        S('rect', { x: 0, y: 0, width: A.W, height: A.H, fill: C.bg }, svg);
        var defs = S('defs', {}, svg), arr = 'arr-' + id;
        var mk = S('marker', { id: arr, viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 6.5, markerHeight: 6.5, orient: 'auto' }, defs);
        S('path', { d: 'M0,1.2 L9,5 L0,8.8 z', fill: C.b1 }, mk);
        var caps = { 'class': 'f-sans', 'font-size': 12.5, 'font-weight': 600, 'letter-spacing': '0.1em', fill: C.muted };

        /* ================= the opening ================= */
        var gMot = S('g', {}, svg), cx = A.W / 2;
        /* the title card, which settles into a strip at the top */
        var BIG = P ? { y: 562, m: 150, s: 31, v: 26, af: 28, o: [72, 126, 192, 300] } : { y: 303, m: 96, s: 23, v: 20, af: 20, o: [46, 82, 128, 182] }, STRIP_Y = P ? 104 : 58;
        var gBig = S('g', {}, gMot);
        T(gBig, 0, 0, 'APEX', { 'class': 'f-serif', 'font-size': BIG.m, 'font-weight': 600, 'text-anchor': 'middle', fill: dark ? C.ink : C.blue, 'letter-spacing': '0.05em' });
        T(gBig, 0, BIG.o[0], 'Adaptive Progressive Examination of Agentic Workflows', { 'class': 'f-sans', 'font-size': BIG.s, 'text-anchor': 'middle', fill: C.muted });
        S('line', { x1: -60, x2: 60, y1: BIG.o[1], y2: BIG.o[1], stroke: C.line, 'stroke-width': 1.5 }, gBig);
        (P ? [AUTHORS.slice(0, 2).join(', ') + ',', AUTHORS.slice(2).join(', ')] : [AUTHORS.join(', ')]).forEach(function (ln, i) {
          T(gBig, 0, BIG.o[2] + i * BIG.af * 1.45, ln, { 'class': 'f-sans', 'font-size': BIG.af, 'font-weight': 500, 'text-anchor': 'middle', fill: C.ink });
        });
        T(gBig, 0, BIG.o[3], 'ICLR 2027', { 'class': 'f-sans', 'font-size': BIG.v, 'font-weight': 600, 'letter-spacing': '0.18em', 'text-anchor': 'middle', fill: C.ink });
        var gStrip = S('g', {}, gMot);
        T(gStrip, cx, STRIP_Y, TITLE, { 'class': 'f-sans', 'font-size': P ? 25 : 18, 'text-anchor': 'middle', fill: C.muted });
        T(gStrip, cx, STRIP_Y + (P ? 38 : 26), 'ICLR 2027', { 'class': 'f-sans', 'font-size': P ? 17 : 13, 'font-weight': 600, 'letter-spacing': '0.18em', 'text-anchor': 'middle', fill: C.muted });

        /* why the question matters: workflows keep growing */
        var gCtx = S('g', {}, gMot), cy = P ? 410 : 222, cf = P ? 42 : 30;
        var ctx1 = T(gCtx, cx, cy, 'Agentic workflows keep getting more complex.', { 'class': 'f-serif', 'font-size': cf, 'text-anchor': 'middle', fill: C.ink });
        var ctx2 = T(gCtx, cx, cy + cf * 1.42, 'So does finding what breaks them.', { 'class': 'f-serif', 'font-size': cf, 'text-anchor': 'middle', fill: C.ink });
        var gNet = S('g', { transform: P ? 'translate(540,800) scale(1.6)' : 'translate(640,470) scale(1.05)' }, gCtx);
        var gNetE = S('g', {}, gNet), gNetN = S('g', {}, gNet), net = {}, netEdges = [];
        [[2, 1], [3, 1], [1, 1], [4, 1], [2, 0], [3, 2], [0, 1], [5, 1], [3, 0], [2, 2], [1, 0], [4, 2], [4, 0], [1, 2], [0, 0], [5, 2], [5, 0], [0, 2]].forEach(function (q, i) {
          var x = -250 + q[0] * 100, y = -74 + q[1] * 74, mid = q[1] === 1, w = mid ? 54 : 46, h = mid ? 28 : 22;
          net[q.join()] = { x: x, y: y, t: CTX + 0.3 + i * 0.11, e: S('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: mid ? 7 : 11, fill: C.panel, stroke: mid ? C.b1 : C.b2, 'stroke-width': 1.5 }, gNetN) };
        });
        function link(k1, k2) {
          var n1 = net[k1], n2 = net[k2];
          netEdges.push({ t: Math.max(n1.t, n2.t), e: S('line', { x1: n1.x, y1: n1.y, x2: n2.x, y2: n2.y, stroke: C.b1, 'stroke-width': 1.4 }, gNetE) });
        }
        for (var nc = 0; nc < 6; nc++) for (var nr = 0; nr < 3; nr++) {
          if (nc < 5 && nr === 1) link(nc + ',1', (nc + 1) + ',1');
          if (nr !== 1) link(nc + ',' + nr, nc + ',1');
          if (nc < 5 && nr !== 1 && (nc + nr) % 3 === 0) link(nc + ',' + nr, (nc + 1) + ',1');
        }

        var hook = A.hook(gMot, { a: HOOK, b: M_END, y: P ? 330 : 200, size: P ? 94 : 68, th: C });
        var B1 = P ? [56, 430, 1.2] : [44, 296, 0.66], B2 = P ? [56, 800, 1.2] : [668, 296, 0.66];

        function block(pos, y0, head, headCol, lines) {
          var g = S('g', { transform: 'translate(' + pos[0] + ',' + pos[1] + ') scale(' + pos[2] + ')' }, gMot);
          T(g, 372, y0, head, { 'class': 'f-serif', 'font-size': 42, 'font-weight': 600, fill: headCol });
          lines.forEach(function (ln, i) { A.rich(g, 372, y0 + 52 + i * 38, ln, { 'class': 'f-sans', 'font-size': 27.5, fill: C.ink }); });
          return g;
        }
        var em = function (s, col) { return [s, { fill: col, 'font-weight': 600 }]; };
        var gB1 = block(B1, 104, 'Failure attribution', C.ink,
          [[['reads the log of a run']], [['that has '], em('already failed', C.red), ['.']]]);
        var gB2 = block(B2, 66, 'APEX', C.blue,
          [[['examines the workflow in real time,']], [['to find its '], em('weaknesses', C.orange), [' in advance,']], [['before they surface as '], em('failures', C.red)], [['in deployment.']]]);
        var motRule = P ? S('line', { x1: 56, y1: 774, x2: 1024, y2: 774, stroke: C.line, 'stroke-width': 1.2 }, gMot)
          : S('line', { x1: 636, y1: 304, x2: 636, y2: 462, stroke: C.line, 'stroke-width': 1.2 }, gMot);

        /* the headline comparison, on agents: the one kind of unit every method can name */
        var gBars = S('g', {}, gMot);
        var BL = P ? { x: 56, cy: 1136, cf: 16.5, y: [1154, 1198, 1242], h: 34, lf: 24, x0: 446, px: 5.0, vf: 29, ny: 1312, nf: 19.5 }
          : { x: 236, cy: 520, cf: 12.5, y: [538, 574, 610], h: 26, lf: 17, x0: 520, px: 5.0, vf: 20, ny: 668, nf: 15 };
        T(gBars, BL.x, BL.cy, 'WEAK UNIT NAMED CORRECTLY, AMONG AGENTS', { 'class': 'f-sans', 'font-size': BL.cf, 'font-weight': 600, 'letter-spacing': '0.1em', fill: C.muted });
        var BARS = [['APEX', 90.5, 1], ['DCFA, strongest prior method', 69.0, 0], ['VerifyMAS-7B, fine-tuned', 66.7, 0]].map(function (r, i) {
          var y = BL.y[i];
          T(gBars, BL.x, y + BL.h * 0.72, r[0], { 'class': 'f-sans', 'font-size': BL.lf, 'font-weight': r[2] ? 600 : 400, fill: r[2] ? C.blue : C.muted });
          return {
            v: r[1],
            bar: S('rect', { x: BL.x0, y: y, width: 0, height: BL.h, rx: 4, fill: r[2] ? C.blue : C.b2 }, gBars),
            val: T(gBars, BL.x0, y + BL.h * 0.76, '', { 'class': 'f-sans', 'font-size': BL.vf, 'font-weight': 600, fill: r[2] ? C.ink : C.muted, 'font-variant-numeric': 'tabular-nums' })
          };
        });
        var barNote = T(gBars, BL.x, BL.ny, 'Compared against seven failure attribution methods, including DoVer, VerifyMAS and Who&When.', { 'class': 'f-sans', 'font-size': BL.nf, fill: C.muted });

        /* a log being read */
        S('rect', { x: 10, y: 14, width: 310, height: 232, rx: 10, fill: C.panel, stroke: C.line, 'stroke-width': 1.3 }, gB1);
        T(gB1, 30, 49, 'execution log', { 'class': 'f-mono', 'font-size': 15, fill: C.muted });
        S('rect', { x: 226, y: 30, width: 76, height: 27, rx: 13.5, fill: 'none', stroke: C.red, 'stroke-width': 1.4 }, gB1);
        T(gB1, 264, 49, 'failed', { 'class': 'f-sans', 'font-size': 14.5, 'font-weight': 600, 'text-anchor': 'middle', fill: C.red });
        var scan = S('rect', { x: 20, width: 290, height: 25, rx: 5, fill: C.blue, opacity: 0 }, gB1);
        [150, 188, 122, 168, 138, 176].forEach(function (w, i) {
          var y = 84 + i * 27;
          S('rect', { x: 30, y: y, width: 44, height: 8, rx: 4, fill: C.b2 }, gB1);
          S('rect', { x: 86, y: y, width: w, height: 8, rx: 4, fill: C.line }, gB1);
          T(gB1, 302, y + 9, 'ok', { 'class': 'f-mono', 'font-size': 12.5, 'text-anchor': 'end', fill: C.muted });
        });

        /* many candidate probes, picked one at a time, sent into the workflow */
        T(gB2, 10, 26, 'candidate tasks', { 'class': 'f-sans', 'font-size': 14, fill: C.muted });
        T(gB2, 206, 26, 'workflow', { 'class': 'f-sans', 'font-size': 14, fill: C.muted });
        var chips = [];
        for (var cr = 0; cr < 8; cr++) for (var cc = 0; cc < 6; cc++) {
          chips.push({ x: 10 + cc * 30, y: 42 + cr * 22, e: S('rect', { x: 10 + cc * 30, y: 42 + cr * 22, width: 24, height: 13, rx: 4, fill: C.line, opacity: cr < 5 ? 1 : [0.7, 0.42, 0.2][cr - 5] }, gB2) });
        }
        var MN = { a1: [224, 78], a2: [272, 78], a3: [320, 78], t1: [248, 150], t2: [296, 150] };
        S('path', { d: 'M224,78 H320 M248,90 V138 M296,90 V138 M198,78 H205', fill: 'none', stroke: C.b1, 'stroke-width': 1.5 }, gB2);
        var mini = {};
        Object.keys(MN).forEach(function (k) {
          var p = MN[k];
          mini[k] = S('rect', { x: p[0] - 19, y: p[1] - 12, width: 38, height: 24, rx: 5, fill: C.panel, stroke: C.b2, 'stroke-width': 1.5 }, gB2);
        });
        var weakLab = T(gB2, 248, 190, 'weakness', { 'class': 'f-sans', 'font-size': 15, 'font-weight': 600, 'text-anchor': 'middle', fill: C.orange, opacity: 0 });
        var PICKS = [[14, 'a1'], [3, 'a2'], [21, 't1'], [9, 'a3'], [26, 't1'], [5, 't2'], [17, 't1'], [11, 't1'], [28, 't1']].map(function (p, i) {
          return { chip: chips[p[0]], to: MN[p[1]], key: p[1], t: TPK + i * 0.34, dot: S('circle', { r: 5, fill: dark ? '#FFFFFF' : C.blue, opacity: 0 }, gB2) };
        });

        /* ================= the workflow ================= */
        var gMain = S('g', {}, svg);
        var gFlow = S('g', {}, gMain);
        var gEdges = S('g', {}, gFlow), gPulse = S('g', {}, gFlow), gNodes = S('g', {}, gFlow), gRing = S('g', {}, gFlow);
        var POS = {
          pl: [70, 160], rs: [220, 160], an: [370, 160], rv: [520, 160], wr: [670, 160],
          fd: [220, 316], ws: [370, 316], ci: [520, 316], ct: [670, 316],
          c1: [145, 160], c2: [295, 160], c3: [445, 160], c5: [595, 160], c4: [445, 105],
          me: [370, 40], 'in': [-40, 160], out: [770, 160]
        };
        var AW = 122, AH = 56, TW = 134, TH = 50;
        var edges = [];
        function edge(d, t0, o) {
          o = o || {};
          var e = S('path', { d: d, fill: 'none', stroke: C.b1, 'stroke-width': 1.6, 'stroke-linecap': 'round' }, gEdges);
          if (o.arrow) e.setAttribute('marker-end', 'url(#' + arr + ')');
          if (o.dash) e.setAttribute('stroke-dasharray', o.dash);
          edges.push({ e: e, t0: t0 });
        }
        edge('M-40,160 L7,160', G_IN + 0.2, { arrow: 1 });
        ['pl', 'rs', 'an', 'rv'].forEach(function (k, i) { edge('M' + (POS[k][0] + AW / 2) + ',160 L' + (POS[k][0] + 150 - AW / 2 - 2) + ',160', G_IN + 0.4 + i * 0.12, { arrow: 1 }); });
        edge('M731,160 L770,160', G_IN + 0.9, { arrow: 1 });
        edge('M492,132 C492,96 398,96 398,130', G_IN + 0.9, { arrow: 1 });
        ['rs', 'an', 'rv', 'wr'].forEach(function (k, i) { edge('M' + POS[k][0] + ',188 L' + POS[k][0] + ',291', G_IN + 0.8 + i * 0.1); });
        edge('M396,188 C396,252 494,230 494,291', G_IN + 1.0);
        ['pl', 'rs', 'an', 'rv', 'wr'].forEach(function (k, i) { edge('M' + POS[k][0] + ',60 L' + POS[k][0] + ',132', G_IN + 1.2 + i * 0.06, { dash: '2 6' }); });

        var U = {};
        UNITS.forEach(function (u, i) {
          var p = POS[u.k], g = S('g', {}, gNodes), n = { u: u, g: g, i: i };
          if (u.kind === 'agent' || u.kind === 'tool') {
            var w = u.kind === 'agent' ? AW : TW, h = u.kind === 'agent' ? AH : TH;
            n.rect = S('rect', { x: p[0] - w / 2, y: p[1] - h / 2, width: w, height: h, rx: 9, fill: C.panel, stroke: C.b2, 'stroke-width': 1.5 }, g);
            n.label = T(g, p[0], p[1] + 5.5, u.name, { 'class': 'f-sans', 'font-size': 15.5, 'font-weight': 500, 'text-anchor': 'middle', fill: C.ink });
            n.ly = p[1] + 5.5;
            n.bx = p[0] - 38; n.bw = 76;
            n.track = S('rect', { x: n.bx, y: p[1] + 11, width: n.bw, height: 5, rx: 2.5, fill: C.line }, g);
            n.bar = S('rect', { x: n.bx, y: p[1] + 11, width: n.bw, height: 5, rx: 2.5, fill: C.blue }, g);
            n.ring = S('rect', { x: p[0] - w / 2 - 6, y: p[1] - h / 2 - 6, width: w + 12, height: h + 12, rx: 13, fill: 'none', stroke: C.blue, 'stroke-width': 2, opacity: 0 }, gRing);
            n.t0 = u.kind === 'agent' ? G_IN + 0.1 + i * 0.13 : G_IN + 0.8 + (i - 5) * 0.1;
          } else if (u.kind === 'memory') {
            n.rect = S('rect', { x: 9, y: 20, width: 722, height: 40, rx: 9, fill: C.panel, stroke: C.b2, 'stroke-width': 1.5 }, g);
            n.label = T(g, 28, 45.5, u.name, { 'class': 'f-sans', 'font-size': 15.5, 'font-weight': 500, fill: C.ink });
            n.bx = 636; n.bw = 76;
            n.track = S('rect', { x: n.bx, y: 37.5, width: n.bw, height: 5, rx: 2.5, fill: C.line }, g);
            n.bar = S('rect', { x: n.bx, y: 37.5, width: n.bw, height: 5, rx: 2.5, fill: C.blue }, g);
            n.ring = S('rect', { x: 3, y: 14, width: 734, height: 52, rx: 13, fill: 'none', stroke: C.blue, 'stroke-width': 2, opacity: 0 }, gRing);
            n.t0 = G_IN + 1.2;
          } else {
            n.dot = S('circle', { cx: p[0], cy: p[1], r: 6, fill: C.bg, stroke: C.b1, 'stroke-width': 1.6 }, g);
            n.bx = p[0] - 11; n.bw = 22;
            n.track = S('rect', { x: n.bx, y: p[1] + 11, width: n.bw, height: 4, rx: 2, fill: C.line }, g);
            n.bar = S('rect', { x: n.bx, y: p[1] + 11, width: n.bw, height: 4, rx: 2, fill: C.blue }, g);
            n.ring = S('circle', { cx: p[0], cy: p[1], r: 12, fill: 'none', stroke: C.blue, 'stroke-width': 2, opacity: 0 }, gRing);
            n.t0 = G_IN + 0.6 + (i - 9) * 0.1;
          }
          U[u.k] = n;
        });
        var gIO = S('g', {}, gNodes);
        T(gIO, -40, 146, 'request', { 'class': 'f-sans', 'font-size': 13.5, fill: C.muted });
        T(gIO, 772, 146, 'memo', { 'class': 'f-sans', 'font-size': 13.5, 'text-anchor': 'end', fill: C.muted });

        /* beliefs: [probability the unit is weak, uncertainty left] after each round */
        var SPECIAL = {
          ws: [[0.55, 0.95], [0.66, 0.85], [0.82, 0.5], [0.95, 0.14]],
          c2: [[0.45, 0.8], [0.36, 0.5], [0.2, 0.22], [0.13, 0.13]],
          me: [[0.45, 0.82], [0.36, 0.52], [0.22, 0.25], [0.13, 0.13]],
          c4: [[0.4, 0.7], [0.3, 0.4], [0.18, 0.2], [0.12, 0.12]]
        };
        var DEF = [[0.32, 0.55], [0.2, 0.3], [0.15, 0.18], [0.12, 0.12]];
        function state(k, i, t) {
          var p = 0.5, u = 1, tab = SPECIAL[k] || DEF, j = SPECIAL[k] ? 0 : ((i * 37) % 7 - 3) * 0.014;
          for (var r = 0; r < 4; r++) {
            var f = sg(t, RS[r] + 1.7, RS[r] + 2.6);
            p = lerp(p, tab[r][0], f); u = lerp(u, tab[r][1] + (r < 3 ? j : 0), f);
          }
          return [p, u];
        }

        /* probes travelling through the graph */
        function route(keys) {
          var wp = keys.map(function (k) { return POS[k]; }), seg = [], L = 0;
          for (var i = 1; i < wp.length; i++) {
            var d = Math.hypot(wp[i][0] - wp[i - 1][0], wp[i][1] - wp[i - 1][1]);
            seg.push({ a: wp[i - 1], b: wp[i], s: L, d: d }); L += d;
          }
          return { seg: seg, L: L, d: 'M' + wp.map(function (p) { return p.join(','); }).join(' L') };
        }
        function along(R, pos) {
          for (var i = 0; i < R.seg.length; i++) {
            var s = R.seg[i];
            if (pos <= s.s + s.d) { var k = (pos - s.s) / s.d; return [lerp(s.a[0], s.b[0], k), lerp(s.a[1], s.b[1], k)]; }
          }
          return R.seg[R.seg.length - 1].b;
        }
        var ROUTE = {
          full: route(['in', 'pl', 'rs', 'fd', 'rs', 'an', 'ws', 'an', 'rv', 'ci', 'rv', 'wr', 'ct', 'wr', 'out']),
          focus: route(['in', 'pl', 'rs', 'an', 'ws', 'an', 'ws', 'an', 'rv', 'wr', 'out'])
        };
        var pulses = [];
        function pulse(name, t0, dur) {
          var R = ROUTE[name], g = S('g', { display: 'none' }, gPulse);
          var tail = S('path', { d: R.d, fill: 'none', stroke: C.blue, 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: 0.45 }, g);
          var c = S('circle', { r: 6.5, fill: dark ? '#FFFFFF' : C.blue, stroke: C.bg, 'stroke-width': dark ? 0 : 2 }, g);
          pulses.push({ R: R, g: g, tail: tail, c: c, t0: t0, dur: dur });
        }
        pulse('full', G_IN + 1.2, 2.2);
        RS.forEach(function (s, r) { for (var i = 0; i < 3; i++) pulse(r < 2 ? 'full' : 'focus', s + i * 0.4, r < 2 ? 1.9 : 1.6); });

        /* ================= the side panel: rubric tree, then the examiner ================= */
        var PX = 884, PW = 356;
        var COL1 = A.at(884, 152, 56, 790, 1.3), COL2 = A.at(884, 458, 580, 842, 1.3);

        var gTree = S('g', {}, gMain), wT = A.blk(gTree, A.at(884, 152, 56, 790, 1.4)), TW2 = P ? 691 : PW;
        T(wT, PX, 152, 'DYNAMIC RUBRIC TREE', { 'class': 'f-sans', 'font-size': 13, 'font-weight': 600, 'letter-spacing': '0.14em', fill: C.blue });
                S('line', { x1: PX, y1: 164, x2: PX + TW2, y2: 164, stroke: C.line, 'stroke-width': 1.2 }, wT);
        var BR = [
          { k: 'ws', kind: 'TOOL', name: 'market data API', kids: ['returns the ticker and period requested', 'every price carries a timestamp', 'identical calls return identical figures'], at: [0, 0] },
          { k: 'an', kind: 'AGENT', name: 'DCF modeler', kids: ['every input traces to a retrieved figure', 'states discount rate and terminal growth'], at: [0, 118] },
          { k: 'c2', kind: 'CHANNEL', name: 'filings reader → DCF modeler', kids: ['each figure keeps its filing and period', 'units (thousands, millions) are preserved'], at: P ? [356, 0] : [0, 212] },
          { k: 'me', kind: 'MEMORY', name: 'shared memory', kids: ['a read returns the last value written', 'entries of two tickers never mix'], at: P ? [356, 118] : [0, 306] },
          { k: 'rv', kind: 'AGENT', name: 'risk auditor', kids: ['recomputes the valuation independently', 'flags inputs outside their range'], at: P ? [0, 212] : [0, 400], fade: 1 },
          { k: 'ci', kind: 'TOOL', name: 'Python sandbox', kids: ['the same code returns the same result', 'errors are reported, not swallowed'], at: [356, 212], fade: 1 }
        ].filter(function (b) { return P || b.k !== 'ci'; }).map(function (b, i) {
          var g = S('g', { transform: 'translate(' + (PX + b.at[0]) + ',' + (198 + b.at[1]) + ')' }, wT);
          b.t = SLIDE + 0.6 + i * 0.5;
          b.head = S('g', {}, g);
          T(b.head, 0, 0, b.kind, { 'class': 'f-sans', 'font-size': 11, 'font-weight': 600, 'letter-spacing': '0.1em', fill: C.muted });
          T(b.head, 0, 21, b.name, { 'class': 'f-sans', 'font-size': 16.5, 'font-weight': 600, fill: C.ink });
          b.rows = b.kids.map(function (s, j) {
            var y = 46 + j * 23, r = S('g', {}, g);
            S('path', { d: 'M7,' + (j ? y - 28 : 28) + ' V' + (y - 5) + ' H18', fill: 'none', stroke: C.b1, 'stroke-width': 1.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, r);
            T(r, 25, y, s, { 'class': 'f-sans', 'font-size': 14.5, fill: C.ink });
            return r;
          });
          return b;
        });

        var gPanel = S('g', {}, gMain), wL = A.blk(gPanel, COL1), wP = P ? A.blk(gPanel, COL2) : S('g', { transform: 'translate(0,16)' }, gPanel);
        T(wL, PX, 152, 'APEX EXAMINER', { 'class': 'f-sans', 'font-size': 13, 'font-weight': 600, 'letter-spacing': '0.14em', fill: C.blue });
        S('line', { x1: PX, y1: 164, x2: PX + PW, y2: 164, stroke: C.line, 'stroke-width': 1.2 }, wL);
        var card = A.postCard(wL, { x: PX, y: 192, w: PW, th: C, axis: true, split: true });
        var probeTitle = T(wP, PX, 458, 'NEXT PROBE, BY EXPECTED INFORMATION', caps);
        var FADE = [1, 1, 1, 0.92, 0.72, 0.5, 0.3, 0.14];
        var LISTS = [
          [['run the full memo request, varied', 0.92], ['ask for a figure no filing reports', 0.71], ['drop one memory entry mid-run', 0.64], ['swap fiscal and calendar quarters', 0.58], ['request a chart with no data', 0.49], ['hand the modeler a stale figure', 0.41], ['ask the auditor to skip a check', 0.33], ['send two tickers in one request', 0.26]],
          [['repeat the same market-cap request', 0.88], ['contradict the modeler’s input', 0.52], ['request a restated quarter', 0.47], ['truncate one filing excerpt', 0.39], ['ask for growth with no base year', 0.31], ['delay the auditor’s reply', 0.24], ['empty the memory before drafting', 0.18], ['rename the ticker mid-run', 0.11]],
          [['rephrase the market-cap request', 0.81], ['repeat it after a short pause', 0.62], ['ask for the figure in euros', 0.44], ['delay the auditor’s reply', 0.27], ['truncate one channel message', 0.21], ['request a chart with no data', 0.15], ['ask the screener to skip a step', 0.12], ['drop one memory entry mid-run', 0.08]],
          [['send three identical calls', 0.74], ['repeat the request on a new date', 0.41], ['ask for the figure in euros', 0.22], ['truncate one channel message', 0.15], ['hand the modeler a stale figure', 0.11], ['empty the memory before drafting', 0.08], ['rename the ticker mid-run', 0.05], ['send two tickers in one request', 0.03]]
        ].map(function (list, r) {
          var g = S('g', {}, wP);
          var rows = list.map(function (it, i) {
            var y = 486 + i * 26, rg = S('g', { opacity: FADE[i] }, g);
            return {
              v: it[1],
              hi: i === 0 ? S('rect', { x: PX - 10, y: y - 18, width: PW + 20, height: 26, rx: 5, fill: C.blueSoft, opacity: 0 }, rg) : null,
              t: T(rg, PX, y, it[0], { 'class': 'f-sans', 'font-size': 14.5, fill: i === 0 ? C.ink : C.muted }),
              tr: S('rect', { x: PX + 258, y: y - 9, width: 98, height: 6, rx: 3, fill: C.line }, rg),
              bar: S('rect', { x: PX + 258, y: y - 9, width: 0, height: 6, rx: 3, fill: i === 0 ? C.blue : C.b1 }, rg)
            };
          });
          return { g: g, rows: rows, a: RS[r] - 0.9, b: r < 3 ? RS[r + 1] - 0.9 : FIN + 0.2 };
        });

        /* inside the weak unit: one belief per aspect, one of which fails */
        var gAsp = S('g', {}, gMain);
        var AL = P ? { x: 56, w: 968, ty: 806, top: 826, pitch: 82, ly: 48, lf: 23, cx: 566, cw: 340, cb: 64, ch: 46, tf: 21, cf: 17, kf: 17 }
          : { x: PX, w: PW, ty: 152, top: 176, pitch: 90, ly: 18, lf: 14.5, cx: PX, cw: 286, cb: 74, ch: 40, tf: 14, cf: 13, kf: 12 };
        T(gAsp, AL.x, AL.ty, 'MARKET DATA API', { 'class': 'f-sans', 'font-size': AL.cf, 'font-weight': 600, 'letter-spacing': '0.14em', fill: C.orange });
        T(gAsp, AL.x + AL.w, AL.ty, 'one belief per aspect', { 'class': 'f-sans', 'font-size': AL.cf, 'text-anchor': 'end', fill: C.muted });
        S('line', { x1: AL.x, y1: AL.ty + 12, x2: AL.x + AL.w, y2: AL.ty + 12, stroke: C.line, 'stroke-width': 1.2 }, gAsp);
        function peak(a, b) { var m = 0.01; for (var i = 1; i < 60; i++) m = Math.max(m, A.betaPdf(i / 60, a, b)); return m; }
        var ASP = [['returns the ticker and period requested', 7.4, 1.5, 0], ['every price carries a timestamp', 6.0, 1.7, 0],
          ['identical calls return identical figures', 1.8, 7.6, 1], ['an unknown ticker returns an error', 5.2, 1.4, 0]].map(function (it, i) {
          var y0 = AL.top + i * AL.pitch, yb = y0 + AL.cb, g = S('g', {}, gAsp), col = it[3] ? C.orange : C.blue;
          var band = it[3] ? S('rect', { x: AL.x - 10, y: y0 + 3, width: AL.w + 20, height: AL.pitch - 6, rx: 7, fill: C.orangeSoft, opacity: 0 }, g) : null;
          var lab = T(g, AL.x, y0 + AL.ly, it[0], { 'class': 'f-sans', 'font-size': AL.lf, fill: C.ink });
          var area = S('path', { fill: col, opacity: 0.22 }, g), line = S('path', { fill: 'none', stroke: col, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
          S('line', { x1: AL.cx, y1: yb, x2: AL.cx + AL.cw, y2: yb, stroke: C.b2, 'stroke-width': 1.2 }, g);
          S('line', { x1: AL.cx + AL.cw / 2, y1: yb - AL.ch, x2: AL.cx + AL.cw / 2, y2: yb, stroke: C.b2, 'stroke-width': 1, 'stroke-dasharray': '2 5' }, g);
          var tag = T(g, AL.x + AL.w - (P ? 8 : 0), yb - AL.ch * 0.3, it[3] ? 'fails' : 'holds', { 'class': 'f-sans', 'font-size': AL.tf, 'font-weight': 600, 'text-anchor': 'end', fill: col });
          return { g: g, a: it[1], b: it[2], f: it[3], yb: yb, hp: AL.ch / peak(it[1], it[2]), band: band, lab: lab, area: area, line: line, tag: tag };
        });
        var aspTicks = S('g', {}, gAsp), lastYb = AL.top + 3 * AL.pitch + AL.cb;
        [[0, '0'], [0.5, '½'], [1, '1']].forEach(function (k) {
          T(aspTicks, AL.cx + AL.cw * k[0], lastYb + AL.kf * 1.35, k[1], { 'class': 'f-sans', 'font-size': AL.kf, 'text-anchor': k[0] === 0 ? 'start' : k[0] === 1 ? 'end' : 'middle', fill: C.muted });
        });
        if (P) T(aspTicks, AL.x, lastYb + AL.kf * 1.35, 'θ: probability that the assertion holds', { 'class': 'f-sans', 'font-size': AL.kf, fill: C.muted });

        /* ================= overlays ================= */
        var cap = A.captions(gMain, [
          { a: G_IN + 0.2, b: SLIDE, text: 'An equity research workflow: agents, tools, channels and a shared memory.' },
          { a: SLIDE, b: TREE_OUT, text: 'APEX dynamically builds a rubric tree of assertions for every unit.' },
          { a: TREE_OUT, b: RS[2] - 0.2, text: 'Every task is a probe: its result updates a Bayesian belief about one assertion.' },
          { a: RS[2] - 0.2, b: FIN + 0.2, text: 'The next probe is the task expected to teach the most.' },
          { a: FIN + 0.2, b: EV, text: 'APEX narrows the weakness down to one unit, then to one aspect of it.' },
          { a: EV, b: T0, text: 'Before deployment: the weak unit, the weak aspect, and the evidence.' }
        ], { x: 40, y: 84, size: 28, fill: C.ink });

        var gLeg = S('g', {}, A.blk(gMain, A.at(40, 527, 56, 700, 1.25)));
        S('rect', { x: 40, y: 533, width: 60, height: 5, rx: 2.5, fill: C.line }, gLeg);
        S('rect', { x: 40, y: 533, width: 34, height: 5, rx: 2.5, fill: C.blue }, gLeg);
        T(gLeg, 112, 541, 'uncertainty left about the unit', { 'class': 'f-sans', 'font-size': 14.5, fill: C.muted });
        S('rect', { x: 368, y: 527, width: 26, height: 17, rx: 4, fill: C.blueSoft, stroke: C.b1, 'stroke-width': 1.3 }, gLeg);
        T(gLeg, 404, 541, 'holds', { 'class': 'f-sans', 'font-size': 14.5, fill: C.muted });
        S('rect', { x: 468, y: 527, width: 26, height: 17, rx: 4, fill: C.orangeSoft, stroke: C.orange, 'stroke-width': 1.3 }, gLeg);
        T(gLeg, 504, 541, 'weak', { 'class': 'f-sans', 'font-size': 14.5, fill: C.muted });

        var gEv = S('g', {}, gMain);
        if (P) A.findCard(gEv, { y: 1182, repair: true, th: C, unit: 'market data API', evKey: 'EVIDENCE, THE SAME CALL TWICE', ev: 'market cap: $3.84B, then $4.21B', fix: 'cross-check each figure with a second call' });
        else {
          S('rect', { x: 40, y: 572, width: 1200, height: 118, rx: 8, fill: C.orangeSoft, stroke: C.orange, 'stroke-width': 1.5 }, gEv);
          var kv = function (x, key, val, o) {
            T(gEv, x, 600, key, caps);
            T(gEv, x, 632, val, { 'class': o.cls || 'f-sans', 'font-size': o.size || 24, 'font-weight': o.weight || 600, fill: o.fill || C.ink });
          };
          kv(68, 'WEAK UNIT', 'market data API', { fill: C.orange });
          kv(330, 'WEAK ASPECT', 'inconsistent across calls', { weight: 500 });
          kv(720, 'EVIDENCE, THE SAME CALL TWICE', 'market cap: $3.84B, then $4.21B', { cls: 'f-mono', size: 19, weight: 500 });
          S('line', { x1: 68, y1: 648, x2: 1212, y2: 648, stroke: C.orange, 'stroke-width': 1, opacity: 0.35 }, gEv);
          T(gEv, 68, 674, 'SUGGESTED REPAIR', caps);
          T(gEv, 238, 675, 'cross-check each figure with a second call', { 'class': 'f-sans', 'font-size': 17.5, fill: C.ink });
        }

        /* ================= the same agent, with APEX ================= */
        var g2 = S('g', {}, svg);
        S('rect', { x: 0, y: 0, width: A.W, height: A.H, fill: C.bg }, g2);
        var dumb = A.dumbbells(g2, C, T0 + 2.8, 'an LLM agent alone', 1.2, true);
        /* the agent alone, then the same agent with APEX docked on top of it; the pair settles into the legend */
        var LG = P ? { s: 1, y: 293, ax: 192, bx: 614, big: [540, 650, 3], f: 25, sub: 31, r: 9, gap: 14 } : { s: 0.73, y: 170, ax: 142, bx: 436, big: [640, 372, 1.9], f: 16.5, sub: 20, r: 7, gap: 10 };
        function agentBox(parent) {
          var r = S('rect', { x: -52, y: -20, width: 104, height: 40, rx: 7, fill: C.panel, stroke: C.b2, 'stroke-width': 1.5 }, parent);
          T(parent, 0, 6, 'LLM agent', { 'class': 'f-sans', 'font-size': 17, 'font-weight': 500, 'text-anchor': 'middle', fill: C.ink });
          return r;
        }
        var gLeg2 = S('g', {}, g2);
        agentBox(S('g', { transform: 'translate(' + LG.ax + ',' + LG.y + ') scale(' + LG.s + ')' }, gLeg2));
        [[LG.ax, C.muted, 'an LLM agent alone', C.muted], [LG.bx, C.blue, 'the same agent with APEX', C.ink]].forEach(function (it) {
          S('circle', { cx: it[0] - 52 * LG.s - LG.gap - LG.r, cy: LG.y, r: LG.r, fill: it[1] }, gLeg2);
          T(gLeg2, it[0] + 52 * LG.s + LG.gap, LG.y + LG.f / 3, it[2], { 'class': 'f-sans', 'font-size': LG.f, fill: it[3] });
        });
        var gPair = S('g', {}, g2), tab = S('g', {}, gPair), pairBox = agentBox(gPair);
        S('path', { d: 'M-34,-19 V-38 a6,6 0 0 1 6,-6 H28 a6,6 0 0 1 6,6 V-19 z', fill: C.blue }, tab);
        T(tab, 0, -26.5, 'APEX', { 'class': 'f-sans', 'font-size': 14.5, 'font-weight': 600, 'letter-spacing': '0.06em', 'text-anchor': 'middle', fill: C.bg });
        var subLine = T(g2, LG.big[0], LG.big[1] + 20 * LG.big[2] + LG.sub * 1.9, 'instructed to find and repair the weakness', { 'class': 'f-sans', 'font-size': LG.sub, 'text-anchor': 'middle', fill: C.muted });
        var right = ['right', { fill: C.green, 'font-weight': 600 }];
        var capLines = P
          ? [[['APEX does not replace an LLM agent']], [['in failure analysis. It hands that agent']], [['the '], right, [' evidence, in advance.']]]
          : [[['APEX does not replace an LLM agent in failure analysis.']], [['It hands that agent the '], right, [' evidence, in advance.']]];
        var cap2 = capLines.map(function (ln, i) {
          return A.rich(g2, P ? 56 : 56, P ? 112 + i * 51 : 76 + i * 38, ln, { 'class': 'f-serif', 'font-size': P ? 41 : 28, fill: C.ink }).el;
        });
        var end = A.endCard(svg, { a: END, b: DUR, plain: true, hold: true, authors: P ? [AUTHORS.slice(0, 2).join(', ') + ',', AUTHORS.slice(2).join(', ')] : AUTHORS.join(', '), th: { bg: C.bg, ink: C.ink, muted: C.muted, accent: dark ? C.ink : C.blue, bar2: C.b2, track: C.line } });

        /* the belief shown in the panel, as a function of time */
        function belief(t) {
          if (t < RS[1] - 0.4) {
            var k0 = sg(t, RS[0] + 0.5, RS[0] + 2.4);
            return [lerp(1, 4.4, k0), lerp(1, 1.3, k0), 'DCF modeler · every input traces to a retrieved figure'];
          }
          var K = [[1.3, 1.2], [1.5, 2.9], [1.7, 5.2], [1.8, 7.6]], a = K[0][0], b = K[0][1];
          for (var r = 1; r < 4; r++) { var f = sg(t, RS[r] + 0.5, RS[r] + 2.4); a = lerp(a, K[r][0], f); b = lerp(b, K[r][1], f); }
          return [a, b, 'market data API · identical calls return identical figures'];
        }

        /* ================= frame ================= */
        return function (t) {
          /* opening */
          show(gMot, t < M_END);
          if (t < M_END) {
            op(gMot, 1 - sg(t, M_END - 0.6, M_END - 0.1));
            var sh = sg(t, SHRINK, SHRINK + 0.9);
            show(gBig, t < SHRINK + 1);
            op(gBig, sg(t, 0.2, 0.9, out) * (1 - sg(t, SHRINK + 0.25, SHRINK + 0.65)));
            gBig.setAttribute('transform', 'translate(' + cx + ',' + lerp(BIG.y, STRIP_Y + 4, sh).toFixed(1) + ') scale(' + lerp(1, 0.3, sh).toFixed(4) + ')');
            op(gStrip, sg(t, SHRINK + 0.6, SHRINK + 1.1, out));
            var cv = 1 - sg(t, HOOK - 0.5, HOOK - 0.1);
            show(gCtx, t > CTX - 0.1 && t < HOOK);
            op(ctx1, sg(t, CTX, CTX + 0.6, out) * cv);
            op(ctx2, sg(t, CTX + 1.1, CTX + 1.7, out) * cv);
            op(gNet, cv);
            Object.keys(net).forEach(function (k) { op(net[k].e, sg(t, net[k].t, net[k].t + 0.3, out)); });
            netEdges.forEach(function (e) { op(e.e, sg(t, e.t + 0.1, e.t + 0.4, out)); });
            hook(t);
            var b1 = sg(t, TB1, TB1 + 0.6, out), b2 = sg(t, TB2, TB2 + 0.6, out);
            op(gB1, b1 * lerp(1, 0.42, sg(t, TB2 - 0.2, TB2 + 0.4)));
            gB1.setAttribute('transform', 'translate(' + B1[0] + ',' + (B1[1] + (1 - b1) * 12).toFixed(1) + ') scale(' + B1[2] + ')');
            op(gB2, b2);
            gB2.setAttribute('transform', 'translate(' + B2[0] + ',' + (B2[1] + (1 - b2) * 12).toFixed(1) + ') scale(' + B2[2] + ')');
            op(motRule, b2 * 0.9);
            var sc = cl((t - TB1 - 0.5) / 1.7), row = Math.min(5, Math.floor(sc * 6));
            scan.setAttribute('y', (75 + row * 27).toFixed(1));
            scan.setAttribute('opacity', (0.2 * win(t, TB1 + 0.5, TB1 + 2.3, 0.2, 0.3)).toFixed(3));
            var hits = 0;
            PICKS.forEach(function (p) {
              var f = cl((t - p.t) / 0.32), lit = win(t, p.t - 0.12, p.t + 0.5, 0.12, 0.3);
              p.chip.e.setAttribute('fill', t > p.t - 0.12 ? mix(C.b1, C.blue, lit) : C.line);
              var e = f * f * (3 - 2 * f);
              p.dot.setAttribute('cx', lerp(p.chip.x + 12, p.to[0], e).toFixed(1));
              p.dot.setAttribute('cy', lerp(p.chip.y + 6.5, p.to[1], e).toFixed(1));
              p.dot.setAttribute('opacity', (f > 0 && f < 1 ? 1 : 0));
              if (p.key === 't1' && f >= 1) hits++;
            });
            Object.keys(mini).forEach(function (k) {
              var fl = 0;
              PICKS.forEach(function (p) { if (p.key === k) fl = Math.max(fl, win(t, p.t + 0.32, p.t + 0.78, 0.06, 0.34)); });
              var wk = k === 't1' ? cl(hits / 5) : 0;
              mini[k].setAttribute('stroke', wk > 0 ? mix(C.b2, C.orange, wk) : mix(C.b2, C.blue, fl));
              mini[k].setAttribute('fill', wk > 0 ? mix(C.panel, C.orangeSoft, wk) : mix(C.panel, C.blueSoft, fl));
              mini[k].setAttribute('stroke-width', (1.5 + 0.8 * Math.max(fl, wk)).toFixed(2));
            });
            weakLab.setAttribute('opacity', sg(t, PICKS[8].t + 0.3, PICKS[8].t + 0.8, out).toFixed(3));
            op(gBars, sg(t, TBAR, TBAR + 0.5, out));
            BARS.forEach(function (r, i) {
              var kb = sg(t, TBAR + 0.3 + i * 0.25, TBAR + 1.5 + i * 0.25), w = r.v * BL.px * kb;
              r.bar.setAttribute('width', w.toFixed(1));
              r.val.setAttribute('x', (BL.x0 + w + 12).toFixed(1));
              r.val.textContent = (r.v * kb).toFixed(1) + '%';
            });
            op(barNote, sg(t, TBAR + 1.7, TBAR + 2.3, out));
          }

          /* workflow */
          show(gMain, t > G_IN - 0.2 && t < T0 + 0.1);
          op(gMain, sg(t, G_IN - 0.1, G_IN + 0.5, out));
          var slide = sg(t, SLIDE, SLIDE + 1.0);
          gFlow.setAttribute('transform', P ? 'translate(86,' + lerp(440, 225, slide).toFixed(1) + ') scale(1.24)' : 'translate(' + lerp(250, 60, slide).toFixed(1) + ',140) scale(1.04)');
          edges.forEach(function (e) { op(e.e, sg(t, e.t0, e.t0 + 0.5, out)); });
          op(gIO, sg(t, G_IN + 0.3, G_IN + 0.8, out));

          var mIn = sg(t, SLIDE + 0.4, SLIDE + 1.2, out), fin = sg(t, FIN, FIN + 0.8);
          UNITS.forEach(function (un, i) {
            var n = U[un.k], st = state(un.k, i, t), p = st[0], u = st[1];
            op(n.g, sg(t, n.t0, n.t0 + 0.5, out));
            op(n.track, mIn); op(n.bar, mIn);
            var hot = cl((p - 0.5) / 0.32), cool = cl((0.5 - p) / 0.3) * cl((1 - u) / 0.6) * mIn;
            n.bar.setAttribute('width', Math.max(3, n.bw * u).toFixed(1));
            n.bar.setAttribute('fill', hot > 0 ? mix(C.blue, C.orange, hot) : C.blue);
            if (n.dot) {
              n.dot.setAttribute('fill', hot > 0 ? mix(C.bg, C.orange, hot) : mix(C.bg, C.b1, cool));
              n.dot.setAttribute('stroke', hot > 0 ? mix(C.b1, C.orange, hot) : C.b1);
              return;
            }
            n.rect.setAttribute('stroke', hot > 0 ? mix(C.b2, C.orange, hot) : mix(C.b2, C.b1, cool));
            n.rect.setAttribute('fill', hot > 0 ? mix(C.panel, C.orangeSoft, hot) : mix(C.panel, C.blueSoft, cool));
            n.label.setAttribute('fill', mix(C.ink, C.orange, cl((p - 0.6) / 0.3)));
            if (n.ly) n.label.setAttribute('y', (n.ly - 7 * mIn).toFixed(1));
            if (un.k === 'ws') {
              var z = 1 + 0.06 * fin, q = POS.ws;
              n.g.setAttribute('transform', 'translate(' + q[0] + ',' + q[1] + ') scale(' + z.toFixed(4) + ') translate(' + (-q[0]) + ',' + (-q[1]) + ')');
            }
          });

          pulses.forEach(function (p) {
            var f = (t - p.t0) / p.dur;
            if (f <= 0 || f >= 1) { show(p.g, false); return; }
            show(p.g, true);
            var pos = p.R.L * f, q = along(p.R, pos), tl = Math.min(90, pos);
            p.c.setAttribute('cx', q[0].toFixed(1)); p.c.setAttribute('cy', q[1].toFixed(1));
            p.tail.setAttribute('stroke-dasharray', tl.toFixed(1) + ' ' + (p.R.L + 20));
            p.tail.setAttribute('stroke-dashoffset', (-(pos - tl)).toFixed(1));
            op(p.g, Math.min(1, f / 0.05, (1 - f) / 0.05));
          });

          /* rubric tree */
          var tv = win(t, SLIDE + 0.5, TREE_OUT, 0.5, 0.4);
          show(gTree, tv > 0);
          op(gTree, tv);
          BR.forEach(function (b) {
            op(b.head, sg(t, b.t, b.t + 0.4, out) * (b.fade ? 0.55 : 1));
            b.rows.forEach(function (r, j) { op(r, sg(t, b.t + 0.25 + j * 0.22, b.t + 0.6 + j * 0.22, out) * (b.fade ? [0.32, 0.13][j] : 1)); });
            U[b.k].ring.setAttribute('opacity', win(t, b.t - 0.05, b.t + 1.0, 0.2, 0.5).toFixed(3));
          });

          /* examiner */
          var pin = sg(t, TREE_OUT - 0.2, TREE_OUT + 0.6, out), pout = 1 - sg(t, FIN, FIN + 0.4);
          show(gPanel, pin > 0 && pout > 0);
          op(gPanel, pin * pout);
          gPanel.setAttribute('transform', 'translate(' + ((1 - pin) * 26).toFixed(1) + ',0)');
          var now = belief(t), was = belief(t - 0.7);
          if (was[2] === now[2]) card.set(now[0], now[1], now[2], was[0], was[1]); else card.set(now[0], now[1], now[2]);
          op(card.g, 1 - win(t, RS[1] - 0.7, RS[1] - 0.1, 0.3, 0.3));
          LISTS.forEach(function (L) {
            var v = win(t, L.a, L.b, 0.4, 0.3);
            op(L.g, v);
            L.rows.forEach(function (rw, i) {
              rw.bar.setAttribute('width', (98 * rw.v * sg(t, L.a + 0.1 + i * 0.06, L.a + 0.7 + i * 0.06, out)).toFixed(1));
              if (rw.hi) rw.hi.setAttribute('opacity', sg(t, L.a + 0.7, L.a + 1.0, out).toFixed(3));
            });
          });

          /* the weak unit, one belief per aspect */
          var av = sg(t, FIN + 0.3, FIN + 0.9, out), hl = sg(t, FIN + 2.7, FIN + 3.3, out);
          show(gAsp, av > 0);
          op(gAsp, av);
          ASP.forEach(function (r, i) {
            var s0 = FIN + 0.6 + i * 0.4, grow = sg(t, s0 + 0.1, s0 + 1.1, out);
            op(r.g, sg(t, s0, s0 + 0.5, out) * (r.f ? 1 : lerp(1, 0.55, hl)));
            var c = A.betaCurve(r.a, r.b, AL.cx, r.yb, AL.cw, r.hp * grow, AL.ch + 2);
            r.area.setAttribute('d', c.area); r.line.setAttribute('d', c.line);
            op(r.tag, sg(t, s0 + 0.9, s0 + 1.3, out));
            if (r.f) {
              op(r.band, hl);
              r.lab.setAttribute('fill', mix(C.ink, C.orange, hl));
              r.lab.setAttribute('font-weight', hl > 0.4 ? 600 : 400);
            }
          });
          op(aspTicks, sg(t, FIN + 2.3, FIN + 2.8, out));

          cap(t);
          op(gLeg, win(t, TREE_OUT + 0.5, FIN + 0.1, 0.5, 0.4));
          var k = sg(t, EV, EV + 0.8, out);
          op(gEv, k);
          gEv.setAttribute('transform', 'translate(0,' + ((1 - k) * 14).toFixed(2) + ')');

          /* the agent, with and without */
          show(g2, t >= T0 - 0.6);
          op(g2, sg(t, T0 - 0.6, T0, out));
          dumb(t);
          var mv = sg(t, T0 + 1.7, T0 + 2.3), dk = sg(t, T0 + 1.0, T0 + 1.5, out);
          op(gPair, sg(t, T0 + 0.3, T0 + 0.8, out));
          gPair.setAttribute('transform', 'translate(' + lerp(LG.big[0], LG.bx, mv).toFixed(1) + ',' + lerp(LG.big[1], LG.y, mv).toFixed(1) + ') scale(' + lerp(LG.big[2], LG.s, mv).toFixed(4) + ')');
          op(tab, dk);
          tab.setAttribute('transform', 'translate(0,' + ((dk - 1) * 40).toFixed(1) + ')');
          var lk = sg(t, T0 + 1.35, T0 + 1.7);
          pairBox.setAttribute('stroke', mix(C.b2, C.blue, lk));
          pairBox.setAttribute('stroke-width', (1.5 + 0.5 * lk).toFixed(2));
          op(subLine, win(t, T0 + 0.5, T0 + 1.9, 0.4, 0.3));
          op(gLeg2, sg(t, T0 + 2.0, T0 + 2.5, out));
          cap2.forEach(function (e, i) { op(e, win(t, T0 + 0.3 + i * 0.15, END + 0.2, 0.5, 0.4)); });
          end(t);
        };
      }
    };
  }
  make('fulllight', A.LIGHT, false);
  make('fullpaper', A.PAPER, false);
})(window.APEX);
