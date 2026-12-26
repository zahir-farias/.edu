/* Catálogo de universidades y estructura de cada simulador. */
(function () {
  'use strict';
  const EA = window.EA;

  const sec = (nombre, n, materias, extra) => Object.assign({ nombre, n, materias }, extra);
  const lect = (nombre, n, grupo, extra) => Object.assign({ nombre, n, lectura: grupo }, extra);

  /* Cada simulador pide solo los reactivos que cuentan para su institución.
     El inglés diagnóstico (diagnostico:true) es opcional y los bancos funcionan como almacén. */

  // ---------- EXANI-II (guía Ceneval para el sustentante, 2025) ----------
  EA.modulosExani = {
    administracion: ['Administración', ['administracion']],
    aritmetica: ['Aritmética', ['aritmetica']],
    biologia: ['Biología', ['biologia']],
    calculo: ['Cálculo diferencial e integral', ['calculo']],
    salud: ['Ciencias de la salud', ['salud']],
    derecho: ['Derecho', ['derecho']],
    economia: ['Economía', ['economia']],
    filosofia: ['Filosofía', ['filosofia']],
    fisica: ['Física', ['fisica']],
    historia: ['Historia', ['historia_un', 'historia_mx']],
    literatura: ['Literatura', ['literatura']],
    financieras: ['Matemáticas financieras', ['financieras']],
    probabilidad: ['Probabilidad y estadística', ['probabilidad']],
    psicologia: ['Psicología', ['psicologia']],
    quimica: ['Química', ['quimica']],
    premedicina: ['Premedicina (módulo único de 48)', ['biologia', 'quimica', 'salud', 'fisica']]
  };

  const exani = (modulos) => {
    const secciones = [
      lect('Comprensión lectora', 30, 'lectura'),
      sec('Redacción indirecta', 30, ['redaccion', 'espanol']),
      sec('Pensamiento matemático', 30, ['aritmetica', 'algebra', 'geometria', 'probabilidad', 'razonamiento'])
    ];
    modulos.forEach((k) => {
      const m = EA.modulosExani[k];
      secciones.push(sec('Módulo: ' + m[0].replace(' (módulo único de 48)', ''), k === 'premedicina' ? 48 : 24, m[1]));
    });
    secciones.push(inglesDiag);
    return { opciones: 3, secciones };
  };

  const inglesDiag = sec('Inglés (diagnóstico)', 30, ['ingles'], { diagnostico: true });

  const AREAS_EXANI = [
    { id: 'ingenieria', nombre: 'Ingenierías y exactas', modulos: ['calculo', 'fisica'] },
    { id: 'salud', nombre: 'Medicina y salud', modulos: ['premedicina'] },
    { id: 'biologicas', nombre: 'Biológicas y agropecuarias', modulos: ['biologia', 'quimica'] },
    { id: 'economico', nombre: 'Económico-administrativas', modulos: ['administracion', 'probabilidad'] },
    { id: 'sociales', nombre: 'Derecho y ciencias sociales', modulos: ['derecho', 'historia'] },
    { id: 'humanidades', nombre: 'Humanidades y educación', modulos: ['literatura', 'filosofia'] },
    { id: 'conducta', nombre: 'Psicología y trabajo social', modulos: ['psicologia', 'salud'] }
  ];

  // ---------- UNAM (guías 2026 por área) ----------
  const unam = (esp, fis, mat, lit, geo, bio, qui, hu, hm, filo) => {
    const s = [
      sec('Español', esp, ['espanol', 'redaccion', 'vocabulario']),
      sec('Física', fis, ['fisica']),
      sec('Matemáticas', mat, ['aritmetica', 'algebra', 'geometria', 'trigonometria', 'analitica', 'calculo', 'probabilidad']),
      sec('Literatura', lit, ['literatura']),
      sec('Geografía', geo, ['geografia']),
      sec('Biología', bio, ['biologia']),
      sec('Química', qui, ['quimica']),
      sec('Historia Universal', hu, ['historia_un']),
      sec('Historia de México', hm, ['historia_mx'])
    ];
    if (filo) s.splice(7, 0, sec('Filosofía', filo, ['filosofia']));
    return { opciones: 4, secciones: s };
  };

  // ---------- UAM (guías oficiales por división) ----------
  const UAM_VERBAL = ['espanol', 'redaccion', 'vocabulario'];
  const UAM_MATE = ['razonamiento', 'aritmetica', 'algebra'];
  const uam = (conocimientos, simbolico) => ({
    opciones: 5,
    secciones: [
      lect('Razonamiento verbal: comprensión lectora', 10, 'lectura'),
      sec('Razonamiento verbal: comunicación escrita', simbolico ? 20 : 30, UAM_VERBAL),
      sec('Razonamiento matemático', simbolico ? 20 : 30, UAM_MATE)
    ].concat(simbolico ? [sec('Razonamiento simbólico-abstracto', 20, ['abstracto'])] : [], conocimientos)
  });

  // ---------- IPN (temario oficial; reparto de 140 según fuentes de preparación) ----------
  const ipn = (mat, escrita, hist, bio, qui, fis) => ({
    opciones: 4,
    secciones: [
      sec('Matemáticas', mat, ['razonamiento', 'algebra', 'geometria', 'trigonometria', 'analitica', 'calculo', 'probabilidad']),
      lect('Comunicación: competencia lectora', 20, 'lectura'),
      sec('Comunicación: competencia escrita', escrita, ['espanol', 'redaccion', 'vocabulario']),
      sec('Inglés', 10, ['ingles']),
      sec('Historia y entorno socioeconómico de México', hist, ['historia_mx', 'civica', 'economia']),
      sec('Biología', bio, ['biologia']),
      sec('Química', qui, ['quimica']),
      sec('Física', fis, ['fisica'])
    ]
  });

  // ---------- BUAP (EXANI-II-EPIU, 2026) ----------
  const buap = (general, area) => ({
    opciones: 3,
    secciones: [
      lect('Comprensión lectora', 30, 'lectura'),
      sec('Redacción indirecta', 30, ['redaccion', 'espanol', 'vocabulario']),
      sec('Pensamiento matemático', 30, ['aritmetica', 'algebra', 'geometria', 'probabilidad', 'razonamiento']),
      sec('Habilidades blandas y toma de decisiones', 22, ['blandas']),
      sec('Módulo general', 24, general),
      sec('Módulo del área', 24, area),
      inglesDiag
    ]
  });
  const EXPERIMENTALES = ['biologia', 'quimica', 'fisica'];
  const SOCIALES = ['historia_mx', 'historia_un', 'civica', 'geografia'];

  // ---------- TecNM (EVALUATEC, formato de 100) ----------
  const tecnm = (area) => ({
    opciones: 4,
    secciones: [
      lect('Comprensión lectora', 20, 'lectura'),
      sec('Estructura de la lengua', 20, ['espanol', 'redaccion', 'vocabulario']),
      sec('Matemáticas', 20, ['aritmetica', 'algebra', 'geometria', 'trigonometria', 'analitica']),
      sec('Razonamiento matemático', 15, ['razonamiento', 'probabilidad']),
      sec('Conocimientos de la carrera', 25, area)
    ]
  });

  const URL_EXANI = 'https://www.ceneval.edu.mx/';

  // Las páginas que solo listan universidades no cargan el banco UV.
  const uvBp = EA.uvBlueprint && { opciones: 3, secciones: EA.uvBlueprint.secciones.concat([inglesDiag]) };

  EA.universidades = [
    {
      id: 'uv', sigla: 'UV', nombre: 'Universidad Veracruzana', color: '#2563eb', examen: 'EXANI-II', minutos: 180, confianza: 'oficial',
      nota: 'La guía EXANI-II (2024) indica 120 reactivos en 3 horas: 90 que cuentan (lectura, redacción y matemáticas) y 30 de inglés diagnóstico, sin módulos. Las 90 salen del banco UV.',
      fuente: ['Universidad Veracruzana', 'https://www.uv.mx/escolar/'],
      creditos: { texto: 'Banco recopilado gracias al Profe Cristian.', url: 'https://www.youtube.com/@ProfeCristian' },
      variantes: [{ id: 'general', nombre: 'Examen UV', bp: uvBp }]
    },
    {
      id: 'unam', sigla: 'UNAM', nombre: 'Universidad Nacional Autónoma de México', color: '#1e3a8a', examen: 'Examen de selección UNAM', minutos: 180, confianza: 'oficial',
      nota: '120 reactivos de opción múltiple; la distribución por materia cambia según el área.',
      fuente: ['Guías UNAM para preparar el examen de selección', 'https://www.dgae.unam.mx/'],
      variantes: [
        { id: 'a1', nombre: 'Área 1 · Físico-Matemáticas e Ingenierías', bp: unam(18, 16, 26, 10, 10, 10, 10, 10, 10) },
        { id: 'a2', nombre: 'Área 2 · Biológicas, Químicas y de la Salud', bp: unam(18, 12, 24, 10, 10, 13, 13, 10, 10) },
        { id: 'a3', nombre: 'Área 3 · Ciencias Sociales', bp: unam(18, 10, 24, 10, 10, 10, 10, 14, 14) },
        { id: 'a4', nombre: 'Área 4 · Humanidades y Artes', bp: unam(18, 10, 22, 10, 10, 10, 10, 10, 10, 10) }
      ]
    },
    {
      id: 'ipn', sigla: 'IPN', nombre: 'Instituto Politécnico Nacional', color: '#7f1d1d', examen: 'Examen de admisión IPN', minutos: 180, confianza: 'estimada',
      nota: '140 reactivos en 3 horas. Las materias siguen el temario oficial; el reparto por rama viene de fuentes de preparación, no del IPN.',
      fuente: ['Temario IPN nivel superior', 'https://www.ipn.mx/dae/'],
      variantes: [
        { id: 'icfm', nombre: 'Ingeniería y Ciencias Físico Matemáticas', bp: ipn(37, 20, 10, 9, 17, 17) },
        { id: 'cmb', nombre: 'Ciencias Médico Biológicas', bp: ipn(33, 20, 10, 17, 17, 13) },
        { id: 'csa', nombre: 'Ciencias Sociales y Administrativas', bp: ipn(35, 25, 20, 10, 10, 10) }
      ]
    },
    {
      id: 'uam', sigla: 'UAM', nombre: 'Universidad Autónoma Metropolitana', color: '#c2410c', examen: 'Examen de selección UAM', minutos: 180, confianza: 'parcial',
      nota: '120 reactivos de cinco opciones en 3 horas (guía oficial de la UAM). El reparto entre secciones es aproximado.',
      fuente: ['Guías UAM por división académica', 'https://www.admision.uam.mx/'],
      variantes: [
        { id: 'cbi', nombre: 'Ciencias Básicas e Ingeniería', bp: uam([sec('Matemáticas', 30, ['algebra', 'geometria', 'trigonometria', 'analitica', 'calculo']), sec('Física', 15, ['fisica']), sec('Química', 5, ['quimica'])], false) },
        { id: 'cbs', nombre: 'Ciencias Biológicas y de la Salud', bp: uam([sec('Biología', 22, ['biologia']), sec('Química', 14, ['quimica']), sec('Matemáticas', 7, ['algebra', 'probabilidad']), sec('Física', 7, ['fisica'])], false) },
        { id: 'csh', nombre: 'Ciencias Sociales y Humanidades', bp: uam([sec('Literatura', 8, ['literatura']), sec('Historia de México', 10, ['historia_mx']), sec('Historia Universal', 10, ['historia_un']), sec('Formación cívica y política', 8, ['civica']), sec('Filosofía', 8, ['filosofia']), sec('Matemáticas', 6, ['aritmetica', 'geometria', 'analitica'])], false) },
        { id: 'cad', nombre: 'Ciencias y Artes para el Diseño', bp: uam([sec('Matemáticas', 16, ['aritmetica', 'algebra', 'geometria', 'trigonometria', 'analitica']), sec('Fundamentos de física', 8, ['fisica']), sec('Contexto histórico y diseño', 26, ['arte'])], true) }
      ]
    },
    {
      id: 'buap', sigla: 'BUAP', nombre: 'Benemérita Universidad Autónoma de Puebla', color: '#075985', examen: 'EXANI-II-EPIU', minutos: 300, confianza: 'estimada',
      nota: 'Desde 2026 se reportan 190 reactivos en 5 horas; aquí respondes 160 y el inglés es opcional. No encontramos publicación oficial de si las 22 de habilidades blandas puntúan. Los módulos dependen de tu carrera y Medicina aplica otra versión.',
      fuente: ['Admisión BUAP', 'https://admision.buap.mx/'],
      variantes: [
        { id: 'ingenieria', nombre: 'Ingeniería y exactas', bp: buap(EXPERIMENTALES, ['calculo', 'trigonometria', 'fisica']) },
        { id: 'salud', nombre: 'Ciencias naturales y de la salud', bp: buap(EXPERIMENTALES, ['salud', 'biologia']) },
        { id: 'sociales', nombre: 'Sociales, económicas y humanidades', bp: buap(SOCIALES, ['economia', 'derecho', 'administracion']) }
      ]
    },
    {
      id: 'udg', sigla: 'UDG', nombre: 'Universidad de Guadalajara', color: '#9f1239', examen: 'Prueba de Aptitud Académica (PAA)', minutos: 220, confianza: 'estimada',
      nota: 'Aquí respondes las tres áreas que cuentan (125 reactivos); inglés es diagnóstico y opcional. Las fuentes no coinciden en el total ni en el tiempo: confírmalo en la guía de la UdeG.',
      fuente: ['Universidad de Guadalajara, control escolar', 'https://escolar.udg.mx/'],
      variantes: [{ id: 'general', nombre: 'PAA general', bp: { opciones: 4, secciones: [lect('Lectura', 45, 'lectura'), sec('Redacción', 25, ['redaccion', 'espanol']), sec('Matemáticas', 55, ['aritmetica', 'algebra', 'geometria', 'trigonometria', 'probabilidad', 'razonamiento']), lect('Inglés: reading (diagnóstico)', 10, 'lectura_en', { diagnostico: true }), sec('Inglés (diagnóstico)', 40, ['ingles'], { diagnostico: true })] } }]
    },
    {
      id: 'chapingo', sigla: 'UACh', nombre: 'Universidad Autónoma Chapingo', color: '#15803d', examen: 'Examen de admisión UACh', minutos: 180, confianza: 'parcial',
      nota: '130 reactivos en 3 horas según reportes del examen 2025 y simulacros disponibles. Confirma la convocatoria vigente.',
      fuente: ['Universidad Autónoma Chapingo', 'https://www.chapingo.mx/'],
      variantes: [{ id: 'general', nombre: 'Examen general', bp: { opciones: 4, secciones: [
        lect('Habilidad verbal: comprensión lectora', 10, 'lectura'), sec('Habilidad verbal', 20, ['vocabulario', 'redaccion', 'espanol']),
        sec('Habilidades numéricas', 30, ['razonamiento', 'aritmetica', 'geometria', 'probabilidad']),
        sec('Matemáticas', 10, ['algebra', 'analitica']), sec('Biología', 10, ['biologia']), sec('Física', 10, ['fisica']),
        sec('Historia', 10, ['historia_un', 'historia_mx']), sec('Lengua y literatura', 10, ['literatura', 'espanol']),
        sec('Geografía', 10, ['geografia']), sec('Química', 10, ['quimica'])] } }]
    },
    {
      id: 'upn', sigla: 'UPN', nombre: 'Universidad Pedagógica Nacional', color: '#6d28d9', examen: 'Examen de ingreso UPN', minutos: 180, confianza: 'estimada',
      nota: 'La UPN aplica su propio instrumento. Las áreas y los 120 reactivos vienen de fuentes no oficiales.',
      fuente: ['Universidad Pedagógica Nacional', 'https://www.upn.mx/'],
      variantes: [{ id: 'general', nombre: 'Examen general', bp: { opciones: 4, secciones: [lect('Español: comprensión lectora', 20, 'lectura'), sec('Español', 20, ['espanol', 'redaccion', 'vocabulario']), sec('Matemáticas', 40, ['aritmetica', 'algebra', 'geometria', 'probabilidad', 'razonamiento']), sec('Sociohistórico', 40, ['historia_mx', 'historia_un', 'civica', 'geografia'])] } }]
    }
  ];

  EA.universidades.push({
    id: 'tecnm', sigla: 'TecNM', nombre: 'Tecnológico Nacional de México', color: '#1d4ed8', examen: 'EVALUATEC', minutos: 180, confianza: 'estimada',
    nota: 'Cada instituto arma su examen: las guías 2026 que encontramos van de 100 a 120 reactivos. Este usa 100 (75 generales y 25 de la carrera). Si tu plantel aplica EXANI-II, usa ese simulador.',
    fuente: ['Tecnológico Nacional de México', 'https://www.tecnm.mx/'],
    variantes: [
      { id: 'ingenieria', nombre: 'Ingenierías', bp: tecnm(['fisica', 'quimica', 'calculo']) },
      { id: 'administrativas', nombre: 'Económico-administrativas', bp: tecnm(['administracion', 'economia', 'financieras']) },
      { id: 'biologicas', nombre: 'Biológicas y de alimentos', bp: tecnm(['biologia', 'quimica']) }
    ]
  });

  // Instituciones que aplican EXANI-II: 90 transversales + 48 de módulos según la carrera.
  [
    ['uanl', 'UANL', 'Universidad Autónoma de Nuevo León', '#b45309', 'parcial', 'La UANL aplica el EXANI-II. Aquí respondes los 138 reactivos que cuentan; los módulos dependen de tu facultad y algunas piden además el examen de inglés EXCI.', 'https://www.uanl.mx/tramites/concurso-de-ingreso-a-licenciatura/'],
    ['uaemex', 'UAEMéx', 'Universidad Autónoma del Estado de México', '#166534', 'parcial', 'Aplica el EXANI-II: 138 reactivos que cuentan (90 generales y 48 de dos módulos) y el inglés es diagnóstico. Revisa tus módulos en la convocatoria.', 'https://www.uaemex.mx/'],
    ['uaeh', 'UAEH', 'Universidad Autónoma del Estado de Hidalgo', '#991b1b', 'parcial', 'Aplica el EXANI-II: 138 reactivos académicos con dos módulos según la carrera. El inglés es diagnóstico y en algunos programas puede no aplicarse.', 'https://www.uaeh.edu.mx/aspirantes/licenciatura'],
    ['normales', 'Normales', 'Escuelas Normales', '#be185d', 'parcial', 'La mayoría de las convocatorias estatales aplica el EXANI-II y cada escuela elige los dos módulos. Verifica la de tu estado.', 'https://dgesum.sep.gob.mx/'],
    ['exani', 'EXANI-II', 'EXANI-II Ceneval (general)', '#374151', 'oficial', 'La guía de Ceneval reúne 168 reactivos: 138 cuentan (90 transversales y 48 de dos módulos) y 30 de inglés son diagnósticos. Algunas instituciones aplican solo las áreas transversales.', URL_EXANI]
  ].forEach(([id, sigla, nombre, color, confianza, nota, url]) => {
    const areas = id === 'exani' ? AREAS_EXANI.concat([{ id: 'transversales', nombre: 'Sin módulos (solo áreas transversales)', modulos: [] }]) : AREAS_EXANI;
    EA.universidades.push({
      id, sigla, nombre, color, examen: 'EXANI-II', minutos: 270, confianza, nota,
      fuente: [sigla === 'EXANI-II' ? 'Ceneval' : nombre, url],
      modulos: true,
      variantes: areas.map((a) => ({ id: a.id, nombre: a.nombre, modulos: a.modulos, bp: exani(a.modulos) }))
    });
  });

  EA.exaniBlueprint = exani;
  EA.universidad = (id) => EA.universidades.find((u) => u.id === id);
  const suma = (secciones) => secciones.reduce((s, x) => s + x.n, 0);
  EA.totalReactivos = (bp) => suma(bp.secciones);
  // Reactivos que cuentan para el resultado (sin las secciones de diagnóstico).
  EA.requeridos = (bp) => suma(bp.secciones.filter((x) => !x.diagnostico));
  // Tiempo proporcional cuando se responde solo una parte de la sesión.
  EA.minutosPara = (u, bp, n) => (n === suma(bp.secciones) ? u.minutos : Math.max(10, Math.round((u.minutos * n) / suma(bp.secciones))));
  EA.CONFIANZA = {
    oficial: 'Estructura según documentos oficiales',
    parcial: 'Estructura parcialmente confirmada',
    estimada: 'Estructura aproximada',
    banco: 'Banco propio'
  };
})();
