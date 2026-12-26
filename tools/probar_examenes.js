/* Verifica todos los simuladores: cantidad de reactivos, opciones únicas y variación entre intentos.
   Uso: node tools/probar_examenes.js [repeticiones] */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..', 'assets', 'js');
const orden = ['core.js', 'figuras.js', 'mapas.js', 'gen/matematicas.js', 'gen/ciencias.js', 'gen/abstracto.js', 'gen/mapas.js']
  .concat(fs.readdirSync(path.join(root, 'banco')).map((f) => 'banco/' + f), ['universidades.js', 'examen.js']);

const store = {};
const ctx = {
  console,
  crypto: require('crypto').webcrypto,
  localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } }
};
ctx.window = ctx;
vm.createContext(ctx);
orden.forEach((f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));
const EA = ctx.EA;

const reps = Number(process.argv[2] || 3);
const problemas = [];
const add = (m) => { if (problemas.length < 60 && !problemas.includes(m)) problemas.push(m); };

// Reactivos que cuentan en cada simulador (si cambia la estructura, actualiza esta tabla).
const REQUERIDOS = { uv: 90, unam: 120, ipn: 140, uam: 120, buap: 160, udg: 125, chapingo: 130, upn: 120, tecnm: 100, uanl: 138, uaemex: 138, uaeh: 138, normales: 138, exani: 138 };
for (const u of EA.universidades) {
  for (const v of u.variantes) {
    const esperados = v.id === 'transversales' ? 90 : REQUERIDOS[u.id];
    if (EA.requeridos(v.bp) !== esperados) add(u.id + '/' + v.id + ': requiere ' + EA.requeridos(v.bp) + ', se esperaban ' + esperados);
  }
  for (const v of u.variantes) {
    Object.keys(store).forEach((k) => delete store[k]);
    const previos = [];
    for (let k = 0; k < reps; k++) {
      const ex = EA.crearExamen(v.bp, EA.newSeed());
      const tag = u.id + '/' + v.id;
      const total = EA.totalReactivos(v.bp);
      if (ex.items.length !== total) {
        const faltan = v.bp.secciones.map((s, i) => [s.nombre, s.n, ex.items.filter((it) => it.sec === i).length]).filter((x) => x[1] !== x[2]);
        add(tag + ': ' + ex.items.length + '/' + total + ' ' + JSON.stringify(faltan));
      }
      ex.items.forEach((it) => {
        const txt = [it.q, it.e, it.fig || ''].concat(it.o).join(' ');
        if (/\bNaN\b|\bundefined\b|\bInfinity\b|\[object /.test(txt)) add(tag + ': valor inválido en ' + it.id + ' :: ' + it.q.slice(0, 80) + ' | ' + it.o.join(' / ').slice(0, 120));
        const esperado = u.id === 'uv' ? 3 : v.bp.opciones;
        if (it.o.length !== esperado) add(tag + ': ' + it.id + ' tiene ' + it.o.length + ' opciones (' + it.o.join(' / ').slice(0, 100) + ')');
        if (new Set(it.o).size !== it.o.length) add(tag + ': opciones repetidas en ' + it.id);
        if (!(it.c >= 0 && it.c < it.o.length)) add(tag + ': sin respuesta correcta ' + it.id);
      });
      EA.vistas.mark(ex.ids);
      previos.push(ex);
    }
    if (reps > 1) {
      const a = previos[0].items.map((i) => i.q + '|' + i.o.join()).join();
      const b = previos[1].items.map((i) => i.q + '|' + i.o.join()).join();
      if (a === b) add(u.id + '/' + v.id + ': dos intentos idénticos');
      const qa = new Set(previos[0].items.map((i) => i.q + i.fig));
      const rep = previos[1].items.filter((i) => qa.has(i.q + i.fig)).length;
      if (process.env.DETALLE) console.log(u.id + '/' + v.id, 'repetidos entre intento 1 y 2:', Math.round((rep / previos[1].items.length) * 100) + '%');
    }
  }
}
const nBanco = Object.values(EA.bancos).reduce((s, x) => s + x.length, 0) + Object.values(EA.lecturas).flat().reduce((s, p) => s + p.items.length, 0);
const nGen = Object.values(EA.generadores).reduce((s, x) => s + x.length, 0);
console.log('Universidades:', EA.universidades.length, '| reactivos fijos:', nBanco, '| generadores:', nGen, '| más 90 UV');
console.log(problemas.length ? 'PROBLEMAS:\n' + problemas.join('\n') : 'Sin problemas.');
process.exitCode = problemas.length ? 1 : 0;
