"use strict";

function createNode(tipo, texto, id) {
    let elemento = null;
    if ((tipo) && (typeof tipo === "string"))
        elemento = document.createElement(tipo);
    else
        return null;
    if ((texto != "") && (typeof texto === "string")) {
        let elementoText = document.createTextNode(texto);
        elemento.appendChild(elementoText);
    }
    if (id != "")
        elemento.id = id;
    return elemento;
}
// OJO: pasa siempre los 3 parámetros. createNode("li","a") pone id="undefined"

/* ===== LISTA DE EXPRESIONES REGULARES =====
   ^ inicio, $ fin, \d dígito, \s espacio, + 1 o más, * 0 o más,
   ? opcional, {n,m} repeticiones, i = ignora mayúsculas            */
const REGEX = {
    nombre:     /^[a-záéíóúüñ]+(\s[a-záéíóúüñ]+)*$/i,
    usuario:    /^[a-zA-Z]\w{3,15}$/,                  // empieza por letra, 4-16
    password:   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,
    dni:        /^\d{8}[A-Z]$/i,
    nie:        /^[XYZ]\d{7}[A-Z]$/i,
    email:      /^[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}$/i,
    telefono:   /^(\+34\s?)?[6789]\d{8}$/,
    cp:         /^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/,
    fecha:      /^(0?[1-9]|[12]\d|3[01])\/(0?[1-9]|1[0-2])\/\d{4}$/,  // dd/mm/aaaa
    fechaISO:   /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,      // aaaa-mm-dd
    hora:       /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/,
    entero:     /^-?\d+$/,
    decimal:    /^-?\d+([.,]\d{1,2})?$/,
    matricula:  /^\d{4}\s?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,
    iban:       /^ES\d{22}$/i,
    url:        /^https?:\/\/[\w-]+(\.[\w-]+)+(\/\S*)?$/i,
    ip:         /^((25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(25[0-5]|2[0-4]\d|1?\d?\d)$/,
    tarjeta:    /^(\d{4}[\s-]?){3}\d{4}$/,
    colorHex:   /^#([0-9a-f]{3}|[0-9a-f]{6})$/i
};
// Usos: REGEX.dni.test(valor) -> true/false
//       "a1b22".match(/\d+/g) -> ["1","22"]
//       "a   b".replace(/\s+/g, " ")   |   "a, b;c".split(/[,;]\s*/)
//       "05/03/2026".match(/^(\d+)\/(\d+)\/(\d+)$/) -> [todo,"05","03","2026"]

function validarDNI(dni) {   // comprueba también la letra
    if (!REGEX.dni.test(dni)) return false;
    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
    return letras[parseInt(dni, 10) % 23] === dni[8].toUpperCase();
}

/* ===== FECHAS (meses de 0 a 11) ===== */
function crearFecha(texto) {          // "dd/mm/aaaa" -> Date, o null si no existe
    if (!REGEX.fecha.test(texto)) return null;
    const [d, m, a] = texto.split("/").map(Number);
    const f = new Date(a, m - 1, d);
    return (f.getDate() === d && f.getMonth() === m - 1) ? f : null;  // evita 31/02
}
function formatoFecha(f) {            // Date -> "dd/mm/aaaa"
    const d = String(f.getDate()).padStart(2, "0");
    const m = String(f.getMonth() + 1).padStart(2, "0");
    return `${d}/${m}/${f.getFullYear()}`;
}
function calcularEdad(f) {
    const hoy = new Date();
    let edad = hoy.getFullYear() - f.getFullYear();
    const cumple = new Date(hoy.getFullYear(), f.getMonth(), f.getDate());
    if (hoy < cumple) edad--;
    return edad;
}
function diasEntre(f1, f2) {
    return Math.round((f2 - f1) / (1000 * 60 * 60 * 24));
}
// Más formatos:
// f.toLocaleDateString("es-ES")  -> 11/12/2026
// f.toLocaleDateString("es-ES", {weekday:"long", day:"numeric", month:"long", year:"numeric"})
// f.toLocaleTimeString("es-ES")  -> 09:30:00
// f.setDate(f.getDate() + 7)     -> suma 7 días
