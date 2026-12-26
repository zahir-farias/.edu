/* Generadores de reactivos de matemáticas: cada llamada produce datos nuevos y la respuesta se calcula. */
(function () {
  'use strict';
  const EA = window.EA;
  const F = EA.fig;
  const G = EA.gen;

  const fmt = (n) => {
    const v = Math.round(n * 1000) / 1000;
    return Object.is(v, -0) ? '0' : v.toLocaleString('es-MX', { maximumFractionDigits: 3 });
  };
  const money = (n) => '$' + n.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sgn = (n) => (n < 0 ? '− ' + fmt(-n) : '+ ' + fmt(n));
  const m = (n) => (n < 0 ? '−' + fmt(-n) : fmt(n));
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const frac = (a, b) => {
    const g = gcd(a, b) || 1;
    let n = a / g, d = b / g;
    if (d < 0) { n = -n; d = -d; }
    return d === 1 ? m(n) : m(n) + '/' + d;
  };

  // Completa distractores numéricos distintos entre sí y de la respuesta.
  function opts(r, ok, cands, format, step) {
    format = format || m;
    const okS = format(ok);
    const out = [];
    const add = (v) => {
      if (!isFinite(v)) return;
      const s = format(v);
      if (s !== okS && !out.includes(s)) out.push(s);
    };
    r.shuffle(cands).forEach(add);
    const st = step || Math.max(1, Math.round(Math.abs(ok) * 0.1));
    for (let k = 1; out.length < 4 && k < 40; k++) add(ok + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * st);
    return { ok: okS, d: out.slice(0, 4) };
  }
  function optsS(r, ok, cands, fallback) {
    const out = [];
    r.shuffle(cands).concat(fallback || []).forEach((s) => { if (s !== ok && !out.includes(s)) out.push(s); });
    return { ok, d: out.slice(0, 4) };
  }
  EA.mathUtil = { fmt, money, m, sgn, frac, gcd, opts, optsS };

  const q = (text, o, e, fig) => ({ q: text, ok: o.ok, d: o.d, e, fig });

  // ---------------- ARITMÉTICA ----------------
  G('aritmetica', 'descuento', (r) => {
    const precio = r.int(8, 60) * 25, desc = r.pick([10, 15, 20, 25, 30, 35, 40]);
    const ok = precio * (1 - desc / 100);
    return q('Una mochila cuesta ' + money(precio) + ' y tiene ' + desc + '% de descuento. ¿Cuánto se paga por ella?',
      opts(r, ok, [precio - desc, precio * (desc / 100), precio * (1 + desc / 100), ok + 25], money, 25),
      'Se paga el ' + (100 - desc) + '% del precio: ' + money(precio) + ' × ' + fmt(1 - desc / 100) + ' = ' + money(ok) + '.');
  });

  G('aritmetica', 'porcentaje-parte', (r) => {
    const total = r.int(4, 40) * 25, pct = r.pick([12, 16, 24, 36, 44, 48, 52, 64, 72, 84]);
    const parte = (total * pct) / 100;
    return q('En un grupo de ' + total + ' aspirantes, ' + fmt(parte) + ' estudian por la tarde. ¿Qué porcentaje del grupo representan?',
      opts(r, pct, [100 - pct, pct / 2, pct + 10, pct - 6], (v) => fmt(v) + ' %', 4),
      fmt(parte) + ' ÷ ' + total + ' × 100 = ' + pct + ' %.');
  });

  G('aritmetica', 'regla-directa', (r) => {
    const a = r.int(3, 9), unit = r.int(4, 30), b = r.int(10, 24);
    return q('Si ' + a + ' cuadernos iguales cuestan ' + money(a * unit) + ', ¿cuánto cuestan ' + b + ' cuadernos?',
      opts(r, b * unit, [b * unit + unit, (a * unit) + b, b * (unit + 2), (b - a) * unit], money, unit),
      'Cada cuaderno cuesta ' + money(unit) + ', así que ' + b + ' cuestan ' + money(b * unit) + '.');
  });

  G('aritmetica', 'regla-inversa', (r) => {
    const pares = [[4, 15, 6], [6, 12, 8], [8, 9, 12], [5, 18, 9], [10, 12, 15], [12, 10, 8], [9, 16, 12], [15, 8, 10]];
    const [o1, d1, o2] = r.pick(pares);
    const ok = (o1 * d1) / o2;
    return q(o1 + ' obreros terminan una obra en ' + d1 + ' días. Al mismo ritmo, ¿en cuántos días la terminarán ' + o2 + ' obreros?',
      opts(r, ok, [(d1 * o2) / o1, d1 - (o2 - o1), d1 + (o2 - o1), ok + 2], (v) => fmt(v) + ' días', 1),
      'La relación es inversa: ' + o1 + ' × ' + d1 + ' = ' + o2 + ' × x, por lo que x = ' + fmt(ok) + ' días.');
  });

  G('aritmetica', 'fracciones', (r) => {
    const b = r.pick([3, 4, 5, 6, 8]), d = r.pick([3, 4, 5, 6, 10, 12].filter((x) => x !== b));
    const a = r.int(1, b - 1), c = r.int(1, d - 1);
    const num = a * d + c * b, den = b * d;
    return q('¿Cuál es el resultado de ' + a + '/' + b + ' + ' + c + '/' + d + '?',
      optsS(r, frac(num, den), [frac(a + c, b + d), frac(a * c, b * d), frac(num + 1, den), frac(Math.abs(a * d - c * b) || 1, den)], [frac(num + 2, den), frac(num, den + 1), frac(num, den + 2), frac(num + 3, den)]),
      'Se usa un común denominador: (' + a + '·' + d + ' + ' + c + '·' + b + ') / ' + den + ' = ' + frac(num, den) + '.');
  });

  G('aritmetica', 'jerarquia', (r) => {
    const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9), d = r.int(2, 5), e = r.int(1, 9);
    const ok = a + b * c - d * d + e;
    return q('Resuelve: ' + a + ' + ' + b + ' × ' + c + ' − ' + d + '² + ' + e,
      opts(r, ok, [(a + b) * c - d * d + e, a + b * c - d * 2 + e, a + b * (c - d * d) + e, ok + d], m, 2),
      'Primero potencias, después multiplicaciones y al final sumas y restas: ' + a + ' + ' + b * c + ' − ' + d * d + ' + ' + e + ' = ' + m(ok) + '.');
  });

  G('aritmetica', 'mcm', (r) => {
    const [a, b, c] = r.pick([[4, 6, 10], [6, 8, 12], [8, 12, 18], [10, 15, 20], [9, 12, 15], [12, 15, 18], [6, 10, 14]]);
    const lcm = (x, y) => (x * y) / gcd(x, y);
    const ok = lcm(lcm(a, b), c);
    return q('Tres autobuses salen juntos de la terminal. Uno vuelve a salir cada ' + a + ' minutos, otro cada ' + b + ' y el tercero cada ' + c + '. ¿En cuántos minutos volverán a salir juntos?',
      opts(r, ok, [a + b + c, ok / 2, ok * 2, lcm(a, b)], (v) => fmt(v) + ' minutos', gcd(a, b) * 6),
      'Se busca el mínimo común múltiplo de ' + a + ', ' + b + ' y ' + c + ', que es ' + ok + '.');
  });

  G('aritmetica', 'reparto', (r) => {
    const [a, b, c] = r.pick([[2, 3, 5], [1, 4, 5], [3, 4, 5], [2, 5, 7], [1, 2, 3]]);
    const k = r.int(20, 90) * 10, total = (a + b + c) * k;
    return q('Se reparten ' + money(total) + ' entre tres personas en razón ' + a + ' : ' + b + ' : ' + c + '. ¿Cuánto recibe la persona a la que le toca la mayor parte?',
      opts(r, c * k, [a * k, b * k, total / 3, total / c], money, k),
      'Hay ' + (a + b + c) + ' partes de ' + money(k) + ' cada una; la mayor recibe ' + c + ' partes: ' + money(c * k) + '.');
  });

  // ---------------- ÁLGEBRA ----------------
  G('algebra', 'lineal', (r) => {
    const x = r.int(-9, 12), a = r.int(3, 9), c = r.int(1, a - 1), b = r.int(-15, 15), d = (a - c) * x + b;
    return q('¿Cuál es el valor de x en la ecuación ' + a + 'x ' + sgn(b) + ' = ' + c + 'x ' + sgn(d) + '?',
      opts(r, x, [-x, x + 1, x - 2, (d + b) / (a - c), (d - b) / (a + c)], m, 1),
      'Agrupando: (' + a + ' − ' + c + ')x = ' + m(d) + ' − (' + m(b) + '), de donde x = ' + m(x) + '.');
  });

  G('algebra', 'sistema', (r) => {
    const x = r.int(-6, 9), y = r.int(-6, 9), a = r.int(2, 5), b = r.int(1, 4), c = r.int(1, 4), d = -r.int(1, 4);
    const e1 = a * x + b * y, e2 = c * x + d * y;
    const pair = (p) => '(' + m(p[0]) + ', ' + m(p[1]) + ')';
    return q('Resuelve el sistema:<br>' + a + 'x + ' + b + 'y = ' + m(e1) + '<br>' + c + 'x − ' + -d + 'y = ' + m(e2) + '<br>La solución (x, y) es:',
      optsS(r, pair([x, y]), [pair([y, x]), pair([-x, y]), pair([x, -y]), pair([x + 1, y - 1])], [pair([x - 2, y + 1]), pair([x + 2, y + 2])]),
      'Al sustituir x = ' + m(x) + ' e y = ' + m(y) + ' se cumplen ambas ecuaciones.');
  });

  G('algebra', 'factorizar', (r) => {
    const p = r.int(1, 9), s = r.pick([-1, 1]) * r.int(1, 9);
    const b = p + s, c = p * s;
    const bin = (a, z) => '(x ' + sgn(a) + ')(x ' + sgn(z) + ')';
    const tri = 'x² ' + (b === 0 ? '' : (b === 1 ? '+ x ' : b === -1 ? '− x ' : sgn(b) + 'x ')) + sgn(c);
    return q('¿Cuál es la factorización de ' + tri + '?',
      optsS(r, bin(p, s), [bin(-p, -s), bin(-p, s), bin(p, -s), bin(p + 1, s - 1)], [bin(p + 2, s), bin(p, s + 2)]),
      'Se buscan dos números que sumen ' + m(b) + ' y multiplicados den ' + m(c) + ': ' + m(p) + ' y ' + m(s) + '.');
  });

  G('algebra', 'cuadratica', (r) => {
    const x1 = r.int(-8, 8); let x2 = r.int(-8, 8); if (x2 === x1) x2 = x1 + 3;
    const b = -(x1 + x2), c = x1 * x2;
    const par = (a, z) => 'x₁ = ' + m(Math.min(a, z)) + ', x₂ = ' + m(Math.max(a, z));
    return q('Las soluciones de x² ' + (b ? sgn(b) + 'x ' : '') + sgn(c) + ' = 0 son:',
      optsS(r, par(x1, x2), [par(-x1, -x2), par(x1, -x2), par(-x1, x2), par(x1 + 1, x2 + 1)], [par(x1 - 1, x2), par(x1, x2 + 2)]),
      'La ecuación equivale a (x − (' + m(x1) + '))(x − (' + m(x2) + ')) = 0.');
  });

  G('algebra', 'exponentes', (r) => {
    const a = r.int(3, 7), b = r.int(2, 6), c = r.int(1, a + b - 1);
    const ok = a + b - c;
    const p = (n) => (n === 1 ? 'x' : 'x^' + n).replace(/\^(-?\d+)/, '<sup>$1</sup>');
    return q('Simplifica (x<sup>' + a + '</sup> · x<sup>' + b + '</sup>) / x<sup>' + c + '</sup>, con x ≠ 0.',
      optsS(r, p(ok), [p(a * b - c), p(a + b + c), p(ok + 1), p(Math.max(1, ok - 1))], [p(ok + 2), p(ok + 3), p(ok + 4)]),
      'Al multiplicar se suman los exponentes y al dividir se restan: ' + a + ' + ' + b + ' − ' + c + ' = ' + ok + '.');
  });

  G('algebra', 'binomio', (r) => {
    const a = r.int(2, 6), b = r.pick([-1, 1]) * r.int(2, 9);
    const p = (x, y, z) => x + 'x² ' + (y ? sgn(y) + 'x ' : '') + sgn(z);
    return q('Desarrolla (' + a + 'x ' + sgn(b) + ')².',
      optsS(r, p(a * a, 2 * a * b, b * b), [p(a * a, a * b, b * b), p(a * a, 0, b * b), p(a, 2 * a * b, b * b), p(a * a, -2 * a * b, b * b)], [p(a * a, 2 * a * b, -b * b)]),
      'Binomio al cuadrado: cuadrado del primero, doble producto y cuadrado del segundo.');
  });

  G('algebra', 'lenguaje', (r) => {
    const x = r.int(6, 30), k = r.int(2, 4), s = r.int(3, 15);
    const total = k * x + s;
    return q('El ' + ['doble', 'triple', 'cuádruple'][k - 2] + ' de un número, aumentado en ' + s + ', es igual a ' + total + '. ¿Cuál es el número?',
      opts(r, x, [(total + s) / k, total - s - k, total / k - s, x + 2], m, 1),
      k + 'x + ' + s + ' = ' + total + ' → x = ' + x + '.');
  });

  G('algebra', 'edades', (r) => {
    const h = r.int(6, 15), k = r.int(3, 4), t = r.int(3, 10);
    const padre = k * h;
    return q('Un padre tiene ' + k + ' veces la edad de su hija. Si la hija tiene ' + h + ' años, ¿cuántos años sumarán entre los dos dentro de ' + t + ' años?',
      opts(r, padre + h + 2 * t, [padre + h + t, padre + h, (padre + t) * 2, padre + h + 3 * t], (v) => fmt(v) + ' años', 3),
      'Hoy: ' + padre + ' y ' + h + '. En ' + t + ' años: ' + (padre + t) + ' + ' + (h + t) + ' = ' + (padre + h + 2 * t) + '.');
  });

  // ---------------- GEOMETRÍA ----------------
  G('geometria', 'pitagoras', (r) => {
    const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]);
    const k = r.int(1, 4);
    return q('En el triángulo rectángulo de la figura, los catetos miden ' + a * k + ' cm y ' + b * k + ' cm. ¿Cuánto mide la hipotenusa?',
      opts(r, c * k, [(a + b) * k, c * k + k, b * k + 1, c * k - 2], (v) => fmt(v) + ' cm', 2),
      'c² = ' + a * k + '² + ' + b * k + '² = ' + (c * k) ** 2 + ', así que c = ' + c * k + ' cm.',
      F.trianguloRect({ a, b, labelA: a * k + ' cm', labelB: b * k + ' cm', labelC: 'x' }));
  });

  G('geometria', 'area-rect', (r) => {
    const w = r.int(8, 24), h = r.int(3, w - 1);
    return q('El rectángulo de la figura tiene un perímetro de ' + 2 * (w + h) + ' m y su base mide ' + w + ' m. ¿Cuál es su área?',
      opts(r, w * h, [w * (h + 1), 2 * (w + h), w * (2 * (w + h) - w), (w * h) / 2], (v) => fmt(v) + ' m²', w),
      'La altura es (' + 2 * (w + h) + ' − 2·' + w + ')/2 = ' + h + ' m; área = ' + w + ' × ' + h + ' = ' + w * h + ' m².',
      F.rectangulo(w, h, w + ' m', '?'));
  });

  G('geometria', 'circulo', (r) => {
    const R = r.int(3, 15), area = r.next() < 0.5;
    const pi = (k) => fmt(k) + 'π ' + (area ? 'cm²' : 'cm');
    const ok = area ? R * R : 2 * R;
    return q('¿Cuál es ' + (area ? 'el área' : 'el perímetro') + ' de la circunferencia de la figura, con radio de ' + R + ' cm?',
      optsS(r, pi(ok), [pi(area ? 2 * R : R * R), pi(R), pi(4 * R), pi(2 * R * R)], [pi(ok + 2), pi(ok + 4)]),
      area ? 'A = πr² = ' + R * R + 'π cm².' : 'P = 2πr = ' + 2 * R + 'π cm.',
      F.circulo('r = ' + R));
  });

  G('geometria', 'arco', (r) => {
    const rad = r.pick([6, 9, 12, 18]), ang = r.pick([30, 60, 90, 120, 150, 210, 240]);
    const num = ang * 2 * rad, den = 360;
    const t = (n, d) => frac(n, d) + ' π cm';
    return q('En la circunferencia de la figura el radio mide ' + rad + ' cm. ¿Cuál es la longitud del arco resaltado, de ' + ang + '°?',
      optsS(r, t(num, den), [t(num, 2 * den), t(ang * rad * rad, den), t(2 * num, den), t(ang, rad)], [t(num + den, den), t(num + 2 * den, den)]),
      'Longitud = (' + ang + '/360) · 2π · ' + rad + ' = ' + t(num, den) + '.', F.arco(ang, rad + ' cm'));
  });

  G('geometria', 'angulos-triangulo', (r) => {
    const a = r.int(8, 16) * 5, b = r.int(6, 13) * 5, c = 180 - a - b;
    return q('En el triángulo de la figura dos ángulos miden ' + a + '° y ' + b + '°. ¿Cuánto mide x?',
      opts(r, c, [a + b, 180 - a, 360 - a - b, c + 10], (v) => fmt(v) + '°', 5),
      'Los ángulos interiores suman 180°: x = 180 − ' + a + ' − ' + b + ' = ' + c + '°.',
      F.triangulo([a + '°', b + '°', 'x']));
  });

  G('geometria', 'paralelas', (r) => {
    const a = r.int(7, 16) * 5, interno = r.next() < 0.5;
    const ok = interno ? 180 - a : a;
    return q('Las rectas L₁ y L₂ son paralelas y uno de los ángulos mide ' + a + '°. Si x es ' + (interno ? 'su suplementario por estar en el mismo lado de la transversal (ángulos colaterales)' : 'su ángulo correspondiente') + ', ¿cuánto vale x?',
      opts(r, ok, [180 - ok, 90 - (a % 90), 360 - a, ok + 10], (v) => fmt(v) + '°', 5),
      interno ? 'Los ángulos colaterales internos suman 180°.' : 'Los ángulos correspondientes entre paralelas son iguales.',
      F.paralelas(a + '°', 'x'));
  });

  G('geometria', 'volumen', (r) => {
    const l = r.int(4, 15), a = r.int(2, 9), h = r.int(3, 10);
    return q('Una cisterna tiene la forma del prisma de la figura: ' + l + ' m de largo, ' + a + ' m de ancho y ' + h + ' m de alto. ¿Cuál es su volumen?',
      opts(r, l * a * h, [2 * (l * a + l * h + a * h), (l + a) * h, l * a + h, (l * a * h) / 3], (v) => fmt(v) + ' m³', l * a),
      'V = largo × ancho × alto = ' + l * a * h + ' m³.', F.prisma(l + ' m', a + ' m', h + ' m'));
  });

  G('geometria', 'semejanza', (r) => {
    const poste = r.int(2, 4), sombraP = r.int(2, 5), k = r.int(3, 8);
    return q('Un poste de ' + poste + ' m proyecta una sombra de ' + sombraP + ' m. A la misma hora un edificio proyecta una sombra de ' + sombraP * k + ' m. ¿Qué altura tiene el edificio?',
      opts(r, poste * k, [sombraP * k + poste, sombraP * k - (sombraP - poste), poste * sombraP * k, poste * (k + 1)], (v) => fmt(v) + ' m', poste),
      'Los triángulos son semejantes: h / ' + sombraP * k + ' = ' + poste + ' / ' + sombraP + ' → h = ' + poste * k + ' m.');
  });

  // ---------------- TRIGONOMETRÍA ----------------
  G('trigonometria', 'razon', (r) => {
    const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const fun = r.pick(['sen', 'cos', 'tan', 'sec', 'csc', 'cot']);
    const val = { sen: [a, c], cos: [b, c], tan: [a, b], sec: [c, b], csc: [c, a], cot: [b, a] };
    const ok = frac(val[fun][0], val[fun][1]);
    return q('En el triángulo de la figura, θ es el ángulo agudo marcado. ¿Cuánto vale ' + fun + ' θ?',
      optsS(r, ok, Object.keys(val).map((k) => frac(val[k][0], val[k][1])), [frac(a + 1, c)]),
      'Cateto opuesto = ' + a + ', adyacente = ' + b + ', hipotenusa = ' + c + '; por eso ' + fun + ' θ = ' + ok + '.',
      F.trianguloRect({ a, b, labelA: String(a), labelB: String(b), labelC: String(c), ang: 'θ' }));
  });

  G('trigonometria', 'altura', (r) => {
    const ang = r.pick([30, 45, 60]), d = r.int(2, 12) * 10;
    const tan = { 30: 0.577, 45: 1, 60: 1.732 }, sin = { 30: 0.5, 45: 0.707, 60: 0.866 };
    const ok = d * tan[ang];
    return q('Desde un punto a ' + d + ' m de la base de una torre, su parte más alta se observa con un ángulo de elevación de ' + ang + '°. ¿Cuál es la altura aproximada de la torre? (tan ' + ang + '° ≈ ' + tan[ang] + ')',
      opts(r, ok, [d * sin[ang], d / tan[ang], d * 2, ok + 10], (v) => fmt(v) + ' m', 5),
      'altura = distancia × tan θ = ' + d + ' × ' + tan[ang] + ' = ' + fmt(ok) + ' m.',
      F.trianguloRect({ a: tan[ang], b: 1, labelA: 'h', labelB: d + ' m', ang: ang + '°' }));
  });

  G('trigonometria', 'radianes', (r) => {
    const g = r.pick([30, 45, 60, 120, 135, 150, 210, 225, 240, 270, 300, 315, 330]);
    const rad = (n) => { const k = gcd(n, 180); const nu = n / k, de = 180 / k; return (nu === 1 ? '' : nu) + 'π' + (de === 1 ? '' : '/' + de); };
    return q('¿A cuántos radianes equivalen ' + g + '°?',
      optsS(r, rad(g), [rad(180 - g > 0 ? 180 - g : g - 180), rad(360 - g), rad(g + 30), rad(g - 15)], [rad(g + 45), rad(g + 90)]),
      'radianes = grados × π/180 = ' + rad(g) + '.');
  });

  // ---------------- GEOMETRÍA ANALÍTICA ----------------
  G('analitica', 'pendiente', (r) => {
    const x1 = r.int(-6, 1), y1 = r.int(-5, 5), dx = r.int(1, 5), dy = r.pick([-1, 1]) * r.int(1, 5);
    const x2 = x1 + dx, y2 = y1 + dy;
    return q('¿Cuál es la pendiente de la recta que pasa por A(' + m(x1) + ', ' + m(y1) + ') y B(' + m(x2) + ', ' + m(y2) + ')?',
      optsS(r, frac(dy, dx), [frac(dx, dy), frac(-dy, dx), frac(-dx, dy), frac(y2 + y1, x2 + x1 || 1)], [frac(dy + 1, dx), frac(dy, dx + 1), frac(dy + 2, dx), frac(-dy - 3, dx), frac(dy + 4, dx)]),
      'm = (y₂ − y₁)/(x₂ − x₁) = ' + frac(dy, dx) + '.',
      F.plano({ xmin: -10, xmax: 10, ymin: -10, ymax: 10, fns: [{ f: (x) => y1 + (dy / dx) * (x - x1) }], pts: [{ x: x1, y: y1, l: 'A' }, { x: x2, y: y2, l: 'B' }] }));
  });

  G('analitica', 'ecuacion-grafica', (r) => {
    const mm = r.pick([-3, -2, -1, 1, 2, 3]), b = r.int(-5, 5);
    const eq = (a, c) => 'y = ' + (a === 1 ? '' : a === -1 ? '−' : m(a)) + 'x' + (c ? ' ' + sgn(c) : '');
    return q('¿Qué ecuación corresponde a la recta de la gráfica?',
      optsS(r, eq(mm, b), [eq(-mm, b), eq(mm, -b || 2), eq(mm, b + 2), eq(mm + (mm > 0 ? 1 : -1), b)], [eq(-mm, -b || 1)]),
      'Corta al eje y en ' + m(b) + ' y por cada unidad en x cambia ' + m(mm) + ' en y.',
      F.plano({ xmin: -8, xmax: 8, ymin: -8, ymax: 8, fns: [{ f: (x) => mm * x + b }], pts: [{ x: 0, y: b }] }));
  });

  G('analitica', 'distancia', (r) => {
    const [a, b, c] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]);
    const x = r.int(-6, 3), y = r.int(-6, 2);
    return q('Calcula la distancia entre los puntos P(' + m(x) + ', ' + m(y) + ') y Q(' + m(x + a) + ', ' + m(y + b) + ').',
      opts(r, c, [a + b, c * c, c + 1, Math.abs(b - a)], (v) => fmt(v) + ' u', 2),
      'd = √(' + a + '² + ' + b + '²) = ' + c + '.',
      F.plano({ xmin: -10, xmax: 14, ymin: -10, ymax: 18, segs: [[x, y, x + a, y + b]], pts: [{ x, y, l: 'P' }, { x: x + a, y: y + b, l: 'Q' }] }));
  });

  G('analitica', 'punto-medio', (r) => {
    const x = r.int(-8, 4), y = r.int(-8, 4), dx = r.int(1, 6) * 2, dy = r.int(1, 6) * 2;
    const p = (a, b) => '(' + m(a) + ', ' + m(b) + ')';
    return q('El punto medio del segmento con extremos ' + p(x, y) + ' y ' + p(x + dx, y + dy) + ' es:',
      optsS(r, p(x + dx / 2, y + dy / 2), [p(dx / 2, dy / 2), p(2 * x + dx, 2 * y + dy), p(y + dy / 2, x + dx / 2), p(x + dx / 2 + 1, y + dy / 2)], [p(x + dx / 2, y + dy / 2 - 1)]),
      'Se promedian las coordenadas de los extremos.');
  });

  G('analitica', 'circunferencia', (r) => {
    const h = r.int(-6, 6), k = r.int(-6, 6), R = r.int(2, 9);
    const eq = (a, b, c) => '(x ' + sgn(-a) + ')² + (y ' + sgn(-b) + ')² = ' + c;
    return q('¿Cuál es la ecuación de la circunferencia con centro en (' + m(h) + ', ' + m(k) + ') y radio ' + R + '?',
      optsS(r, eq(h, k, R * R), [eq(-h, -k, R * R), eq(h, k, R), eq(k, h, R * R), eq(-h, -k, R)], [eq(h, k, 2 * R), eq(-h, k, R * R)]),
      '(x − h)² + (y − k)² = r².');
  });

  G('analitica', 'parabola', (r) => {
    const h = r.pick([-4, -3, -2, 2, 3, 4]), k = r.int(-4, 4), a = r.pick([-1, 1]);
    const eq = (aa, hh, kk) => 'y = ' + (aa < 0 ? '−' : '') + '(x ' + sgn(-hh) + ')²' + (kk ? ' ' + sgn(kk) : '');
    return q('¿Qué función corresponde a la parábola de la gráfica?',
      optsS(r, eq(a, h, k), [eq(a, -h, k), eq(-a, h, k), eq(a, h, -k || 2), eq(-a, -h, k)], [eq(a, h, k + 1)]),
      'El vértice está en (' + m(h) + ', ' + m(k) + ') y abre hacia ' + (a > 0 ? 'arriba' : 'abajo') + '.',
      F.plano({ xmin: -8, xmax: 8, ymin: -8, ymax: 8, fns: [{ f: (x) => a * (x - h) * (x - h) + k }], pts: [{ x: h, y: k }] }));
  });

  // ---------------- CÁLCULO ----------------
  const term = (c, p) => {
    if (c === 0) return '';
    const cs = Math.abs(c) === 1 && p !== 0 ? '' : fmt(Math.abs(c));
    return (c < 0 ? '− ' : '+ ') + cs + (p === 0 ? '' : p === 1 ? 'x' : 'x<sup>' + p + '</sup>');
  };
  const poly = (ts) => { const s = ts.map(([c, p]) => term(c, p)).filter(Boolean).join(' '); return s ? s.replace(/^\+ /, '').replace(/^− /, '−') : '0'; };

  G('calculo', 'derivada', (r) => {
    const a = r.int(2, 6), b = r.pick([-1, 1]) * r.int(2, 8), c = r.int(-9, 9), n = r.int(3, 4);
    const ok = poly([[a * n, n - 1], [2 * b, 1], [c, 0]]);
    return q('Sea f(x) = ' + poly([[a, n], [b, 2], [c, 1], [r.int(1, 9), 0]]) + '. ¿Cuál es f′(x)?',
      optsS(r, ok, [poly([[a, n - 1], [b, 1], [c, 0]]), poly([[a * n, n], [2 * b, 2], [c, 1]]), poly([[a * n, n - 1], [b, 1], [c, 0]]), poly([[a * (n - 1), n - 1], [2 * b, 1], [c, 0]])], [poly([[a * n, n - 1], [-2 * b, 1], [c, 0]])]),
      'Se aplica la regla de la potencia a cada término; la derivada de una constante es cero.');
  });

  G('calculo', 'evaluar-derivada', (r) => {
    const a = r.int(1, 4), b = r.int(-6, 6), x = r.int(-3, 4);
    const ok = 2 * a * x + b;
    return q('Si f(x) = ' + poly([[a, 2], [b, 1], [r.int(1, 9), 0]]) + ', ¿cuál es el valor de f′(' + m(x) + ')?',
      opts(r, ok, [a * x * x + b * x, a * x + b, 2 * a * x, -ok], m, 2), 'f′(x) = ' + poly([[2 * a, 1], [b, 0]]) + ', por lo que f′(' + m(x) + ') = ' + m(ok) + '.');
  });

  G('calculo', 'limite', (r) => {
    const a = r.pick([-6, -5, -4, -3, 2, 3, 4, 5, 6, 7]);
    return q('Calcula: lím<sub>x→' + m(a) + '</sub> (x² − ' + a * a + ') / (x ' + sgn(-a) + ')',
      opts(r, 2 * a, [0, a, a * a, -2 * a], m, 2),
      'Se factoriza: (x − a)(x + a)/(x − a) = x + a, que tiende a ' + m(2 * a) + '.');
  });

  G('calculo', 'integral', (r) => {
    const a = r.int(1, 6) * 3, b = r.int(1, 6) * 2;
    const F1 = (s) => s + ' + C';
    return q('Calcula ∫ (' + poly([[a, 2], [b, 1]]) + ') dx.',
      optsS(r, F1(poly([[a / 3, 3], [b / 2, 2]])), [F1(poly([[2 * a, 1], [b, 0]])), F1(poly([[a, 3], [b, 2]])), F1(poly([[a / 2, 3], [b, 2]])), F1(poly([[a / 3, 2], [b / 2, 1]]))], [F1(poly([[a / 3, 3], [b, 2]]))]),
      '∫xⁿ dx = xⁿ⁺¹/(n+1) + C, término a término.');
  });

  G('calculo', 'definida', (r) => {
    const a = r.int(1, 5) * 2, b = r.int(2, 5);
    const ok = (a / 2) * b * b;
    return q('Calcula el área bajo la recta y = ' + a + 'x desde x = 0 hasta x = ' + b + '.',
      opts(r, ok, [a * b, a * b * b, ok + a, (a * b) / 2], (v) => fmt(v) + ' u²', a),
      '∫₀^' + b + ' ' + a + 'x dx = ' + a / 2 + '·' + b + '² = ' + ok + '.',
      F.plano({ xmin: -1, xmax: b + 2, ymin: -2, ymax: a * b + 4, fns: [{ f: (x) => a * x }], segs: [[b, 0, b, a * b]] }));
  });

  G('calculo', 'maximo', (r) => {
    const h = r.int(1, 6), k = r.int(5, 20);
    return q('La altura de un proyectil está dada por h(t) = −t² + ' + 2 * h + 't + ' + (k - h * h) + '. ¿Cuál es su altura máxima (en metros)?',
      opts(r, k, [h, 2 * h, k - h * h, k + h], (v) => fmt(v) + ' m', 2),
      'h′(t) = −2t + ' + 2 * h + ' = 0 en t = ' + h + '; h(' + h + ') = ' + k + ' m.');
  });

  // ---------------- PROBABILIDAD Y ESTADÍSTICA ----------------
  G('probabilidad', 'media', (r) => {
    const n = r.pick([5, 6, 8]), media = r.int(6, 14);
    const datos = [];
    for (let i = 0; i < n - 1; i++) datos.push(media + r.int(-4, 4));
    const last = media * n - datos.reduce((a, b) => a + b, 0);
    datos.push(last);
    const sorted = datos.slice().sort((a, b) => a - b);
    const med = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    return q('¿Cuál es la media aritmética del conjunto {' + r.shuffle(datos).map(m).join(', ') + '}?',
      opts(r, media, [med, media + 1, sorted[n - 1] - sorted[0], media - 1], m, 1),
      'La suma es ' + media * n + ' y hay ' + n + ' datos: ' + media * n + '/' + n + ' = ' + media + '.');
  });

  G('probabilidad', 'mediana-moda', (r) => {
    const moda = r.int(3, 9);
    const otros = r.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((x) => x !== moda), 4);
    const datos = r.shuffle([moda, moda, moda].concat(otros));
    const sorted = datos.slice().sort((a, b) => a - b);
    const pideModa = r.next() < 0.4;
    const ok = pideModa ? moda : sorted[3];
    return q('Dados los datos {' + datos.join(', ') + '}, ¿cuál es la ' + (pideModa ? 'moda' : 'mediana') + '?',
      opts(r, ok, sorted.concat([sorted[2] + 0.5]), m, 1),
      pideModa ? 'La moda es el dato más frecuente.' : 'Ordenados: ' + sorted.join(', ') + '; el dato central es ' + ok + '.');
  });

  G('probabilidad', 'urna', (r) => {
    const a = r.int(2, 8), b = r.int(2, 8), c = r.int(2, 8), t = a + b + c;
    return q('Una urna tiene ' + a + ' canicas rojas, ' + b + ' azules y ' + c + ' verdes. Si se saca una al azar, ¿cuál es la probabilidad de que NO sea azul?',
      optsS(r, frac(a + c, t), [frac(b, t), frac(a, t), frac(c, t), frac(a + c, b || 1)], [frac(a + c - 1, t), frac(a + c + 1, t + 1)]),
      'Casos favorables: ' + (a + c) + ' de ' + t + '.');
  });

  G('probabilidad', 'dados', (r) => {
    const s = r.int(4, 10);
    const n = 6 - Math.abs(7 - s);
    return q('Al lanzar dos dados de seis caras, ¿cuál es la probabilidad de que la suma sea ' + s + '?',
      optsS(r, frac(n, 36), [frac(n + 1, 36), frac(n - 1, 36), frac(s, 36), frac(1, 6 - (s % 3))], [frac(n, 12), frac(n + 2, 36)]),
      'Hay ' + n + ' parejas favorables de 36 posibles.');
  });

  G('probabilidad', 'permutaciones', (r) => {
    const n = r.int(5, 8), k = r.int(2, 3), orden = r.next() < 0.5;
    const perm = (a, b) => { let p = 1; for (let i = 0; i < b; i++) p *= a - i; return p; };
    const comb = perm(n, k) / perm(k, k);
    const ok = orden ? perm(n, k) : comb;
    return q(orden
      ? 'En un concurso participan ' + n + ' personas y se premian ' + k + ' lugares distintos (' + (k === 2 ? 'primero y segundo' : 'primero, segundo y tercero') + '). ¿De cuántas formas pueden asignarse?'
      : '¿Cuántos equipos de ' + k + ' integrantes se pueden formar con ' + n + ' estudiantes?',
      opts(r, ok, [orden ? comb : perm(n, k), n * k, Math.pow(n, k), ok + n], fmt, n),
      orden ? 'El orden importa: es una permutación de ' + n + ' en ' + k + '.' : 'El orden no importa: es una combinación de ' + n + ' en ' + k + '.');
  });

  G('probabilidad', 'grafica-barras', (r) => {
    const labels = r.pick([['Lun', 'Mar', 'Mié', 'Jue', 'Vie'], ['Ene', 'Feb', 'Mar', 'Abr', 'May'], ['1°A', '1°B', '2°A', '2°B', '3°A']]);
    const values = labels.map(() => r.int(2, 12) * 5);
    const tot = values.reduce((a, b) => a + b, 0);
    const max = Math.max.apply(null, values), min = Math.min.apply(null, values);
    const tipo = r.int(0, 2);
    const text = ['¿Cuál es el total registrado en la gráfica?', '¿Cuál es la diferencia entre el valor más alto y el más bajo?', '¿Cuál es el promedio de los cinco valores?'][tipo];
    const ok = [tot, max - min, tot / 5][tipo];
    return q('La gráfica muestra los libros prestados por una biblioteca escolar. ' + text,
      opts(r, ok, [max, min, tot - max, ok + 10, ok - 5], fmt, 5),
      'Valores: ' + values.join(', ') + '. Total ' + tot + '.', F.barras({ labels, values }));
  });

  G('probabilidad', 'grafica-pastel', (r) => {
    const sets = r.pick([[40, 25, 20, 15], [35, 30, 20, 15], [45, 25, 20, 10], [30, 30, 25, 15], [50, 20, 18, 12]]);
    const total = r.int(2, 12) * 100;
    const labels = r.shuffle(['Transporte', 'Alimentos', 'Útiles', 'Otros']);
    const i = r.int(0, 3);
    const ok = (sets[i] * total) / 100;
    return q('La gráfica muestra la distribución de un gasto total de ' + money(total) + '. ¿Cuánto se destina a ' + labels[i].toLowerCase() + '?',
      opts(r, ok, sets.map((p) => (p * total) / 100).concat([sets[i] * 10]), money, total / 20),
      sets[i] + '% de ' + money(total) + ' = ' + money(ok) + '.', F.pastel({ labels, values: sets }));
  });

  // ---------------- MATEMÁTICAS FINANCIERAS ----------------
  G('financieras', 'simple', (r) => {
    const c = r.int(2, 40) * 500, i = r.pick([6, 8, 10, 12, 15, 18]), t = r.int(2, 5);
    const ok = (c * i * t) / 100;
    return q('¿Cuánto interés simple genera un capital de ' + money(c) + ' al ' + i + '% anual durante ' + t + ' años?',
      opts(r, ok, [c * (Math.pow(1 + i / 100, t) - 1), (c * i) / 100, c + ok, ok / 12], money, c / 20),
      'I = C·i·t = ' + money(c) + ' × ' + i / 100 + ' × ' + t + ' = ' + money(ok) + '.');
  });

  G('financieras', 'compuesto', (r) => {
    const c = r.int(1, 20) * 1000, i = r.pick([5, 8, 10, 20]), t = r.int(2, 3);
    const ok = c * Math.pow(1 + i / 100, t);
    return q('Se invierten ' + money(c) + ' al ' + i + '% de interés compuesto anual. ¿Cuál es el monto al final de ' + t + ' años?',
      opts(r, ok, [c * (1 + (i * t) / 100), c * (1 + i / 100), ok - c, c * Math.pow(1 + i / 100, t + 1)], money, c / 20),
      'M = C(1 + i)ⁿ = ' + money(ok) + '.');
  });

  G('financieras', 'iva', (r) => {
    const total = r.int(5, 200) * 116;
    return q('Una factura muestra un total de ' + money(total) + ' con IVA del 16% incluido. ¿Cuál es el importe antes de IVA?',
      opts(r, total / 1.16, [total * 0.84, total - 16, total * 0.16, total * 1.16], money, 116),
      'Antes de IVA = total / 1.16.');
  });

  G('financieras', 'descuentos-sucesivos', (r) => {
    const p = r.int(10, 80) * 100, d1 = r.pick([10, 20, 30]), d2 = r.pick([5, 10, 15]);
    const ok = p * (1 - d1 / 100) * (1 - d2 / 100);
    return q('Un equipo de ' + money(p) + ' tiene ' + d1 + '% de descuento y, sobre el precio rebajado, otro ' + d2 + '% adicional. ¿Cuánto se paga?',
      opts(r, ok, [p * (1 - (d1 + d2) / 100), p * (1 - d1 / 100), ok + p * 0.05, p - d1 - d2], money, p / 40),
      money(p) + ' × ' + fmt(1 - d1 / 100) + ' × ' + fmt(1 - d2 / 100) + ' = ' + money(ok) + '.');
  });

  // ---------------- RAZONAMIENTO MATEMÁTICO ----------------
  G('razonamiento', 'serie-aritmetica', (r) => {
    const a = r.int(2, 20), d = r.pick([-7, -5, -4, 3, 4, 6, 7, 9]);
    const s = Array.from({ length: 5 }, (_, i) => a + i * d);
    return q('¿Qué número continúa la serie? ' + s.map(m).join(', ') + ', …',
      opts(r, a + 5 * d, [a + 6 * d, a + 5 * d + 1, a + 5 * d - 2, a + 4 * d + Math.abs(d) + 1], m, 1),
      'Cada término suma ' + m(d) + '.');
  });

  G('razonamiento', 'serie-geometrica', (r) => {
    const a = r.int(2, 5), k = r.int(2, 3);
    const s = Array.from({ length: 4 }, (_, i) => a * k ** i);
    return q('¿Qué número sigue? ' + s.join(', ') + ', …',
      opts(r, a * k ** 4, [s[3] + (s[3] - s[2]), a * k ** 5, s[3] * (k + 1), s[3] + a], fmt, a),
      'Cada término se multiplica por ' + k + '.');
  });

  G('razonamiento', 'serie-diferencias', (r) => {
    const a = r.int(1, 9), d0 = r.int(2, 4), inc = r.int(1, 3);
    const s = [a];
    let d = d0;
    for (let i = 0; i < 4; i++) { s.push(s[s.length - 1] + d); d += inc; }
    const ok = s[4] + d;
    return q('Completa la sucesión: ' + s.join(', ') + ', …',
      opts(r, ok, [s[4] + d - inc, ok + inc, s[4] * 2 - s[3], ok + 1], m, 2),
      'Las diferencias aumentan de ' + inc + ' en ' + inc + '.');
  });

  G('razonamiento', 'serie-alternada', (r) => {
    const a = r.int(1, 9), b = r.int(20, 40), d1 = r.int(2, 5), d2 = -r.int(2, 4);
    const s = [a, b, a + d1, b + d2, a + 2 * d1, b + 2 * d2];
    return q('¿Qué número continúa? ' + s.join(', ') + ', …',
      opts(r, a + 3 * d1, [b + 3 * d2, a + 2 * d1 + d2, b + 2 * d2 + d1, a + 4 * d1], m, 1),
      'Hay dos series intercaladas: una suma ' + d1 + ' y la otra resta ' + -d2 + '.');
  });

  G('razonamiento', 'letras', (r) => {
    const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const start = r.int(0, 5), step = r.int(2, 4);
    const s = [0, 1, 2, 3].map((i) => abc[start + i * step]);
    const ok = abc[start + 4 * step];
    return q('¿Qué letra continúa la sucesión ' + s.join(', ') + ', …? (alfabeto de 26 letras, sin Ñ)',
      optsS(r, ok, [abc[start + 4 * step + 1], abc[start + 4 * step - 1], abc[start + 5 * step], abc[start + 4 * step + 2]], ['Z', 'A']),
      'Se avanza ' + step + ' letras cada vez.');
  });

  G('razonamiento', 'trabajo', (r) => {
    const [a, b, t] = r.pick([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [12, 24, 8], [20, 30, 12]]);
    return q('Una llave llena un tanque en ' + a + ' horas y otra lo llena en ' + b + ' horas. Abiertas al mismo tiempo, ¿en cuántas horas lo llenan?',
      opts(r, t, [(a + b) / 2, b - a, a + b, t + 1], (v) => fmt(v) + ' h', 1),
      '1/' + a + ' + 1/' + b + ' = 1/' + t + '.');
  });

  G('razonamiento', 'velocidad', (r) => {
    const v1 = r.pick([60, 80, 90, 100, 120]), t1 = r.int(2, 4), t2 = t1 + r.pick([-1, 1, 2]);
    const d = v1 * t1, ok = d / Math.max(1, t2);
    return q('Un automóvil tarda ' + t1 + ' horas en recorrer un trayecto a ' + v1 + ' km/h. ¿A qué velocidad debe ir para recorrerlo en ' + Math.max(1, t2) + ' horas?',
      opts(r, ok, [(v1 * Math.max(1, t2)) / t1, v1 + 20, d, v1 - 10], (v) => fmt(v) + ' km/h', 10),
      'La distancia es ' + d + ' km; ' + d + '/' + Math.max(1, t2) + ' = ' + fmt(ok) + ' km/h.');
  });

  G('razonamiento', 'operador', (r) => {
    const a = r.int(2, 9), b = r.int(2, 9), k = r.int(2, 4);
    const ok = a * a - k * b;
    return q('Si se define a ★ b = a² − ' + k + 'b, ¿cuánto vale ' + a + ' ★ ' + b + '?',
      opts(r, ok, [2 * a - k * b, a * a - b, (a - k * b) * (a - k * b), b * b - k * a], m, 2),
      a + '² − ' + k + '·' + b + ' = ' + m(ok) + '.');
  });

  G('razonamiento', 'conteo', (r) => {
    const c = r.int(3, 6), p = r.int(2, 5), z = r.int(2, 4);
    return q('Ana tiene ' + c + ' camisas, ' + p + ' pantalones y ' + z + ' pares de zapatos. ¿De cuántas formas distintas puede vestirse usando una prenda de cada tipo?',
      opts(r, c * p * z, [c + p + z, c * p + z, c * p, c * p * z * 2], fmt, c),
      'Principio multiplicativo: ' + c + ' × ' + p + ' × ' + z + ' = ' + c * p * z + '.');
  });

  G('razonamiento', 'balanza', (r) => {
    const cub = r.int(3, 9), k = r.int(2, 4), j = r.int(2, 3);
    return q('En una balanza, ' + j + ' cilindros pesan lo mismo que ' + j * k + ' cubos. Si cada cubo pesa ' + cub + ' g, ¿cuánto pesan 3 cilindros?',
      opts(r, 3 * k * cub, [3 * cub, k * cub, j * k * cub, 3 * j * cub], (v) => fmt(v) + ' g', cub),
      'Un cilindro equivale a ' + k + ' cubos (' + k * cub + ' g); tres pesan ' + 3 * k * cub + ' g.');
  });
})();
