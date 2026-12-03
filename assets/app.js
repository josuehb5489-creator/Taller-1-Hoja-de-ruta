/* Funciones compartidas del taller — no requiere edición */
(function () {
  const C = window.TALLER_CONFIG;
  if (!C) {
    // config.js no cargó (casi siempre por una coma o comilla faltante)
    document.addEventListener("DOMContentLoaded", () => {
      document.body.insertAdjacentHTML("afterbegin",
        '<div style="background:#c0392b;color:#fff;padding:14px 20px;font:16px Segoe UI,Arial,sans-serif">' +
        '<b>Error en config.js.</b> El archivo tiene un error de escritura (por ejemplo, una coma faltante entre dos elementos de una lista). ' +
        'Revíselo en GitHub; mientras tanto las actividades no pueden mostrarse.</div>');
    });
    throw new Error("TALLER_CONFIG no está definido: revise config.js");
  }
  // Compatibilidad: el nombre de la lista de componentes puede ser ACMGN o ACTMGN
  C.COMPONENTES = C.COMPONENTES_ACMGN || C.COMPONENTES_ACTMGN || [];
  const DEMO = !C.APPS_SCRIPT_URL;
  const DEMO_KEY = "taller_demo_" + C.SESION;

  const CATEGORIAS = {
    idea:       { label: "Idea de desarrollo",   cls: "b-idea" },
    impacto:    { label: "Impacto en flujos",    cls: "b-impacto" },
    mejora:     { label: "Mejora metodológica",  cls: "b-mejora" },
    riesgo:     { label: "Riesgo",               cls: "b-riesgo" },
    necesidad:  { label: "Necesidad",            cls: "b-necesidad" },
    transicion: { label: "Transición DGIG",      cls: "b-transicion" }
  };
  const ACTIVIDADES = {
    act1: "Actividad 1 · ACMGN",
    act2: "Actividad 2 · AEGEO",
    act3: "Actividad 3 · DGIG"
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function uid(p) {
    return (p || "") + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
  function store(k, v) {
    try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); }
    catch (e) { return null; }
  }
  // Identificador aleatorio por navegador: no contiene datos personales.
  function anonId() {
    let id = store("taller_anon");
    if (!id) { id = uid("p-"); store("taller_anon", id); }
    return id;
  }

  /* ---------- almacenamiento demo ---------- */
  function demoDB() { return store(DEMO_KEY) || { encuesta: [], respuestas: [], votos: [] }; }
  function demoSave(db) { store(DEMO_KEY, db); }
  function demoWrite(p) {
    const db = demoDB(), ts = new Date().toISOString();
    if (p.tipo === "encuesta") {
      const r = { ts, sesion: p.sesion, envio: p.envio, participante: p.participante, proceso: p.proceso };
      p.respuestas.forEach((v, i) => r["p" + (i + 1)] = v);
      db.encuesta.push(r);
    } else if (p.tipo === "actividad") {
      p.filas.forEach(f => db.respuestas.push(Object.assign({ ts, sesion: p.sesion, envio: p.envio, participante: p.participante, proceso: p.proceso, actividad: p.actividad }, f)));
    } else if (p.tipo === "votos") {
      p.aportes.forEach(a => db.votos.push({ ts, sesion: p.sesion, envio: p.envio, participante: p.participante, aporte_id: a }));
    }
    demoSave(db);
    return { ok: true, demo: true };
  }

  /* ---------- API ---------- */
  async function send(payload) {
    payload.sesion = C.SESION;
    payload.envio = payload.envio || uid("e-");
    if (DEMO) return demoWrite(payload);
    const res = await fetch(C.APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // evita preflight CORS
      body: JSON.stringify(payload)
    });
    const j = await res.json();
    if (!j.ok) throw new Error(j.error || "Error al guardar");
    return j;
  }
  async function get(action, extra) {
    if (DEMO) {
      const db = demoDB();
      if (action === "aportes") return { ok: true, respuestas: db.respuestas.map(stripProceso) };
      return Object.assign({ ok: true }, db);
    }
    const q = new URLSearchParams(Object.assign({ action, sesion: C.SESION, t: Date.now() }, extra || {}));
    const res = await fetch(C.APPS_SCRIPT_URL + "?" + q.toString());
    const j = await res.json();
    if (!j.ok) throw new Error(j.error || "Error al leer");
    return j;
  }
  function stripProceso(r) { const o = Object.assign({}, r); delete o.proceso; return o; }

  /* Conserva solo el último envío de cada participante en cada actividad */
  function latest(rows, keyFn) {
    keyFn = keyFn || (r => r.participante + "|" + r.actividad);
    const last = {};
    rows.forEach(r => {
      const k = keyFn(r);
      if (!last[k] || r.ts > last[k].ts) last[k] = { ts: r.ts, envio: r.envio };
    });
    return rows.filter(r => last[keyFn(r)].envio === r.envio);
  }
  function aportes(respuestas) {
    return latest(respuestas).filter(r => r.aporte_id && String(r.comentario || "").trim());
  }

  /* ---------- UI ---------- */
  function header(active, opts) {
    opts = opts || {};
    const links = [
      ["index.html", "Inicio", "inicio"],
      ["encuesta.html", "Encuesta", "enc"],
      ["ciclo.html", "Ciclo ACMGN", "ciclo"],
      ["actividad1.html", "1 · ACMGN", "act1"],
      ["actividad2.html", "2 · AEGEO", "act2"],
      ["actividad3.html", "3 · DGIG", "act3"],
      ["priorizacion.html", "Priorización", "prio"]
    ];
    const presTab = { enc: "enc", act1: "act1", act2: "act2", act3: "act3", prio: "prio" }[active] || "enc";
    const nav = opts.noNav ? "" : "<nav>" + links.map(l =>
      `<a href="${l[0]}" class="${l[2] === active ? "on" : ""}">${l[1]}</a>`).join("") +
      `<a href="panel.html?pres=${presTab}" class="pres-link" title="Ver las respuestas de esta actividad en modo presentador">▶ Presentador</a></nav>`;
    const demo = DEMO ? `<div class="demo-banner">Modo demo: las respuestas se guardan solo en este navegador. Configure <code>APPS_SCRIPT_URL</code> en <code>config.js</code> para el taller real.</div>` : "";
    document.body.insertAdjacentHTML("afterbegin",
      `<header class="topbar"><div class="wrap"><div class="brand"><b>${esc(C.TITULO)}</b><span>${esc(C.SUBTITULO)}</span></div>${nav}</div></header>${demo}`);
  }
  let toastT;
  function toast(msg, err) {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.toggle("err", !!err); t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3200);
  }
  function procesoSelect(id, value) {
    return `<select id="${id}" required><option value="">— Seleccione —</option>` +
      C.PROCESOS.map(p => `<option ${p === value ? "selected" : ""}>${esc(p)}</option>`).join("") + "</select>";
  }
  function badge(cat) {
    const c = CATEGORIAS[cat] || { label: cat || "Sin categoría", cls: "" };
    return `<span class="badge ${c.cls}">${esc(c.label)}</span>`;
  }
  function backButton() {
    return `<a class="btn sec" href="index.html">← Regresar al inicio</a>`;
  }
  function doneScreen(el, titulo, texto, sigHref, sigTxt) {
    el.innerHTML = `<div class="card done"><div class="big">✓</div><h2>${esc(titulo)}</h2><p class="lead" style="margin:8px auto 20px">${esc(texto)}</p>
      <div class="actions" style="justify-content:center">
        ${backButton()}
        <button class="btn sec" onclick="location.reload()">Revisar o editar mis respuestas</button>
        ${sigHref ? `<a class="btn" href="${sigHref}">${esc(sigTxt)} →</a>` : ""}
      </div></div>`;
    window.scrollTo(0, 0);
  }

  window.TALLER = { C, DEMO, CATEGORIAS, ACTIVIDADES, esc, uid, store, anonId, send, get, latest, aportes,
    header, toast, procesoSelect, badge, doneScreen, backButton, demoDB, demoSave };
})();
