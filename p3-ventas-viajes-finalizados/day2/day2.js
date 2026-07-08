import { barcelona, londres, roma, paris } from "./ciudades.js";

// Identificamos el contenedor 

let enlaces = document.querySelectorAll("a");
let titulo = document.getElementById("titulo");
let subtitulo = document.getElementById("subtitulo");
let parrafo = document.getElementById("parrafo");

// // verificar si los contenedores fueron identificados
// if (!titulo) return console.error("status: error - error: 400 - No se identifico el ID del contenedor");
// if (!subtitulo) return console.error("status: error - error: 400 - No se identifico el ID del contenedor");
// if (!parrafo) return console.error("status: error - error: 400 - No se identifico el ID del contenedor");

// Se itera la data de los enlaces 
enlaces.forEach(function (enlace) {
    // Se intera cada enlace para darle capacidad de "click"
    enlace.addEventListener('click', function (enlace) {
        enlaces.forEach(function (enlace) {
            enlace.classList.remove('active')
        })
        // Se recolecta la informacion de la seccion    
        let dataEnlace = obtenerDataEnlaces(this.textContent);

        console.log(dataEnlace)
        // Se coloca la informacion en sus contenedores 
        titulo.textContent = dataEnlace.titulo;
        subtitulo.textContent = dataEnlace.subtitulo;
        parrafo.textContent = dataEnlace.parrafo;

        // Se muestra la seccion seleccionada 
        this.classList.add('active');
    })
})

// Método para recolectar la información del enlace seleccionado
function obtenerDataEnlaces(enlace) {
    let datosEnlace = {
        "barcelona": barcelona,
        "roma": roma,
        "paris": paris,
        "londres": londres
    };


    // return datosEnlace[enlace];
    return datosEnlace[enlace.toLowerCase()];
}

