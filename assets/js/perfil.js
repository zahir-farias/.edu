/*
 * Avatar, insignias y objetos del perfil. El avatar es la mascota con los colores,
 * el accesorio y el marco que elija cada alumno.
 * Las insignias se otorgan en la base de datos (función mis_insignias de supabase/schema.sql):
 * aquí solo están sus nombres y dibujos.
 */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;

  const POSES = { saluda: 'Saluda', lee: 'Leyendo', piensa: 'Pensando', escribe: 'Escribiendo', celebra: 'Celebrando' };
  const COLORES = { marino: ['Azul marino', '#0b1f4d'], azul: ['Azul', '#1d4ed8'], verde: ['Verde', '#166534'], vino: ['Vino', '#7f1d1d'], morado: ['Morado', '#5b21b6'], naranja: ['Naranja', '#c2410c'], negro: ['Negro', '#111827'] };
  const FONDOS = { papel: ['Papel', '#ffffff'], amarillo: ['Amarillo', '#fff3b0'], cielo: ['Cielo', '#dbeafe'], menta: ['Menta', '#d1fae5'], rosa: ['Rosa', '#ffe4e6'], lila: ['Lila', '#ede9fe'], arena: ['Arena', '#f5ecd9'] };

  // [nombre, cómo se consigue, texto de la medalla, título que desbloquea]
  const INSIGNIAS = {
    'con-estilo': ['Con estilo', 'Personaliza tu avatar o escribe una frase.', '★', 'Con estilo'],
    'primer-paso': ['Primer paso', 'Termina tu primer simulacro.', '1', 'Aspirante'],
    constante: ['Constante', 'Termina 5 simulacros.', '5', 'Constante'],
    maratonista: ['Maratonista', 'Termina 20 simulacros.', '20', 'Maratonista'],
    quinientos: ['500 reactivos', 'Contesta 500 reactivos.', '500', 'Resuelve todo'],
    explorador: ['Explorador', 'Haz simulacros de 3 universidades.', '3U', 'Explora caminos'],
    'buen-ritmo': ['Buen ritmo', 'Saca 60 % en un simulacro de 20 reactivos o más.', '60', 'En buen ritmo'],
    sobresaliente: ['Sobresaliente', 'Saca 80 % en un simulacro de 20 reactivos o más.', '80', 'Sobresaliente'],
    'casi-perfecto': ['Casi perfecto', 'Saca 90 % en un simulacro de 20 reactivos o más.', '90', 'Rozando el diez'],
    'racha-3': ['Tres días seguidos', 'Haz un simulacro 3 días seguidos.', '3d', 'Con disciplina'],
    'racha-7': ['Semana completa', 'Haz un simulacro 7 días seguidos.', '7d', 'Imparable'],
    presente: ['Presente', 'Escribe tu primer mensaje en la comunidad.', '@', 'De la comunidad'],
    'buen-companero': ['Buena compañía', 'Recibe 10 reacciones en tus mensajes.', '♥', 'Buena compañía'],
    coleccionista: ['Coleccionista', 'Consigue 3 objetos en eventos.', '✦', 'Colecciona tesoros']
  };

  // Accesorios dibujados sobre la mascota (mismas coordenadas que en layout.js).
  const b = 'stroke="#fff" stroke-width="22" stroke-linejoin="round"';
  const OBJETOS = {
    birrete: { nombre: 'Birrete', tipo: 'accesorio', svg: `<path d="M150 40h266v90q-133 60-266 0z" fill="#111827" ${b}/><path d="M283-125L560-20 283 80 6-20z" fill="#111827" ${b}/><path d="M283-25L520 15v140" fill="none" stroke="#f5b800" stroke-width="28"/><path d="M490 150h60l10 70h-80z" fill="#f5b800"/>` },
    lentes: { nombre: 'Lentes de estudio', tipo: 'accesorio', svg: '<g fill="none" stroke="#f5b800" stroke-width="32" stroke-linecap="round"><circle cx="171" cy="328" r="100"/><circle cx="395" cy="328" r="100"/><path d="M268 310q15-18 30 0M72 312L8 290M494 312l64-22"/></g>' },
    audifonos: { nombre: 'Audífonos', tipo: 'accesorio', svg: `<path d="M-6 330C-40-140 606-140 568 330" fill="none" stroke="#f5b800" stroke-width="48" stroke-linecap="round"/><rect x="-62" y="262" width="108" height="180" rx="48" fill="#ef4444" ${b}/><rect x="516" y="262" width="108" height="180" rx="48" fill="#ef4444" ${b}/>` },
    bufanda: { nombre: 'Bufanda', tipo: 'accesorio', svg: `<path d="M390 600h120l20 240H400z" fill="#ef4444" ${b}/><path d="M400 750h124" stroke="#fff3b0" stroke-width="34"/><path d="M-6 500Q283 620 568 500v100Q283 730-6 600z" fill="#ef4444" ${b}/>` },
    corona: { nombre: 'Corona', tipo: 'accesorio', svg: `<path d="M150 70L122-120 214-35 283-160 352-35 444-120 416 70z" fill="#f5b800" ${b}/><circle cx="283" cy="0" r="30" fill="#ef4444"/>` },
    'gorro-fiesta': { nombre: 'Gorro de fiesta', tipo: 'accesorio', svg: `<path d="M283-190L410 90Q283 140 156 90z" fill="#ec4899" ${b}/><circle cx="262" cy="-40" r="22" fill="#ffd84d"/><circle cx="318" cy="40" r="22" fill="#ffd84d"/><circle cx="230" cy="55" r="22" fill="#7dd3fc"/><circle cx="283" cy="-200" r="42" fill="#ffd84d" ${b}/>` },
    mono: { nombre: 'Moño', tipo: 'accesorio', svg: `<path d="M468 45L330-50v200zM468 45l138-95v200z" fill="#ec4899" ${b}/><circle cx="468" cy="47" r="48" fill="#ec4899" ${b}/>` },
    medalla: { nombre: 'Medalla', tipo: 'accesorio', svg: `<path d="M150 470h90l80 170-60 30zM416 470h-90l-80 170 60 30z" fill="#ef4444" stroke="#fff" stroke-width="16"/><circle cx="283" cy="710" r="105" fill="#f5b800" ${b}/><path d="M283 645l19 41 45 5-33 31 9 45-40-23-40 23 9-45-33-31 45-5z" fill="#fff"/>` },
    'marco-cinta': { nombre: 'Marco de cinta', tipo: 'marco' },
    'marco-estrellas': { nombre: 'Marco de estrellas', tipo: 'marco' },
    'marco-oro': { nombre: 'Marco dorado', tipo: 'marco' },
    'marco-laurel': { nombre: 'Marco de laurel', tipo: 'marco' }
  };

  const estrella = (x, y, r) => {
    const p = [];
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI / 2, d = i % 2 ? r * 0.45 : r;
      p.push((x + d * Math.cos(a)).toFixed(1) + ',' + (y + d * Math.sin(a)).toFixed(1));
    }
    return `<polygon points="${p.join(' ')}" fill="#f5b800"/>`;
  };
  const enCirculo = (grados, r) => [50 + r * Math.cos((grados * Math.PI) / 180), 50 + r * Math.sin((grados * Math.PI) / 180)];
  const MARCOS = {
    'marco-oro': '<circle cx="50" cy="50" r="45" fill="none" stroke="#b8860b" stroke-width="7"/><circle cx="50" cy="50" r="45" fill="none" stroke="#ffd84d" stroke-width="3.5"/>',
    'marco-cinta': '<circle cx="50" cy="50" r="45" fill="none" stroke="#7b93c9" stroke-width="2.5" stroke-dasharray="6 4"/><g fill="#ffd84d" opacity=".92"><rect x="30" y="0" width="40" height="12" transform="rotate(-8 50 6)"/><rect x="62" y="80" width="30" height="11" transform="rotate(-40 77 85)"/></g>',
    'marco-estrellas': '<circle cx="50" cy="50" r="44" fill="none" stroke="#1d4ed8" stroke-width="3"/>' + [-90, -45, 0, 45, 90, 135, 180, 225].map((g) => { const [x, y] = enCirculo(g, 44); return estrella(x, y, 7); }).join(''),
    'marco-laurel': '<circle cx="50" cy="50" r="43" fill="none" stroke="#15803d" stroke-width="2"/>' + [100, 122, 144, 166, 188, 210].reduce((s, g) => s + [g, 180 - g].map((h) => { const [x, y] = enCirculo(h, 45); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="8" ry="3.6" fill="#16a34a" stroke="#fff" stroke-width=".8" transform="rotate(${h + (h === g ? 60 : 120)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; }).join(''), '')
  };

  /* Avatar de una tarjeta de perfil. `quieto` apaga las animaciones (listas y chat). */
  function avatar(t, opciones) {
    const o = Object.assign({ tam: '2.2rem', quieto: true }, opciones);
    const pose = POSES[t && t.pose] ? t.pose : 'saluda';
    const color = (COLORES[t && t.color] || COLORES.marino)[1];
    const fondo = (FONDOS[t && t.fondo] || FONDOS.papel)[1];
    const extra = OBJETOS[t && t.accesorio];
    let svg = EA.mascota(pose).replace(/viewBox="[^"]*"/, 'viewBox="-273 -300 1480 1480"');
    if (extra && extra.svg) svg = svg.replace(/<\/g><\/svg>$/, `<g class="accesorio">${extra.svg}</g></g></svg>`);
    const marco = MARCOS[t && t.marco] ? `<svg class="marco" viewBox="0 0 100 100" aria-hidden="true">${MARCOS[t.marco]}</svg>` : '';
    return `<span class="ea-avatar${o.quieto ? ' quieto' : ''}" style="--t:${o.tam};--cuerpo:${color};--fondo:${fondo}" aria-hidden="true"><span class="cara">${svg}</span>${marco}</span>`;
  }

  function medalla(id, ganada, tam) {
    const d = INSIGNIAS[id];
    if (!d) return '';
    const letra = d[2].length > 2 ? 26 : 34;
    return `<svg class="ea-medalla${ganada ? ' ganada' : ''}" style="--t:${tam || '3rem'}" viewBox="0 0 100 100" role="img" aria-label="${esc(d[0])}"><path class="cinta" d="M28 4h18l10 30H38zM72 4H54L44 34h18z"/><circle class="disco" cx="50" cy="62" r="34"/><circle class="aro" cx="50" cy="62" r="27"/><text x="50" y="62" font-size="${letra}" text-anchor="middle" dominant-baseline="central">${d[2]}</text></svg>`;
  }

  const titulo = (id) => (INSIGNIAS[id] ? INSIGNIAS[id][3] : '');

  EA.perfil = { POSES, COLORES, FONDOS, INSIGNIAS, OBJETOS, avatar, medalla, titulo };
})();
