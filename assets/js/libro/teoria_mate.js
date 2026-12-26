/* Capítulos de matemáticas. Texto original de EstudiandoAndo. */
(function () {
  'use strict';
  const EA = window.EA;
  EA.teoria = EA.teoria || {};
  const T = (clave, titulo, html) => { EA.teoria[clave] = { titulo, html }; };
  const F = EA.fig;
  const fig = (svg, pie) => '<div class="figura">' + svg + (pie ? '<p class="pie">' + pie + '</p>' : '') + '</div>';

  T('aritmetica', 'Aritmética', `
<h3>Jerarquía de operaciones</h3>
<p>1) Paréntesis; 2) potencias y raíces; 3) multiplicaciones y divisiones de izquierda a derecha; 4) sumas y restas.</p>
<div class="ejemplo"><b>Ejemplo.</b> 8 + 2 × (5 − 3)<sup>2</sup> = 8 + 2 × 4 = <b>16</b>.</div>
<h3>Signos</h3>
<p>En multiplicación y división: signos iguales dan positivo; distintos, negativo. a − (−b) = a + b.</p>
<h3>Fracciones</h3>
<ul>
<li>Suma: a/b + c/d = (ad + bc)/bd (o usa el mínimo común múltiplo).</li>
<li>Producto: (a/b)(c/d) = ac/bd. División: (a/b) ÷ (c/d) = ad/bc.</li>
<li>Para comparar, convierte a decimal o multiplica en cruz.</li>
</ul>
<h3>Divisibilidad, MCM y MCD</h3>
<p>Divisible entre 2 si termina en cifra par; entre 3 si la suma de sus cifras es múltiplo de 3; entre 5 si termina en 0 o 5. El <b>MCD</b> sirve para repartir en partes iguales lo más grandes posible; el <b>MCM</b>, para saber cuándo coinciden ciclos.</p>
<h3>Porcentajes y notación científica</h3>
<p>p % de N = N·p/100. Aumentar r %: multiplica por (1 + r/100). 45 000 = 4.5 × 10<sup>4</sup>; 0.0032 = 3.2 × 10<sup>−3</sup>.</p>`);

  T('algebra', 'Álgebra', `
<h3>Leyes de exponentes y radicales</h3>
<table><tbody>
<tr><td>a<sup>m</sup>·a<sup>n</sup> = a<sup>m+n</sup></td><td>a<sup>m</sup>/a<sup>n</sup> = a<sup>m−n</sup></td></tr>
<tr><td>(a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup></td><td>a<sup>0</sup> = 1 (a ≠ 0)</td></tr>
<tr><td>a<sup>−n</sup> = 1/a<sup>n</sup></td><td>a<sup>m/n</sup> = <sup>n</sup>√(a<sup>m</sup>)</td></tr>
</tbody></table>
<h3>Productos notables y factorización</h3>
<ul>
<li>(a ± b)<sup>2</sup> = a<sup>2</sup> ± 2ab + b<sup>2</sup></li>
<li>(a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup></li>
<li>x<sup>2</sup> + (p+q)x + pq = (x + p)(x + q)</li>
<li>Factor común: 6x<sup>2</sup> + 9x = 3x(2x + 3)</li>
</ul>
<h3>Ecuaciones lineales y sistemas</h3>
<p>Despeja haciendo la operación inversa en ambos lados. En sistemas 2×2 usa <b>sustitución</b>, <b>igualación</b> o <b>reducción</b> (suma y resta). En 3×3, elimina una incógnita dos veces para obtener un 2×2.</p>
<div class="ejemplo"><b>Ejemplo.</b> x + y = 10 y x − y = 4. Sumando: 2x = 14 → x = 7, y = 3.</div>
<h3>Ecuación cuadrática</h3>
<p>ax<sup>2</sup> + bx + c = 0 → x = [−b ± √(b<sup>2</sup> − 4ac)] / 2a. El discriminante b<sup>2</sup> − 4ac indica: positivo, dos raíces reales; cero, una raíz doble; negativo, raíces complejas.</p>
<p>La gráfica de y = a(x − h)<sup>2</sup> + k es una parábola con vértice (h, k); abre hacia arriba si a &gt; 0.</p>
${fig(F.plano({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, w: 300, h: 260, fns: [{ f: (x) => x * x - 4, label: 'x² − 4', at: 2.6 }, { f: (x) => -((x - 2) ** 2) + 3, label: '−(x−2)² + 3', at: -0.5 }] }), 'Parábolas con distinto vértice y sentido.')}
<h3>Desigualdades</h3>
<p>Se resuelven como ecuaciones, pero al multiplicar o dividir por un número negativo se <b>invierte</b> el signo.</p>`);

  T('geometria', 'Geometría', `
<h3>Ángulos y triángulos</h3>
<ul>
<li>Complementarios suman 90°; suplementarios, 180°.</li>
<li>Los ángulos interiores de un triángulo suman 180°; los de un polígono de n lados, 180°(n − 2).</li>
<li>Entre paralelas cortadas por una secante: correspondientes y alternos son iguales.</li>
<li>Triángulos semejantes tienen lados proporcionales; sus áreas están en razón k<sup>2</sup>.</li>
</ul>
<h3>Teorema de Pitágoras</h3>
<p>En un triángulo rectángulo, c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup>. Ternas útiles: 3-4-5, 5-12-13, 8-15-17.</p>
${fig(F.trianguloRect({ a: 3, b: 4, labelA: 'a', labelB: 'b', labelC: 'c' }))}
<h3>Perímetros, áreas y volúmenes</h3>
<table><thead><tr><th>Figura</th><th>Área</th><th>Perímetro o volumen</th></tr></thead><tbody>
<tr><td>Rectángulo</td><td>b·h</td><td>P = 2(b+h)</td></tr>
<tr><td>Triángulo</td><td>b·h/2</td><td>suma de lados</td></tr>
<tr><td>Trapecio</td><td>(B+b)h/2</td><td>suma de lados</td></tr>
<tr><td>Círculo</td><td>πr<sup>2</sup></td><td>C = 2πr</td></tr>
<tr><td>Prisma y cilindro</td><td>—</td><td>V = A<sub>base</sub>·h</td></tr>
<tr><td>Pirámide y cono</td><td>—</td><td>V = A<sub>base</sub>·h/3</td></tr>
<tr><td>Esfera</td><td>4πr<sup>2</sup></td><td>V = 4πr<sup>3</sup>/3</td></tr>
</tbody></table>
<p>Longitud de arco = (θ/360°)·2πr. Área de sector = (θ/360°)·πr<sup>2</sup>.</p>
<h3>Simetría</h3>
<p>Un eje de simetría divide la figura en dos mitades que coinciden al doblar, incluyendo color y detalles.</p>`);

  T('trigonometria', 'Trigonometría', `
<h3>Razones en el triángulo rectángulo</h3>
<p>sen θ = opuesto/hipotenusa; cos θ = adyacente/hipotenusa; tan θ = opuesto/adyacente. Las recíprocas: csc = 1/sen, sec = 1/cos, cot = 1/tan.</p>
<table><thead><tr><th>θ</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr></thead><tbody>
<tr><td>sen</td><td>0</td><td>1/2</td><td>√2/2</td><td>√3/2</td><td>1</td></tr>
<tr><td>cos</td><td>1</td><td>√3/2</td><td>√2/2</td><td>1/2</td><td>0</td></tr>
<tr><td>tan</td><td>0</td><td>√3/3</td><td>1</td><td>√3</td><td>no existe</td></tr>
</tbody></table>
<h3>Identidades y radianes</h3>
<p>sen<sup>2</sup>θ + cos<sup>2</sup>θ = 1; tan θ = sen θ/cos θ. 180° = π rad.</p>
<h3>Triángulos cualesquiera</h3>
<p>Ley de senos: a/sen A = b/sen B = c/sen C. Ley de cosenos: c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> − 2ab cos C.</p>
${fig(F.plano({ xmin: -7, xmax: 7, ymin: -2, ymax: 2, w: 360, h: 180, fns: [{ f: Math.sin, label: 'sen x', at: 1.6 }, { f: Math.cos, label: 'cos x', at: -4 }] }), 'Funciones seno y coseno (periodo 2π).')}`);

  T('analitica', 'Geometría analítica', `
<h3>Puntos y rectas</h3>
<ul>
<li>Distancia: d = √[(x<sub>2</sub>−x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub>−y<sub>1</sub>)<sup>2</sup>].</li>
<li>Punto medio: ((x<sub>1</sub>+x<sub>2</sub>)/2, (y<sub>1</sub>+y<sub>2</sub>)/2).</li>
<li>Pendiente: m = (y<sub>2</sub>−y<sub>1</sub>)/(x<sub>2</sub>−x<sub>1</sub>).</li>
<li>Recta: y = mx + b; punto-pendiente y − y<sub>1</sub> = m(x − x<sub>1</sub>); general Ax + By + C = 0.</li>
<li>Paralelas: m<sub>1</sub> = m<sub>2</sub>. Perpendiculares: m<sub>1</sub>·m<sub>2</sub> = −1.</li>
</ul>
<h3>Cónicas</h3>
<table><thead><tr><th>Cónica</th><th>Ecuación (centro o vértice (h,k))</th></tr></thead><tbody>
<tr><td>Circunferencia</td><td>(x−h)<sup>2</sup> + (y−k)<sup>2</sup> = r<sup>2</sup></td></tr>
<tr><td>Parábola vertical</td><td>(x−h)<sup>2</sup> = 4p(y−k), foco a distancia p</td></tr>
<tr><td>Elipse horizontal</td><td>(x−h)<sup>2</sup>/a<sup>2</sup> + (y−k)<sup>2</sup>/b<sup>2</sup> = 1, c<sup>2</sup> = a<sup>2</sup> − b<sup>2</sup></td></tr>
<tr><td>Hipérbola horizontal</td><td>(x−h)<sup>2</sup>/a<sup>2</sup> − (y−k)<sup>2</sup>/b<sup>2</sup> = 1, c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup></td></tr>
</tbody></table>
<div class="clave">Para identificar una cónica en forma general Ax<sup>2</sup> + Cy<sup>2</sup> + … = 0: A = C → circunferencia; solo un cuadrado → parábola; A y C del mismo signo → elipse; signos opuestos → hipérbola.</div>`);

  T('calculo', 'Cálculo diferencial e integral', `
<h3>Límites</h3>
<p>Primero sustituye. Si obtienes 0/0, factoriza o racionaliza. En límites al infinito de cocientes de polinomios manda el término de mayor grado.</p>
<div class="ejemplo"><b>Ejemplo.</b> lím<sub>x→2</sub> (x<sup>2</sup>−4)/(x−2) = lím (x+2) = <b>4</b>.</div>
<h3>Derivadas</h3>
<table><thead><tr><th>f(x)</th><th>f′(x)</th></tr></thead><tbody>
<tr><td>c</td><td>0</td></tr><tr><td>x<sup>n</sup></td><td>n x<sup>n−1</sup></td></tr>
<tr><td>sen x</td><td>cos x</td></tr><tr><td>cos x</td><td>−sen x</td></tr>
<tr><td>e<sup>x</sup></td><td>e<sup>x</sup></td></tr><tr><td>ln x</td><td>1/x</td></tr>
</tbody></table>
<p>Producto: (uv)′ = u′v + uv′. Cociente: (u/v)′ = (u′v − uv′)/v<sup>2</sup>. Cadena: [f(g(x))]′ = f′(g(x))·g′(x).</p>
<p>La derivada es la pendiente de la recta tangente. En máximos y mínimos f′(x) = 0; si f″ &gt; 0 es mínimo y si f″ &lt; 0, máximo.</p>
<h3>Integrales</h3>
<p>∫x<sup>n</sup>dx = x<sup>n+1</sup>/(n+1) + C (n ≠ −1); ∫(1/x)dx = ln|x| + C; ∫cos x dx = sen x + C.</p>
<p>Integral definida: ∫<sub>a</sub><sup>b</sup> f(x)dx = F(b) − F(a) (área con signo bajo la curva).</p>`);

  T('probabilidad', 'Probabilidad y estadística', `
<h3>Medidas de tendencia central y de posición</h3>
<ul>
<li><b>Media:</b> suma / cantidad de datos.</li><li><b>Mediana:</b> valor central con los datos ordenados.</li>
<li><b>Moda:</b> el que más se repite.</li><li><b>Cuartiles, deciles y percentiles:</b> dividen los datos ordenados en 4, 10 y 100 partes.</li>
</ul>
<h3>Dispersión</h3>
<p>Rango = máximo − mínimo. La desviación estándar mide cuánto se alejan los datos de la media: si están juntos, es pequeña.</p>
<h3>Gráficas</h3>
<p>Barras comparan categorías; el histograma muestra intervalos continuos; el pastel muestra partes de un total (cada 1 % = 3.6°).</p>
${fig(F.barras({ labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'], values: [12, 18, 9, 22, 15], title: 'Horas de estudio del grupo' }))}
<h3>Probabilidad</h3>
<ul>
<li>P(A) = casos favorables / casos posibles (entre 0 y 1).</li>
<li>P(no A) = 1 − P(A).</li>
<li>P(A o B) = P(A) + P(B) − P(A y B).</li>
<li>Independientes: P(A y B) = P(A)·P(B). Condicional: P(A|B) = P(A y B)/P(B).</li>
</ul>
<h3>Conteo</h3>
<p>Permutaciones (importa el orden): n!/(n−r)!. Combinaciones (no importa): n!/[r!(n−r)!].</p>`);

  T('financieras', 'Matemáticas financieras', `
<h3>Interés simple y compuesto</h3>
<ul>
<li>Simple: I = C·i·t; monto M = C(1 + i·t).</li>
<li>Compuesto: M = C(1 + i)<sup>n</sup>, donde i es la tasa por periodo y n el número de periodos.</li>
</ul>
<div class="ejemplo"><b>Ejemplo.</b> $10 000 al 10 % anual compuesto por 2 años: 10 000(1.1)<sup>2</sup> = <b>$12 100</b>. Con interés simple serían $12 000.</div>
<h3>Descuentos, IVA y anualidades</h3>
<p>Precio con descuento d %: P(1 − d/100). Con IVA del 16 %: P × 1.16. Monto de una anualidad de pagos R al final de cada periodo: S = R[(1+i)<sup>n</sup> − 1]/i.</p>`);
})();
