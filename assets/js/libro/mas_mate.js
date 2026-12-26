/* Ampliación de matemáticas: explicación por tema y ejemplos resueltos. Texto original. */
(function () {
  'use strict';
  const EA = window.EA;
  const M = (clave, html) => { EA.teoria[clave].html += html; };

  M('aritmetica', `
<h3>Porcentajes a fondo</h3>
<p>Un porcentaje es una fracción de 100. Para calcular el p % de una cantidad, multiplícala por p/100. Para aumentar o descontar, multiplica por un solo factor:</p>
<table><thead><tr><th>Operación</th><th>Factor</th><th>Ejemplo con 800</th></tr></thead><tbody>
<tr><td>Aumentar 15 %</td><td>1.15</td><td>920</td></tr>
<tr><td>Descontar 15 %</td><td>0.85</td><td>680</td></tr>
<tr><td>Dos descuentos de 10 % y 20 %</td><td>0.90 × 0.80 = 0.72</td><td>576</td></tr>
</tbody></table>
<p><b>Ejemplo 1.</b> Una mochila cuesta $450 después de un descuento del 25 %. ¿Cuál era el precio original?<br>Pagaste el 75 %: 0.75 × precio = 450, así que precio = 450 / 0.75 = <b>$600</b>. Error típico: sumar el 25 % a 450 (daría 562.50).</p>
<p><b>Ejemplo 2.</b> ¿Qué porcentaje es 18 de 72? 18/72 = 0.25 = <b>25 %</b>.</p>
<h3>Regla de tres directa e inversa</h3>
<p>Es <b>directa</b> si al crecer una cantidad crece la otra (más kilos, más dinero). Es <b>inversa</b> si al crecer una disminuye la otra (más obreros, menos días). En la directa se conserva el cociente; en la inversa, el producto.</p>
<p><b>Ejemplo.</b> 6 pintores terminan en 10 días. ¿En cuánto terminan 15? Es inversa: 6 × 10 = 15 × d, d = <b>4 días</b>.</p>
<h3>Reparto proporcional</h3>
<p>Para repartir 1,200 en razón 2 : 3 : 5, suma las partes (10), calcula el valor de una (120) y multiplica: <b>240, 360 y 600</b>.</p>
<h3>Operar con fracciones</h3>
<p>Para sumar con distinto denominador usa el mínimo común múltiplo: 3/4 + 5/6 = 9/12 + 10/12 = 19/12. Para dividir, multiplica por el inverso: (2/3) ÷ (4/9) = (2/3)(9/4) = 3/2.</p>
<h3>MCM o MCD: cómo decidir</h3>
<ul>
<li><b>MCM</b>: «¿cuándo vuelven a coincidir?». Dos autobuses salen cada 12 y 18 minutos; coinciden cada 36.</li>
<li><b>MCD</b>: «repartir en el mayor tamaño posible sin que sobre». Cintas de 48 y 60 cm se cortan en trozos de 12 cm.</li>
</ul>
<div class="clave"><b>Revisa siempre</b> que el resultado tenga sentido: un descuento no puede subir el precio y una fracción de algo no puede ser mayor que el total.</div>`);

  M('algebra', `
<h3>Del español al álgebra</h3>
<table><thead><tr><th>Frase</th><th>Expresión</th></tr></thead><tbody>
<tr><td>El doble de un número más 5</td><td>2x + 5</td></tr>
<tr><td>El doble de la suma de un número y 5</td><td>2(x + 5)</td></tr>
<tr><td>Tres menos que un número</td><td>x − 3</td></tr>
<tr><td>Dos números consecutivos</td><td>n y n + 1</td></tr>
<tr><td>Un número par y uno impar</td><td>2n y 2n + 1</td></tr>
</tbody></table>
<h3>Problemas de edades</h3>
<p><b>Ejemplo.</b> Ana tiene el triple de la edad de Luis y en 10 años tendrá el doble. Sea x la edad de Luis: Ana tiene 3x. En diez años: 3x + 10 = 2(x + 10), de donde x = 10. <b>Luis 10, Ana 30.</b> Comprueba: 40 es el doble de 20.</p>
<h3>Ecuación lineal paso a paso</h3>
<p>5(x − 2) = 3x + 8 → 5x − 10 = 3x + 8 → 2x = 18 → <b>x = 9</b>. Sustituye para verificar: 35 = 35.</p>
<h3>Sistema de dos ecuaciones</h3>
<p>x + y = 12 y 2x − y = 3. Sumando: 3x = 15, x = 5; entonces y = 7. Si ninguna variable se cancela, multiplica una ecuación por un número para igualar coeficientes.</p>
<h3>Factorización: qué buscar primero</h3>
<ol>
<li>Factor común: 6x² + 9x = 3x(2x + 3).</li>
<li>Diferencia de cuadrados: x² − 49 = (x + 7)(x − 7).</li>
<li>Trinomio cuadrado perfecto: x² + 10x + 25 = (x + 5)².</li>
<li>Trinomio x² + bx + c: dos números que sumen b y multipliquen c. x² − 5x + 6 = (x − 2)(x − 3).</li>
</ol>
<h3>Cuadrática y discriminante</h3>
<p>En ax² + bx + c = 0, x = (−b ± √(b² − 4ac)) / 2a. El discriminante D = b² − 4ac indica: D &gt; 0, dos soluciones reales; D = 0, una; D &lt; 0, ninguna real. La suma de las raíces es −b/a y su producto c/a: sirve para revisar en segundos.</p>
<h3>Desigualdades</h3>
<p>Se resuelven como ecuaciones, con una regla extra: al multiplicar o dividir por un negativo se invierte el signo. −2x &lt; 8 → x &gt; −4.</p>`);

  M('geometria', `
<h3>Ángulos entre paralelas</h3>
<p>Si una secante corta dos rectas paralelas, los ángulos correspondientes y los alternos internos son iguales; los internos del mismo lado suman 180°. Los opuestos por el vértice siempre son iguales.</p>
<h3>Triángulos</h3>
<ul>
<li>Sus ángulos interiores suman 180°; un ángulo exterior es la suma de los dos interiores no adyacentes.</li>
<li>Desigualdad triangular: cada lado es menor que la suma de los otros dos.</li>
<li>Ternas pitagóricas frecuentes: 3-4-5, 5-12-13, 8-15-17 y sus múltiplos.</li>
</ul>
<h3>Semejanza</h3>
<p>Dos triángulos con ángulos iguales tienen lados proporcionales. <b>Ejemplo.</b> Un poste de 2 m da una sombra de 3 m y, a la misma hora, un árbol da 12 m. Altura = 12 × 2/3 = <b>8 m</b>. Si la razón de lados es k, las áreas cambian en k² y los volúmenes en k³.</p>
<h3>Círculo</h3>
<p>Circunferencia 2πr, área πr². Un arco de ángulo θ mide (θ/360)·2πr y el sector tiene área (θ/360)·πr². Un ángulo inscrito mide la mitad del central que abarca el mismo arco.</p>
<h3>Volúmenes</h3>
<table><thead><tr><th>Cuerpo</th><th>Volumen</th></tr></thead><tbody>
<tr><td>Prisma y cilindro</td><td>área de la base × altura</td></tr>
<tr><td>Pirámide y cono</td><td>área de la base × altura / 3</td></tr>
<tr><td>Esfera</td><td>4πr³/3</td></tr>
</tbody></table>
<p><b>Unidades:</b> 1 m² = 10,000 cm² y 1 m³ = 1,000 litros. Convierte antes de operar.</p>
<h3>Áreas compuestas</h3>
<p>Divide la figura en partes conocidas y suma, o calcula la figura grande y resta el hueco. Marca en el dibujo las medidas que deduzcas.</p>`);

  M('trigonometria', `
<h3>SOH-CAH-TOA</h3>
<p>En un triángulo rectángulo: seno = opuesto/hipotenusa, coseno = adyacente/hipotenusa, tangente = opuesto/adyacente. Las recíprocas son cosecante, secante y cotangente.</p>
<table><thead><tr><th>Ángulo</th><th>sen</th><th>cos</th><th>tan</th></tr></thead><tbody>
<tr><td>30°</td><td>1/2</td><td>√3/2</td><td>√3/3</td></tr>
<tr><td>45°</td><td>√2/2</td><td>√2/2</td><td>1</td></tr>
<tr><td>60°</td><td>√3/2</td><td>1/2</td><td>√3</td></tr>
</tbody></table>
<p><b>Ejemplo.</b> Desde 20 m de la base de un edificio se ve la azotea con un ángulo de 45°. Como tan 45° = 1, la altura sobre tus ojos es <b>20 m</b>.</p>
<h3>Grados y radianes</h3>
<p>180° = π rad. Multiplica por π/180 para pasar a radianes y por 180/π para volver. 90° = π/2 y 270° = 3π/2.</p>
<h3>Signos por cuadrante</h3>
<p>En el I todas son positivas; en el II, el seno; en el III, la tangente; en el IV, el coseno.</p>
<h3>Leyes de senos y cosenos</h3>
<p>Senos: a/sen A = b/sen B = c/sen C (conoces un lado y su ángulo opuesto). Cosenos: c² = a² + b² − 2ab·cos C (dos lados y el ángulo entre ellos, o los tres lados).</p>
<h3>Identidades que más se usan</h3>
<p>sen²x + cos²x = 1; 1 + tan²x = sec²x; tan x = sen x / cos x; sen 2x = 2 sen x cos x.</p>`);

  M('analitica', `
<h3>Distancia y punto medio</h3>
<p>d = √((x₂ − x₁)² + (y₂ − y₁)²); es Pitágoras en el plano. El punto medio es el promedio de las coordenadas.</p>
<h3>La recta</h3>
<p>En y = mx + b, m es la pendiente y b el punto donde corta al eje y. Con un punto y la pendiente: y − y₁ = m(x − x₁). Rectas paralelas tienen igual pendiente; las perpendiculares cumplen m₁·m₂ = −1.</p>
<p><b>Ejemplo.</b> Recta por (1, 2) y (3, 8): m = 6/2 = 3, y − 2 = 3(x − 1), <b>y = 3x − 1</b>.</p>
<h3>Reconocer una cónica</h3>
<table><thead><tr><th>Curva</th><th>Forma canónica</th><th>Seña</th></tr></thead><tbody>
<tr><td>Circunferencia</td><td>(x−h)² + (y−k)² = r²</td><td>x² e y² con el mismo coeficiente</td></tr>
<tr><td>Parábola</td><td>(x−h)² = 4p(y−k)</td><td>solo una variable al cuadrado</td></tr>
<tr><td>Elipse</td><td>x²/a² + y²/b² = 1</td><td>coeficientes distintos, mismo signo</td></tr>
<tr><td>Hipérbola</td><td>x²/a² − y²/b² = 1</td><td>signos contrarios</td></tr>
</tbody></table>
<p>Ojo con los signos del centro: en (x + 3)² + (y − 2)² = 25 el centro es (−3, 2) y el radio 5.</p>`);

  M('calculo', `
<h3>Límites</h3>
<p>Primero sustituye. Si obtienes 0/0, factoriza o racionaliza y vuelve a sustituir. <b>Ejemplo:</b> lím (x² − 9)/(x − 3) cuando x → 3 = lím (x + 3) = <b>6</b>. En límites al infinito de cocientes de polinomios, compara los grados: si son iguales, el límite es el cociente de los coeficientes principales.</p>
<h3>Derivada: qué significa</h3>
<p>Es la razón de cambio instantánea y la pendiente de la recta tangente. Si la posición es s(t), la velocidad es s′(t) y la aceleración s″(t).</p>
<table><thead><tr><th>Función</th><th>Derivada</th></tr></thead><tbody>
<tr><td>xⁿ</td><td>n·xⁿ⁻¹</td></tr><tr><td>constante</td><td>0</td></tr><tr><td>sen x</td><td>cos x</td></tr><tr><td>cos x</td><td>−sen x</td></tr><tr><td>eˣ</td><td>eˣ</td></tr><tr><td>ln x</td><td>1/x</td></tr>
</tbody></table>
<p>Producto: (uv)′ = u′v + uv′. Cadena: deriva la función de fuera y multiplica por la derivada de la de dentro: ((3x + 1)⁴)′ = 12(3x + 1)³.</p>
<h3>Máximos y mínimos</h3>
<p>Iguala f′(x) = 0. Si f″ &gt; 0 es mínimo; si f″ &lt; 0 es máximo. Para una parábola ax² + bx + c el vértice está en x = −b/2a.</p>
<h3>Integrales</h3>
<p>∫xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1). La integral definida da el área con signo entre la curva y el eje: se evalúa la antiderivada arriba menos abajo. <b>Ejemplo:</b> ∫₀² 3x² dx = x³ de 0 a 2 = <b>8</b>.</p>`);

  M('probabilidad', `
<h3>Media, mediana y moda con un ejemplo</h3>
<p>Datos: 4, 7, 7, 9, 13. Media = 40/5 = 8. Mediana (el central ya ordenados) = 7. Moda = 7. Con número par de datos, la mediana es el promedio de los dos centrales. La media se deja arrastrar por valores extremos; la mediana, no.</p>
<h3>Cuartiles, deciles y percentiles</h3>
<p>Dividen los datos ordenados en 4, 10 o 100 partes. Estar en el percentil 80 significa superar aproximadamente al 80 % del grupo, no haber acertado el 80 %.</p>
<h3>Desviación estándar</h3>
<p>Mide cuánto se alejan los datos de la media. Calcula las diferencias, elévalas al cuadrado, promédialas y saca raíz. Grupos con la misma media pueden tener dispersiones muy distintas.</p>
<h3>Leer gráficas</h3>
<ul>
<li>Mira título, unidades y escala antes que las barras.</li>
<li>En una gráfica de pastel, 25 % equivale a 90°.</li>
<li>Un eje que no empieza en cero exagera las diferencias.</li>
</ul>
<h3>Probabilidad</h3>
<p>Casos favorables entre casos posibles. «O» de eventos excluyentes: suma. «Y» de eventos independientes: multiplica. Sin reemplazo, el segundo denominador baja en uno. A veces es más fácil calcular 1 menos la probabilidad de que no ocurra.</p>
<p><b>Ejemplo.</b> Al lanzar dos dados hay 36 resultados; suman 7 en 6 de ellos: <b>1/6</b>.</p>
<h3>Conteo</h3>
<p>Si importa el orden es permutación: podios de 3 entre 8 = 8·7·6 = 336. Si no importa es combinación: equipos de 3 entre 8 = 336/6 = 56.</p>`);

  M('financieras', `
<h3>Simple contra compuesto</h3>
<p>Con capital 10,000 al 10 % anual durante 3 años: simple, M = C(1 + it) = <b>13,000</b>; compuesto, M = C(1 + i)ᵗ = <b>13,310</b>. En el compuesto los intereses generan intereses.</p>
<h3>Cuida el periodo</h3>
<p>La tasa y el tiempo deben estar en la misma unidad. 24 % anual capitalizable mensualmente significa 2 % por mes durante el número de meses.</p>
<h3>IVA</h3>
<p>Para agregar 16 % multiplica por 1.16. Para sacar el precio sin IVA de un total, <b>divide</b> entre 1.16; no restes 16 %.</p>
<h3>Descuentos sucesivos</h3>
<p>20 % y luego 10 % equivale a 0.80 × 0.90 = 0.72, es decir 28 % de descuento total.</p>`);

  M('razonamiento', `
<h3>Cómo atacar una sucesión</h3>
<ol>
<li>Resta términos vecinos: si la diferencia es constante, es aritmética.</li>
<li>Divide: si la razón es constante, es geométrica.</li>
<li>Si las diferencias forman otra sucesión, síguela.</li>
<li>Si sube y baja, separa posiciones pares e impares.</li>
</ol>
<p>Término general aritmético: aₙ = a₁ + (n − 1)d. En sucesiones de letras, convierte cada letra en su posición (A = 1, B = 2…).</p>
<h3>Operadores inventados</h3>
<p>Si a ★ b = 2a − b, entonces 5 ★ 3 = 7. Sustituye con paréntesis y respeta el orden: (5 ★ 3) ★ 2 = 7 ★ 2 = 12.</p>
<h3>Móviles</h3>
<p>Distancia = velocidad × tiempo. Si dos van al encuentro, sus velocidades se suman; si uno alcanza a otro, se restan.</p>
<h3>Trabajo compartido</h3>
<p>Suma la parte que cada uno hace por hora. Si uno tarda 6 h y otro 3 h: 1/6 + 1/3 = 1/2 por hora, juntos tardan <b>2 h</b>.</p>
<h3>Balanzas y conteo</h3>
<p>Una balanza en equilibrio es una ecuación: puedes quitar o agregar lo mismo en ambos platos. Al contar figuras, hazlo por tamaños para no repetir.</p>`);

  M('abstracto', `
<h3>Qué rasgos cambiar</h3>
<table><thead><tr><th>Rasgo</th><th>Preguntas que debes hacerte</th></tr></thead><tbody>
<tr><td>Giro</td><td class="izq">¿Rota 45°, 90° o 180°? ¿En qué sentido?</td></tr>
<tr><td>Número</td><td class="izq">¿Aumentan lados, puntos o líneas de forma constante?</td></tr>
<tr><td>Relleno</td><td class="izq">¿Alterna entre vacío y sombreado?</td></tr>
<tr><td>Posición</td><td class="izq">¿Se desplaza por las esquinas?</td></tr>
<tr><td>Reflejo</td><td class="izq">¿Es un giro o una imagen en espejo? Un espejo invierte la orientación y ningún giro lo consigue.</td></tr>
</tbody></table>
<h3>Matrices</h3>
<p>Busca la regla por filas y compruébala por columnas. Si cada fila contiene las mismas tres figuras, elige la que falta.</p>
<h3>Analogías de figuras</h3>
<p>Describe con palabras qué pasó de la primera a la segunda («giró 90° y se rellenó») y aplica exactamente lo mismo a la tercera.</p>`);
})();
