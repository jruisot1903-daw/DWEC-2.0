// MÓDULO: exporta
export const AUTOR = "Soto";
export function saludar(nombre) { return `Módulo cargado, hola ${nombre}`; }
export default function hoy() { return new Date().toLocaleDateString("es-ES"); }
