"use strict";

const lista = document.getElementById("lista");

// DELEGACIÓN: un solo evento en el padre para todos los botones
document.getElementById("botones").addEventListener("click", function (e) {
    const accion = e.target.dataset.accion;        // lee data-accion
    if (!accion) return;

    const texto = document.getElementById("texto").value || "Nuevo";
    const nuevo = createNode("li", texto, "");
    const primero = lista.firstElementChild;
    const ultimo = lista.lastElementChild;

    switch (accion) {
        case "final":      lista.appendChild(nuevo); break;
        case "principio":  lista.insertBefore(nuevo, primero); break;
        case "despues":    primero ? primero.after(nuevo) : lista.appendChild(nuevo); break;
        case "modificar":
            if (!primero) return;
            primero.textContent = texto;
            primero.classList.toggle("destacado");
            primero.style.fontWeight = "bold";           // CSS: font-weight
            primero.setAttribute("title", "Modificado");
            break;
        case "reemplazar": if (primero) lista.replaceChild(nuevo, primero); break;
        case "clonar":     if (ultimo) lista.appendChild(ultimo.cloneNode(true)); break;
        case "borrar":     if (ultimo) lista.removeChild(ultimo); break;  // o ultimo.remove()
        case "vaciar":
            while (lista.firstChild) lista.removeChild(lista.firstChild);
            break;
    }
});
/* BUSCAR NODOS
   document.getElementById("id")
   document.getElementsByClassName("clase") / getElementsByTagName("p") / getElementsByName("n")
   document.querySelector("#lista li.destacado")   querySelectorAll("li")
   nodo.parentNode, nodo.children, nodo.nextElementSibling, nodo.previousElementSibling
   getAttribute / removeAttribute, window.getComputedStyle(nodo).color              */
