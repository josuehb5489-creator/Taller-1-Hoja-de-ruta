# Taller Hoja de Ruta DGIG 2026–2030 — Actividades interactivas

Sitio estático (GitHub Pages) + Google Sheets / Apps Script para el Taller de Socialización e Involucramiento sobre P4 ACMGN, P1 AEGEO y la transición de la Unidad de Cartografía al DGIG.

## Contenido

| Archivo | Para quién | Uso |
|---|---|---|
| `index.html` | Participantes | Inicio con enlaces a todas las actividades |
| `encuesta.html` | Participantes | Encuesta orientadora (5 preguntas), primer punto del taller. Registra el proceso |
| `actividad1.html` | Participantes | P4: impacto de cada componente de la ACMGN en su proceso |
| `actividad2.html` | Participantes | P1: viaje del dato por etapas + madurez por dimensión de la AE |
| `actividad3.html` | Participantes | DGIG: conservar / soltar / necesitar, pre-mortem 2030, preparación y compromiso |
| `priorizacion.html` | Participantes | Votación (3 votos) sobre todos los aportes del grupo |
| `panel.html` | **Facilitador** | Resultados en vivo, **Modo presentador** (una respuesta a la vez, en grande; ← → para avanzar, Esc para salir) y descarga de CSV |
| `config.js` | Facilitador | Única configuración: URL del backend, sesión, procesos, componentes, preguntas |
| `apps-script/Code.gs` | Facilitador | Backend que guarda todo en Google Sheets |

## Puesta en marcha (≈ 15 min)

1. **Hoja de cálculo**: cree una hoja nueva en Google Drive → *Extensiones → Apps Script* → pegue `apps-script/Code.gs` → guarde → ejecute `setup` y autorice los permisos. Se crean las pestañas **Encuesta**, **Respuestas** y **Votos**.
2. **Clave del panel (recomendado)**: en Apps Script, *Configuración del proyecto → Propiedades del script* → agregue `PANEL_KEY` con una clave.
3. **Publicar el backend**: *Implementar → Nueva implementación → Aplicación web*. Ejecutar como: **Yo**. Acceso: **Cualquier persona**. Copie la URL `…/exec`.
4. **Configurar**: pegue la URL en `APPS_SCRIPT_URL` de `config.js`. Revise la lista `PROCESOS` para que coincida con los nombres de la UC.
5. **GitHub Pages**: suba la carpeta a un repositorio → *Settings → Pages → Deploy from branch (main / root)*.
6. **Probar**: responda una actividad y abra `panel.html?k=SU_CLAVE`.

> Mientras `APPS_SCRIPT_URL` esté vacía, el sitio funciona en **modo demo**: los datos quedan solo en el navegador. En el panel, pestaña *Datos y evidencia*, se pueden cargar datos de ejemplo para ensayar.

> Si cambia `Code.gs`: *Implementar → Gestionar implementaciones → editar → Versión: nueva*. Así la URL se mantiene.

## Uso durante el taller

| Momento | Participantes abren | Usted proyecta en `panel.html` |
|---|---|---|
| Exposición de contexto | — | Pestaña **Encuesta previa**: una pregunta a la vez, con sus respuestas y las palabras más frecuentes |
| Actividad 1 (≈12 min) | `actividad1.html` | **1 · ACMGN**: barras de impacto por componente y comentarios |
| Actividad 2 (≈12 min) | `actividad2.html` | **2 · AEGEO**: estado por etapa del dato y madurez promedio |
| Actividad 3 (≈15 min) | `actividad3.html` | **3 · DGIG**: muro de tres columnas, pre-mortem, preparación y compromisos |
| Cierre (≈8 min) | `priorizacion.html` | **Priorización**: ranking de votos en vivo |

- El panel se actualiza solo cada 15 s. *Texto grande* sirve para proyectar.
- *Mostrar proceso* está apagado por defecto: con pocas personas, el proceso las identifica. Actívelo solo si el grupo está de acuerdo. Con esa opción aparece además la matriz proceso × componente.
- Nadie escribe su nombre. Cada navegador recibe un identificador aleatorio, así una persona puede corregir y reenviar su respuesta (se toma la última) y no puede votar dos veces.
- Use un valor nuevo de `SESION` en `config.js` para cada taller del ciclo, o para separar un ensayo del taller real.

## Evidencia

- La hoja de Google es el registro oficial, con fecha y hora de cada envío.
- *Datos y evidencia* → **Matriz consolidada de aportes (CSV)**: todos los aportes con proyecto, proceso, categoría y votos, más columnas vacías *acción propuesta / responsable / estado* para la devolución al grupo.
- Categorías de aportes: Idea de desarrollo, Impacto en flujos, Mejora metodológica, Riesgo, Necesidad, Transición DGIG. Se asignan automáticamente según dónde se escribió el comentario y se pueden reclasificar en la hoja.
