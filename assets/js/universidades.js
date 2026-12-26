/* Catálogo de universidades y estructura de cada simulador. */
(function () {
  'use strict';
  const EA = window.EA;

  const sec = (nombre, n, materias, extra) => Object.assign({ nombre, n, materias }, extra);
  const lect = (nombre, n, grupo, extra) => Object.assign({ nombre, n, lectura: grupo }, extra);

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
    secciones.push(sec('Inglés (diagnóstico)', 30, ['ingles'], { diagnostico: true }));
    return { opciones: 3, secciones };
  };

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

  // ---------- IPN (temario oficial; distribución aproximada) ----------
  const ipn = (bio, qui, fis, mat) => ({
    opciones: 4,
    secciones: [
      sec('Matemáticas', mat, ['razonamiento', 'algebra', 'geometria', 'trigonometria', 'analitica', 'calculo', 'probabilidad']),
      lect('Comunicación: competencia lectora', 20, 'lectura'),
      sec('Comunicación: competencia escrita', 20, ['espanol', 'redaccion']),
      sec('Inglés', 20, ['ingles']),
      sec('Historia y entorno socioeconómico de México', 10, ['historia_mx', 'civica']),
      sec('Biología', bio, ['biologia']),
      sec('Química', qui, ['quimica']),
      sec('Física', fis, ['fisica'])
    ]
  });

  const URL_EXANI = 'https://www.ceneval.edu.mx/';

  EA.universidades = [
    {
      id: 'uv', sigla: 'UV', nombre: 'Universidad Veracruzana', color: '#2563eb', examen: 'EXANI-II', minutos: 180, confianza: 'banco',
      nota: 'Banco UV de 90 reactivos (lectura, redacción y matemáticas). Cambia el orden de reactivos y opciones en cada intento. El EXANI-II completo tiene además módulos e inglés.',
      fuente: ['Universidad Veracruzana', 'https://www.uv.mx/escolar/'],
      creditos: { texto: 'Banco recopilado gracias al Profe Cristian.', url: 'https://www.youtube.com/@ProfeCristian' },
      variantes: [{ id: 'general', nombre: 'Banco UV (90 reactivos)', bp: EA.uvBlueprint }]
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
      nota: 'Las secciones siguen el temario oficial. El número de reactivos (140) y su reparto son una aproximación: confírmalos en la convocatoria.',
      fuente: ['Temario IPN nivel superior', 'https://www.ipn.mx/dae/'],
      variantes: [
        { id: 'icfm', nombre: 'Ingeniería y Ciencias Físico Matemáticas', bp: ipn(8, 12, 15, 35) },
        { id: 'cmb', nombre: 'Ciencias Médico Biológicas', bp: ipn(22, 18, 8, 22) },
        { id: 'csa', nombre: 'Ciencias Sociales y Administrativas', bp: ipn(12, 10, 8, 40) }
      ]
    },
    {
      id: 'uam', sigla: 'UAM', nombre: 'Universidad Autónoma Metropolitana', color: '#c2410c', examen: 'Examen de selección UAM', minutos: 180, confianza: 'parcial',
      nota: '120 reactivos de cinco opciones (dato oficial). El reparto entre aptitudes y conocimientos es aproximado.',
      fuente: ['Guías UAM por división académica', 'https://www.admision.uam.mx/'],
      variantes: [
        { id: 'cbi', nombre: 'Ciencias Básicas e Ingeniería', bp: uam([sec('Matemáticas', 30, ['algebra', 'geometria', 'trigonometria', 'analitica', 'calculo']), sec('Física', 15, ['fisica']), sec('Química', 5, ['quimica'])], false) },
        { id: 'cbs', nombre: 'Ciencias Biológicas y de la Salud', bp: uam([sec('Biología', 22, ['biologia']), sec('Química', 14, ['quimica']), sec('Matemáticas', 7, ['algebra', 'probabilidad']), sec('Física', 7, ['fisica'])], false) },
        { id: 'csh', nombre: 'Ciencias Sociales y Humanidades', bp: uam([sec('Literatura', 8, ['literatura']), sec('Historia de México', 10, ['historia_mx']), sec('Historia Universal', 10, ['historia_un']), sec('Formación cívica y política', 8, ['civica']), sec('Filosofía', 8, ['filosofia']), sec('Matemáticas', 6, ['aritmetica', 'geometria', 'analitica'])], false) },
        { id: 'cad', nombre: 'Ciencias y Artes para el Diseño', bp: uam([sec('Matemáticas', 14, ['aritmetica', 'algebra', 'geometria', 'trigonometria', 'analitica']), sec('Fundamentos de física', 6, ['fisica']), sec('Contexto histórico y diseño', 20, ['arte'])], true) }
      ]
    },
    {
      id: 'buap', sigla: 'BUAP', nombre: 'Benemérita Universidad Autónoma de Puebla', color: '#075985', examen: 'Examen de admisión BUAP (Ceneval)', minutos: 300, confianza: 'estimada',
      nota: 'La BUAP cambió de instrumento en 2026. Las secciones provienen de fuentes no oficiales: confírmalas en la convocatoria.',
      fuente: ['Admisión BUAP', 'https://admision.buap.mx/'],
      variantes: [
        { id: 'ingenieria', nombre: 'Área de ingeniería y exactas', bp: { opciones: 3, secciones: [lect('Comprensión lectora', 20, 'lectura'), sec('Expresión y pensamiento global', 25, ['redaccion', 'espanol', 'vocabulario']), sec('Razonamiento cuantitativo y análisis lógico', 45, ['razonamiento', 'aritmetica', 'algebra', 'probabilidad', 'abstracto']), sec('Componente del área', 25, ['calculo', 'fisica', 'trigonometria']), sec('Inglés (ubicación)', 35, ['ingles'], { diagnostico: true })] } },
        { id: 'salud', nombre: 'Área de ciencias naturales y salud', bp: { opciones: 3, secciones: [lect('Comprensión lectora', 20, 'lectura'), sec('Expresión y pensamiento global', 25, ['redaccion', 'espanol', 'vocabulario']), sec('Razonamiento cuantitativo y análisis lógico', 45, ['razonamiento', 'aritmetica', 'algebra', 'probabilidad', 'abstracto']), sec('Componente del área', 25, ['biologia', 'quimica', 'salud']), sec('Inglés (ubicación)', 35, ['ingles'], { diagnostico: true })] } },
        { id: 'sociales', nombre: 'Área de sociales, económicas y humanidades', bp: { opciones: 3, secciones: [lect('Comprensión lectora', 20, 'lectura'), sec('Expresión y pensamiento global', 25, ['redaccion', 'espanol', 'vocabulario']), sec('Razonamiento cuantitativo y análisis lógico', 45, ['razonamiento', 'aritmetica', 'algebra', 'probabilidad', 'abstracto']), sec('Componente del área', 25, ['historia_mx', 'civica', 'economia', 'derecho']), sec('Inglés (ubicación)', 35, ['ingles'], { diagnostico: true })] } }
      ]
    },
    {
      id: 'udg', sigla: 'UDG', nombre: 'Universidad de Guadalajara', color: '#9f1239', examen: 'Prueba de Aptitud Académica (PAA)', minutos: 190, confianza: 'estimada',
      nota: 'Lectura, redacción y matemáticas cuentan para el puntaje; inglés es diagnóstico. El número de reactivos proviene de guías de preparación.',
      fuente: ['Universidad de Guadalajara, control escolar', 'https://escolar.udg.mx/'],
      variantes: [{ id: 'general', nombre: 'PAA general', bp: { opciones: 4, secciones: [lect('Lectura', 45, 'lectura'), sec('Redacción', 25, ['redaccion', 'espanol']), sec('Matemáticas', 55, ['aritmetica', 'algebra', 'geometria', 'trigonometria', 'probabilidad', 'razonamiento']), lect('Inglés: reading (diagnóstico)', 10, 'lectura_en', { diagnostico: true }), sec('Inglés (diagnóstico)', 30, ['ingles'], { diagnostico: true })] } }]
    },
    {
      id: 'chapingo', sigla: 'UACh', nombre: 'Universidad Autónoma Chapingo', color: '#15803d', examen: 'Examen de admisión UACh', minutos: 240, confianza: 'parcial',
      nota: '130 reactivos con la distribución de los simulacros disponibles. Tiempo de 4 horas sin confirmar.',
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

  // Instituciones que aplican EXANI-II: mismo formato, módulos según la carrera.
  [
    ['uanl', 'UANL', 'Universidad Autónoma de Nuevo León', '#b45309', 'oficial', 'La UANL aplica el EXANI-II; los módulos dependen de la facultad.', 'https://www.uanl.mx/tramites/concurso-de-ingreso-a-licenciatura/'],
    ['uaemex', 'UAEMéx', 'Universidad Autónoma del Estado de México', '#166534', 'parcial', 'Examen de Ceneval; revisa en tu convocatoria los módulos de tu licenciatura.', 'https://www.uaemex.mx/'],
    ['uaeh', 'UAEH', 'Universidad Autónoma del Estado de Hidalgo', '#991b1b', 'oficial', 'La UAEH aplica el EXANI-II con dos módulos de conocimientos.', 'https://www.uaeh.edu.mx/aspirantes/licenciatura'],
    ['tecnm', 'TecNM', 'Tecnológico Nacional de México', '#1d4ed8', 'parcial', 'Muchos institutos tecnológicos aplican el EXANI-II; cada plantel publica su convocatoria.', 'https://www.tecnm.mx/'],
    ['normales', 'Normales', 'Escuelas Normales', '#be185d', 'parcial', 'La mayoría de las convocatorias estatales aplica el EXANI-II; verifica la de tu estado.', 'https://dgesum.sep.gob.mx/'],
    ['exani', 'EXANI-II', 'EXANI-II Ceneval (general)', '#374151', 'oficial', 'Estructura de la guía para el sustentante: 168 reactivos, 4 horas y media.', URL_EXANI]
  ].forEach(([id, sigla, nombre, color, confianza, nota, url]) => {
    EA.universidades.push({
      id, sigla, nombre, color, examen: 'EXANI-II', minutos: 270, confianza, nota,
      fuente: [sigla === 'EXANI-II' ? 'Ceneval' : nombre, url],
      modulos: true,
      variantes: AREAS_EXANI.map((a) => ({ id: a.id, nombre: a.nombre, modulos: a.modulos, bp: exani(a.modulos) }))
    });
  });

  EA.exaniBlueprint = exani;
  EA.universidad = (id) => EA.universidades.find((u) => u.id === id);
  EA.totalReactivos = (bp) => bp.secciones.reduce((s, x) => s + x.n, 0);
  EA.CONFIANZA = {
    oficial: 'Estructura según documentos oficiales',
    parcial: 'Estructura parcialmente confirmada',
    estimada: 'Estructura aproximada',
    banco: 'Banco propio'
  };
})();
