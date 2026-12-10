//import {sayHello, edad} from "./modules/usuarios.js";
import { Usuario as User, Gamer } from "../modules/usuarios.js";
const info = document.getElementById("info");

// info.innerHTML = sayHello("Pepe") + ", tienes " + edad + " años.";
// info.innerHTML += "<br>" + muestraPassword();

// document.getElementById("revelaPass").addEventListener("click", async function () {
//     const usuarios = await import("../modules/usuarios.js");
//     info.innerHTML = ` tu contraseña es ${usuarios.default()}`
// })


let arrayUsuarios = new Array (
    new User("Pepe", "Ordoñez"),
    new User("Iron man", "Pérez"),
    new User("Ana","Jiménz"),
    new User("Capitán América", "Gutierrez"),
    new User("Hulk", "Del pozo")
)

let gamer1 = new Gamer("Auron","Play","Mario Bros");
let UsuariosOrdenados = User.ordenaUsu(arrayUsuarios);

info.innerHTML = "Gamer1 :"+gamer1.Nombre

console.dir (UsuariosOrdenados);
