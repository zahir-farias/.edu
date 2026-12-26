/* Figuras, gráficas y diagramas en SVG. Usan currentColor para verse bien en tema claro y oscuro. */
(function () {
  'use strict';
  const EA = window.EA;
  const F = (EA.fig = {});
  const esc = (s) => EA.esc(s);
  const r2 = (n) => Math.round(n * 100) / 100;

  const COLORS = ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#7c3aed', '#0891b2', '#db2777', '#65a30d'];
  F.colors = COLORS;

  F.svg = function (w, h, body, label) {
    return '<svg class="ea-fig" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" role="img" aria-label="' + esc(label || 'Figura') +
      '" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.6" font-family="Inter,system-ui,sans-serif" font-size="13">' + body + '</svg>';
  };

  const T = (F.txt = (x, y, s, o) => {
    o = o || {};
    return '<text x="' + r2(x) + '" y="' + r2(y) + '" stroke="none" fill="' + (o.fill || 'currentColor') + '" text-anchor="' + (o.anchor || 'middle') +
      '" font-size="' + (o.size || 13) + '"' + (o.bold ? ' font-weight="700"' : '') + (o.italic ? ' font-style="italic"' : '') + '>' + esc(s) + '</text>';
  });
  const L = (F.line = (x1, y1, x2, y2, o) => {
    o = o || {};
    return '<line x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '"' +
      (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + (o.w ? ' stroke-width="' + o.w + '"' : '') +
      (o.color ? ' stroke="' + o.color + '"' : '') + (o.op ? ' stroke-opacity="' + o.op + '"' : '') + '/>';
  });
  const P = (F.poly = (pts, o) => {
    o = o || {};
    return '<polygon points="' + pts.map((p) => r2(p[0]) + ',' + r2(p[1])).join(' ') + '" fill="' + (o.fill || 'none') + '"' +
      (o.fo != null ? ' fill-opacity="' + o.fo + '"' : '') + (o.color ? ' stroke="' + o.color + '"' : '') + (o.w ? ' stroke-width="' + o.w + '"' : '') + '/>';
  });
  const C = (F.circle = (x, y, rad, o) => {
    o = o || {};
    return '<circle cx="' + r2(x) + '" cy="' + r2(y) + '" r="' + r2(rad) + '" fill="' + (o.fill || 'none') + '"' +
      (o.fo != null ? ' fill-opacity="' + o.fo + '"' : '') + (o.color ? ' stroke="' + o.color + '"' : '') +
      (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + (o.w ? ' stroke-width="' + o.w + '"' : '') + '/>';
  });
  const R = (F.rect = (x, y, w, h, o) => {
    o = o || {};
    return '<rect x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(w) + '" height="' + r2(h) + '" rx="' + (o.rx || 0) + '" fill="' + (o.fill || 'none') + '"' +
      (o.fo != null ? ' fill-opacity="' + o.fo + '"' : '') + (o.color ? ' stroke="' + o.color + '"' : '') + '/>';
  });
  const PATH = (F.path = (d, o) => {
    o = o || {};
    return '<path d="' + d + '" fill="' + (o.fill || 'none') + '"' + (o.fo != null ? ' fill-opacity="' + o.fo + '"' : '') +
      (o.color ? ' stroke="' + o.color + '"' : '') + (o.w ? ' stroke-width="' + o.w + '"' : '') + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>';
  });
  F.arrow = (x1, y1, x2, y2, o) => {
    o = o || {};
    const a = Math.atan2(y2 - y1, x2 - x1);
    const h = 8;
    const color = o.color || 'currentColor';
    return L(x1, y1, x2, y2, o) + P([[x2, y2], [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)], [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)]], { fill: color, color });
  };

  // ---------- Plano cartesiano ----------
  F.plano = function (o) {
    const W = o.w || 320, H = o.h || 320, m = 18;
    const x0 = o.xmin, x1 = o.xmax, y0 = o.ymin, y1 = o.ymax;
    const X = (x) => m + ((x - x0) / (x1 - x0)) * (W - 2 * m);
    const Y = (y) => H - m - ((y - y0) / (y1 - y0)) * (H - 2 * m);
    const step = (a, b) => { const s = (b - a) / 10; return s <= 1 ? 1 : s <= 2 ? 2 : s <= 5 ? 5 : 10; };
    const sx = step(x0, x1), sy = step(y0, y1);
    let s = '';
    for (let x = Math.ceil(x0 / sx) * sx; x <= x1; x += sx) {
      s += L(X(x), Y(y0), X(x), Y(y1), { op: 0.14, w: 1 });
      if (x !== 0) s += T(X(x), Math.min(Math.max(Y(0) + 14, 14), H - 4), x, { size: 10 });
    }
    for (let y = Math.ceil(y0 / sy) * sy; y <= y1; y += sy) {
      s += L(X(x0), Y(y), X(x1), Y(y), { op: 0.14, w: 1 });
      if (y !== 0) s += T(Math.min(Math.max(X(0) - 8, 14), W - 14), Y(y) + 3, y, { size: 10, anchor: 'end' });
    }
    s += F.arrow(X(x0), Y(0), X(x1) + 10, Y(0)) + F.arrow(X(0), Y(y0), X(0), Y(y1) - 10);
    s += T(X(x1) + 10, Y(0) - 8, 'x', { italic: true }) + T(X(0) + 12, Y(y1) - 4, 'y', { italic: true });
    (o.fns || []).forEach((fn, i) => {
      let d = '', pen = false;
      for (let k = 0; k <= 240; k++) {
        const x = x0 + ((x1 - x0) * k) / 240;
        const y = fn.f(x);
        if (!isFinite(y) || y < y0 || y > y1) { pen = false; continue; }
        d += (pen ? 'L' : 'M') + r2(X(x)) + ' ' + r2(Y(y));
        pen = true;
      }
      s += PATH(d, { color: fn.color || COLORS[i % COLORS.length], w: 2.4, dash: fn.dash });
      if (fn.label && fn.at != null) s += T(X(fn.at), Y(fn.f(fn.at)) - 8, fn.label, { fill: fn.color || COLORS[i % COLORS.length], bold: true });
    });
    (o.segs || []).forEach((g) => { s += L(X(g[0]), Y(g[1]), X(g[2]), Y(g[3]), { color: COLORS[0], w: 2.4 }); });
    (o.pts || []).forEach((p) => {
      s += C(X(p.x), Y(p.y), 3.8, { fill: COLORS[3], color: COLORS[3] });
      if (p.l) s += T(X(p.x) + 8, Y(p.y) - 8, p.l, { anchor: 'start', bold: true });
    });
    return F.svg(W, H, s, o.label || 'Gráfica en el plano cartesiano');
  };

  // ---------- Gráficas de datos ----------
  F.barras = function (o) {
    const W = o.w || 360, H = o.h || 240, ml = 36, mb = 34, mt = o.title ? 28 : 12;
    const max = o.max || Math.ceil((Math.max.apply(null, o.values) * 1.15) / 10) * 10;
    const bw = (W - ml - 10) / o.values.length;
    const Y = (v) => H - mb - (v / max) * (H - mb - mt);
    let s = o.title ? T(W / 2, 16, o.title, { bold: true }) : '';
    for (let i = 0; i <= 5; i++) {
      const v = (max / 5) * i;
      s += L(ml, Y(v), W - 8, Y(v), { op: 0.15, w: 1 }) + T(ml - 6, Y(v) + 4, r2(v), { size: 10, anchor: 'end' });
    }
    o.values.forEach((v, i) => {
      const x = ml + i * bw + bw * 0.18;
      s += R(x, Y(v), bw * 0.64, H - mb - Y(v), { fill: COLORS[i % COLORS.length], fo: 0.75, color: COLORS[i % COLORS.length], rx: 3 });
      s += T(x + bw * 0.32, H - mb + 14, o.labels[i], { size: 10 });
    });
    s += L(ml, mt, ml, H - mb) + L(ml, H - mb, W - 8, H - mb);
    if (o.ylabel) s += '<g transform="translate(10 ' + (H / 2) + ') rotate(-90)">' + T(0, 0, o.ylabel, { size: 10 }) + '</g>';
    return F.svg(W, H, s, 'Gráfica de barras');
  };

  F.pastel = function (o) {
    const W = o.w || 360, H = o.h || 220, cx = 110, cy = H / 2, rad = Math.min(95, H / 2 - 8);
    const total = o.values.reduce((a, b) => a + b, 0);
    let ang = -Math.PI / 2, s = '';
    o.values.forEach((v, i) => {
      const a2 = ang + (v / total) * Math.PI * 2;
      const p1 = [cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)];
      const p2 = [cx + rad * Math.cos(a2), cy + rad * Math.sin(a2)];
      s += PATH('M' + cx + ' ' + cy + 'L' + r2(p1[0]) + ' ' + r2(p1[1]) + 'A' + rad + ' ' + rad + ' 0 ' + (a2 - ang > Math.PI ? 1 : 0) + ' 1 ' + r2(p2[0]) + ' ' + r2(p2[1]) + 'Z',
        { fill: COLORS[i % COLORS.length], fo: 0.7, w: 1 });
      const mid = (ang + a2) / 2;
      if (o.showPct !== false) s += T(cx + rad * 0.66 * Math.cos(mid), cy + rad * 0.66 * Math.sin(mid) + 4, Math.round((v / total) * 100) + '%', { size: 11, bold: true });
      ang = a2;
    });
    o.labels.forEach((l, i) => {
      const y = cy - (o.labels.length * 20) / 2 + i * 20 + 10;
      s += R(222, y - 9, 11, 11, { fill: COLORS[i % COLORS.length], fo: 0.7, rx: 2 }) + T(240, y + 1, l, { anchor: 'start', size: 12 });
    });
    return F.svg(W, H, s, 'Gráfica circular');
  };

  F.tabla = function (head, rows) {
    return '<div class="ea-tabla"><table><thead><tr>' + head.map((h) => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' +
      rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  };

  // ---------- Geometría ----------
  F.trianguloRect = function (o) {
    // Catetos a (vertical) y b (horizontal); ángulo marcado en el vértice inferior derecho o izquierdo.
    const W = 300, H = 200, x = 50, y = 170, bw = 200, bh = Math.max(70, Math.min(140, (o.a / o.b) * 200 || 120));
    let s = P([[x, y], [x + bw, y], [x, y - bh]], { fill: COLORS[0], fo: 0.08 });
    s += R(x, y - 12, 12, 12);
    if (o.labelA) s += T(x - 8, y - bh / 2 + 4, o.labelA, { anchor: 'end', bold: true });
    if (o.labelB) s += T(x + bw / 2, y + 20, o.labelB, { bold: true });
    if (o.labelC) s += T(x + bw / 2 + 10, y - bh / 2 - 8, o.labelC, { anchor: 'start', bold: true });
    if (o.ang) {
      s += PATH('M' + (x + bw - 34) + ' ' + y + ' A34 34 0 0 1 ' + r2(x + bw - 34 * (bw / Math.hypot(bw, bh))) + ' ' + r2(y - 34 * (bh / Math.hypot(bw, bh))));
      s += T(x + bw - 48, y - 8, o.ang, { size: 12 });
    }
    return F.svg(W, H, s, 'Triángulo rectángulo');
  };

  F.rectangulo = (ancho, alto, lx, ly, extra) => F.svg(300, 180,
    R(50, 30, 200, 110, { fill: COLORS[0], fo: 0.08 }) + T(150, 160, lx, { bold: true }) + T(264, 90, ly, { anchor: 'start', bold: true }) + (extra || ''), 'Rectángulo');

  F.circulo = (etiqueta, extra) => F.svg(220, 200,
    C(110, 100, 80, { fill: COLORS[0], fo: 0.08 }) + C(110, 100, 2.5, { fill: 'currentColor' }) + L(110, 100, 190, 100) + T(150, 92, etiqueta, { bold: true }) + (extra || ''), 'Circunferencia');

  F.arco = function (grados, radio) {
    const cx = 130, cy = 120, rad = 90, a = (-grados * Math.PI) / 180;
    const p = [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
    return F.svg(260, 220,
      C(cx, cy, rad) + L(cx, cy, cx + rad, cy) + L(cx, cy, p[0], p[1]) +
      PATH('M' + (cx + rad) + ' ' + cy + ' A' + rad + ' ' + rad + ' 0 ' + (grados > 180 ? 1 : 0) + ' 0 ' + r2(p[0]) + ' ' + r2(p[1]), { color: COLORS[3], w: 4 }) +
      T(cx + rad / 2, cy + 18, radio, { bold: true }) + T(cx + 26 * Math.cos(a / 2), cy + 34 * Math.sin(a / 2), grados + '°', { size: 12 }), 'Arco de circunferencia');
  };

  F.triangulo = function (angulos) {
    // angulos: etiquetas para los tres vértices
    return F.svg(300, 200,
      P([[30, 170], [270, 170], [190, 30]], { fill: COLORS[1], fo: 0.08 }) +
      T(62, 162, angulos[0], { bold: true }) + T(238, 162, angulos[1], { bold: true }) + T(188, 58, angulos[2], { bold: true }), 'Triángulo');
  };

  F.paralelas = function (a, b) {
    return F.svg(320, 180,
      L(20, 50, 300, 50) + L(20, 130, 300, 130) + L(90, 165, 230, 15) +
      T(34, 42, 'L₁', { italic: true }) + T(34, 122, 'L₂', { italic: true }) +
      T(215, 45, a, { bold: true, anchor: 'start' }) + T(140, 125, b, { bold: true, anchor: 'start' }), 'Rectas paralelas cortadas por una transversal');
  };

  F.prisma = function (l, a, h) {
    return F.svg(300, 200,
      P([[50, 70], [200, 70], [200, 170], [50, 170]], { fill: COLORS[4], fo: 0.1 }) +
      P([[50, 70], [100, 30], [250, 30], [200, 70]], { fill: COLORS[4], fo: 0.18 }) +
      P([[200, 70], [250, 30], [250, 130], [200, 170]], { fill: COLORS[4], fo: 0.26 }) +
      T(125, 190, l, { bold: true }) + T(238, 166, a, { bold: true, anchor: 'start' }) + T(40, 122, h, { bold: true, anchor: 'end' }), 'Prisma rectangular');
  };

  // ---------- Física ----------
  F.circuito = function (tipo, res, volt) {
    let s = '';
    const bat = L(40, 80, 40, 92) + L(28, 92, 52, 92) + L(33, 100, 47, 100, { w: 4 }) + L(40, 100, 40, 112) + T(20, 130, volt, { bold: true, anchor: 'start' });
    const resistor = (x, y, label) => {
      let d = 'M' + x + ' ' + y;
      for (let i = 0; i < 6; i++) d += 'l5 ' + (i % 2 ? 10 : -10);
      return PATH(d + 'l0 0') + T(x + 15, y - 14, label, { bold: true, size: 12 });
    };
    if (tipo === 'serie') {
      const n = res.length, seg = 220 / n;
      s += L(40, 80, 40, 40) + L(40, 112, 40, 160) + L(40, 160, 290, 160) + L(290, 160, 290, 40);
      let x = 40;
      res.forEach((v) => { s += L(x, 40, x + seg / 2 - 15, 40) + resistor(x + seg / 2 - 15, 40, v) + L(x + seg / 2 + 15, 40, x + seg, 40); x += seg; });
      s += L(x, 40, 290, 40);
    } else {
      s += L(40, 80, 40, 40) + L(40, 112, 40, 170) + L(40, 40, 150, 40) + L(40, 170, 150, 170);
      res.forEach((v, i) => {
        const x = 150 + i * 62;
        if (i) s += L(150, 40, x, 40) + L(150, 170, x, 170);
        s += L(x, 40, x, 90) + L(x, 120, x, 170) + R(x - 8, 90, 16, 30) + T(x + 14, 110, v, { anchor: 'start', bold: true, size: 12 });
      });
    }
    return F.svg(340, 190, bat + s, 'Circuito ' + (tipo === 'serie' ? 'en serie' : 'en paralelo'));
  };

  F.planoInclinado = (ang, masa) => F.svg(320, 200,
    P([[30, 170], [290, 170], [290, 50]], { fill: COLORS[2], fo: 0.12 }) +
    '<g transform="translate(170 105.4) rotate(-24.8)">' + R(-24, -30, 48, 30, { fill: COLORS[0], fo: 0.35, rx: 3 }) + T(0, -10, masa, { bold: true, size: 12 }) + '</g>' +
    T(92, 164, ang, { bold: true }) + PATH('M70 170 A40 40 0 0 0 66 153.5'), 'Plano inclinado');

  F.prensa = (a1, a2, f1) => F.svg(340, 200,
    PATH('M50 60V160H270V60M90 60V130H200V60') + PATH('M50 100H90V130H200V100H270V160H50Z', { fill: COLORS[5], fo: 0.25, color: 'none' }) +
    R(50, 90, 40, 10, { fill: 'currentColor', fo: 0.5 }) + R(200, 90, 70, 10, { fill: 'currentColor', fo: 0.5 }) +
    F.arrow(70, 40, 70, 88, { color: COLORS[3], w: 2.5 }) + T(70, 30, f1, { bold: true }) +
    F.arrow(235, 88, 235, 40, { color: COLORS[1], w: 2.5 }) + T(235, 30, 'F₂ = ?', { bold: true }) +
    T(70, 185, a1, { size: 12 }) + T(235, 185, a2, { size: 12 }), 'Prensa hidráulica');

  F.palanca = (f1, d1, d2) => F.svg(340, 170,
    L(30, 90, 310, 90, { w: 5 }) + P([[150, 93], [130, 130], [170, 130]], { fill: COLORS[2], fo: 0.4 }) +
    F.arrow(50, 40, 50, 86, { color: COLORS[3], w: 2.5 }) + T(50, 30, f1, { bold: true }) +
    F.arrow(290, 40, 290, 86, { color: COLORS[0], w: 2.5 }) + T(290, 30, 'F = ?', { bold: true }) +
    L(50, 145, 150, 145) + T(100, 162, d1, { size: 12 }) + L(150, 145, 290, 145) + T(220, 162, d2, { size: 12 }) +
    L(50, 139, 50, 151) + L(150, 139, 150, 151) + L(290, 139, 290, 151), 'Palanca en equilibrio');

  F.onda = function (lambdaLabel, ampLabel) {
    let d = 'M30 90';
    for (let x = 0; x <= 270; x += 3) d += 'L' + (30 + x) + ' ' + r2(90 - 50 * Math.sin((x / 90) * 2 * Math.PI));
    return F.svg(340, 180, L(20, 90, 320, 90, { op: 0.4, dash: '4 4' }) + PATH(d, { color: COLORS[0], w: 2.4 }) +
      F.arrow(52.5, 28, 142.5, 28) + F.arrow(142.5, 28, 52.5, 28) + T(97.5, 20, lambdaLabel, { bold: true }) +
      F.arrow(232.5, 90, 232.5, 42) + T(240, 70, ampLabel, { anchor: 'start', bold: true }), 'Onda senoidal');
  };

  F.espejos = (ang) => {
    const a = (ang * Math.PI) / 180;
    return F.svg(260, 180, L(40, 150, 230, 150, { w: 4 }) + L(40, 150, 40 + 160 * Math.cos(a), 150 - 140 * Math.sin(a), { w: 4 }) +
      PATH('M80 150 A40 40 0 0 0 ' + r2(40 + 40 * Math.cos(a)) + ' ' + r2(150 - 40 * Math.sin(a))) + T(100, 136, ang + '°', { bold: true }) +
      C(150, 110, 8, { fill: COLORS[3], fo: 0.8 }) + T(150, 96, 'objeto', { size: 11 }), 'Dos espejos planos que forman un ángulo');
  };

  // ---------- Biología y química ----------
  F.celula = function (marcado) {
    // Célula animal con partes numeradas: 1 núcleo, 2 mitocondria, 3 RER, 4 Golgi, 5 membrana, 6 lisosoma
    const n = (x, y, k) => C(x, y, 9, { fill: marcado === k ? COLORS[3] : 'none', color: marcado === k ? COLORS[3] : 'currentColor' }) +
      T(x, y + 4, k, { bold: true, fill: marcado === k ? '#fff' : 'currentColor', size: 11 });
    let s = '<ellipse cx="170" cy="110" rx="150" ry="98" fill="' + COLORS[5] + '" fill-opacity="0.08" stroke-width="3"/>';
    s += C(150, 108, 38, { fill: COLORS[4], fo: 0.2 }) + C(162, 100, 11, { fill: COLORS[4], fo: 0.5 });
    s += '<ellipse cx="252" cy="80" rx="32" ry="17" fill="' + COLORS[2] + '" fill-opacity="0.2"/>' + PATH('M228 80q8 -12 14 0t14 0t14 0t10 0');
    s += PATH('M98 82C82 100 82 122 100 138M88 70C62 98 64 128 90 152', { color: COLORS[1], w: 5 }) + C(83, 100, 2, { fill: 'currentColor' }) + C(77, 118, 2, { fill: 'currentColor' }) + C(92, 135, 2, { fill: 'currentColor' });
    s += PATH('M200 148q30 12 58 -4M204 160q26 12 48 -2M208 172q18 8 36 -2', { color: COLORS[6], w: 5 });
    s += C(120, 172, 14, { fill: COLORS[3], fo: 0.3 });
    s += n(150, 135, 1) + n(280, 104, 2) + n(56, 106, 3) + n(272, 160, 4) + n(318, 110, 5) + n(100, 180, 6);
    return F.svg(340, 220, s, 'Célula animal con organelos numerados');
  };

  F.punnett = function (p1, p2) {
    const g1 = p1.split(''), g2 = p2.split('');
    let s = R(60, 40, 160, 120) + L(140, 40, 140, 160) + L(60, 100, 220, 100);
    s += T(100, 30, g1[0], { bold: true }) + T(180, 30, g1[1], { bold: true }) + T(40, 75, g2[0], { bold: true }) + T(40, 135, g2[1], { bold: true });
    s += T(140, 16, p1, { size: 11 }) + T(20, 105, p2, { size: 11 });
    s += T(100, 75, '?') + T(180, 75, '?') + T(100, 135, '?') + T(180, 135, '?');
    return F.svg(240, 175, s, 'Cuadro de Punnett');
  };

  F.piramide = function (niveles) {
    let s = '';
    const n = niveles.length;
    niveles.forEach((t, i) => {
      const top = 20 + (n - 1 - i) * 40;
      const half = 150 - i * 34;
      s += P([[170 - half + 17, top], [170 + half - 17, top], [170 + half, top + 38], [170 - half, top + 38]], { fill: COLORS[i % COLORS.length], fo: 0.25 });
      s += T(170, top + 24, t, { bold: true, size: 12 });
    });
    return F.svg(340, 25 + n * 40, s, 'Pirámide trófica');
  };

  F.atomo = function (capas, simbolo) {
    let s = C(110, 110, 16, { fill: COLORS[2], fo: 0.5 }) + T(110, 115, simbolo, { bold: true });
    capas.forEach((e, i) => {
      const rad = 38 + i * 24;
      s += C(110, 110, rad, { dash: '3 4' });
      for (let k = 0; k < e; k++) {
        const a = (k / e) * 2 * Math.PI - Math.PI / 2;
        s += C(110 + rad * Math.cos(a), 110 + rad * Math.sin(a), 4, { fill: COLORS[0], color: COLORS[0] });
      }
    });
    return F.svg(220, 220, s, 'Modelo de Bohr');
  };

  // Tabla periódica: primeros 20 elementos y metales de uso común.
  F.tablaPeriodica = function () {
    const el = [
      [1, 'H', '1.008', 0, 0], [2, 'He', '4.00', 17, 0],
      [3, 'Li', '6.94', 0, 1], [4, 'Be', '9.01', 1, 1], [5, 'B', '10.8', 12, 1], [6, 'C', '12.0', 13, 1], [7, 'N', '14.0', 14, 1], [8, 'O', '16.0', 15, 1], [9, 'F', '19.0', 16, 1], [10, 'Ne', '20.2', 17, 1],
      [11, 'Na', '23.0', 0, 2], [12, 'Mg', '24.3', 1, 2], [13, 'Al', '27.0', 12, 2], [14, 'Si', '28.1', 13, 2], [15, 'P', '31.0', 14, 2], [16, 'S', '32.1', 15, 2], [17, 'Cl', '35.5', 16, 2], [18, 'Ar', '39.9', 17, 2],
      [19, 'K', '39.1', 0, 3], [20, 'Ca', '40.1', 1, 3], [26, 'Fe', '55.8', 7, 3], [29, 'Cu', '63.5', 10, 3], [30, 'Zn', '65.4', 11, 3], [35, 'Br', '79.9', 16, 3]
    ];
    let s = '';
    el.forEach(([z, sym, m, col, row]) => {
      const x = 4 + col * 31, y = 4 + row * 44;
      s += R(x, y, 29, 42, { rx: 3, fill: col < 2 ? COLORS[0] : col > 11 ? COLORS[1] : COLORS[2], fo: 0.14 }) +
        T(x + 14.5, y + 10, z, { size: 8 }) + T(x + 14.5, y + 25, sym, { bold: true, size: 13 }) + T(x + 14.5, y + 37, m, { size: 7.5 });
    });
    return F.svg(566, 182, s, 'Fragmento de la tabla periódica con masas atómicas');
  };

  // ---------- Razonamiento simbólico-abstracto ----------
  F.forma = function (kind, cx, cy, rad, rot, filled) {
    const o = { fill: filled ? 'currentColor' : 'none', fo: filled ? 0.85 : null };
    const pts = (arr) => P(arr.map(([x, y]) => {
      const a = (rot * Math.PI) / 180;
      return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)];
    }), o);
    const reg = (n) => pts(Array.from({ length: n }, (_, i) => [rad * Math.cos((i / n) * 2 * Math.PI - Math.PI / 2), rad * Math.sin((i / n) * 2 * Math.PI - Math.PI / 2)]));
    if (kind === 'circulo') return C(cx, cy, rad, o);
    if (kind === 'triangulo') return reg(3);
    if (kind === 'cuadrado') return reg(4);
    if (kind === 'pentagono') return reg(5);
    if (kind === 'hexagono') return reg(6);
    if (kind === 'flecha') return pts([[-rad * 0.25, rad], [-rad * 0.25, -rad * 0.1], [-rad * 0.65, -rad * 0.1], [0, -rad], [rad * 0.65, -rad * 0.1], [rad * 0.25, -rad * 0.1], [rad * 0.25, rad]]);
    if (kind === 'L') return pts([[-rad * 0.6, -rad], [0, -rad], [0, rad * 0.4], [rad * 0.8, rad * 0.4], [rad * 0.8, rad], [-rad * 0.6, rad]]);
    if (kind === 'bandera') return pts([[-rad * 0.5, rad], [-rad * 0.5, -rad], [rad * 0.8, -rad * 0.55], [-rad * 0.3, -rad * 0.1], [-rad * 0.3, rad]]);
    return '';
  };

  F.celdas = function (celdas, cols, size) {
    size = size || 70;
    const rows = Math.ceil(celdas.length / cols);
    let s = '';
    celdas.forEach((body, i) => {
      const x = (i % cols) * (size + 8) + 4, y = Math.floor(i / cols) * (size + 8) + 4;
      s += R(x, y, size, size, { rx: 8 });
      s += body == null ? T(x + size / 2, y + size / 2 + 9, '?', { size: 26, bold: true }) : '<g transform="translate(' + x + ' ' + y + ')">' + body + '</g>';
    });
    return F.svg(cols * (size + 8), rows * (size + 8), s, 'Secuencia de figuras');
  };

  F.celda = (body, size) => F.svg((size || 70) + 2, (size || 70) + 2, R(1, 1, size || 70, size || 70, { rx: 8 }) + body, 'Figura');

  // Línea de tiempo: eventos [{a: año, t: texto}]
  F.lineaTiempo = function (eventos) {
    const W = 640, n = eventos.length, gap = (W - 144) / Math.max(1, n - 1);
    let s = F.arrow(10, 60, W - 8, 60);
    eventos.forEach((e, i) => {
      const x = 72 + i * gap;
      s += C(x, 60, 5, { fill: COLORS[0], color: COLORS[0] }) + L(x, 60, x, i % 2 ? 80 : 40) + T(x, i % 2 ? 96 : 32, e.a, { bold: true, size: 12 }) +
        T(x, i % 2 ? 112 : 18, e.t, { size: 10.5 });
    });
    return F.svg(W, 120, s, 'Línea del tiempo');
  };
})();
