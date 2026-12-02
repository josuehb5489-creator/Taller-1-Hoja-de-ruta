/* =====================================================================
   CONFIGURACIÓN DEL TALLER — edite solo este archivo
   ===================================================================== */
window.TALLER_CONFIG = {
  // URL de la aplicación web de Apps Script (termina en /exec).
  // Si se deja vacía, el sitio funciona en MODO DEMO (los datos quedan
  // solo en este navegador) — útil para ensayar antes del taller.
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzuF_gsVfe18Mmvm9JYjH0m-Re9zixQqs8c0x6wC8c2dMkCWh6rgrCzUtDiOLUzC8BM/exec",

  // Identificador de la sesión. Cámbielo para separar ensayos del taller real
  // (el panel solo muestra los datos de esta sesión).
  SESION: "T1-2026",

  TITULO: "Taller de Socialización e Involucramiento",
  SUBTITULO: "Hoja de Ruta DGIG 2026–2030 · P4 ACMGN · P1 AEGEO · Transición UC → DGIG",

  // Número de votos por persona en la priorización
  VOTOS_POR_PERSONA: 3,

  // Segundos entre actualizaciones automáticas del panel
  REFRESCO_PANEL: 15,

  // Procesos / roles que puede elegir cada participante (ajústelos a la UC)
  PROCESOS: [
    "DICO - Diseño conceptual",
    "PPDG – Programación de la producción de datos geoespaciales",
    "PGPG - Preparación y generación de proyectos geoespaciales",
    "AGEC – Actualización de geodatos en campo",
    "GEOP – Geoprocesamiento",
    "CMGN – Cierre del MGN y geodatos asociados",
    "PGEO - Publicación de geodatos",
    "Coordinación UC",
    "Equipo de desarrollo Hoja de Ruta",
    "ADMIN"
  ],

  // Actividad 1 — componentes de la ACMGN que se valoran
  COMPONENTES_ACMGN: [
    { id: "det",  nombre: "Detección de expansión con Sentinel-1/2 (GEE)", desc: "Polígonos de cambio por comparación de periodos." },
    { id: "unet", nombre: "Segmentación de huellas con U-Net", desc: "Huellas de edificación en imágenes de alta resolución." },
    { id: "ra",   nombre: "Integración de registros administrativos + MGN", desc: "Cruce de huellas con RA, viviendas y referencias del MGN." },
    { id: "ipg",  nombre: "Índice de Prioridad Geográfica (IPG)", desc: "Capa que define dónde es más crítico intervenir." },
    { id: "mdec", nombre: "Matriz de decisiones oficina / campo", desc: "Decide por UPM si se actualiza en oficina o en campo." },
    { id: "cal",  nombre: "Sistema de calidad ISO 19157 y reglas automáticas", desc: "Compuerta automática de calidad por lote." },
    { id: "ver",  nombre: "Versionamiento, snapshots y rollback", desc: "Trazabilidad de cada versión del MGN." },
    { id: "gob",  nombre: "Ciclo bianual, gobernanza y RACI", desc: "Año de planificación + año de ejecución, roles definidos." }
  ],

  // Actividad 2 — etapas del viaje del dato (AEGEO)
  ETAPAS_DATO: [
    { id: "req",  nombre: "Requerimiento", desc: "¿Cómo llega la necesidad del dato?" },
    { id: "cap",  nombre: "Captura / recolección", desc: "Campo, oficina, imágenes, RA." },
    { id: "proc", nombre: "Procesamiento", desc: "Edición, geoprocesamiento, integración." },
    { id: "cal",  nombre: "Validación y calidad", desc: "Controles, revisiones, aprobación." },
    { id: "alm",  nombre: "Almacenamiento", desc: "Dónde vive el dato y sus versiones." },
    { id: "meta", nombre: "Metadatos y documentación", desc: "SNIT, fichas, procedimientos." },
    { id: "pub",  nombre: "Entrega y publicación", desc: "SAE, operaciones estadísticas, servicios OGC." }
  ],

  // Actividad 2 — dimensiones de la Arquitectura Empresarial (madurez 1–5)
  DIMENSIONES_AE: [
    "Procesos", "Datos", "Aplicaciones", "Tecnología", "Personas y capacidades", "Gobernanza"
  ],

  // Encuesta orientadora (al inicio del taller)
  PREGUNTAS_ENCUESTA: [
    "¿Por qué necesitamos transformar la forma en que gestionamos la información geoespacial?",
    "¿Qué papel desempeñará la ACMGN en el futuro del INEC?",
    "¿Cómo contribuirá la Arquitectura Empresarial a organizar los procesos, las capacidades, las personas y la tecnología?",
    "¿Qué cambia con la evolución de la Unidad de Cartografía hacia el DGIG?",
    "¿Qué aportes, responsabilidades y compromisos se esperan de las personas que integran la unidad?"
  ]
};
