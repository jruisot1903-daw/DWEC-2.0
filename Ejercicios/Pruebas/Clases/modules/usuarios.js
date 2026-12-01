export { saludo, edad };

function saludo(nombre) {
  return iniciaSaludo() + nombre;
}

var edad = 30;
function iniciaSaludo() {
  let dayNow = new Date();
  let result = "";

  if (dayNow.getHours() <= 12) {
    result = "Buenos días ";
  } else result = "Buenas tardes ";

  return result;
}

export var pass = "PedroSanchezMiBizcochitoDelimon";

export default function muestraPassword() {
  return pass;
}

export class Usuario{
    #_nombre;

    constructor(nombre,apellidos){
        nombre ? this.#_nombre = nombre : this.#_nombre = "anonimo";
        this._apellidos = apellidos || "sin apellido";
    }

    get Nombre(){
      return this.#_nombre;
    }

    set Nombre(nomValue){
      this.#_nombre = nomValue;
    }

    get Apellidos(){
      return this._apellidos;
    }

    set Apellidos(apeValue){
      this._apellidos = apeValue;
    }

    static ordenaUsu(...usuarios){
      let result = new Array();
      if(usuarios.length >= 1){
        result = usuarios.sort((a,b) => a.Nombre.localeCompare(b.Nombre));
      }
      return result;
    }
}

export class Gamer extends Usuario{
  constructor(nombre,apellidos, juego = "GTA VI"){
    super(nombre,apellidos);
    this.juego = juego;
  }

  get Nombre (){
      let nombrePadre = super.Nombre;
      return nombrePadre +" . Juego Favorito: "+ this.juego;
  }

  get Juego (){
    return this.juego;
  }

  set Juego (game){
    this.juego = game;
  }

}
