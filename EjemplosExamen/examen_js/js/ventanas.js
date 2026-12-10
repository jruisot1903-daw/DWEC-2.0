"use strict";

let hija = null;
const abierta = () => hija !== null && !hija.closed;

document.getElementById("abrir").addEventListener("click", () => {
    // open(url, nombre, características). Se puede pasar info en la URL con ?
    hija = window.open("hija.html?usuario=" + encodeURIComponent("Ana López"),
                       "hija", "width=400,height=300,left=200,top=150");
    if (!hija) alert("El navegador ha bloqueado la ventana emergente");
});

document.getElementById("enviar").addEventListener("click", () => {
    if (!abierta()) return alert("Abre primero la hija");
    const texto = document.getElementById("mensaje").value;
    // Forma 1: postMessage (funciona siempre)
    hija.postMessage(texto, "*");
    // Forma 2 (con Live Server): hija.document.getElementById("recibido").textContent = texto;
    hija.focus();
});

document.getElementById("cerrar").addEventListener("click", () => {
    if (abierta()) hija.close();
});

window.addEventListener("message", e => {
    document.getElementById("recibido").textContent = e.data;
});
// Otras: hija.moveTo(0,0), hija.resizeTo(500,500) (poner dentro de if(abierta()))
// setTimeout(() => hija.close(), 5000);   const t = setInterval(f, 1000); clearInterval(t);
// location.href = "otra.html";  location.reload();  history.back();
