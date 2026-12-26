/* Razonamiento simbólico y abstracto con figuras. */
(function () {
  'use strict';
  const EA = window.EA;
  const F = EA.fig;
  const G = EA.gen;
  const KINDS = ['flecha', 'L', 'bandera', 'triangulo'];
  const POL = ['triangulo', 'cuadrado', 'pentagono', 'hexagono'];

  const one = (kind, rot, filled) => F.celda(F.forma(kind, 36, 36, 24, rot, filled), 70);
  const inner = (kind, rot, filled) => F.forma(kind, 35, 35, 24, rot, filled);

  function distinct(ok, cands) {
    const d = [];
    cands.forEach((c) => { if (c !== ok && !d.includes(c)) d.push(c); });
    return d.slice(0, 4);
  }

  G('abstracto', 'rotacion', (r) => {
    const kind = r.pick(['flecha', 'L', 'bandera']), step = r.pick([45, 90, -90, -45, 135]), start = r.int(0, 7) * 45, fill = r.next() < 0.5;
    const seq = [0, 1, 2].map((i) => inner(kind, start + i * step, fill)).concat([null]);
    const okRot = start + 3 * step;
    const ok = one(kind, okRot, fill);
    return {
      q: '¿Qué figura continúa la secuencia?', fig: F.celdas(seq, 4),
      ok, d: distinct(ok, [one(kind, okRot + 90, fill), one(kind, okRot + 180, fill), one(kind, okRot - step, fill), one(kind, okRot, !fill), one(kind, okRot + 45, fill)]),
      e: 'La figura gira ' + Math.abs(step) + '° en sentido ' + (step > 0 ? 'horario' : 'antihorario') + ' en cada paso.'
    };
  });

  G('abstracto', 'matriz', (r) => {
    const formas = r.sample(['circulo', 'triangulo', 'cuadrado', 'pentagono', 'hexagono'], 3);
    const fills = r.shuffle([0, 1, 2]);
    const draw = (kind, shade) => F.forma(kind, 35, 35, 22, 0, shade === 1) + (shade === 2 ? F.circle(35, 35, 6, { fill: 'currentColor' }) : '');
    const cells = [];
    for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) cells.push(draw(formas[(row + col) % 3], fills[(row * 2 + col) % 3]));
    const answerKind = formas[(2 + 2) % 3], answerShade = fills[(4 + 2) % 3];
    cells[8] = null;
    const cell = (k, s) => F.celda(draw(k, s), 70);
    const ok = cell(answerKind, answerShade);
    const cands = [];
    formas.forEach((k) => [0, 1, 2].forEach((s) => cands.push(cell(k, s))));
    return {
      q: 'Cada fila y columna siguen la misma regla. ¿Qué figura completa la matriz?', fig: F.celdas(cells, 3),
      ok, d: distinct(ok, r.shuffle(cands)),
      e: 'En cada fila y columna aparece una vez cada forma y cada tipo de relleno.'
    };
  });

  G('abstracto', 'conteo', (r) => {
    const kind = r.pick(POL), start = r.int(1, 3), inc = r.int(1, 2);
    const dots = (n) => {
      let s = F.forma(kind, 35, 35, 30, 0, false);
      const cols = 3;
      for (let i = 0; i < n; i++) s += F.circle(27 + (i % cols) * 8, 28 + Math.floor(i / cols) * 8, 3, { fill: 'currentColor' });
      return s;
    };
    const seq = [0, 1, 2].map((i) => dots(start + i * inc)).concat([null]);
    const n = start + 3 * inc;
    const cell = (k) => F.celda(dots(k), 70);
    const ok = cell(n);
    return {
      q: '¿Qué figura sigue en la serie?', fig: F.celdas(seq, 4), ok,
      d: distinct(ok, [cell(n - 1), cell(n + 1), cell(n + 2), cell(Math.max(1, n - 2)), cell(n + 3)]),
      e: 'El número de puntos aumenta de ' + inc + ' en ' + inc + '.'
    };
  });

  G('abstracto', 'lados', (r) => {
    const fillStart = r.next() < 0.5;
    const seq = POL.slice(0, 3).map((k, i) => F.forma(k, 35, 35, 24, 0, i % 2 ? !fillStart : fillStart)).concat([null]);
    const cell = (k, f) => F.celda(F.forma(k, 35, 35, 24, 0, f), 70);
    const ok = cell('hexagono', !fillStart);
    return {
      q: '¿Cuál es la figura que sigue?', fig: F.celdas(seq, 4), ok,
      d: distinct(ok, [cell('hexagono', fillStart), cell('pentagono', !fillStart), cell('circulo', !fillStart), cell('cuadrado', fillStart), cell('triangulo', !fillStart)]),
      e: 'Aumenta un lado en cada paso y el relleno se alterna.'
    };
  });

  G('abstracto', 'intruso', (r) => {
    const kind = r.pick(['L', 'bandera']);
    const rots = r.sample([0, 45, 90, 135, 180, 225, 270, 315], 5);
    const mirror = (rot) => '<g transform="translate(70 0) scale(-1 1)">' + inner(kind, rot, true) + '</g>';
    const ok = F.celda(mirror(rots[4]), 70);
    return {
      q: 'Cuatro figuras son la misma pieza girada. ¿Cuál es la diferente (una imagen reflejada)?', ok,
      d: rots.slice(0, 4).map((x) => one(kind, x, true)),
      e: 'La figura reflejada no puede obtenerse solo girando la pieza.'
    };
  });

  G('abstracto', 'analogia', (r) => {
    const [a, b] = r.sample(['circulo', 'triangulo', 'cuadrado', 'pentagono', 'hexagono'], 2);
    const pair = (x, f, small) => F.forma(x, 35, 35, small ? 14 : 28, 0, f);
    const seq = [pair(a, false, false), pair(a, true, true), pair(b, false, false), null];
    const cell = (x, f, small) => F.celda(pair(x, f, small), 70);
    const ok = cell(b, true, true);
    return {
      q: 'La primera figura es a la segunda como la tercera es a…', fig: F.celdas(seq, 4), ok,
      d: distinct(ok, [cell(b, false, true), cell(b, true, false), cell(a, true, true), cell(b, false, false), cell(a, false, true)]),
      e: 'La figura se reduce y se rellena.'
    };
  });
})();
