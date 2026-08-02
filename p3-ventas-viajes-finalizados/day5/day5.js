// Dia 5 - How to use "forEach"

// importamos ciudades 
import { barcelona, roma, paris, londres } from "../ciudades.js";

// Contenedores - se obtienen los contenedores con ID
function identificarContenedores() {
    let titulo = document.getElementById("titulo");
    if (!titulo) return console.warn("status: error - error: 404");

    let subtitulo = document.getElementById("subtitulo");
    if (!subtitulo) return console.warn("status: error - error: 404");

    let parrafo = document.getElementById("parrafo");
    if (!parrafo) return console.warn("status: error - error: 404");

    console.log("Todos los contenedores fueron identificados")
}

identificarContenedores();

// se obtienen los enlaces
let enlaces = document.querySelectorAll("a");

// se hace el barrido de los enlaces
enlaces.forEach(function (enlace) {
    // se le da capacidad a todos los enlaces
    enlace.addEventListener('click', function () {
        // se restaura el estado de todos los enlaces
        enlaces.forEach(function (enlace) {
            enlace.classList.remove("active");
        });

        // se cambia el estado del enlace seleccionado
        this.classList.add("active");

        // se recolecta la data del enlace seleccionado
        let dataEnlace = recolectarDataEnlace(this.textContent);

        // se inserta la data en los contenedores
        titulo.textContent = dataEnlace.titulo;
        subtitulo.textContent = dataEnlace.subtitulo;
        parrafo.textContent = dataEnlace.parrafo;
    })
})


function recolectarDataEnlace(enlace) {
    let data = {
        "barcelona": barcelona,
        "londres": londres,
        "paris": paris,
        "roma": londres
    }
    return data[enlace.trim().toLowerCase()];
}