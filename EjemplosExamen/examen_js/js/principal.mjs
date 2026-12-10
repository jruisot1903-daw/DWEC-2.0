// MÓDULO: importa (el default sin llaves, el resto con llaves)
import hoy, { saludar, AUTOR } from "./saludo.mjs";
document.getElementById("modulo").textContent = `${saludar(AUTOR)} - ${hoy()}`;
