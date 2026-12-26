/* Ampliación de matemáticas. Texto y reactivos originales. */
(function () {
  'use strict';
  const F = window.EA.fondo;

  F('aritmetica', {
    intro: 'La aritmética casi nunca aparece sola: llega dentro de problemas de compras, mezclas, repartos, medidas y gráficas. EXANI-II la reparte en razones y proporciones, porcentajes, leyes de exponentes y unidades de medida; el IPN pide propiedades de los reales, operaciones y proporciones.',
    tipos: [
      ['Operar con jerarquía', 'Paréntesis, potencias y raíces, multiplicación y división de izquierda a derecha, sumas y restas.'],
      ['Porcentajes', 'Usa un factor: subir 15 % es × 1.15; bajar 15 % es × 0.85.'],
      ['Fracciones de una cantidad', '«Las tres cuartas partes del resto»: cada fracción se aplica a lo que queda en ese momento.'],
      ['Conversión de unidades', 'Multiplica por factores que valgan 1 y cancela unidades.'],
      ['MCM y MCD', '¿Cuándo coinciden? MCM. ¿En qué partes iguales lo más grandes posible? MCD.'],
      ['Comparar cantidades', 'Pasa todo a la misma forma: decimal, fracción o porcentaje.']
    ],
    fondo: `
<h3>Equivalencias que ahorran tiempo</h3>
<table><thead><tr><th>Fracción</th><th>Decimal</th><th>Porcentaje</th></tr></thead><tbody>
<tr><td class="izq">1/2</td><td class="izq">0.5</td><td class="izq">50 %</td></tr>
<tr><td class="izq">1/3</td><td class="izq">0.333…</td><td class="izq">33.3 %</td></tr>
<tr><td class="izq">1/4</td><td class="izq">0.25</td><td class="izq">25 %</td></tr>
<tr><td class="izq">1/5</td><td class="izq">0.2</td><td class="izq">20 %</td></tr>
<tr><td class="izq">1/8</td><td class="izq">0.125</td><td class="izq">12.5 %</td></tr>
<tr><td class="izq">3/4</td><td class="izq">0.75</td><td class="izq">75 %</td></tr>
</tbody></table><p>Cambio porcentual = (final − inicial) / inicial × 100. Subir 20 % y luego bajar 20 % <b>no</b> regresa al inicio: 100 → 120 → 96. Ojo con los signos: −3<sup>2</sup> = −9, pero (−3)<sup>2</sup> = 9.</p>
<h3>Unidades y cálculo sin calculadora</h3>
<p>1 km = 1000 m · 1 L = 1000 mL = 1 dm<sup>3</sup> · 1 t = 1000 kg · 1 h = 3600 s. De km/h a m/s se divide entre 3.6. En áreas el factor va al cuadrado: 1 m<sup>2</sup> = 10 000 cm<sup>2</sup>. Estima antes de operar: 49 × 21 ≈ 1000. El 10 % se obtiene recorriendo el punto; el 5 % es la mitad.</p>`,
    modelos: [
      ['¿Cuánto es 18 − 3 × (2 + 2)<sup>2</sup> ÷ 8?',
        ['12', '30', '−12', '24', '15'],
        'Paréntesis: 4; potencia: 16; 3 × 16 = 48; 48 ÷ 8 = 6; 18 − 6 = 12. Restar antes de multiplicar da 30.'],
      ['Un tanque de 600 L está lleno a 3/4. Se usan 2/5 del agua que tiene. ¿Cuántos litros quedan?',
        ['270', '210', '180', '360', '90'],
        'Tiene 450 L; se usa 2/5 de 450 = 180; quedan 270. Los 2/5 se calculan sobre el agua que hay, no sobre 600 (eso daría 210).'],
      ['Un auto va a 90 km/h. ¿A cuántos metros por segundo equivale?',
        ['25 m/s', '90 m/s', '324 m/s', '15 m/s', '2.5 m/s'],
        '90 × 1000 m ÷ 3600 s = 25 m/s. Multiplicar por 3.6 en lugar de dividir da 324.']
    ],
    trampas: [
      'Sumar numeradores y denominadores: 1/2 + 1/3 no es 2/5, es 5/6.',
      'Aplicar un segundo descuento sobre el precio original.',
      'Confundir «aumentó 30 %» con «es el 30 %».',
      'Olvidar que al dividir entre una fracción se multiplica por su inversa.'
    ],
    dominar: [
      'Operar fracciones y decimales sin calculadora.',
      'Calcular cualquier porcentaje, su base y el porcentaje de cambio.',
      'Convertir unidades de longitud, área, volumen y tiempo.'
    ]
  });

  F('algebra', {
    intro: 'Es la parte con más peso en matemáticas. EXANI-II enumera simplificación de expresiones, leyes de exponentes, polinomios, inecuaciones lineales, ecuaciones cuadráticas y sistemas con dos y tres incógnitas. El IPN añade lenguaje algebraico, expresiones fraccionarias, productos notables y factorización.',
    tipos: [
      ['Traducir un enunciado', 'Elige la incógnita y escribe cada condición como ecuación.'],
      ['Simplificar', 'Factoriza numerador y denominador antes de cancelar.'],
      ['Resolver ecuaciones y sistemas', 'Si hay opciones, sustituirlas es un buen atajo y una buena comprobación.'],
      ['Desigualdades', 'Igual que ecuaciones, invirtiendo el signo al multiplicar o dividir por un negativo.'],
      ['Cuadráticas y su gráfica', 'Raíces = cortes con x; vértice en x = −b/2a; el signo de a indica hacia dónde abre.']
    ],
    fondo: `
<h3>Trinomio con coeficiente en x²</h3>
<p>Para 2x<sup>2</sup> + 7x + 3 busca dos números que sumen 7 y multipliquen 2·3 = 6 (son 6 y 1): 2x<sup>2</sup> + 6x + x + 3 = 2x(x + 3) + (x + 3) = (2x + 1)(x + 3).</p>
<h3>Valor absoluto</h3>
<p>|x − 2| = 5 significa que x está a 5 unidades de 2: x = 7 o x = −3. |x| &lt; 3 es −3 &lt; x &lt; 3; |x| &gt; 3 es x &lt; −3 o x &gt; 3.</p>`,
    modelos: [
      ['Simplifica (x<sup>2</sup> − 9) / (x<sup>2</sup> + 5x + 6), con x ≠ −2 y x ≠ −3.',
        ['(x − 3)/(x + 2)', '(x + 3)/(x + 2)', '−9/(5x + 6)', '(x − 3)/(x + 3)', '(x − 9)/(5x + 6)'],
        'Arriba (x − 3)(x + 3); abajo (x + 2)(x + 3). Se cancela el factor (x + 3). No se pueden cancelar términos sueltos como x<sup>2</sup>.'],
      ['En un estacionamiento hay 20 vehículos entre autos y motos, con 58 llantas en total. ¿Cuántos autos hay?',
        ['9', '11', '10', '14', '12'],
        'a + m = 20 y 4a + 2m = 58. Si todos fueran motos habría 40 llantas; sobran 18 y cada auto aporta 2 de más: 9 autos. 11 son las motos.'],
      ['¿Cuál es la solución de 7 − 2x &gt; 15?',
        ['x &lt; −4', 'x &gt; −4', 'x &lt; 4', 'x &gt; 4', 'x &lt; −11'],
        '−2x &gt; 8; al dividir entre −2 se invierte el sentido: x &lt; −4.']
    ],
    trampas: [
      '(a + b)<sup>2</sup> no es a<sup>2</sup> + b<sup>2</sup>: falta 2ab.',
      'Cancelar sumandos en una fracción.',
      'Perder una raíz al dividir entre x.',
      'No invertir el sentido de la desigualdad con negativos.'
    ],
    dominar: [
      'Factorizar los cinco casos sin titubear.',
      'Resolver cuadráticas por factorización y por fórmula general.',
      'Plantear problemas de edades, mezclas, monedas y llantas.'
    ]
  });

  F('geometria', {
    intro: 'Se pregunta con figuras y situaciones: cuánta pintura cubre una pared, cuánta malla rodea un terreno, cuánta agua cabe. EXANI-II menciona área y ejes de simetría; el IPN, geometría euclidiana (triángulos, polígonos y circunferencia) y medición de figuras y cuerpos.',
    tipos: [
      ['Área y perímetro', 'Separa la figura compuesta en figuras conocidas, o resta el hueco al total.'],
      ['Ángulos', 'Usa suplementarios, alternos entre paralelas y la suma de 180° del triángulo.'],
      ['Pitágoras', 'Aparece en escaleras, diagonales, distancias y alturas.'],
      ['Semejanza', 'Sombras y escalas: lados proporcionales.'],
      ['Volumen', 'Prisma y cilindro: área de la base × altura. Cono y pirámide: un tercio de eso.']
    ],
    fondo: `
<h3>Triángulos especiales y círculo</h3>
<p>45-45-90: lados x, x, x√2. 30-60-90: lados x, x√3, 2x. Todo triángulo inscrito con un lado igual al diámetro es rectángulo, y la tangente es perpendicular al radio en el punto de contacto. El área de un rombo es Dd/2 (diagonales).</p>`,
    modelos: [
      ['Una escalera de 5 m se apoya en una pared con la base a 3 m de ella. ¿A qué altura toca la pared?',
        ['4 m', '2 m', '8 m', '5.8 m', '3 m'],
        'h<sup>2</sup> = 5<sup>2</sup> − 3<sup>2</sup> = 16. La escalera es la hipotenusa: se resta, no se suma.'],
      ['En un terreno de 12 m × 8 m hay una fuente circular de 2 m de radio. ¿Cuánta área queda libre? (π ≈ 3.14)',
        ['83.44 m<sup>2</sup>', '96 m<sup>2</sup>', '108.56 m<sup>2</sup>', '71.04 m<sup>2</sup>', '27.44 m<sup>2</sup>'],
        'Terreno menos fuente: 96 − 3.14 × 4 = 83.44. Dejar 96 ignora el hueco y 108.56 lo suma.'],
      ['Si el radio de un círculo se triplica, su área se multiplica por:',
        ['9', '3', '6', '27', '12'],
        'El área depende de r<sup>2</sup>: 3<sup>2</sup> = 9. El perímetro sí se multiplica por 3.']
    ],
    trampas: [
      'Usar el diámetro donde va el radio.',
      'Usar un lado inclinado como altura.',
      'Dar metros cuando piden metros cuadrados, o sumar unidades distintas.',
      'Creer que duplicar un lado duplica el área.'
    ],
    dominar: [
      'Calcular áreas sombreadas.',
      'Aplicar Pitágoras y semejanza en problemas con texto.',
      'Hallar un ángulo faltante justificando cada paso.'
    ]
  });

  F('trigonometria', {
    intro: 'Se evalúan las razones en triángulos rectángulos y sus aplicaciones (alturas, distancias, inclinaciones). EXANI-II pide razones y relaciones trigonométricas; el IPN agrega gráficas e identidades.',
    tipos: [
      ['Hallar un lado', 'Identifica el ángulo y qué lados tienes: eso decide seno, coseno o tangente.'],
      ['Hallar un ángulo', 'Forma la razón y compárala con la tabla de ángulos notables.'],
      ['Ángulo de elevación o depresión', 'Se mide desde la horizontal; dibuja siempre.'],
      ['Identidades', 'Pasa todo a seno y coseno y simplifica.'],
      ['Gráficas', 'En y = A sen(Bx): amplitud |A| y periodo 2π/|B|.']
    ],
    fondo: `
<h3>Leer la gráfica de seno y coseno</h3>
<p>En y = A sen(Bx) + D, |A| es la amplitud (cuánto sube y baja desde el centro), 2π/|B| el periodo (lo que tarda en repetirse) y D desplaza la curva hacia arriba o abajo. sen 0 = 0 y cos 0 = 1: así distingues cuál es cuál.</p>`,
    modelos: [
      ['Una rampa de 10 m forma un ángulo de 30° con el suelo. ¿Qué altura alcanza?',
        ['5 m', '8.7 m', '10 m', '5.8 m', '20 m'],
        'La rampa es la hipotenusa y la altura el cateto opuesto: h = 10 · sen 30° = 5. Con coseno (8.7) calculas la distancia horizontal.'],
      ['Si sen θ = 3/5 y θ es agudo, ¿cuánto vale cos θ?',
        ['4/5', '3/4', '2/5', '5/3', '5/4'],
        'cos<sup>2</sup>θ = 1 − 9/25 = 16/25. 3/4 es la tangente.'],
      ['¿A cuántos radianes equivalen 120°?',
        ['2π/3', 'π/3', '3π/2', '3π/4', '4π/3'],
        '120 × π/180 = 2π/3.']
    ],
    trampas: [
      'Confundir cateto opuesto con adyacente: depende del ángulo que mires.',
      'Medir la elevación desde la vertical.',
      'Escribir sen<sup>2</sup>θ como sen(θ<sup>2</sup>).'
    ],
    dominar: [
      'Las tres razones y la tabla de notables.',
      'Convertir grados y radianes.',
      'Dibujar el triángulo a partir del texto.'
    ]
  });

  F('analitica', {
    intro: 'Une álgebra y gráficas. EXANI-II pide interpretar gráficas de ecuaciones lineales y cuadráticas; el IPN incluye recta, cónicas (circunferencia, parábola, elipse, hipérbola) y coordenadas polares.',
    tipos: [
      ['Pendiente y ecuación de la recta', 'm = (y<sub>2</sub> − y<sub>1</sub>)/(x<sub>2</sub> − x<sub>1</sub>); forma y = mx + b.'],
      ['Leer una gráfica', 'b es el corte con y; una recta que baja tiene pendiente negativa.'],
      ['Paralelas y perpendiculares', 'Paralelas: misma m. Perpendiculares: m<sub>1</sub>·m<sub>2</sub> = −1.'],
      ['Distancia y punto medio', 'Pitágoras en el plano; promedio de coordenadas.'],
      ['Identificar la cónica', 'Mira los términos al cuadrado.']
    ],
    fondo: `
<h3>Coordenadas polares</h3>
<p>x = r cos θ, y = r sen θ; r<sup>2</sup> = x<sup>2</sup> + y<sup>2</sup> y tan θ = y/x (revisa en qué cuadrante está el punto). Así, (1, 1) es r = √2 con θ = 45°.</p>`,
    modelos: [
      ['¿Cuál es la pendiente de la recta que pasa por (1, 2) y (4, 11)?',
        ['3', '1/3', '9', '−3', '13/5'],
        '(11 − 2)/(4 − 1) = 9/3 = 3. Invertir el cociente da 1/3.'],
      ['El centro y radio de (x + 2)<sup>2</sup> + (y − 5)<sup>2</sup> = 16 son:',
        ['(−2, 5) y 4', '(2, −5) y 4', '(−2, 5) y 16', '(2, 5) y 8', '(−5, 2) y 4'],
        'Los signos del centro son contrarios a los que se ven y el número es r<sup>2</sup>.'],
      ['Un taxi cobra $15 de banderazo y $8 por kilómetro. ¿Qué ecuación da el costo y por x kilómetros?',
        ['y = 8x + 15', 'y = 15x + 8', 'y = 23x', 'y = 8x − 15', 'y = x/8 + 15'],
        'Lo fijo es la ordenada al origen y lo que cambia por kilómetro es la pendiente.']
    ],
    trampas: [
      'Restar coordenadas en orden distinto arriba y abajo.',
      'Olvidar la raíz en la distancia.',
      'Leer mal las escalas de los ejes.'
    ],
    dominar: [
      'Pasar de gráfica a ecuación y viceversa.',
      'Identificar una cónica de un vistazo.',
      'Interpretar pendiente y ordenada en un contexto real.'
    ]
  });

  F('calculo', {
    intro: 'Aparece sobre todo en áreas físico-matemáticas y en el módulo de cálculo de EXANI-II. El temario del IPN va de límites y continuidad a derivadas, máximos y mínimos, integrales indefinidas, métodos de integración e integral definida.',
    tipos: [
      ['Calcular un límite', 'Sustituye; si sale 0/0, factoriza, racionaliza o simplifica.'],
      ['Límites al infinito', 'En cocientes de polinomios compara los grados.'],
      ['Derivar', 'Identifica la regla: potencia, producto, cociente o cadena.'],
      ['Máximos y mínimos', 'f′(x) = 0 y revisa el signo de f″.'],
      ['Integrar y hallar áreas', 'Antiderivada + C; en definidas F(b) − F(a).']
    ],
    fondo: `
<h3>Cómo plantear una optimización</h3>
<ol><li>Nombra la variable.</li><li>Escribe lo que quieres hacer máximo o mínimo.</li><li>Usa la condición del problema para dejarlo en una sola variable.</li><li>Deriva, iguala a cero y comprueba que sea máximo o mínimo.</li></ol><p>Ejemplo: con 40 m de malla, el rectángulo de área máxima cumple A = x(20 − x); A′ = 20 − 2x = 0 da x = 10: un cuadrado de 100 m<sup>2</sup>.</p>`,
    modelos: [
      ['lím (x → 0) de (√(x + 4) − 2)/x es:',
        ['1/4', '0', 'No existe', '1/2', '4'],
        'Da 0/0. Multiplica por el conjugado √(x + 4) + 2: queda 1/(√(x + 4) + 2), que tiende a 1/4.'],
      ['La derivada de f(x) = x<sup>2</sup> sen x es:',
        ['2x sen x + x<sup>2</sup> cos x', '2x cos x', 'x<sup>2</sup> cos x', '2x sen x − x<sup>2</sup> cos x', '2x + cos x'],
        'Regla del producto: derivada del primero por el segundo más el primero por la derivada del segundo. Multiplicar las derivadas (2x cos x) es el error típico.'],
      ['¿Cuál es el valor máximo de f(x) = −x<sup>2</sup> + 6x?',
        ['9', '3', '6', '18', '0'],
        'f′(x) = −2x + 6 = 0 da x = 3, y f(3) = 9. El 3 dice dónde ocurre el máximo, no cuánto vale.']
    ],
    trampas: [
      'Olvidar la regla de la cadena o la constante de integración.',
      'Derivar numerador y denominador por separado como si fuera la regla del cociente.',
      'Confundir máximo (f″ &lt; 0) con mínimo (f″ &gt; 0).'
    ],
    dominar: [
      'Resolver límites 0/0 por factorización.',
      'Derivar polinomios, productos, cocientes y compuestas.',
      'Optimizar un área o un costo planteando la función.'
    ]
  });

  F('probabilidad', {
    intro: 'Muy presente porque mezcla lectura de datos y cálculo. EXANI-II pide frecuencias, media, desviación estándar, medidas de posición, gráficas, espacio muestral y probabilidad clásica. El IPN agrega técnicas de conteo, probabilidad condicional, eventos independientes y Bayes.',
    tipos: [
      ['Leer gráficas y tablas', 'Revisa título, unidades y escala antes de comparar barras.'],
      ['Media, mediana y moda', 'Ordena los datos para la mediana; la media se mueve mucho con valores extremos.'],
      ['Dispersión', 'Rango y desviación estándar: datos más separados, desviación mayor.'],
      ['Probabilidad simple y compuesta', 'Favorables entre posibles; «y» multiplica, «o» suma (restando lo común).'],
      ['Conteo', 'Si importa el orden, permutación; si no, combinación.']
    ],
    fondo: `
<h3>«Al menos uno» y muestras</h3>
<p>Calcula el complemento: la probabilidad de al menos un águila en tres volados es 1 − (1/2)<sup>3</sup> = 7/8. Si los datos son una muestra y no toda la población, la varianza se divide entre n − 1.</p>`,
    modelos: [
      ['Cinco alumnos obtuvieron 6, 7, 7, 8 y 10. ¿Cuál es la media?',
        ['7.6', '7', '8', '38', '7.5'],
        'Suma 38 entre 5 = 7.6. La mediana y la moda son 7.'],
      ['Una bolsa tiene 3 canicas rojas y 2 azules. Se sacan dos sin devolver. ¿Probabilidad de que ambas sean rojas?',
        ['3/10', '9/25', '3/5', '6/25', '1/2'],
        '(3/5)(2/4) = 3/10. 9/25 corresponde a devolver la primera.'],
      ['¿De cuántas formas se puede elegir una pareja de representantes entre 6 personas?',
        ['15', '30', '12', '36', '6'],
        'No importa el orden: C(6, 2) = 15. 30 contaría dos veces cada pareja.']
    ],
    trampas: [
      'Calcular la mediana sin ordenar.',
      'Sumar probabilidades de sucesos que pueden ocurrir juntos sin restar la intersección.',
      'Creer que tras varios «sol» ya toca «águila».',
      'Comparar porcentajes de grupos de distinto tamaño como si fueran cantidades.'
    ],
    dominar: [
      'Leer barras, pastel, líneas e histogramas.',
      'Calcular media, mediana, moda, rango y desviación.',
      'Decidir entre permutación y combinación.'
    ]
  });

  F('financieras', {
    intro: 'Se pide en carreras económico-administrativas (por ejemplo, en el EVALUATEC de algunos institutos tecnológicos). Se trata de dinero en el tiempo: intereses, descuentos, impuestos y pagos.',
    tipos: [
      ['Interés simple', 'I = C·i·t; monto M = C(1 + it).'],
      ['Interés compuesto', 'M = C(1 + i)<sup>n</sup>, con i por periodo.'],
      ['Descuentos e IVA', 'Encadena factores: × 0.80 × 1.16.'],
      ['Despejar capital, tasa o tiempo', 'Escribe la fórmula y despeja antes de sustituir.']
    ],
    fondo: `
<h3>Despejar lo que falte</h3>
<p>De I = C·i·t salen C = I/(i·t), i = I/(C·t) y t = I/(C·i). Ejemplo: si $8,000 generan $960 en 2 años, i = 960/(8000 × 2) = 0.06, o sea 6 % anual.</p>`,
    modelos: [
      ['¿Qué interés simple generan $5,000 al 6 % anual en 2 años?',
        ['$600', '$300', '$5,600', '$618', '$60'],
        'I = 5000 × 0.06 × 2 = 600. $5,600 es el monto, no el interés.'],
      ['Un artículo cuesta $1,160 con IVA del 16 % incluido. ¿Cuál es su precio sin IVA?',
        ['$1,000', '$974.40', '$1,144', '$1,345.60', '$984'],
        '1160 ÷ 1.16 = 1000. Restar 16 % a 1160 da 974.40, que es incorrecto.'],
      ['$2,000 al 10 % compuesto anual durante 2 años producen un monto de:',
        ['$2,420', '$2,400', '$2,200', '$2,440', '$4,000'],
        '2000 × 1.1 × 1.1 = 2420. $2,400 es interés simple.']
    ],
    trampas: [
      'Usar la tasa en porcentaje sin pasarla a decimal.',
      'Confundir interés con monto.',
      'Mezclar tasa anual con periodos mensuales.'
    ],
    dominar: [
      'Calcular monto simple y compuesto.',
      'Encadenar descuentos e impuestos.',
      'Despejar cualquier variable del interés simple.'
    ]
  });
})();
