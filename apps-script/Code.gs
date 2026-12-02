/**
 * Backend del Taller Hoja de Ruta DGIG 2026–2030
 * Google Sheets + Apps Script (script vinculado a la hoja).
 *
 * 1. Cree una hoja de cálculo nueva → Extensiones → Apps Script.
 * 2. Pegue este código, guarde y ejecute la función `setup` (autorice los permisos).
 * 3. (Opcional) Configuración del proyecto → Propiedades del script → agregue
 *    PANEL_KEY = una clave para proteger el panel del facilitador.
 * 4. Implementar → Nueva implementación → Aplicación web
 *      Ejecutar como: Yo · Quién tiene acceso: Cualquier persona
 *    Copie la URL que termina en /exec y péguela en config.js (APPS_SCRIPT_URL).
 * Cada vez que modifique este código: Implementar → Gestionar implementaciones →
 * editar → Versión: nueva. La URL se mantiene.
 */

var HOJAS = {
  Encuesta:   ['ts', 'sesion', 'envio', 'participante', 'proceso', 'p1', 'p2', 'p3', 'p4', 'p5'],
  Respuestas: ['ts', 'sesion', 'envio', 'participante', 'proceso', 'actividad', 'item', 'valor', 'comentario', 'categoria', 'aporte_id'],
  Votos:      ['ts', 'sesion', 'envio', 'participante', 'aporte_id']
};
var MAX_TXT = 3000;
var MAX_FILAS = 120;

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(HOJAS).forEach(function (n) {
    var sh = ss.getSheetByName(n) || ss.insertSheet(n);
    var cols = HOJAS[n];
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold').setBackground('#12355b').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.getRange(1, 1, sh.getMaxRows(), cols.length).setNumberFormat('@'); // todo como texto
  });
  var def = ss.getSheetByName('Hoja 1') || ss.getSheetByName('Sheet1');
  if (def && ss.getSheets().length > 3 && def.getLastRow() === 0) ss.deleteSheet(def);
}

// Si la fila de encabezados no coincide con la versión actual, la actualiza
function ensureHeader_(sh, cols) {
  var cur = sh.getRange(1, 1, 1, cols.length).getValues()[0].map(String);
  if (cur.join('|') !== cols.join('|')) {
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold').setBackground('#12355b').setFontColor('#ffffff');
    sh.getRange(1, 1, sh.getMaxRows(), cols.length).setNumberFormat('@');
  }
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
// Limpia texto y evita que una respuesta se interprete como fórmula
function t_(v) {
  var s = String(v == null ? '' : v).slice(0, MAX_TXT);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var p = JSON.parse(e.postData.contents);
    if (!p.sesion) throw new Error('Falta la sesión');
    lock.waitLock(20000);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var ts = new Date().toISOString();
    var rows = [], hoja;

    if (p.tipo === 'encuesta') {
      hoja = 'Encuesta';
      var r = [ts, t_(p.sesion), t_(p.envio), t_(p.participante), t_(p.proceso)];
      for (var i = 0; i < 5; i++) r.push(t_((p.respuestas || [])[i]));
      rows.push(r);
    } else if (p.tipo === 'actividad') {
      hoja = 'Respuestas';
      if (['act1', 'act2', 'act3'].indexOf(p.actividad) < 0) throw new Error('Actividad no válida');
      (p.filas || []).slice(0, MAX_FILAS).forEach(function (f) {
        rows.push([ts, t_(p.sesion), t_(p.envio), t_(p.participante), t_(p.proceso), t_(p.actividad),
          t_(f.item), t_(f.valor), t_(f.comentario), t_(f.categoria), t_(f.aporte_id)]);
      });
    } else if (p.tipo === 'votos') {
      hoja = 'Votos';
      (p.aportes || []).slice(0, 10).forEach(function (a) {
        rows.push([ts, t_(p.sesion), t_(p.envio), t_(p.participante), t_(a)]);
      });
    } else {
      throw new Error('Tipo no válido');
    }

    if (rows.length) {
      var sh = ss.getSheetByName(hoja);
      if (!sh) { setup(); sh = ss.getSheetByName(hoja); }
      ensureHeader_(sh, HOJAS[hoja]);
      sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
    }
    return out_({ ok: true, filas: rows.length });
  } catch (err) {
    return out_({ ok: false, error: String(err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function read_(nombre, sesion) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nombre);
  if (!sh || sh.getLastRow() < 2) return [];
  var vals = sh.getDataRange().getValues(), head = vals.shift();
  return vals.filter(function (r) { return String(r[1]) === sesion; }).map(function (r) {
    var o = {};
    head.forEach(function (h, i) {
      var v = r[i];
      o[h] = v instanceof Date ? v.toISOString() : String(v == null ? '' : v).replace(/^'/, '');
    });
    return o;
  });
}

function doGet(e) {
  try {
    var q = e.parameter || {}, sesion = q.sesion || '';
    if (!sesion) throw new Error('Falta la sesión');
    if (q.action === 'aportes') {
      // Lista pública para la votación: sin la columna de proceso
      var rs = read_('Respuestas', sesion).map(function (r) { delete r.proceso; return r; });
      return out_({ ok: true, respuestas: rs });
    }
    if (q.action === 'datos') {
      var key = PropertiesService.getScriptProperties().getProperty('PANEL_KEY');
      if (key && q.k !== key) throw new Error('Clave del panel incorrecta');
      return out_({ ok: true, encuesta: read_('Encuesta', sesion), respuestas: read_('Respuestas', sesion), votos: read_('Votos', sesion) });
    }
    return out_({ ok: true, mensaje: 'Backend del taller activo' });
  } catch (err) {
    return out_({ ok: false, error: String(err.message || err) });
  }
}
