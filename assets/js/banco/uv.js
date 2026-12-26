/* Banco UV (90 reactivos). El orden de reactivos y opciones cambia en cada intento. */
(function () {
  'use strict';
  const EA = window.EA;
  const F = EA.fig;

  // ---------- Figuras redibujadas ----------
  const plano = (o) => F.plano(Object.assign({ w: 300, h: 300 }, o));
  const svg = F.svg, T = F.txt, L = F.line, P = F.poly;

  function paralelogramo() {
    let s = P([[70, 40], [260, 40], [210, 125], [20, 125]], { fill: F.colors[0], fo: 0.08 });
    s += T(56, 40, 'A', { bold: true }) + T(274, 40, 'B', { bold: true }) + T(212, 143, 'C', { bold: true });
    s += T(165, 30, 'x + 9') + T(254, 90, '2x');
    return svg(300, 160, s, 'Paralelogramo ABC con AB = x + 9 y BC = 2x');
  }

  function mapaCalles() {
    const W = 640, H = 420;
    let s = '<clipPath id="uvmapa"><rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '"/></clipPath>';
    let g = '';
    for (let c = -640; c <= 1100; c += 60) {
      g += L(c + 100 - 420, 0, c + 100, 420, { op: 0.22, w: 6 });
    }
    // familias de calles: x + y = 40 (mod 60) y x - y = 0 (mod 60)
    g = '';
    for (let k = -8; k <= 18; k++) {
      const sum = 40 + 60 * k, dif = 60 * k;
      g += L(sum, 0, sum - H, H, { op: 0.2, w: 7 });
      g += L(dif, 0, dif + H, H, { op: 0.2, w: 7 });
    }
    g += L(290, 0, 290, H, { op: 0.2, w: 7 });
    s += '<g clip-path="url(#uvmapa)">' + g + '</g>' + F.rect(1, 1, W - 2, H - 2);
    const mark = (x, y, l) => F.circle(x, y, 13, { fill: F.colors[3], color: F.colors[3] }) + T(x, y + 5, l, { fill: '#fff', bold: true });
    s += mark(560, 200, 'A') + mark(290, 330, 'B');
    s += F.circle(80, 70, 46, { fill: 'var(--ea-paper,#fff)' });
    s += F.arrow(80, 70, 112, 70) + F.arrow(80, 70, 48, 70) + F.arrow(80, 70, 80, 102) + F.arrow(80, 70, 80, 38);
    s += T(120, 75, 'N', { bold: true }) + T(40, 75, 'S', { bold: true }) + T(80, 114, 'E', { bold: true }) + T(80, 34, 'O', { bold: true });
    return svg(W, H, s, 'Plano de calles con los puntos A y B. La rosa de los vientos señala el norte hacia la derecha');
  }

  function estrella() {
    const cx = 120, cy = 120, pt = (r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];
    let s = F.rect(2, 2, 236, 236, { rx: 8 });
    const inner = [];
    for (let i = 0; i < 8; i++) {
      const a = i * 45;
      const dark = a === 135 || a === 225;
      s += P([pt(52, a - 22.5), pt(108, a), pt(52, a + 22.5)], { fill: 'currentColor', fo: dark ? 0.75 : 0.14 });
      inner.push(pt(52, a + 22.5));
    }
    s += P(inner, { fill: 'currentColor', fo: 0.3 }) + F.circle(cx, cy, 20, { fill: 'var(--ea-paper,#fff)' });
    return svg(240, 240, s, 'Estrella de ocho picos con dos picos oscuros');
  }

  function cuadradoInscrito() {
    const c = 120, R = 100, h = R / Math.SQRT2;
    let s = F.circle(c, c, R) + F.rect(c - h, c - h, 2 * h, 2 * h, { fill: 'currentColor', fo: 0.35 });
    s += L(c, c, c + R, c, { w: 2 }) + F.circle(c, c, 3, { fill: 'currentColor' }) + T(c + 48, c - 7, '6 cm', { bold: true });
    return svg(240, 240, s, 'Cuadrado inscrito en una circunferencia de radio 6 cm');
  }

  function cuadricula() {
    const u = 28, X = (x) => 6 + x * u, Y = (y) => 6 + y * u;
    let s = '';
    for (let x = 0; x <= 12; x++) s += L(X(x), Y(0), X(x), Y(11), { op: 0.25, w: 1 });
    for (let y = 0; y <= 11; y++) s += L(X(0), Y(y), X(12), Y(y), { op: 0.25, w: 1 });
    const fig = (pts, name, tx, ty) => {
      const m = pts.map((p) => [X(p[0]), Y(p[1])]);
      return P(m, { fill: F.colors[0], fo: 0.1, w: 2.2 }) + m.map((p) => F.circle(p[0], p[1], 4, { fill: 'currentColor' })).join('') + T(X(tx), Y(ty), name, { bold: true, size: 15 });
    };
    s += fig([[1, 1], [5, 1], [6, 2], [5, 3], [1, 3]], 'U', 3, 2.2);
    s += fig([[2, 5], [3, 5], [4, 6], [4, 9], [3, 9], [2, 10]], 'T', 3, 7.6);
    s += fig([[6, 5], [11, 5], [11, 10], [10, 9], [10, 6], [8, 6]], 'N', 10.5, 7.8);
    return svg(348, 320, s, 'Cuadrícula con las figuras U, T y N');
  }

  function arbol(tipo) {
    const hijos = ['hijo 1', 'hijo 2', 'hijo 3'];
    const ys = [40, 120, 200];
    let s = T(28, 124, 'Mamá', { size: 12 });
    hijos.forEach((h, i) => {
      s += L(50, 120, 82, ys[i], { w: 1.2 }) + T(105, ys[i] + 4, h, { size: 12 });
      if (tipo === 'A') {
        s += L(130, ys[i], 165, ys[i], { w: 1.2 }) + T(185, ys[i] + 4, 'Papá', { size: 12 });
        return;
      }
      const otros = hijos.filter((x) => x !== h);
      otros.forEach((o, j) => {
        const y = ys[i] + (j === 0 ? -18 : 18);
        s += L(128, ys[i], 155, y, { w: 1.2 }) + T(178, y + 4, o, { size: 12 });
        if (tipo === 'B') {
          const tercero = otros[1 - j];
          s += L(203, y, 228, y, { w: 1.2 }) + T(251, y + 4, tercero, { size: 12 }) + L(276, y, 300, y, { w: 1.2 }) + T(320, y + 4, 'Papá', { size: 12 });
        } else {
          s += L(203, y, 228, y, { w: 1.2 }) + T(248, y + 4, 'Papá', { size: 12 });
        }
      });
    });
    const w = tipo === 'A' ? 215 : tipo === 'B' ? 345 : 272;
    return svg(w, 240, s, 'Diagrama de árbol');
  }

  const barrasMascotas = () => F.barras({ labels: ['Canario', 'Perros', 'Cobaya', 'Peces', 'Gatos'], values: [40, 60, 20, 30, 50], max: 70, title: 'Mascotas en el condominio' });
  const pastel = (labels, values) => F.pastel({ labels, values });

  function avion() {
    let s = L(10, 240, 310, 240) + L(40, 240, 214, 66, { dash: '7 5' }) + L(214, 66, 214, 240, { dash: '3 4' });
    s += F.path('M 76 240 A 36 36 0 0 0 65.5 214.5') + T(96, 230, '45°', { bold: true });
    s += T(112, 144, '70 m', { bold: true }) + T(232, 162, '?', { bold: true, size: 20 }) + F.rect(202, 228, 12, 12);
    s += '<g transform="translate(228 52) rotate(-45)">' + F.path('M -38 0 Q -38 -8 -24 -8 L 24 -8 Q 44 -4 44 0 Q 44 4 24 8 L -24 8 Q -38 8 -38 0 Z', { fill: 'currentColor', fo: 0.2 }) +
      P([[-4, -8], [-18, -30], [-8, -30], [14, -8]], { fill: 'currentColor', fo: 0.35 }) + P([[-4, 8], [-18, 30], [-8, 30], [14, 8]], { fill: 'currentColor', fo: 0.35 }) +
      P([[-30, -8], [-42, -22], [-34, -22], [-20, -8]], { fill: 'currentColor', fo: 0.35 }) + '</g>';
    return svg(320, 252, s, 'Avión que asciende 70 m en línea recta formando 45 grados con el suelo');
  }

  const parabola = (f) => plano({ w: 260, h: 260, xmin: -5, xmax: 5, ymin: -6, ymax: 4, fns: [{ f }] });

  function precios() {
    const X = (x) => 56 + x * 2.6, Y = (y) => 232 - y * 2.5;
    let s = '';
    for (let v = 0; v <= 80; v += 10) {
      s += L(X(v), Y(0), X(v), Y(80), { op: 0.15, w: 1 }) + L(X(0), Y(v), X(80), Y(v), { op: 0.15, w: 1 }) + T(X(v), Y(0) + 15, v, { size: 10 });
      if (v) s += T(X(0) - 8, Y(v) + 3, v, { size: 10, anchor: 'end' });
    }
    s += L(X(0), Y(0), X(80), Y(0)) + L(X(0), Y(0), X(0), Y(80));
    s += L(X(0), Y(0), X(80), Y(26), { color: F.colors[0], w: 2.4 }) + T(X(82), Y(26) + 4, 'Producto A', { anchor: 'start', size: 11 });
    s += L(X(0), Y(0), X(80), Y(80), { color: F.colors[1], w: 2.4 }) + T(X(82), Y(80) + 4, 'Producto B', { anchor: 'start', size: 11 });
    s += L(X(0), Y(0), X(53), Y(80), { color: F.colors[3], w: 2.4 }) + T(X(53), Y(80) - 8, 'Producto C', { size: 11 });
    s += '<g transform="translate(16 ' + Y(40) + ') rotate(-90)">' + T(0, 0, 'Miles $', { size: 11 }) + '</g>' + T(X(40), Y(0) + 32, 'Cantidad de productos', { size: 11 });
    return svg(345, 272, s, 'Precio según la cantidad de los productos A, B y C');
  }

  function triangulo() {
    let s = P([[30, 150], [270, 150], [270, 50]], { fill: F.colors[0], fo: 0.08 }) + F.rect(256, 136, 14, 14);
    s += T(138, 90, '13', { bold: true }) + T(150, 170, '12', { bold: true }) + T(260, 72, 'x', { italic: true, bold: true });
    return svg(300, 182, s, 'Triángulo rectángulo con cateto horizontal 12, hipotenusa 13 y ángulo x en el vértice superior');
  }

  const parabolaBase = () => plano({ xmin: -6, xmax: 4, ymin: -9, ymax: 5, fns: [{ f: (x) => 2 * x * x + 8 * x }] });
  const tresParabolas = () => plano({ w: 320, h: 340, xmin: -5, xmax: 5, ymin: -9, ymax: 8, fns: [
    { f: (x) => 2 * x * x - 8 * x, label: 'f(x)', at: 3.8 },
    { f: (x) => -2 * x * x - 8 * x - 2, label: 'g(x)', at: -2 },
    { f: (x) => 2 * x * x + 8 * x + 1, label: 'h(x)', at: -4.3 }] });

  const FIG = {
    63: () => plano({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, fns: [{ f: (x) => x * x }] }),
    64: paralelogramo, 71: mapaCalles, 72: estrella, 73: cuadradoInscrito, 75: cuadricula,
    78: barrasMascotas, 84: avion, 85: () => parabola((x) => -((x - 2) ** 2)), 87: precios, 88: triangulo,
    90: () => '<p class="ea-figtit">Parábola dada</p>' + parabolaBase() + '<p class="ea-figtit">Gráficas a relacionar</p>' + tresParabolas()
  };
  const OPC = {
    '76A': () => arbol('A'), '76B': () => arbol('B'), '76C': () => arbol('C'),
    '78A': () => pastel(['Perros', 'Gatos', 'Canario', 'Peces', 'Cobaya'], [50, 20, 15, 10, 5]),
    '78B': () => pastel(['Perros', 'Gatos', 'Peces', 'Cobaya', 'Canario'], [30, 25, 20, 15, 10]),
    '78C': () => pastel(['Perros', 'Gatos', 'Canario', 'Peces', 'Cobaya'], [30, 25, 20, 15, 10]),
    '85A': () => parabola((x) => (x + 2) ** 2 - 1),
    '85B': () => parabola((x) => -((x + 3) ** 2)),
    '85C': () => parabola((x) => -((x - 3) ** 2))
  };

  // [título, texto]
  const LECTURAS = [
 [
  "Aquí odiamos a los árboles",
  "Los árboles, en particular bosques y selvas, son imprescindibles para la vida humana: dan oxígeno y absorben el dióxido de carbono producido por los autos y otras fuentes de contaminación en las ciudades. El acceso a áreas verdes forma parte del derecho a la salud y a un medio ambiente sano; el contacto con la naturaleza contribuye a una mejor salud física y mental. Aunque es importante su extensión, la Agencia Ambiental Europea señala que cuentan también su calidad y cercanía y recomienda que la gente pueda ir a alguna zona verde a 300 m de donde vive. Pese a firmar acuerdos para frenar el cambio climático y preservar la calidad del medio ambiente, las autoridades mexicanas parecen odiar los árboles, desprecio o repudio que comparten mineras, empresas y parte de la población.\n\nUna de las pruebas más claras y recientes de la contradictoria postura del gobierno mexicano es la devastación de cenotes y selva por la construcción del mal llamado “Tren Maya”. Si, como declaró la presidenta en Quintana Roo este fin de semana, esta es una “hazaña” sólo posible en México, será una “hazaña” ecocida pues, además de destruir cenotes y poner en riesgo las aguas subterráneas de la península, se talaron hasta 2023 siete millones de árboles según el gobierno federal, diez, según organizaciones ambientalistas. En cuanto los árboles forman parte de un ecosistema en que éstos, plantas y animales son interdependientes, la devastación es brutal.\n\nEste no es, por desgracia, el único ataque contra la naturaleza y el derecho humano a un medio ambiente sano. Entre 2000 y 2012, los gobiernos de la CDMX promovieron la tala de más de 57,000 árboles para dar paso a megaobras que, con excepción del Metrobús y la línea 12 del Metro, favorecieron el uso del automóvil. Como si esto no bastara, en 2020 se destruyó el humedal de Xochimilco y se talaron cientos de árboles para construir un paso a desnivel, bajo el gobierno de Sheinbaum. Esta mala política pública afecta a quienes habitamos la ciudad; en otros estados la situación no es muy distinta.\n\nLas autoridades estatales y federales no son, sin embargo, las únicas depredadoras del medio ambiente. Desde hace décadas se ha denunciado la tala clandestina y criminal en Michoacán, Chihuahua, el Estado de México y la propia CDMX, entre otros. Robar madera es un negocio lucrativo en el que ahora participa el crimen organizado; las mineras, empresas y gobiernos también destruyen bosques. Quienes se oponen a esta depredación, autorizada o no, corren el riesgo de ser perseguidos/as o asesinados/as. México, como sabemos, es uno de los países más peligrosos para defensores/as del medio ambiente. Según el Centro Mexicano de Derecho Ambiental (CEMDA), en 2023 hubo 123 agresiones contra ambientalistas, de las cuales 20 fueron letales (en 2021 25, en 2022, 24) y hubo 19 desapariciones; 60% se dieron contra personas indígenas.\n\nEn la CDMX también hay vecinos que defienden sus árboles, como los de Santa Úrsula Xilitla que denunciaron la amenaza de tala de 400 ejemplares por una constructora o los que salvaron al árbol centenario al que llamaron Eugenio en la colonia del Valle, aquí con menos riesgo a su seguridad. Sin embargo, hay quienes prefieren eliminarlos porque “dan demasiada sombra” o “echan muchas hojas”. Este fue el caso hace unos años de dos árboles frondosos en una calle de Polanco, salvados gracias a la denuncia de otros vecinos. Curiosamente, hace unos días estos mismos ejemplares aparecieron con cintas amarillas y la frase “árbol enfermo”. No está de más preguntarse si en efecto las plagas los amenazan, si podrían ser saneados o deben talarse, o si sólo se trata de un pretexto para eliminarlos. En todo caso, estas determinaciones deberían ser transparentes.\n\nMientras tanto, múltiples palmas secas nos recuerdan los peligros naturales y sociales que amenazan a los árboles y áreas verdes de nuestra ciudad.\n\nLucía Melgar\nRecuperado de: https://www.eleconomista.com.mx/opinion/odiamos-arboles-20241216-738646.html"
 ],
 [
  "El joven viejo de agua",
  "No hay árbol en México que nos identifique más que el ahuehuete, tenemos otras especies, sin duda, pero sólo el “Viejo del Agua” nos significa tanto más allá de sólo ser una especie vegetal; posee significados místicos, históricos, patrios y hasta religiosos. A los ahuehuetes vamos a bailar y con ritmo pedir un milagro, son testigos del pasar de los siglos y, con ellos, de las vidas de quienes hicieron para que nosotros estemos. Bajo sus frondosas ramas nuestros enemigos lloraron ante la derrota, son símbolo de una resistencia que hoy continúa y, alrededor suyo, se suman nuevos símbolos que nos identifican pues es justo un ahuehuete quien remplaza a la vieja palma de Reforma, un árbol joven con viejos significados que transforma la fisonomía de la Ciudad de México y que nos lleva a lo más recóndito de nuestras querencias mientras construimos el futuro que forjamos y no el que se nos quiere imponer.\n\nTezozómoc, señor de Azcapotzalco, gobernó a los tepanecas que dominaron al Anáhuac; nació en cuna de oro pues su abuelo fue el rey chichimeca Xólotl; ascendió al poder cuando tenía 26 años y, al ser heredero de una importante dinastía, decidió que aún mejor que pasar a la historia como un junior precolombino debía forjar la suya propia. Bajo su mando Tenochtitlan se fundó y, vasalla de los tepanecas, comenzó a desarrollarse. Mandó a plantar ahuehuetes por todos los dominios que conquistó y con ello dotó de sombras sabias a Coyoacán, Tacuba, Tlatelolco, Chimalhuacán, Culhuacán, Tepozotlán y, por supuesto, Azcapotzalco.\n\nAntes de que del otro lado del mundo llegara el buey que con el arado sustituyó a la chinampa, y cuando todavía no ponían sus pies sobre suelo mexicano aquellos que cruzaron los mares para encontrar tierra y desecar el agua de los lagos para conseguirla, los antiguos mexicanos no conmemoraban los sucesos importantes con monumentos, como lo hacemos nosotros, sino con la siembra de un árbol que de preferencia fuera un ahuehuete, pues el viejo de agua es sagrado y ceremonial y, al encontrarse generalmente a la orilla de un río, manantial o lago, su existencia es señal inequívoca de que alrededor suyo hay agua, por lo tanto vida.\n\nEn 1460 se reconoció a Tepozotlán como un altépetl, ciudad-Estado con independencia propia, hecho que mereció ser marcado para las generaciones posteriores por lo que Quinatzin III –su primer gobernante– mandó a plantar un ahuehuete que hoy se llama, por alguna razón que muchos no acaban de comprender, Lanzarote –igual que aquel personaje de la Mesa redonda que tan poco tiene que ver con el valle de México–. Aunque los vecinos conocen su nombre prefieren llamarlo “El Viejo del Agua” y con ello traducir la palabra ahuehuete del náhuatl al español. Con 560 años de edad todavía da sombra a las personas que alrededor de su tronco se dan cita para esparcirse en días de campo, y es uno de los muchos ahuehuetes a los que los capitalinos podemos acudir para que ese viejo de agua nos dé consejo.\n\nA Tezozómoc se le reconoce, entre mucho más, porque sabía recibir consejos, como tenía claro que su linaje provenía de las hermosas tierras que hoy conocemos como Michoacán –lugar de ahuehuetes– y que la sombra de los viejos de agua son buenas consejeras, mandó traer ejemplares y semillas para plantarlos. En Azcapotzalco varios de los ahuehuetes sembrados por Tezozómoc continúan vivos, se dejan tocar, oler, sentir y hasta escuchar. De 200 de ellos que hay en tierra chintolola uno es el consentido de los pobladores, quienes saben que representa un símbolo ancestral que es testigo de lo que los libros de historia marcan en sus páginas y también de lo que, aunque en ellas se obvió, permanece en el imaginario colectivo desde los abuelos de nuestros abuelos; se trata del ahuehuete del pueblo de Santa Catarina, primo del Árbol del Tule en Oaxaca y del árbol de la Noche de la Victoria en el que Cortés lloró después de haber sido derrotado por los mexicas.\n\nAl ahuehuete de la Noche de la Victoria, también al sembrado en Palacio Nacional como homenaje a los muertos por covid19 –regalo del Frente de Pueblos en Defensa de la Tierra de Atenco–, y a los de Azcapotzalco, se suma hoy el ahuehuete de Reforma que, sin importar los lamentos de los agoreros, se adapta a su nueva ubicación y con ello es muestra viva del triunfo de una resistencia cuyas raíces son más fuertes que cualquier plaga y que suma nuevos significados que enriquecen la identidad de quienes al reconocer nuestro pasado no queremos regresar a él.\n\nJuan Becerra Acosta\nRecuperado de: https://www.jornada.com.mx/notas/2022/06/19/cultura/relatos-del-ombligo-el-joven-viejo-de-agua/"
 ],
 [
  "Las moscas",
  "Hay tres temas: el amor, la muerte y las moscas. Desde que el hombre existe, ese sentimiento, ese temor, esas presencias lo han acompañado siempre. Traten otros los dos primeros. Yo me ocupo de las moscas, que son mejores que los hombres, pero no que las mujeres. Hace años tuve la idea de reunir una antología universal de la mosca. La sigo teniendo[1]. Sin embargo, pronto me di cuenta de que era una empresa prácticamente infinita. La mosca invade todas las literaturas y, claro, donde uno pone el ojo encuentra la mosca. No hay verdadero escritor que en su oportunidad no le haya dedicado un poema, una página, un párrafo, una línea; y si eres escritor y no lo has hecho te aconsejo que sigas mi ejemplo y corras a hacerlo; las moscas son Euménides, Erinias; son castigadoras. Son las vengadoras de no sabemos qué; pero tú sabes que alguna vez te han perseguido y, en cuanto lo sabes, que te perseguirán para siempre. Ellas vigilan. Son las vicarias de alguien innombrable, buenísimo o maligno. Te exigen. Te siguen. Te observan. Cuando finalmente mueras es probable, y triste, que baste una mosca para llevar quién puede decir a dónde tu pobre alma distraída. Las moscas transportan, heredándose infinitamente la carga, las almas de nuestros muertos, de nuestros antepasados, que así continúan cerca de nosotros, acompañándonos, empeñados en protegernos. Nuestras pequeñas almas transmigran a través de ellas y ellas acumulan sabiduría y conocen todo lo que nosotros no nos atrevemos a conocer. Quizá el último transmisor de nuestra torpe cultura occidental sea el cuerpo de esa mosca, que ha venido reproduciéndose sin enriquecerse a lo largo de los siglos. Y, bien mirada, creo que dijo Milla, la mosca no es tan fea como a primera vista parece. Pero es que a primera vista no parece fea, precisamente porque nadie ha visto nunca una mosca a primera vista. A nadie se le ha ocurrido preguntarse si la mosca fue antes o después. En el principio fue la mosca. Es más fácil que una mosca se pare en la nariz del papa que el papa se pare en la nariz de una mosca. El papa, o el rey o el presidente son incapaces de llamar a su guardia suiza o a su guardia real o a sus guardias presidenciales para exterminar una mosca. Al contrario, son tolerantes y, cuando más, se rascan la nariz. Saben. Y saben que también la mosca sabe y los vigila; saben que lo que en realidad tenemos son moscas de la guarda que nos cuidan a toda hora de caer en pecados auténticos, grandes, para los cuales se necesitan ángeles de la guarda de verdad que de pronto se descuiden y se vuelvan cómplices. Pero no hay que hacer caso. Vuelve a las narices. La mosca que se posó en la tuya es descendiente directa de la que se paró en la de Cleopatra. Y una vez más caes en las alusiones retóricas prefabricadas que todo el mundo ha hecho antes. Pues a pesar tuyo haces literatura. La mosca quiere que la envuelvas en esa atmósfera de reyes, papas y emperadores. Y lo logra. Te domina. No puedes hablar de ella sin sentirte inclinado hacia la grandeza.\n\nAugusto Monterroso\nRecuperado de: https://elciervoherido.wordpress.com/2017/03/04/las-moscas-augusto-monterroso/"
 ],
 [
  "¿Serás amor…?",
  "¿Serás, amor\nun largo adiós que no se acaba?\nVivir, desde el principio, es separarse [1].\nEn el primer encuentro\ncon la luz, con los labios,\nel corazón percibe la congoja\nde tener que estar ciego y solo un día.\nAmor es el retraso milagroso\nde su término mismo;\nes prolongar el hecho mágico\nde que uno y uno sean dos, en contra\nde la primer condena de la vida.\nCon los besos,\ncon la pena y el pecho se conquistan\nen afanosas lides, entre gozos\nparecidos a juegos,\ndías, tierras, espacios fabulosos,\na la gran disyunción que está esperando,\nhermana de la muerte o muerte misma.\nCada beso perfecto aparta el tiempo,\nle echa hacia atrás, ensancha el mundo breve\ndonde puede besarse todavía [2].\nNi en el llegar, ni en el hallazgo\ntiene el amor su cima:\nes en la resistencia a separarse\nen donde se le siente,\ndesnudo, altísimo, temblando.\nY la separación no es el momento\ncuando brazos, o voces,\nse despiden con señas materiales:\nes de antes, de después.\nSi se estrechan las manos, si se abraza,\nnunca es para apartarse,\nes porque el alma ciegamente siente\nque la forma posible de estar juntos\nes una despedida larga, clara.\nY que lo más seguro es el adiós.\n\nPedro Salinas\nRecuperado de: https://ciudadseva.com/texto/seras-amor/"
 ],
 [
  "Carta Poder",
  "Guadalajara, Jalisco, a 14 de mayo de 2026\n\nYo, Carlos Eduardo Ramírez Soto, mexicano, mayor de edad, con domicilio en calle Ignacio Ramírez número 245, colonia Americana, C.P. 44160, Guadalajara, Jalisco, por medio de la presente otorgo carta poder amplia, cumplida y bastante a la C. Mariana López Hernández, con domicilio en avenida Vallarta número 1780, colonia Arcos Vallarta, C.P. 44130, Guadalajara, Jalisco, para que en mi nombre y representación pueda realizar los trámites relacionados con la recolección y recepción de documentos académicos ante la Universidad de Guadalajara, incluyendo constancias, kardex certificado y título profesional.\n\nAsimismo, autorizo a la apoderada para presentar identificaciones, firmar de recibido, llenar formatos, efectuar aclaraciones administrativas y realizar cualquier gestión necesaria para concluir satisfactoriamente dicho trámite, debido a que actualmente me encuentro fuera de la ciudad por motivos laborales.\n\nLa presente carta poder surte efectos únicamente para los trámites antes mencionados y tendrá validez a partir de la fecha de su firma.\n\nSe firma la presente en presencia de los testigos que dan fe del otorgamiento de este documento.\n\nOTORGANTE\nNombre: Carlos Eduardo Ramírez Soto\nFirma: ______________________________\n\nAPODERADA\nNombre: Mariana López Hernández\nFirma: ______________________________\n\nTESTIGO 1\nNombre: José Manuel Ortega Pérez\nFirma: ______________________________\n\nTESTIGO 2\nNombre: Laura Fernanda Castillo Ruiz\nFirma: ______________________________"
 ],
 [
  "FIFA llama a un alto al fuego entre Rusia y Ucrania durante el Mundial de Qatar",
  "El presidente de la FIFA, Gianni Infantino, llamó este martes a guardar un alto al fuego de un mes en Ucrania, el periodo de tiempo que dura el Mundial de Qatar, afirmando que el deporte puede jugar un papel unificador.\n\n\"Mi llamado a todos ustedes es que valoren un alto al fuego temporal de un mes mientras dure la Copa del Mundo\", declaró durante un almuerzo con los dirigentes del G20 reunidos en la isla indonesia de Bali.\n\nVladimir Putin es el gran ausente de esta reunión de los dirigentes de las grandes economías del planeta donde Rusia está representada por su ministro de Relaciones Exteriores, Serguéi Lavrov.\n\nEn caso de que no hubiera tregua, el dirigente futbolístico, condecorado por Putin luego del Mundial-2018, mencionó la posibilidad de \"corredores humanitarios o cualquier cosa que pueda conducir a retomar el diálogo\".\n\nInfantino puso en valor el papel unificador del fútbol, recordando que Rusia organizó el Mundial-2018 y que Ucrania es candidata para acoger la competición en 2030 con España y Portugal.\n\n\"No somos tan ingenuos como para pensar que el fútbol puede resolver los problemas del mundo\", concedió. Pero el Mundial es una plataforma única, con una audiencia estimada en cinco mil millones de espectadores, ofreciendo \"una oportunidad para hacer todo lo posible para poner fin a todos los conflictos\", aseguró.\n\nEn el marco de la preparación del torneo, que comienza el 20 de noviembre, Qatar ha recibido muchas críticas sobre el trato dispensado a los trabajadores migrantes, a las mujeres y a la comunidad LGBTQ+.\n\nLos organizadores del Mundial respondieron insistiendo en el hecho de que \"ningún país es perfecto\".\n\nAFP\nRecuperado de: https://www.eleconomista.com.mx/deportes/FIFA-llama-a-un-alto-al-fuego-entre-Rusia-y-Ucrania-durante-el-Mundial-de-Qatar-20221115-0030.html"
 ]
];

  // [número, sección, enunciado, opciones, índice correcto, lectura, explicación]
  const DATA = [
    [1,0,"De acuerdo con el texto, el acceso a áreas verdes es importante porque…",["permite incrementar la construcción de obras públicas y vialidades.","contribuye al bienestar físico y mental de la población.","facilita el crecimiento económico de las empresas constructoras."],1,0,""],
    [2,0,"¿Cómo se refiere la autora a la construcción del “Tren Maya” en el artículo?",["una obra que beneficia el equilibrio ecológico de la península.","un proyecto turístico apoyado por organizaciones ambientalistas.","un ejemplo de devastación ambiental promovida por el gobierno."],2,0,""],
    [3,0,"¿Qué pretende ejemplificar el caso de los árboles en Polanco?",["las autoridades siempre transparentan las decisiones sobre tala.","algunas personas buscan justificar la eliminación de árboles.","las plagas naturales representan la principal amenaza ambiental urbana."],1,0,""],
    [4,0,"La autora busca promover en los lectores una postura de…",["reflexión crítica sobre las acciones que dañan el medio ambiente.","aceptación de las obras públicas como parte del progreso urbano.","indiferencia ante los conflictos entre vecinos y autoridades."],0,0,""],
    [5,0,"Según el texto, ¿qué representa el ahuehuete para México?",["una especie vegetal utilizada principalmente para delimitar territorios.","un símbolo histórico, cultural y espiritual ligado a la identidad nacional.","un recurso natural cuya importancia depende únicamente de su antigüedad."],1,1,""],
    [6,0,"Antes de la llegada de los europeos, los antiguos mexicanos acostumbraban…",["construir monumentos de piedra para recordar sucesos importantes.","sembrar árboles ceremoniales como forma de conmemoración.","fundar nuevas ciudades alrededor de lagos y manantiales."],1,1,""],
    [7,0,"¿De qué es ejemplo el árbol llamado Lanzarote?",["la costumbre de relacionar los árboles con personajes europeos.","un árbol antiguo que continúa formando parte de la vida comunitaria.","la pérdida de las tradiciones indígenas en Tepozotlán."],1,1,""],
    [8,0,"¿Qué postura promueve el autor del texto?",["La valoración del ahuehuete como parte de la memoria e identidad colectiva.","El rechazo hacia las transformaciones urbanas de la Ciudad de México.","El análisis crítico sobre las dinastías prehispánicas del Anáhuac."],0,1,""],
    [9,0,"El ahuehuete de Reforma es presentado en el texto como…",["una medida temporal para sustituir árboles afectados por plagas.","un símbolo contemporáneo de resistencia e identidad colectiva.","un homenaje exclusivo a los pueblos originarios de Michoacán."],1,1,""],
    [10,0,"¿Por qué menciona el autor que las moscas acompañan al ser humano?",["Representan una forma de vigilancia y permanencia ligada a la existencia humana.","Sustituyen el papel de las mujeres y de los hombres en la literatura.","Son insectos imposibles de exterminar por las autoridades religiosas y políticas."],0,2,""],
    [11,0,"Según el texto, la antología universal de la mosca resultaría prácticamente infinita porque…",["las moscas aparecen en todas las culturas y manifestaciones literarias.","ningún escritor se ha interesado verdaderamente en escribir sobre ellas.","las mujeres han ocupado un lugar más importante que las moscas en la literatura."],0,2,""],
    [12,0,"Cuando el autor afirma que “en el principio fue la mosca”, pretende…",["destacar simbólicamente la antigüedad y permanencia de las moscas.","demostrar científicamente que las moscas precedieron al ser humano.","comparar el origen de las moscas con el de los gobernantes y emperadores."],0,2,""],
    [13,0,"El fragmento donde se menciona al papa, al rey y al presidente sirve para señalar que…",["las moscas prefieren acercarse a las personas con autoridad política.","incluso las figuras poderosas son incapaces de imponerse sobre las moscas.","las guardias reales protegen a los gobernantes de los insectos peligrosos."],1,2,""],
    [14,0,"Probablemente, lo que el autor siente hacia las moscas sea...",["rechazo hacia las moscas por transmitir enfermedades y perseguir personas.","curiosidad y veneración por su aparente atemporalidad y omnipresencia.","admiración y reflexión acerca de su presencia simbólica."],2,2,""],
    [15,0,"De acuerdo con el poema, el amor se caracteriza por…",["impedir definitivamente la llegada de la muerte.","retrasar temporalmente la separación inevitable entre las personas.","transformar el sufrimiento en una experiencia de juego permanente."],1,3,""],
    [16,0,"Cuando la voz poética afirma que “vivir, desde el principio, es separarse”, expresa la idea de que…",["la separación es una condición inherente a la existencia.","las relaciones afectivas siempre terminan en fracaso.","el nacimiento marca el fin de la unión espiritual."],0,3,""],
    [17,0,"¿Qué sugiere el fragmento marcado con el número 2?",["representan el punto máximo y definitivo del amor.","convierten el amor en una experiencia imposible de olvidar.","prolongan momentáneamente la unión entre los enamorados."],2,3,""],
    [18,0,"Según el poema, ¿dónde encuentra el amor su cima?",["En la resistencia a la separación.","El instante exacto del primer encuentro.","En lo más alto de una montaña."],0,3,""],
    [19,0,"El propósito de la voz poética es reflexionar sobre…",["la imposibilidad de mantener una relación duradera.","el amor como una experiencia inseparable de la despedida.","las diferencias entre el amor juvenil y el amor maduro."],1,3,""],
    [20,0,"Ni en _______ ni en _________ está la cima del amor.",["los besos  -   las caricias","el llegar - el hallazgo","el corazón - los brazos"],1,3,""],
    [21,0,"Carlos Eduardo Ramírez Soto autoriza a Mariana López Hernández para…",["representar legalmente a la Universidad de Guadalajara en trámites administrativos.","realizar gestiones relacionadas con documentos académicos en su nombre.","efectuar pagos y transferencias bancarias vinculadas con asuntos laborales."],1,4,""],
    [22,0,"Según el documento, ¿por qué razón el otorgante concede el poder?",["se encuentra fuera de la ciudad por motivos de trabajo.","perdió sus documentos oficiales en la universidad.","necesita cambiar su domicilio a otra colonia de Guadalajara."],0,4,""],
    [23,0,"Además de recoger documentos, la apoderada está autorizada para…",["modificar calificaciones y solicitar becas universitarias.","representar al otorgante en procedimientos judiciales.","firmar de recibido y llenar formatos necesarios para el trámite."],2,4,""],
    [24,0,"¿Cuál es el propósito de la carta?",["dejar constancia de una autorización formal para realizar trámites específicos.","solicitar apoyo económico a una institución educativa.","informar sobre un cambio de residencia por cuestiones laborales."],0,4,""],
    [25,0,"De acuerdo con el texto, ¿qué propuso Gianni Infantino?",["Suspender definitivamente el Mundial de Qatar debido al conflicto bélico.","Establecer una tregua temporal entre Rusia y Ucrania durante la Copa del Mundo.","Trasladar el Mundial de Qatar a otro país para favorecer el diálogo internacional."],1,5,""],
    [26,0,"¿Cuál es una de las razones por las que el Mundial representa una oportunidad para promover la paz?",["Cuenta con una audiencia mundial de miles de millones de personas.","Reúne únicamente a los países integrantes del G20.","Obliga a los gobiernos participantes a firmar acuerdos diplomáticos."],0,5,""],
    [27,0,"La mención de Rusia como sede del Mundial-2018 y de Ucrania como candidata para 2030 sirve para…",["demostrar que ambos países poseen la infraestructura deportiva más avanzada.","destacar la relación del fútbol con los dos países involucrados en el conflicto.","justificar la decisión de la FIFA de intervenir directamente en asuntos políticos."],1,5,""],
    [28,0,"Las críticas hacia Qatar mencionadas en el texto se relacionan con…",["el costo económico de la organización del Mundial.","la escasa asistencia prevista para los partidos del torneo.","el trato hacia trabajadores migrantes, mujeres y comunidad LGBTQ+."],2,5,""],
    [29,0,"¿Cuál es la intención principal de la noticia?",["Informar sobre el llamado de la FIFA a una tregua durante el Mundial.","Analizar las consecuencias militares del conflicto entre Rusia y Ucrania.","Describir la historia de los Mundiales organizados por Rusia y Qatar."],0,5,""],
    [30,0,"Según la noticia, el alto al fuego que se propone es...",["temporal.","definitivo.","no se menciona."],0,5,""],
    [31,1,"Complete el fragmento con la opción escrita correctamente.<br><br>El concierto ____ dejó un pequeño malestar en ____ oído, por lo que ______ al médico.",["le – él – acudió","le – el – acudió","el – le – acudía"],1,-1,""],
    [32,1,"El profesor de biología encargó a tres alumnos la relatoría de la presentación de un libro que tuvo lugar en el auditorio principal del campus, ¿cuál de los alumnos cumplió con el objetivo?",["Hallazgos genéticos del lobo mexicano es una síntesis de la investigación que María Auxiliadora Álvarez Carrillo ha llevado a cabo a lo largo de ya dos décadas de dedicarse a la investigación de los cánidos. Sus hallazgos le han valido importantes premios y reconocimientos. Su libro ha sido particularmente laureado por sus hallazgos en lo que concierne a nuevas maneras de lograr la reproducción en cautiverio del lobo mexicano, animal que en estado salvaje se halla extinto desde hace años.","El 29 de septiembre del año en curso, esto es, la semana pasada, se llevó a cabo la presentación del libro Hallazgos genéticos del lobo mexicano de la autora María Auxiliadora Álvarez Carrillo. El evento, previsto para las 18:00, comenzó con un retraso debido a que la autora no había arribado a la hora prevista, sino media hora después. Sin embargo hubo un nutrido grupo de asistentes, en su mayoría estudiantes de la facultad y especialistas de la materia, quienes tuvieron un animado intercambio de opiniones con la autora al final.","María Auxiliadora Álvarez Carrillo (Pachuca, Hidalgo, 1979) es licenciada en biología por la Universidad Autónoma del Estado de Hidalgo. Estudió una maestría en genética y un doctorado en la misma área en la Universidad Nacional Autónoma de México. Se ha desempeñado como docente e investigadora, haciendo importantes hallazgos en cuanto a cánidos endémicos del territorio mexicano."],1,-1,""],
    [33,1,"¿Qué oración que tiene una relación correcta entre las palabras?",["En la presentación, el moderador se refirió a los ponentes con el debido respeto y formalidad.","Los curiosos pichones y palomas picoteaban el suelo buscando migas de pan.","El profesor mostró sus intensos indignación y enojo para con los alumnos."],1,-1,""],
    [34,1,"Seleccione las palabras cuyo significado se opone en la oración.<br><br>Los programadores son personas muy inteligentes, pero también un poco rezagados en el aspecto social, suelen ser gente tímida y prefieren estar solos ya que les cuesta trabajo socializar, no son muy sociables.",["Tímidos – sociables","Inteligentes – Tímida","Rezagados - Trabajo"],0,-1,""],
    [35,1,"Elija la oración puntuada de manera correcta.",["¿Prefieres salir más temprano, ya que parece que el tráfico empeorará pronto? Podemos esperar un autobús en lo que avanzan los coches.","Hermano, ya dime ¿honestamente, fue cierto que preparaste todo aquello? Nunca imaginé que tuvieras tanta paciencia.","¿Aunque te hayan cancelado el viaje, piensas intentarlo otra vez con ellos? Creo que deberías buscarte otros compañeros."],0,-1,""],
    [36,1,"Complete el fragmento con la opción escrita correctamente.<br><br>Cuando hallamos a _____ niños estaban muy asustados, pero fue _____ culpa por distraerse mientras estábamos en _____ supermercado.",["unos – su – él","los – su – él","los – su – el"],2,-1,""],
    [37,1,"Complete el fragmento con las grafías correctas.<br><br>La organi__ación decidió refor__ar la vigilan__ia en varias locali__aciones cercanas al río después de las inundaciones.",["z – z – c – s","z – s – c – c","z – z – c – z"],2,-1,""],
    [38,1,"Complete el fragmento con la opción escrita correctamente.<br><br>A ____ me han dicho muchas veces que __ té de tilo es bueno para dormir, pero no he podido probarlo, aunque es posible que ___ intente la próxima vez que me ____ insomnio",["mí – el – lo – dé","mi – él – lo – de","mí – él – lo – dé"],0,-1,""],
    [39,1,"¿Qué oración que tiene una relación correcta entre las palabras?",["Jorge compró unos cojines y una colcha gris.","Hoy Eli comerá sandía y jícama frescas.","A Karen le gustan los zapatos ni las blusas anaranjadas."],1,-1,""],
    [40,1,"Seleccione la opción cuyo significado es opuesto a la palabra marcada en negritas.<br><br>Aunque la expedición atravesó tormentas, escasez de provisiones y múltiples desacuerdos internos, la arqueóloga permaneció <b>impertérrita</b> frente a las dificultades y continuó dirigiendo las excavaciones con absoluta firmeza.",["impávida","vacilante","helada"],1,-1,""],
    [41,1,"Complete el enunciado con la expresión que le da sentido.<br><br>Pienso que salir de viaje el próximo mes puede ser ideal para relajarse un poco luego de tanto trabajo, aunque, __________, también pienso que podría ser mejor quedarse en casa para ahorrar un poco.",["En cambio","Por otro lado","Por supuesto"],1,-1,""],
    [42,1,"Elija la oración puntuada de manera correcta.",["La mayoría de los invitados (la fiesta era informal) llevaban ropa casual, pero algunos iban de gala.","La mayoría de los invitados llevaban ropa casual (la fiesta era informal), pero algunos iban de gala.","La mayoría (la fiesta era informal) de los invitados llevaban ropa casual, pero algunos iban de gala."],1,-1,""],
    [43,1,"Elija la oración que está escrita correctamente.",["El sabio escosés vivía sobre la colina, bastante cerca del castillo.","El sabio escocéz vivía sobre la colina, bastante cerca del castillo.","El sabio escocés vivía sobre la colina, bastante cerca del castillo."],2,-1,""],
    [44,1,"Complete el fragmento con las grafías correctas.<br><br>Los hombres escoce_es utili_an unas faldas masculinas llamadas “kilt”, una prenda tradi_ional que actualmente sólo se emplea en oca__iones especiales.",["c – z – c – s","s – z – c – s","z – s – c – s"],1,-1,""],
    [45,1,"Un profesor de preparatoria dejó a sus alumnos escribir un artículo de opinión sobre el mundial de fútbol, ¿cuál de los siguientes tres casos resulta mejor?",["El fútbol es bien aburrido. Yo sé que es el deporte más jugado a nivel mundial, pero eso no significa que le guste a todo mundo. Es cierto que hacer deporte es importante para mantenerse saludable, pero más allá de ello no veo por qué tanto alboroto por veinte monitos corriendo detrás de una pelota. No digo que sea malo pero me pregunto si no hay mejores espectáculos ni asuntos más importantes a los cuales prestarles atención.","El fútbol es un deporte de dioses, pero también los humanos lo podemos jugar, y, por ocasiones, nos acercamos a ser divinos. Yo desde chiquito ya jugaba futbol, y siempre he sido bueno para jugarlo, además, mi videojuego favorito es FIFA. A mi papá y a mi abuelo igual les encanta, somos grandes aficionados y desde hace generaciones le vamos a las Chivas. Cuando hay mundial, en mi casa no se va al trabajo ni a la escuela, sólo se ve, se come y se respira el fut, el mejor deporte del mundo.","El fútbol es sin duda el deporte más importante por ser el más popular. Opiniones aparte, esto resulta un fenómeno interesante y un espectáculo ciertamente disfrutable. Sin embargo, el fútbol es una especie de rehén aunque nadie lo perciba: es un rehén mediático que nos es puesto en la cara para perder de vista otros asuntos y es un rehén del capitalismo, que encontró en él a una de sus varias gallinas de los huevos de oro. En todo caso, el fútbol no es algo que ocurre exclusivamente en la cancha del mundial o en una carísima playera oficial, sino una forma en que se manifiesta la pasión de la gente, su amor al deporte y al juego."],2,-1,""],
    [46,1,"Señale la oración acentuada de forma correcta.",["La manzana es una fruta que presenta una diversidad única.","La manzána es una fruta que presenta una diversidad única.","La manzana es una fruta que presenta una diversidad uníca."],0,-1,""],
    [47,1,"Señale la oración acentuada de forma correcta.",["La encuesta mostro un resultado contrarío al que se esperaba.","El 80% de los estudiantes de preparatoria no sabe que carrera quiere estudiar.","Llegado el momento, es difícil tomar una decisión tan trascendental."],2,-1,""],
    [48,1,"Complete el fragmento con la opción escrita correctamente.<br><br>Cuando te _______ resaca, lo más importante es rehidratarte, es por ______ que _____sentimos tan mal cuando ocurre, porque estamos deshidratados.",["dé – esto – lo","de – eso - nos","dé – ello – nos"],2,-1,""],
    [49,1,"Señale la oración acentuada de forma correcta.",["El ganador del mejor álbum del año dejo insatisfechos a muchos fans.","Es increíble lo que se puede lograr con un poco de esfuerzo y dedicación.","El color amárillo tipico de los canarios es uno de los mas bellos."],1,-1,""],
    [50,1,"Seleccione la opción cuyo significado es equivalente a la palabra marcada en negritas.<br><br>Durante la competencia de ajedrez, Valeria demostró ser una jugadora muy sagaz, pues anticipó varios movimientos de su rival.",["distraída","astuta","prudente"],1,-1,""],
    [51,1,"Complete el fragmento con la opción escrita correctamente.<br><br>___ pastel de cumpleaños que compraron para ____ estaba delicioso, pero más que ____ pastel fue la sorpresa lo que le _____.",["El – el – el – encantaba","El – él – el – encantó","Él – el – él – encanto"],1,-1,""],
    [52,1,"Elija la oración que está escrita correctamente.",["Crecer en un orfelinato no había sido fácil, pero tampoco fue tan complicado como para otras personas.","Crecer en un horfelinato no había sido fácil, pero tampoco fue tan complicado como para otras personas.","Crecer en un orfelinato no había sido fásil, pero tampoco fue tan complicado como para otras personas."],0,-1,""],
    [53,1,"¿Qué oración que tiene una relación correcta entre las palabras?",["La mayoría de los reptiles es de sangre fría porque no producen solos el calor interno suficiente.","El grueso de los músicos permaneció en silencio durante la ceremonia oficial.","Una gran cantidad de documentos históricos permanece guardadas en archivos subterráneos."],1,-1,""],
    [54,1,"Elija la oración puntuada de manera correcta.",["Ana, Lucía, Itzel, vengan por favor.","Ana, Lucía, Itzel. Vengan por favor.","Ana, Lucía, Itzel vengan, por favor."],0,-1,""],
    [55,1,"Complete el enunciado con la expresión que le da sentido.<br><br>Hay algunas cosas que solemos hacer de manera errónea pero nadie lo sabe, ________, acostumbramos servir la leche de cartón al revés de como es debido.",["Más bien","Por ejemplo","En cambio"],1,-1,""],
    [56,1,"Seleccione las palabras cuyo significado se opone en la oración.<br><br>El tono satinado (que es brillante) en el acabado de instrumentos musicales como guitarras y bajos es más popular que el tono mate (que es opaco), sin embargo el tono mate me parece más elegante.",["Popular – Elegante","Guitarras – Bajos","Satinado – Mate"],2,-1,""],
    [57,1,"Complete el fragmento con las grafías correctas.<br><br>El resultado del a__idente no puede resumirse sino en una sola palabra: atro_. El desla_e provocó que varios vehículos quedasen atrapados bajo kilos de gra_a; por fortuna, las pérdidas fueron sólo materiales.",["cc – s – v – b","x – z – b – v","cc – z – v – v"],2,-1,""],
    [58,1,"¿Qué oración que tiene una relación correcta entre las palabras?",["Carla, Paola y Betsy participaron en un torneo el año pasado, y volverán a competir los tres este verano.","La casa permanece vacía, cuentan que por las noches aparecen sombras extrañas.","Si mi primo termina su tarea temprano, le llevaré al cine el fin de semana."],1,-1,""],
    [59,1,"Elija la oración puntuada de manera correcta.",["No me gustan los nopales; sin embargo, puedo llegar a comerlos.","A la mayoría de las personas; les gustan mucho los perros.","Aunque no lo creas; yo también me equivoco a veces."],0,-1,""],
    [60,1,"Señale la oración acentuada de forma correcta.",["La secuencia numerica del examen fue sumamente difícil de resolver.","La secuencia numérica del examen fue sumamente dificíl de resolver.","La secuencia numérica del examen fue sumamente difícil de resolver."],2,-1,""],
    [61,2,"Dados los polinomios siguientes, encuentra A - B - C.<br><br>A = -3x + 4y + 2<br>B = -2x + y - 1<br>C = 7x",["-8x + 3y + 3","-8x + 5y + 3","-4x + 3y + 2"],0,-1,"Se restan los polinomios término a término, cuidando que el signo menos cambia todos los signos de B y de C."],
    [62,2,"¿Qué opción es equivalente a la expresión (2) (-x + 7y) (-x + 7y) (8)?",["(-16x + 7y)2","(4x + 28y)2","(-4x + 28y)2"],2,-1,"2 · 8 = 16, y 16(−x + 7y)² = (−4x + 28y)²."],
    [63,2,"En la gráfica se muestra la representación de la parábola y = x².<br><br>La representación gráfica de y = -(x + 2)² se obtiene desplazando la gráfica original dos unidades hacia _____ y haciendo que la parábola abra hacia _____.",["la izquierda - arriba","la izquierda - abajo","la derecha - abajo"],1,-1,"(x + 2)² desplaza 2 unidades a la izquierda; el signo negativo hace que abra hacia abajo."],
    [64,2,"Calcula el valor de x que hace que la proporción AB/BC = 5 se cumpla.",["5","2","1"],2,-1,"(x + 9)/(2x) = 5 → x + 9 = 10x → x = 1."],
    [65,2,"En la tabla se muestran los datos sobre las características socioeconómicas de una población.<br><div class=\"ea-tabla\"><table><thead><tr><th>Tipo de vivienda</th><th>Vivienda habitada</th><th>Dispone de agua potable</th></tr></thead><tbody><tr><td>Techo de lámina</td><td>600,000</td><td>235,000</td></tr><tr><td>Techo de ladrillo</td><td>422,000</td><td>85,000</td></tr></tbody></table></div><br>¿Cuál es la tasa de viviendas con techo de ladrillo que cuentan con agua potable?",["24 de cada 100","18 de cada 100","20 de cada 100"],2,-1,"85 000 / 422 000 ≈ 0.20, es decir, 20 de cada 100."],
    [66,2,"Selecciona el valor de x para que la siguiente igualdad se cumpla:<br><br>( ˣ√n )¹⁸ = n⁶",["7","2","3"],2,-1,"La raíz x-ésima de n elevada a 18 es n^(18/x) = n⁶, así que x = 3."],
    [67,2,"En una circunferencia de radio 6 cm, el ángulo central que determina el arco AB mide 150°.<br><br>¿Cuál es la longitud del arco AB?",["5 π","5/2 π","5/3 π"],0,-1,"Arco = (150/360) · 2π · 6 = 5π cm."],
    [68,2,"Con base en la ecuación 3x + 7y = 17, ¿cuál oración es cierta?",["Una solución es (1, 2)","La solución es (1, 2)","La solución es (2, 1)"],0,-1,"3(1) + 7(2) = 17, así que (1, 2) es una solución; la ecuación tiene infinitas."],
    [69,2,"Diego va a comprar artículos deportivos. Una sudadera cuesta $248.75, pero tendrá 20% de descuento; unos tenis cuestan $689.40 y les aplicarán 35% de rebaja.<br><br>Al momento de pagar, le informan que todas las sudaderas tienen un 15% de descuento adicional sobre el precio ya rebajado.<br><br>¿Cuál es la cantidad aproximada que Diego pagará si compra ambos artículos?",["$617.26","$570.38","$610.00"],0,-1,"Sudadera: 248.75 · 0.80 · 0.85 = 169.15. Tenis: 689.40 · 0.65 = 448.11. Total: $617.26."],
    [70,2,"Un reloj tiene radio de 10 cm y otro de 25 cm.<br><br>En el primero, la manecilla gira de las 2:00 a las 5:00. En el segundo, gira de las 8:00 a las 11:00.<br><br>¿Cuál afirmación es correcta?",["El segundo reloj recorre un mayor ángulo porque su radio es mayor.","Ambos recorren la misma distancia porque giran el mismo número de horas.","Ambos giran el mismo ángulo."],2,-1,"En ambos relojes la manecilla avanza 3 horas (90°); el radio no cambia el ángulo."],
    [71,2,"¿Qué ruta se debe seguir para llegar del punto A al punto B? Tome como referencia las cuadras del lado izquierdo del viajante.",["Recorrer 3 cuadras al noroeste, 6 cuadras al suroeste y 1 cuadra al sur.","Recorrer 3 cuadras al suroeste, 6 cuadras al sureste y 1 cuadra al este.","Recorrer 7 cuadras al sureste y 1 cuadra al norte."],1,-1,"Con el norte a la derecha, el suroeste queda arriba a la izquierda y el sureste abajo a la izquierda."],
    [72,2,"¿Cuántos ejes de simetría tiene la figura si se considera que las regiones deben coincidir tanto en forma como en color?",["4","2","1"],2,-1,"Solo el eje horizontal hace coincidir forma y color."],
    [73,2,"El cuadrado de la figura se encuentra inscrito en una circunferencia cuyo radio mide 6 cm. Si el cuadro tiene lados iguales a 6√2 cm, ¿cuánto mide el área sombreada?",["36 cm²","72 cm²","60 cm²"],1,-1,"Área sombreada = área del cuadrado = (6√2)² = 72 cm²."],
    [74,2,"Selecciona la media aritmética del siguiente conjunto:<br><br>6, 7, 4, 2, 4, 9, 4, 6, 10, 1, 2",["4","5","5.5"],1,-1,"La suma es 55 y hay 11 datos: 55 / 11 = 5."],
    [75,2,"¿Cuál de las siguientes figuras tiene un área de 8 unidades cuadradas?",["U","T","N"],1,-1,"T encierra 8 unidades cuadradas; U encierra 9 y N, 7.5."],
    [76,2,"Una familia está conformada por el papá, la mamá y 3 hijos. Para entrar al parque de diversiones se forman en una fila. Si la mamá se forma al inicio y el papá al final, ¿cuál es el diagrama de árbol que indica los diferentes acomodos que pudieron tener?",[{"img":"76A"},{"img":"76B"},{"img":"76C"}],1,-1,"Con mamá al inicio y papá al final, los tres hijos se ordenan de 3! = 6 formas."],
    [77,2,"Identifique el punto (x, y, z) que satisface el sistema de ecuaciones.<br><br>x + y + z = 6<br>2x - y + z = 6<br>x + 2y - z = 1",["(2, 1, 3)","(1, 2, 3)","(3, 1, 2)"],0,-1,"Al sustituir (2, 1, 3): 6, 6 y 1; cumple las tres ecuaciones."],
    [78,2,"La siguiente gráfica de barras muestra información sobre las mascotas que tienen los habitantes en un condominio.<br><br>¿Cuál gráfico circular representa de manera equivalente la información?",[{"img":"78A"},{"img":"78B"},{"img":"78C"}],2,-1,"Total 200: Perros 60 (30 %), Gatos 50 (25 %), Canario 40 (20 %), Peces 30 (15 %), Cobaya 20 (10 %)."],
    [79,2,"De acuerdo con los datos, ¿cuál es el modelo que representa el costo del viaje en función de los kilómetros recorridos?<br><div class=\"ea-tabla\"><table><thead><tr><th>Kilómetros</th><th>Costo</th></tr></thead><tbody><tr><td>2</td><td>41.5</td></tr><tr><td>5</td><td>62.5</td></tr><tr><td>8</td><td>83.5</td></tr><tr><td>11</td><td>104.5</td></tr><tr><td>14</td><td>125.5</td></tr></tbody></table></div>",["y = 7x + 25.5","y = 6.5x + 30","y = 7x + 27.5"],2,-1,"La pendiente es (62.5 − 41.5)/3 = 7 y la ordenada al origen es 27.5."],
    [80,2,"La siguiente tabla muestra el peso de paquetes enviados por una empresa.<br><div class=\"ea-tabla\"><table><thead><tr><th>Peso kg</th><th>Paquetes</th></tr></thead><tbody><tr><td>1</td><td>3</td></tr><tr><td>2</td><td>5</td></tr><tr><td>3</td><td>8</td></tr><tr><td>4</td><td>10</td></tr><tr><td>5</td><td>7</td></tr><tr><td>6</td><td>6</td></tr><tr><td>7</td><td>11</td></tr></tbody></table></div><br>Calcule el decil 7.",["4 kg","5 kg","6 kg"],2,-1,"Hay 50 paquetes; el 70 % es el dato 35. Las frecuencias acumuladas son 3, 8, 16, 26, 33, 39: cae en 6 kg."],
    [81,2,"Al lanzar dos dados de seis caras, la probabilidad de que la suma de ambas caras superiories sea 12 es ________ la probabilidad de que la suma sea 2.",["mayor que","menor que","igual que"],2,-1,"Solo (6,6) suma 12 y solo (1,1) suma 2: ambas tienen probabilidad 1/36."],
    [82,2,"¿Cuál de los siguientes conjuntos presenta la desviación estándar menor?",["{10, 10, 11, 12, 12, 13, 14}","{10, 11, 12, 13, 14, 15, 15}","{8, 10, 11, 12, 13, 14, 16}"],0,-1,"El conjunto con los datos más cercanos a su media tiene la menor desviación estándar."],
    [83,2,"En un dado alterado, la probabilidad de obtener al número 2 es 5 veces la probabilidad de obtener cualquier otro número restante, ¿cuál es la probabilidad de obtener al 1?",["1/10","5/7","3/5"],0,-1,"Si cada otra cara tiene probabilidad p: 5p + 5p = 1, p = 1/10."],
    [84,2,"Un avión asciende en línea recta formando un ángulo de 45° con el suelo y recorre 70 m en esa trayectoria.<br><br>¿Cuál es la altura alcanzada?<br><br>Tome como referencia los siguientes valores:<br>Sen 45° = 0.71<br>Cos 45° = 0.71<br>Tan 45° = 1",["49.7 m","35 m","70 m"],0,-1,"Altura = 70 · sen 45° = 70 · 0.71 = 49.7 m."],
    [85,2,"La siguiente gráfica representa la función cuadrática y = -(x - 2)².<br><br>Selecciona la representación de la función y = -(x - 2 - 1)².",[{"img":"85A"},{"img":"85B"},{"img":"85C"}],2,-1,"y = −(x − 3)² tiene su vértice en x = 3 y abre hacia abajo."],
    [86,2,"El nivel de agua de un acuario no debe superar 75.2 litros para evitar derrames.<br><br>¿Cuál desigualdad representa esta situación?",["x ≥ 75.2","x ≤ 75.2","x > 75.2"],1,-1,"«No debe superar» significa menor o igual: x ≤ 75.2."],
    [87,2,"La gráfica representa la cantidad de productos y el precio por dicha cantidad. ¿Qué producto es más barato?",["B","A","C"],1,-1,"La recta con menor pendiente (A) tiene el menor precio por producto."],
    [88,2,"A partir del siguiente triángulo, calcule sec(x).",["12/13","13/5","13/12"],1,-1,"El cateto adyacente a x mide √(13² − 12²) = 5, así que sec x = 13/5."],
    [89,2,"Completa la oración con la unidad de medida correspondiente y la estimación faltante.<br><br>Una planta de bambú crece en promedio 12 ______ por semana. Si actualmente mide 1.80 m, significa que ha crecido durante ______ semanas.",["cm, 15","mm, 150","cm, 150"],0,-1,"1.80 m = 180 cm y 180 / 12 = 15 semanas."],
    [90,2,"La siguiente gráfica representa la parábola y = 2x² + 8x.<br><br>Selecciona la relación correcta entre las funciones y sus gráficas:<br><br>1. f(x) ---> a. 2x² + 8x + 1<br>2. g(x) ---> b. 2x² - 8x<br>3. h(x) ---> c. -2x² - 8x - 2",["1c, 2a, 3b","1b, 2c, 3a","1b, 2a, 3c"],1,-1,"f(x) = 2x² − 8x, g(x) = −2x² − 8x − 2 y h(x) = 2x² + 8x + 1."]
  ];

  const armar = (row, r) => {
    const [num, , q, ops, ok, lec, e] = row;
    const textos = ops.map((o) => (typeof o === 'string' ? o : OPC[o.img]()));
    const orden = r.shuffle(textos.map((_, i) => i));
    const item = { id: 'uv:' + num, materia: 'uv', q, e, fig: FIG[num] ? FIG[num]() : null, o: orden.map((i) => textos[i]), c: orden.indexOf(ok) };
    if (lec >= 0) {
      item.pid = 'uv:lec' + lec;
      item.lec = { id: item.pid, titulo: LECTURAS[lec][0], texto: LECTURAS[lec][1] };
    }
    return item;
  };

  // Cambia el orden sin separar las preguntas de una misma lectura.
  const seccion = (idx) => (r) => {
    const bloques = new Map();
    DATA.filter((row) => row[1] === idx).forEach((row) => {
      const clave = row[5] >= 0 ? 'l' + row[5] : 'q' + row[0];
      if (!bloques.has(clave)) bloques.set(clave, []);
      bloques.get(clave).push(row);
    });
    return r.shuffle(Array.from(bloques.values())).flat().map((row) => armar(row, r));
  };

  EA.uvBlueprint = {
    opciones: 3,
    secciones: [
      { nombre: 'Comprensión lectora', n: 30, fijo: seccion(0) },
      { nombre: 'Redacción indirecta', n: 30, fijo: seccion(1) },
      { nombre: 'Pensamiento matemático', n: 30, fijo: seccion(2) }
    ]
  };
})();
