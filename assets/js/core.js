/* Utilidades compartidas y registro de bancos de preguntas. */
(function () {
  'use strict';
  const EA = (window.EA = window.EA || {});

  // ---------- Aleatoriedad reproducible ----------
  EA.hash = function (str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };

  EA.rng = function (seed) {
    let a = seed >>> 0;
    const next = function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const r = {
      next,
      int: (min, max) => min + Math.floor(next() * (max - min + 1)),
      pick: (arr) => arr[Math.floor(next() * arr.length)],
      shuffle: (arr) => {
        const c = arr.slice();
        for (let i = c.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          [c[i], c[j]] = [c[j], c[i]];
        }
        return c;
      },
      sample: (arr, n) => r.shuffle(arr).slice(0, n)
    };
    return r;
  };

  EA.newSeed = function () {
    const buf = new Uint32Array(1);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(buf);
    else buf[0] = Math.floor(Math.random() * 4294967296);
    return (buf[0] ^ Date.now()) >>> 0;
  };

  // Código legible de la versión del examen, p. ej. "7KQ2-M9XD"
  EA.versionCode = function (seed) {
    const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let n = seed >>> 0;
    let out = '';
    for (let i = 0; i < 8; i++) {
      out += abc[n % abc.length];
      n = Math.floor(n / abc.length) || (EA.hash(out + seed) >>> 0);
    }
    return out.slice(0, 4) + '-' + out.slice(4);
  };

  // ---------- Texto seguro y almacenamiento ----------
  EA.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  };

  EA.store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v == null ? fallback : JSON.parse(v);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (e) {
        return false;
      }
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch (e) { /* sin almacenamiento */ }
    }
  };

  // ---------- Registro de bancos ----------
  EA.bancos = {};     // materia -> [ {id, q, ok, d[], e, fig} ]
  EA.generadores = {}; // materia -> [ {id, fn} ]
  EA.lecturas = {};   // grupo -> [ {id, titulo, texto, items[]} ]
  EA.materias = {};   // clave -> nombre visible

  const toItem = (materia, row) => {
    const [q, ops, e, fig] = row;
    const list = Array.isArray(ops) ? ops : ops.split('|');
    return { id: materia + ':' + EA.hash(q + '|' + list[0]).toString(36), materia, q, ok: list[0], d: list.slice(1), e: e || '', fig: fig || null };
  };

  /* Cada fila: [pregunta, "correcta|distractor1|distractor2|...", explicación, figura?] */
  EA.banco = function (materia, nombre, rows) {
    if (nombre) EA.materias[materia] = nombre;
    const list = (EA.bancos[materia] = EA.bancos[materia] || []);
    rows.forEach((row) => list.push(toItem(materia, row)));
  };

  /* Generador: fn(r) devuelve {q, ok, d:[>=4], e, fig?} con datos nuevos en cada llamada. */
  EA.gen = function (materia, id, fn) {
    (EA.generadores[materia] = EA.generadores[materia] || []).push({ id: materia + ':g:' + id, materia, fn });
  };

  EA.lectura = function (grupo, id, titulo, texto, rows) {
    (EA.lecturas[grupo] = EA.lecturas[grupo] || []).push({
      id: grupo + ':' + id, titulo, texto,
      items: rows.map((row) => toItem(grupo, row))
    });
  };
})();
