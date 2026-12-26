/* Reactivos de geografía sobre mapas (requiere mapas.js). */
(function () {
  'use strict';
  const EA = window.EA;
  const F = EA.fig;
  const G = EA.gen;
  if (!EA.mapas) return;

  // [nombre en el archivo, nombre en español, continente]
  const PAISES = [
    ['Brazil', 'Brasil', 'América del Sur'], ['Argentina', 'Argentina', 'América del Sur'], ['Chile', 'Chile', 'América del Sur'], ['Peru', 'Perú', 'América del Sur'], ['Colombia', 'Colombia', 'América del Sur'], ['Venezuela', 'Venezuela', 'América del Sur'],
    ['Canada', 'Canadá', 'América del Norte'], ['United States of America', 'Estados Unidos', 'América del Norte'], ['Mexico', 'México', 'América del Norte'], ['Cuba', 'Cuba', 'América del Norte'],
    ['France', 'Francia', 'Europa'], ['Spain', 'España', 'Europa'], ['Germany', 'Alemania', 'Europa'], ['Italy', 'Italia', 'Europa'], ['United Kingdom', 'Reino Unido', 'Europa'], ['Sweden', 'Suecia', 'Europa'], ['Norway', 'Noruega', 'Europa'], ['Poland', 'Polonia', 'Europa'], ['Ukraine', 'Ucrania', 'Europa'],
    ['Egypt', 'Egipto', 'África'], ['Nigeria', 'Nigeria', 'África'], ['South Africa', 'Sudáfrica', 'África'], ['Algeria', 'Argelia', 'África'], ['Morocco', 'Marruecos', 'África'], ['Kenya', 'Kenia', 'África'], ['Madagascar', 'Madagascar', 'África'],
    ['China', 'China', 'Asia'], ['India', 'India', 'Asia'], ['Japan', 'Japón', 'Asia'], ['Saudi Arabia', 'Arabia Saudita', 'Asia'], ['Iran', 'Irán', 'Asia'], ['Turkey', 'Turquía', 'Asia'], ['Indonesia', 'Indonesia', 'Asia'], ['Kazakhstan', 'Kazajistán', 'Asia'], ['Mongolia', 'Mongolia', 'Asia'], ['Pakistan', 'Pakistán', 'Asia'],
    ['Australia', 'Australia', 'Oceanía'], ['New Zealand', 'Nueva Zelanda', 'Oceanía']
  ];
  const CAPITALES = {
    Aguascalientes: 'Aguascalientes', 'Baja California': 'Mexicali', 'Baja California Sur': 'La Paz', Campeche: 'San Francisco de Campeche', Chiapas: 'Tuxtla Gutiérrez', Chihuahua: 'Chihuahua', Coahuila: 'Saltillo', Colima: 'Colima', Durango: 'Victoria de Durango', Guanajuato: 'Guanajuato', Guerrero: 'Chilpancingo', Hidalgo: 'Pachuca', Jalisco: 'Guadalajara', 'Michoacán': 'Morelia', Morelos: 'Cuernavaca', 'México': 'Toluca', Nayarit: 'Tepic', 'Nuevo León': 'Monterrey', Oaxaca: 'Oaxaca de Juárez', Puebla: 'Puebla', 'Querétaro': 'Santiago de Querétaro', 'Quintana Roo': 'Chetumal', 'San Luis Potosí': 'San Luis Potosí', Sinaloa: 'Culiacán', Sonora: 'Hermosillo', Tabasco: 'Villahermosa', Tamaulipas: 'Ciudad Victoria', Tlaxcala: 'Tlaxcala', Veracruz: 'Xalapa', 'Yucatán': 'Mérida', Zacatecas: 'Zacatecas'
  };
  const estados = EA.mapas.mexico.filter((e) => CAPITALES[e.n]);

  const draw = (list, viewW, viewH, isSel, sel, label) => {
    let s = '';
    list.forEach((f) => {
      s += F.path(f.d, isSel(f) ? { fill: F.colors[3], fo: 0.9, w: 0.8 } : { fill: 'currentColor', fo: 0.06, w: 0.6 });
    });
    if (sel) s += F.circle(sel.c[0], sel.c[1], 20, { color: F.colors[3], w: 2 });
    return F.svg(viewW, viewH, s, label).replace('class="ea-fig"', 'class="ea-fig ea-mapa"');
  };
  const mapaMundo = (name) => draw(EA.mapas.mundo, 720, 370, (f) => f.n === name, EA.mapas.mundo.find((f) => f.n === name), 'Mapa del mundo con un país resaltado');
  const mapaMexico = (name) => draw(EA.mapas.mexico, 640, 420, (f) => f.n === name, null, 'Mapa de México con un estado resaltado');
  const others = (r, list, ok, n) => r.sample(list.filter((x) => x !== ok), n || 4);

  G('geografia', 'pais', (r) => {
    const p = r.pick(PAISES);
    const same = PAISES.filter((x) => x[2] === p[2] && x !== p).map((x) => x[1]);
    const pool = same.length >= 4 ? same : same.concat(PAISES.filter((x) => x[2] !== p[2]).map((x) => x[1]));
    return { q: '¿Qué país aparece resaltado en el mapa?', fig: mapaMundo(p[0]), ok: p[1], d: r.sample(pool, 4), e: 'El país resaltado es ' + p[1] + ', en ' + p[2] + '.' };
  });

  G('geografia', 'continente', (r) => {
    const p = r.pick(PAISES);
    const cont = ['América del Norte', 'América del Sur', 'Europa', 'África', 'Asia', 'Oceanía'];
    return { q: '¿En qué región del mundo se ubica el país resaltado en el mapa?', fig: mapaMundo(p[0]), ok: p[2], d: others(r, cont, p[2]), e: 'Se trata de ' + p[1] + ' (' + p[2] + ').' };
  });

  const nombre = (n) => (n === 'México' ? 'Estado de México' : n);

  G('geografia', 'estado', (r) => {
    const e = r.pick(estados);
    return { q: '¿Qué estado de México aparece resaltado?', fig: mapaMexico(e.n), ok: nombre(e.n), d: others(r, estados.map((x) => nombre(x.n)), nombre(e.n)), e: 'El estado resaltado es ' + nombre(e.n) + '.' };
  });

  G('geografia', 'capital', (r) => {
    const e = r.pick(estados.filter((x) => CAPITALES[x.n] !== x.n));
    return { q: '¿Cuál es la capital del estado resaltado en el mapa?', fig: mapaMexico(e.n), ok: CAPITALES[e.n], d: others(r, estados.map((x) => CAPITALES[x.n]), CAPITALES[e.n]), e: nombre(e.n) + ' tiene por capital ' + CAPITALES[e.n] + '.' };
  });
})();
