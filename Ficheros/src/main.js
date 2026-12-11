import { usuarios, videojuegos } from "./data.js";

const sectAute = document.getElementById("auth-section");
const formRegistro = document.querySelector('form[name="registro"]');
const regisUsu = document.querySelector('input[name="reg-user"]');
const regisEmail = document.querySelector('input[name="reg-email"]');
const regisPass = document.querySelector('input[name="reg-password"]');
const btnRegistro = formRegistro.querySelector('button[type="submit"]');
const meter = formRegistro.querySelector("meter").value;

const formLogin = document.querySelector('form[name="login"]');
const btmLogin = formLogin.querySelector('button[type="submit"]');
const loginUsu = document.querySelector('input[name = "login-user"]');
const loginPass = document.querySelector('input[name="login-password"]');
const logiMensaje = document.getElementsByClassName("form-message");    

const catalogo = document.getElementById("catalog");
let plataforma;
let article ;
//REGEX
const emailRegex = /^[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-zA-Z]{2,}$/i;
const nomRegex = /^[a-zA-Z]\w{3,15}$/;
const passRegexMayus = /[A-Z]/;
const passRegexMin = /[a-z]/;
const passRegexNum = /[0-9]/;
const passRegexCarac = /\d{8}/;

document.getElementById("btn-toggle-auth").addEventListener("click", function () {
    if (sectAute.style.display == "none") {
      sectAute.style.display = "block";
    } else {
      sectAute.style.display = "none";
    }
  });

btnRegistro.addEventListener("click", function (e) {
  e.preventDefault();
  
  try {
    if (!nomRegex.test(regisUsu.value)) {
      throw new Error("Nombre no valido");
    }
    if (!emailRegex.test(regisEmail.value)) {
      throw new Error("Email no valido");
    }

    if (!passRegexMayus.test(regisPass.value)) {
      throw new Error("Contraseña no valida");
    } else {
      meter++;
    }

    if (!passRegexMin.test(regisPass.value)) {
      throw new Error("Contraseña no valida");
    } else {
      meter++;
    }

    if (!passRegexNum.test(regisPass.value)) {
      throw new Error("Contraseña no valida");
    } else {
      meter++;
    }

    if (!passRegexCarac.test(regisPass.value)) {
      throw new Error("Contraseña no valida");
    } else {
      meter++;
    }
  } catch (error) {}
});

btmLogin.addEventListener("click",function(e){
    e.preventDefault();
    
    for (let i = 0; i < usuarios.length; i++) {
        if(loginUsu.value != usuarios[i].login){
            logiMensaje.innerHTML = "El nombre de usuario no es valido";
        }
        
        if(loginPass.value != usuarios[i].password){
            logiMensaje.innerHTML = "La Contraseña no es correcta";
        }
    }
})
// Creaccion nodos

for (let i = 0; i < videojuegos.length; i++) {
   article = createNode("article", "", videojuegos[i].id);
  article.classList = "card";

  let divImg = createNode("div", "");
  divImg.classList = "card-img-wrap";

  let img = createNode("img");
  img.classList = "card-img";
  img.src = videojuegos[i].imagenPortada;

  let span = createNode("span", videojuegos[i].genero, "");
  span.classList = "badge badge-genre";

  let divBody = createNode("div", "", "");
  divBody.classList = "card-body";

  let TituH3 = createNode("h3", videojuegos[i].titulo, "");
  TituH3.classList = "card-title";

  let divPlataform = createNode("div", "", "");
  divPlataform.classList = "card-platforms";

  plataforma = videojuegos[i].plataformas;

  let spanPlataform ;
  for (let j = 0; j < plataforma.length; j++) {
    // no se como hacer para que no se me sobreescriba
     spanPlataform = createNode("span",plataforma[j], "");
     spanPlataform.classList = "platform-tag";
  }

  let divFooter = createNode("div", "", "");
  divFooter.classList = "card-footer";

  let divDivFooter = createNode("div", "", "");

  let price = createNode("p", videojuegos[i].precio+"€", "");
  price.classList = "card-price";
  
  let stock = createNode("p", videojuegos[i].stock+"", "");
  stock.classList = "card-stock";

  let btnAnadir = createNode("button","Añadir","btnAnadir");
  btnAnadir.classList = "btn btn-primary btn-add";

  catalogo.appendChild(article);
  article.appendChild(divImg);

  divImg.appendChild(img);
  divImg.appendChild(span);

  article.appendChild(divBody);
  divBody.appendChild(TituH3);
  divBody.appendChild(divPlataform);
  divPlataform.appendChild(spanPlataform);

  divBody.appendChild(divFooter);
  divFooter.appendChild(divDivFooter);
  divDivFooter.appendChild(price);
  divDivFooter.appendChild(stock);
  divDivFooter.appendChild(btnAnadir);
  hoverTarjetas(article);
}



/********************************************************************************** */

function createNode(tipo, texto, id) {
  let elemento = null;
  if (tipo && typeof tipo === "string") elemento = document.createElement(tipo);
  else return null;
  if (texto != "" && typeof texto === "string") {
    let elementoText = document.createTextNode(texto);
    elemento.appendChild(elementoText);
  }
  if (id != "") elemento.id = id;
  return elemento;
}

function hoverTarjetas(article){
    article.addEventListener("mouseenter",function(){
        article.style.borderColor = "#7c5cff"
    })

    article.addEventListener("mouseleave", function(){
        article.style.borderColor = "#2e3545";
    })
}