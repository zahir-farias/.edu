/* Generadores de física, química y biología. */
(function () {
  'use strict';
  const EA = window.EA;
  const F = EA.fig;
  const G = EA.gen;
  const { fmt, m, opts, optsS, frac } = EA.mathUtil;
  const u = (unit) => (v) => fmt(v) + ' ' + unit;
  const q = (text, o, e, fig) => ({ q: text, ok: o.ok, d: o.d, e, fig });

  // ---------------- FÍSICA ----------------
  G('fisica', 'velocidad', (r) => {
    const v = r.int(3, 30), t = r.int(4, 40);
    return q('Un ciclista recorre ' + v * t + ' m en ' + t + ' s con velocidad constante. ¿Cuál es su rapidez?',
      opts(r, v, [v * t * t, t / v, v * 3.6, v + 5], u('m/s'), 2), 'v = d/t = ' + v * t + '/' + t + ' = ' + v + ' m/s.');
  });

  G('fisica', 'aceleracion', (r) => {
    const a = r.pick([1.5, 2, 2.5, 3, 4, 5]), t = r.pick([4, 6, 8, 10]), v0 = r.int(0, 12), vf = v0 + a * t;
    return q('Un móvil pasa de ' + v0 + ' m/s a ' + fmt(vf) + ' m/s en ' + t + ' s. ¿Cuál es su aceleración media?',
      opts(r, a, [vf / t, (vf + v0) / t, a * t, a + 1], u('m/s²'), 0.5), 'a = (v_f − v_0)/t = ' + fmt(a) + ' m/s².');
  });

  G('fisica', 'grafica-vt', (r) => {
    const vmax = r.int(2, 6) * 5, t1 = r.int(2, 4), t2 = t1 + r.int(2, 4), t3 = t2 + r.int(2, 3);
    const tipo = r.int(0, 1);
    const fig = F.plano({ xmin: -1, xmax: t3 + 1, ymin: -3, ymax: vmax + 5, segs: [[0, 0, t1, vmax], [t1, vmax, t2, vmax], [t2, vmax, t3, 0]], pts: [{ x: t1, y: vmax, l: '(' + t1 + ', ' + vmax + ')' }, { x: t2, y: vmax, l: '(' + t2 + ', ' + vmax + ')' }], label: 'Gráfica velocidad contra tiempo' });
    const dist = (vmax * t1) / 2 + vmax * (t2 - t1) + (vmax * (t3 - t2)) / 2;
    if (tipo === 0) {
      return q('La gráfica muestra la velocidad (eje y, en m/s) de un móvil en el tiempo (eje x, en s). ¿Qué distancia total recorre de 0 a ' + t3 + ' s?',
        opts(r, dist, [vmax * t3, vmax * (t2 - t1), dist / 2, dist + vmax], u('m'), 5), 'La distancia es el área bajo la gráfica: ' + fmt(dist) + ' m.', fig);
    }
    return q('La gráfica muestra la velocidad (m/s) contra el tiempo (s). ¿Cuál es la aceleración entre 0 y ' + t1 + ' s?',
      opts(r, vmax / t1, [vmax * t1, vmax, t1 / vmax, vmax / t3], u('m/s²'), 1), 'La aceleración es la pendiente: ' + vmax + '/' + t1 + '.', fig);
  });

  G('fisica', 'caida', (r) => {
    const t = r.int(2, 7), g = 9.8;
    const pideH = r.next() < 0.5;
    const h = (g * t * t) / 2;
    return q('Se deja caer un objeto desde el reposo (g = 9.8 m/s², sin resistencia del aire). ' + (pideH ? '¿Qué distancia recorre en ' : '¿Qué velocidad alcanza a los ') + t + ' s?',
      opts(r, pideH ? h : g * t, pideH ? [g * t, g * t * t, (g * t) / 2, h + g] : [h, g * t * t, g / t, g * (t + 1)], u(pideH ? 'm' : 'm/s'), 4.9),
      pideH ? 'h = g·t²/2 = ' + fmt(h) + ' m.' : 'v = g·t = ' + fmt(g * t) + ' m/s.');
  });

  G('fisica', 'newton', (r) => {
    const mm = r.int(2, 40), a = r.int(2, 12);
    const tipo = r.int(0, 2);
    const text = ['¿Qué fuerza neta se requiere para que una masa de ' + mm + ' kg acelere a ' + a + ' m/s²?',
      'Una fuerza neta de ' + mm * a + ' N actúa sobre un cuerpo de ' + mm + ' kg. ¿Qué aceleración le produce?',
      'Una fuerza neta de ' + mm * a + ' N produce una aceleración de ' + a + ' m/s². ¿Cuál es la masa del cuerpo?'][tipo];
    const ok = [mm * a, a, mm][tipo], unit = ['N', 'm/s²', 'kg'][tipo];
    return q(text, opts(r, ok, [mm + a, mm / a, mm * a * 9.8, ok * 2], u(unit), 2), 'Segunda ley de Newton: F = m·a.');
  });

  G('fisica', 'peso', (r) => {
    const mm = r.int(5, 90), g = r.pick([[9.8, 'la Tierra'], [1.6, 'la Luna'], [3.7, 'Marte']]);
    return q('¿Cuál es el peso de un cuerpo de ' + mm + ' kg en ' + g[1] + ' (g = ' + g[0] + ' m/s²)?',
      opts(r, mm * g[0], [mm, mm / g[0], mm * 9.8 + 9.8, mm + g[0]], u('N'), 5), 'P = m·g = ' + fmt(mm * g[0]) + ' N.');
  });

  G('fisica', 'trabajo', (r) => {
    const f = r.int(10, 90), d = r.int(2, 30), t = r.int(2, 10);
    const potencia = r.next() < 0.4;
    const W = f * d;
    return q('Una fuerza de ' + f + ' N mueve una caja ' + d + ' m en su misma dirección' + (potencia ? ' durante ' + t + ' s. ¿Qué potencia desarrolla?' : '. ¿Qué trabajo realiza?'),
      opts(r, potencia ? W / t : W, potencia ? [W, W * t, f / t, W / t + 10] : [f + d, f / d, (f * d) / 2, W + f], u(potencia ? 'W' : 'J'), 5),
      potencia ? 'P = W/t = ' + W + '/' + t + '.' : 'W = F·d = ' + W + ' J.');
  });

  G('fisica', 'energia', (r) => {
    const mm = r.int(2, 20), v = r.int(2, 15), h = r.int(2, 25);
    const cinetica = r.next() < 0.5;
    const ok = cinetica ? (mm * v * v) / 2 : mm * 9.8 * h;
    return q(cinetica ? '¿Cuál es la energía cinética de un cuerpo de ' + mm + ' kg que se mueve a ' + v + ' m/s?' : '¿Cuál es la energía potencial gravitatoria de un cuerpo de ' + mm + ' kg situado a ' + h + ' m de altura? (g = 9.8 m/s²)',
      opts(r, ok, cinetica ? [mm * v, mm * v * v, (mm * v) / 2, ok + mm] : [mm * h, mm * 9.8, (mm * 9.8 * h) / 2, ok + 98], u('J'), 10),
      cinetica ? 'Ec = m·v²/2.' : 'Ep = m·g·h.');
  });

  G('fisica', 'ohm', (r) => {
    const R = r.int(2, 24), I = r.int(1, 6), V = R * I, t = r.int(0, 2);
    const text = ['Por una resistencia de ' + R + ' Ω circula una corriente de ' + I + ' A. ¿Cuál es el voltaje aplicado?', 'A una resistencia de ' + R + ' Ω se le aplican ' + V + ' V. ¿Qué corriente circula?', 'Un voltaje de ' + V + ' V produce una corriente de ' + I + ' A. ¿Cuál es la resistencia?'][t];
    const ok = [V, I, R][t];
    return q(text, opts(r, ok, [R + I, R / I, V * R, ok + 2], u(['V', 'A', 'Ω'][t]), 1), 'Ley de Ohm: V = I·R.');
  });

  G('fisica', 'circuito-serie', (r) => {
    const res = [r.int(2, 12), r.int(2, 12), r.int(2, 12)];
    const Req = res[0] + res[1] + res[2], I = r.int(1, 4), V = Req * I;
    const pideI = r.next() < 0.5;
    return q('En el circuito de la figura, ¿cuál es ' + (pideI ? 'la corriente total' : 'la resistencia equivalente') + '?',
      opts(r, pideI ? I : Req, pideI ? [V / res[0], V / res[1], Req, I + 1] : [res[0] * res[1], Math.max.apply(null, res), Req / 3, Req + 2], u(pideI ? 'A' : 'Ω'), 1),
      'En serie se suman: R = ' + res.join(' + ') + ' = ' + Req + ' Ω' + (pideI ? '; I = ' + V + '/' + Req + ' = ' + I + ' A.' : '.'),
      F.circuito('serie', res.map((x) => x + ' Ω'), V + ' V'));
  });

  G('fisica', 'circuito-paralelo', (r) => {
    const [a, b] = r.pick([[6, 3], [12, 4], [12, 6], [20, 5], [30, 15], [10, 10], [24, 8], [18, 9]]);
    const Req = (a * b) / (a + b), V = a * b / (Math.max(1, 1));
    return q('¿Cuál es la resistencia equivalente del circuito en paralelo de la figura?',
      opts(r, Req, [a + b, Math.abs(a - b) || 1, (a + b) / 2, Req + 1], u('Ω'), 1),
      '1/R = 1/' + a + ' + 1/' + b + ' → R = ' + fmt(Req) + ' Ω.',
      F.circuito('paralelo', [a + ' Ω', b + ' Ω'], V + ' V'));
  });

  G('fisica', 'densidad', (r) => {
    const d = r.pick([0.8, 1.2, 2.5, 2.7, 7.8, 8.9]), v = r.int(2, 30) * 10;
    const mm = d * v;
    return q('Un objeto tiene una masa de ' + fmt(mm) + ' g y un volumen de ' + v + ' cm³. ¿Cuál es su densidad?',
      opts(r, d, [v / mm, mm * v, d * 10, d + 1], u('g/cm³'), 0.5), 'ρ = m/V.');
  });

  G('fisica', 'presion', (r) => {
    const f = r.int(2, 30) * 20, a = r.pick([0.5, 2, 4, 5, 8]);
    return q('Una fuerza de ' + f + ' N se aplica de forma perpendicular sobre una superficie de ' + fmt(a) + ' m². ¿Qué presión ejerce?',
      opts(r, f / a, [f * a, a / f, f - a, f / a + 10], u('Pa'), 10), 'P = F/A.');
  });

  G('fisica', 'prensa', (r) => {
    const a1 = r.pick([10, 20, 25, 30]), k = r.int(3, 8), f1 = r.int(2, 20) * 5;
    return q('En la prensa hidráulica de la figura el émbolo menor tiene ' + a1 + ' cm² de área y el mayor ' + a1 * k + ' cm². Si se aplican ' + f1 + ' N en el menor, ¿qué fuerza se obtiene en el mayor?',
      opts(r, f1 * k, [f1 / k, f1, f1 + a1 * k, f1 * a1], u('N'), f1), 'Principio de Pascal: F₂ = F₁·A₂/A₁ = ' + f1 * k + ' N.',
      F.prensa('A₁ = ' + a1 + ' cm²', 'A₂ = ' + a1 * k + ' cm²', f1 + ' N'));
  });

  G('fisica', 'palanca', (r) => {
    const d1 = r.int(2, 4), k = r.int(2, 4), d2 = d1 * k, f1 = r.int(2, 12) * k * 5;
    return q('La barra de la figura está en equilibrio. A la izquierda, a ' + d1 + ' m del apoyo, actúa una fuerza de ' + f1 + ' N. ¿Qué fuerza F se necesita a ' + d2 + ' m del otro lado?',
      opts(r, f1 / k, [f1 * k, f1, f1 - d2, f1 / k + 5], u('N'), 5), 'F₁·d₁ = F·d₂ → F = ' + f1 + '·' + d1 + '/' + d2 + '.',
      F.palanca(f1 + ' N', d1 + ' m', d2 + ' m'));
  });

  G('fisica', 'onda', (r) => {
    const f = r.int(2, 50), l = r.pick([0.5, 2, 3, 4, 5]);
    const pide = r.int(0, 1);
    const v = f * l;
    return q(pide ? 'La onda de la figura tiene longitud de onda de ' + fmt(l) + ' m y viaja a ' + fmt(v) + ' m/s. ¿Cuál es su frecuencia?' : 'La onda de la figura tiene longitud de onda de ' + fmt(l) + ' m y frecuencia de ' + f + ' Hz. ¿Con qué rapidez se propaga?',
      opts(r, pide ? f : v, pide ? [v * l, l / v, v + l, f + 2] : [f / l, l / f, f + l, v + f], u(pide ? 'Hz' : 'm/s'), 2), 'v = λ·f.',
      F.onda('λ = ' + fmt(l) + ' m', 'A'));
  });

  G('fisica', 'temperatura', (r) => {
    const c = r.int(-4, 20) * 5, t = r.int(0, 1);
    return q(t ? '¿A cuántos kelvin equivalen ' + c + ' °C?' : '¿A cuántos grados Fahrenheit equivalen ' + c + ' °C?',
      opts(r, t ? c + 273.15 : (c * 9) / 5 + 32, t ? [c - 273.15, c + 32, (c * 9) / 5 + 273, c] : [(c * 9) / 5, (c - 32) * 5 / 9, c + 273.15, c + 32], u(t ? 'K' : '°F'), 9),
      t ? 'K = °C + 273.15.' : '°F = °C × 9/5 + 32.');
  });

  G('fisica', 'espejos', (r) => {
    const ang = r.pick([30, 45, 60, 72, 90, 120]);
    const n = 360 / ang - 1;
    return q('¿Cuántas imágenes se forman de un objeto colocado entre dos espejos planos que forman un ángulo de ' + ang + '°?',
      opts(r, n, [n + 1, n - 1, n + 2, 180 / ang], fmt, 1), 'Número de imágenes = 360°/θ − 1.', F.espejos(ang));
  });

  G('fisica', 'impulso', (r) => {
    const mm = r.int(2, 30), v = r.int(2, 25);
    return q('¿Cuál es la cantidad de movimiento (ímpetu) de un cuerpo de ' + mm + ' kg que se mueve a ' + v + ' m/s?',
      opts(r, mm * v, [(mm * v * v) / 2, v / mm, mm + v, mm * v * 9.8], u('kg·m/s'), 5), 'p = m·v.');
  });

  G('fisica', 'calor', (r) => {
    const mm = r.int(1, 10) * 100, dT = r.int(2, 12) * 5;
    return q('¿Cuánto calor se necesita para elevar en ' + dT + ' °C la temperatura de ' + mm + ' g de agua? (c = 1 cal/g·°C)',
      opts(r, mm * dT, [mm + dT, mm / dT, (mm * dT) / 2, mm * dT * 4.18], u('cal'), 500), 'Q = m·c·ΔT.');
  });

  // ---------------- QUÍMICA ----------------
  const masa = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56 };
  const compuestos = [
    ['H<sub>2</sub>O', { H: 2, O: 1 }], ['CO<sub>2</sub>', { C: 1, O: 2 }], ['NaCl', { Na: 1, Cl: 1 }], ['H<sub>2</sub>SO<sub>4</sub>', { H: 2, S: 1, O: 4 }],
    ['CaCO<sub>3</sub>', { Ca: 1, C: 1, O: 3 }], ['C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>', { C: 6, H: 12, O: 6 }], ['NH<sub>3</sub>', { N: 1, H: 3 }], ['CH<sub>4</sub>', { C: 1, H: 4 }],
    ['NaOH', { Na: 1, O: 1, H: 1 }], ['HNO<sub>3</sub>', { H: 1, N: 1, O: 3 }], ['MgO', { Mg: 1, O: 1 }], ['KNO<sub>3</sub>', { K: 1, N: 1, O: 3 }], ['Fe<sub>2</sub>O<sub>3</sub>', { Fe: 2, O: 3 }], ['C<sub>2</sub>H<sub>5</sub>OH', { C: 2, H: 6, O: 1 }]
  ];
  const molar = (c) => Object.entries(c).reduce((s, [e, n]) => s + masa[e] * n, 0);
  const lista = (c) => Object.keys(c).map((e) => e + ' = ' + masa[e]).join(', ');

  G('quimica', 'masa-molar', (r) => {
    const [f, c] = r.pick(compuestos);
    const mm = molar(c);
    return q('¿Cuál es la masa molar del compuesto ' + f + '? (' + lista(c) + ' g/mol)',
      opts(r, mm, [Object.keys(c).reduce((s, e) => s + masa[e], 0), mm + 16, mm - 2, mm * 2], u('g/mol'), 4),
      'Se suma la masa de cada átomo multiplicada por su subíndice: ' + fmt(mm) + ' g/mol.');
  });

  G('quimica', 'moles', (r) => {
    const [f, c] = r.pick(compuestos);
    const mm = molar(c), n = r.pick([0.25, 0.5, 1.5, 2, 3, 4, 5]);
    return q('¿Cuántos moles hay en ' + fmt(mm * n) + ' g de ' + f + '? (masa molar = ' + fmt(mm) + ' g/mol)',
      opts(r, n, [mm / n, n * 2, n + 1, n / 2], u('mol'), 0.5), 'n = masa / masa molar.');
  });

  G('quimica', 'atomo', (r) => {
    const el = r.pick([['Na', 11, 23], ['Cl', 17, 35], ['K', 19, 39], ['Ca', 20, 40], ['Al', 13, 27], ['P', 15, 31], ['Fe', 26, 56], ['F', 9, 19], ['Mg', 12, 24], ['Ar', 18, 40], ['Cu', 29, 63]]);
    const t = r.int(0, 2);
    const nombre = ['neutrones', 'protones', 'electrones'][t];
    const ok = [el[2] - el[1], el[1], el[1]][t];
    return q('Un átomo neutro de ' + el[0] + ' tiene número atómico ' + el[1] + ' y número de masa ' + el[2] + '. ¿Cuántos ' + nombre + ' tiene?',
      opts(r, ok, [el[1], el[2], el[2] - el[1], el[1] + el[2], el[1] - 1], fmt, 2), 'Protones = electrones = Z; neutrones = A − Z.');
  });

  G('quimica', 'bohr', (r) => {
    const el = r.pick([['Li', 3, [2, 1]], ['C', 6, [2, 4]], ['N', 7, [2, 5]], ['O', 8, [2, 6]], ['F', 9, [2, 7]], ['Ne', 10, [2, 8]], ['Na', 11, [2, 8, 1]], ['Mg', 12, [2, 8, 2]], ['Al', 13, [2, 8, 3]], ['Si', 14, [2, 8, 4]], ['P', 15, [2, 8, 5]], ['S', 16, [2, 8, 6]], ['Cl', 17, [2, 8, 7]]]);
    const last = el[2][el[2].length - 1];
    return q('El diagrama representa un átomo neutro. ¿Cuántos electrones de valencia tiene?',
      opts(r, last, [el[1], el[2].length, 8 - last, last + 2], fmt, 1),
      'Los electrones de valencia son los del nivel más externo: ' + last + '.', F.atomo(el[2], el[0]));
  });

  G('quimica', 'ph', (r) => {
    const e = r.int(1, 13);
    const tipo = e < 7 ? 'ácida' : e > 7 ? 'básica' : 'neutra';
    const pideTipo = r.next() < 0.3;
    if (pideTipo) {
      return q('Una disolución a 25 °C tiene pH = ' + e + '. ¿Cómo se clasifica?',
        optsS(r, tipo, ['ácida', 'básica', 'neutra', 'anfótera', 'saturada']), 'pH menor que 7 es ácido, igual a 7 neutro y mayor que 7 básico.');
    }
    return q('¿Cuál es el pH de una disolución cuya concentración de iones H⁺ es 1 × 10<sup>−' + e + '</sup> mol/L?',
      opts(r, e, [14 - e, -e, e + 1, e - 1], fmt, 2), 'pH = −log[H⁺] = ' + e + '.');
  });

  G('quimica', 'molaridad', (r) => {
    const n = r.pick([0.5, 1, 1.5, 2, 3, 4]), v = r.pick([0.25, 0.5, 2, 4, 5]);
    return q('¿Cuál es la molaridad de una disolución que contiene ' + fmt(n) + ' mol de soluto en ' + fmt(v) + ' L de disolución?',
      opts(r, n / v, [n * v, v / n, n + v, n / v + 1], u('mol/L'), 0.5), 'M = moles de soluto / litros de disolución.');
  });

  G('quimica', 'balanceo', (r) => {
    const reacciones = [
      ['__ H<sub>2</sub> + __ O<sub>2</sub> → __ H<sub>2</sub>O', '2, 1, 2', ['1, 1, 1', '2, 2, 1', '1, 2, 2', '4, 1, 2']],
      ['__ N<sub>2</sub> + __ H<sub>2</sub> → __ NH<sub>3</sub>', '1, 3, 2', ['1, 1, 2', '2, 3, 2', '1, 2, 3', '3, 1, 2']],
      ['__ CH<sub>4</sub> + __ O<sub>2</sub> → __ CO<sub>2</sub> + __ H<sub>2</sub>O', '1, 2, 1, 2', ['1, 1, 1, 2', '2, 1, 2, 1', '1, 3, 1, 2', '1, 2, 2, 1']],
      ['__ Fe + __ O<sub>2</sub> → __ Fe<sub>2</sub>O<sub>3</sub>', '4, 3, 2', ['2, 3, 1', '4, 2, 2', '2, 3, 2', '3, 4, 2']],
      ['__ Na + __ Cl<sub>2</sub> → __ NaCl', '2, 1, 2', ['1, 1, 1', '2, 2, 2', '1, 2, 2', '2, 1, 1']],
      ['__ KClO<sub>3</sub> → __ KCl + __ O<sub>2</sub>', '2, 2, 3', ['1, 1, 3', '2, 1, 3', '3, 3, 2', '2, 2, 1']],
      ['__ C<sub>3</sub>H<sub>8</sub> + __ O<sub>2</sub> → __ CO<sub>2</sub> + __ H<sub>2</sub>O', '1, 5, 3, 4', ['1, 3, 3, 4', '1, 4, 3, 2', '2, 5, 3, 4', '1, 5, 4, 3']],
      ['__ Al + __ HCl → __ AlCl<sub>3</sub> + __ H<sub>2</sub>', '2, 6, 2, 3', ['1, 3, 1, 1', '2, 3, 2, 3', '1, 6, 1, 3', '2, 6, 2, 6']]
    ];
    const [eq, ok, d] = r.pick(reacciones);
    return q('¿Qué coeficientes balancean la ecuación ' + eq + '?', optsS(r, ok, d), 'Debe haber el mismo número de átomos de cada elemento en ambos lados.');
  });

  G('quimica', 'tabla', (r) => {
    const els = [['sodio', 'Na', 'metal alcalino', 1, 3], ['potasio', 'K', 'metal alcalino', 1, 4], ['magnesio', 'Mg', 'metal alcalinotérreo', 2, 3], ['calcio', 'Ca', 'metal alcalinotérreo', 2, 4], ['flúor', 'F', 'halógeno', 17, 2], ['cloro', 'Cl', 'halógeno', 17, 3], ['neón', 'Ne', 'gas noble', 18, 2], ['argón', 'Ar', 'gas noble', 18, 3], ['carbono', 'C', 'no metal', 14, 2], ['oxígeno', 'O', 'no metal', 16, 2], ['aluminio', 'Al', 'metal del grupo 13', 13, 3], ['fósforo', 'P', 'no metal', 15, 3]];
    const e = r.pick(els), t = r.int(0, 2);
    if (t === 0) {
      return q('Observa la tabla periódica. ¿En qué grupo y periodo se encuentra el ' + e[0] + ' (' + e[1] + ')?',
        optsS(r, 'Grupo ' + e[3] + ', periodo ' + e[4], ['Grupo ' + e[4] + ', periodo ' + e[3], 'Grupo ' + e[3] + ', periodo ' + (e[4] + 1), 'Grupo ' + (e[3] === 1 ? 2 : e[3] - 1) + ', periodo ' + e[4], 'Grupo ' + (e[3] === 18 ? 17 : e[3] + 1) + ', periodo ' + (e[4] + 1), 'Grupo ' + e[3] + ', periodo ' + (e[4] + 2), 'Grupo ' + (e[3] === 18 ? 16 : e[3] + 2) + ', periodo ' + e[4]]),
        'Los grupos son las columnas y los periodos las filas.', F.tablaPeriodica());
    }
    const fam = ['metal alcalino', 'metal alcalinotérreo', 'halógeno', 'gas noble'];
    const e2 = r.pick(els.filter((x) => fam.includes(x[2])));
    return q('Observa la tabla periódica. ¿A qué familia pertenece el ' + e2[0] + ' (' + e2[1] + ')?',
      optsS(r, e2[2], fam.concat(['metal de transición', 'lantánido'])), 'Se identifica por el grupo al que pertenece: grupo ' + e2[3] + '.', F.tablaPeriodica());
  });

  G('quimica', 'porcentaje-masa', (r) => {
    const soluto = r.int(5, 40), total = r.pick([100, 200, 250, 400, 500]);
    return q('Se disuelven ' + soluto + ' g de sal en agua hasta obtener ' + total + ' g de disolución. ¿Cuál es el porcentaje en masa del soluto?',
      opts(r, (soluto / total) * 100, [(soluto / (total - soluto)) * 100, soluto, total / soluto, (soluto / total) * 10], u('%'), 2),
      '% m/m = (masa de soluto / masa de disolución) × 100.');
  });

  // ---------------- GENÉTICA (biología) ----------------
  G('biologia', 'punnett', (r) => {
    const [p1, p2, dom, rec, hetero, homoRec] = r.pick([['Aa', 'Aa', 75, 25, 50, 25], ['Aa', 'aa', 50, 50, 50, 50], ['AA', 'aa', 100, 0, 100, 0], ['AA', 'Aa', 100, 0, 50, 0]]);
    const t = r.int(0, 2);
    const text = ['fenotipo dominante', 'genotipo heterocigoto (Aa)', 'fenotipo recesivo'][t];
    const ok = [dom, hetero, rec][t];
    return q('El alelo A es dominante sobre a. En la cruza ' + p1 + ' × ' + p2 + ' del cuadro de Punnett, ¿qué porcentaje de la descendencia se espera con ' + text + '?',
      optsS(r, ok + ' %', ['0 %', '25 %', '50 %', '75 %', '100 %']), 'Se completan las cuatro casillas combinando un alelo de cada progenitor.', F.punnett(p1, p2));
  });

  G('biologia', 'organelos', (r) => {
    const partes = [[1, 'Núcleo', 'guardar el material genético'], [2, 'Mitocondria', 'producir ATP mediante la respiración celular'], [3, 'Retículo endoplásmico rugoso', 'sintetizar proteínas en sus ribosomas'], [4, 'Aparato de Golgi', 'modificar, empacar y distribuir proteínas'], [5, 'Membrana celular', 'regular el paso de sustancias'], [6, 'Lisosoma', 'digerir desechos con enzimas']];
    const p = r.pick(partes), funcion = r.next() < 0.5;
    if (funcion) {
      return q('En la célula de la figura, ¿cuál es la función principal de la estructura resaltada con el número ' + p[0] + '?',
        optsS(r, p[2], partes.map((x) => x[2]).concat(['realizar la fotosíntesis'])), 'El número ' + p[0] + ' señala: ' + p[1].toLowerCase() + '.', F.celula(p[0]));
    }
    return q('En la célula de la figura, ¿qué estructura está señalada con el número ' + p[0] + '?',
      optsS(r, p[1], partes.map((x) => x[1]).concat(['Cloroplasto', 'Pared celular'])), p[1] + ': su función es ' + p[2] + '.', F.celula(p[0]));
  });

  G('biologia', 'adn-complementaria', (r) => {
    const bases = ['A', 'T', 'G', 'C'];
    const s = Array.from({ length: 6 }, () => r.pick(bases));
    const comp = { A: 'T', T: 'A', G: 'C', C: 'G' }, rna = { A: 'U', T: 'A', G: 'C', C: 'G' };
    const esRNA = r.next() < 0.5;
    const map = esRNA ? rna : comp;
    const ok = s.map((b) => map[b]).join('');
    const other = s.map((b) => (esRNA ? comp : rna)[b]).join('');
    return q('Si un molde de ADN tiene la secuencia ' + s.join('') + ', ¿cuál es la secuencia ' + (esRNA ? 'de ARN mensajero transcrito' : 'de la cadena complementaria de ADN') + '?',
      optsS(r, ok, [other, s.join(''), ok.split('').reverse().join(''), s.map((b) => ({ A: 'G', G: 'A', T: 'C', C: 'T' }[b])).join(''), ok.slice(0, 5) + (ok[5] === 'A' ? 'G' : 'A')], [ok.slice(1) + ok[0]]),
      esRNA ? 'En el ARN la adenina se aparea con uracilo: A→U, T→A, G→C, C→G.' : 'A se aparea con T y G con C.');
  });

  G('biologia', 'piramide', (r) => {
    const cadenas = [['Pasto', 'Saltamontes', 'Rana', 'Serpiente'], ['Fitoplancton', 'Zooplancton', 'Sardina', 'Atún'], ['Maíz', 'Ratón', 'Serpiente', 'Águila'], ['Alfalfa', 'Conejo', 'Zorro', 'Puma']];
    const c = r.pick(cadenas), i = r.int(0, 3);
    const rol = ['productor', 'consumidor primario', 'consumidor secundario', 'consumidor terciario'];
    return q('En la pirámide trófica de la figura, ¿qué papel desempeña el organismo «' + c[i] + '»?',
      optsS(r, rol[i], rol.concat(['descomponedor'])), 'Cada escalón se alimenta del inferior.', F.piramide(c));
  });
})();
