"use strict";

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (e) {
    e.preventDefault();                      // que NO recargue la página

    // COGER DATOS
    const nombre = document.getElementById("nombre").value.trim();
    const dni = document.getElementById("dni").value.trim().toUpperCase();
    const email = document.getElementById("email").value.trim();
    const nacimiento = document.getElementById("nacimiento").value;  // "aaaa-mm-dd"
    const alta = crearFecha(document.getElementById("alta").value.trim());
    const select = document.getElementById("curso");
    const turno = document.querySelector('input[name="turno"]:checked').value;
    const aficiones = Array.from(document.querySelectorAll('input[name="aficion"]:checked'))
                           .map(c => c.value);
    const comentario = document.getElementById("comentario").value;

    // VALIDAR
    const errores = [];
    comprobar("nombre", REGEX.nombre.test(nombre), "Nombre no válido", errores);
    comprobar("dni", validarDNI(dni), "DNI no válido", errores);
    comprobar("email", REGEX.email.test(email), "Email no válido", errores);
    comprobar("nacimiento", nacimiento !== "", "Falta la fecha de nacimiento", errores);
    comprobar("alta", alta !== null, "Fecha de alta no válida", errores);
    comprobar("curso", select.value !== "", "Elige un curso", errores);

    const ul = document.getElementById("errores");
    ul.innerHTML = "";
    errores.forEach(t => ul.appendChild(createNode("li", t, "")));
    if (errores.length > 0) return;

    // HACER COSAS CON LA INFORMACIÓN
    const [a, m, d] = nacimiento.split("-").map(Number);
    const edad = calcularEdad(new Date(a, m - 1, d));
    const textoCurso = select.options[select.selectedIndex].text;

    const fila = createNode("tr", "", "");
    const extra = `${textoCurso}, ${turno}, ${aficiones.join("/") || "sin aficiones"} ${comentario}`;
    [nombre, dni, String(edad), formatoFecha(alta), extra]   // String: createNode ignora números
        .forEach(t => fila.appendChild(createNode("td", t, "")));

    const acciones = createNode("td", "", "");
    const editar = createNode("button", "Editar nombre", "");
    editar.addEventListener("click", () => {
        const nuevo = prompt("Nuevo nombre", fila.cells[0].textContent);
        if (nuevo !== null && REGEX.nombre.test(nuevo)) fila.cells[0].textContent = nuevo;
    });
    const borrar = createNode("button", "Borrar", "");
    borrar.addEventListener("click", () => {
        if (confirm("¿Seguro?")) fila.remove();
    });
    acciones.append(editar, borrar);
    fila.appendChild(acciones);
    document.getElementById("tabla").appendChild(fila);
    formulario.reset();
});

function comprobar(id, correcto, mensaje, errores) {
    document.getElementById(id).classList.toggle("mal", !correcto);
    if (!correcto) errores.push(mensaje);
}

// PROBADOR DE REGEX
const tipo = document.getElementById("tipoRegex");
const valor = document.getElementById("valorRegex");
Object.keys(REGEX).forEach(k => tipo.appendChild(createNode("option", k, "")));

function probar() {
    const ok = REGEX[tipo.value].test(valor.value);
    const res = document.getElementById("resultadoRegex");
    res.textContent = ok ? "VÁLIDO" : "NO válido";
    res.className = ok ? "ok" : "error";
    document.getElementById("patron").textContent = REGEX[tipo.value];
}
tipo.addEventListener("change", probar);
valor.addEventListener("input", probar);
