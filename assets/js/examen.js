/* Ensamblado de exámenes: versiones distintas por alumno y por intento. */
(function () {
  'use strict';
  const EA = window.EA;

  const SEEN_KEY = 'ea_vistas_v1';

  EA.vistas = {
    all: () => EA.store.get(SEEN_KEY, {}),
    mark(ids) {
      const map = EA.vistas.all();
      const now = Math.floor(Date.now() / 1000);
      ids.forEach((id) => { map[id] = [(map[id] ? map[id][0] : 0) + 1, now]; });
      EA.store.set(SEEN_KEY, map);
    },
    merge(remote) {
      const map = EA.vistas.all();
      Object.keys(remote || {}).forEach((id) => {
        if (!map[id] || map[id][1] < remote[id][1]) map[id] = remote[id];
      });
      EA.store.set(SEEN_KEY, map);
    }
  };

  // Ordena: primero lo nunca visto, después lo visto menos veces y hace más tiempo.
  function byFreshness(list, seen, r) {
    return r.shuffle(list)
      .map((x, i) => ({ x, i, s: seen[x.id] || [0, 0] }))
      .sort((a, b) => a.s[0] - b.s[0] || a.s[1] - b.s[1] || a.i - b.i)
      .map((o) => o.x);
  }

  function buildOptions(base, nOptions, r) {
    const distractors = [];
    r.shuffle(base.d).forEach((d) => {
      const v = String(d);
      if (v !== String(base.ok) && !distractors.includes(v)) distractors.push(v);
    });
    const opts = r.shuffle([String(base.ok)].concat(distractors.slice(0, nOptions - 1)));
    return { o: opts, c: opts.indexOf(String(base.ok)) };
  }

  EA.armarOpciones = buildOptions;

  function finish(base, nOptions, r, extra) {
    const built = buildOptions(base, nOptions, r);
    return Object.assign(
      { id: base.id, materia: base.materia, q: base.q, e: base.e || '', fig: base.fig || null, o: built.o, c: built.c },
      extra || {}
    );
  }

  // Elige `count` reactivos repartidos entre las materias indicadas.
  function pickBySubjects(subjects, count, nOptions, seen, r, used, usedText) {
    const queues = subjects.map((m) => {
      const fixed = (EA.bancos[m] || []).filter((it) => !used.has(it.id));
      const gens = EA.generadores[m] || [];
      return {
        materia: m,
        fixed: byFreshness(fixed, seen, r),
        gens: byFreshness(gens, seen, r),
        genTurn: 0
      };
    });

    const out = [];
    let order = r.shuffle(queues);
    let guard = count * 30 + 100;

    while (out.length < count && guard-- > 0) {
      let progressed = false;
      for (const qu of order) {
        if (out.length >= count) break;
        const useGen = qu.gens.length && (!qu.fixed.length || qu.genTurn % 3 !== 2);
        let item = null;
        if (useGen) {
          const g = qu.gens[qu.genTurn % qu.gens.length];
          for (let t = 0; t < 8 && !item; t++) {
            const made = g.fn(EA.rng(EA.hash(g.id + ':' + r.int(0, 2147483646))));
            const distintos = new Set(made.d.map(String));
            distintos.delete(String(made.ok));
            // Si esta variante no alcanza las opciones del examen, se intenta con otros datos.
            if (distintos.size >= nOptions - 1 && !usedText.has(made.q + made.ok + (made.fig || ''))) {
              item = finish(Object.assign({ id: g.id, materia: g.materia }, made), nOptions, r);
              usedText.add(made.q + made.ok + (made.fig || ''));
            }
          }
          qu.genTurn++;
        } else if (qu.fixed.length) {
          const base = qu.fixed.shift();
          if (!used.has(base.id)) {
            used.add(base.id);
            item = finish(base, nOptions, r);
          }
          qu.genTurn++;
        }
        if (item) { out.push(item); progressed = true; }
      }
      if (!progressed && queues.every((q) => !q.fixed.length && !q.gens.length)) break;
    }
    return out;
  }

  function pickReadings(grupo, count, nOptions, seen, r) {
    const passages = byFreshness(EA.lecturas[grupo] || [], seen, r);
    const out = [];
    for (const p of passages) {
      if (out.length >= count) break;
      const take = p.items.slice(0, count - out.length);
      take.forEach((base) => {
        out.push(finish(base, nOptions, r, { lec: { id: p.id, titulo: p.titulo, texto: p.texto }, pid: p.id }));
      });
    }
    return out;
  }

  /*
   * blueprint: { opciones, secciones: [ {nombre, n, materias?:[], lectura?:grupo, diagnostico?:bool} ] }
   */
  EA.crearExamen = function (blueprint, seed) {
    const r = EA.rng(seed);
    const seen = EA.vistas.all();
    const used = new Set();
    const usedText = new Set();
    const items = [];

    blueprint.secciones.forEach((sec, sIdx) => {
      let picked = [];
      if (sec.lectura) picked = pickReadings(sec.lectura, sec.n, blueprint.opciones, seen, r);
      else if (sec.fijo) picked = sec.fijo(r);
      else picked = pickBySubjects(sec.materias, sec.n, blueprint.opciones, seen, r, used, usedText);

      // Agrupa por materia para que se vea como un examen real (sin romper lecturas).
      if (!sec.lectura && !sec.fijo && sec.materias.length > 1) {
        const orderOf = new Map(sec.materias.map((m, i) => [m, i]));
        picked.sort((a, b) => orderOf.get(a.materia) - orderOf.get(b.materia));
      }
      picked.forEach((it) => items.push(Object.assign(it, { sec: sIdx })));
    });

    const ids = [];
    items.forEach((it) => { ids.push(it.id); if (it.pid) ids.push(it.pid); });

    return { seed, code: EA.versionCode(seed), items, ids: Array.from(new Set(ids)) };
  };
})();
