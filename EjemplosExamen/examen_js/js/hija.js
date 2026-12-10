"use strict";

// Leer parámetros de la URL
const params = new URLSearchParams(location.search);
document.getElementById("usuario").textContent = params.get("usuario");

window.addEventListener("message", e => {
    document.getElementById("recibido").textContent = e.data;
});

document.getElementById("responder").addEventListener("click", () => {
    if (!window.opener || window.opener.closed) return alert("No hay ventana padre");
    const texto = document.getElementById("respuesta").value;
    window.opener.postMessage(texto, "*");
    // Con Live Server también vale:
    // window.opener.document.getElementById("recibido").textContent = texto;
    // window.opener.nombreFuncionDelPadre(texto);
});

document.getElementById("salir").addEventListener("click", () => window.close());
