// day4 - aprendiendo forEach()
// se obtienen los enlaces 

import { barcelona, roma, paris, londres } from "../ciudades.js";

let enlaces = document.querySelectorAll("a");
let titulo = document.getElementById("titulo");
let subtitulo = document.getElementById("subtitulo");
let parrafo = document.getElementById("parrafo");

// vamos a hacer el parsing html desde un forEach()

enlaces.forEach(function (enlace) {

    enlace.addEventListener('click', function () {
        // Se debe de cambiar el estado de todos los enlaces a inactivo
        enlaces.forEach(function (enlace) {
            enlace.classList.remove("active");
        })

        // Se activa el enlace seleccionado
        this.classList.add("active");

        // Se obtiene la data del enlace
        let dataEnlace = obtenerDataEnlace(this.textContent)

        // Se muestra el enlace seleccionado
        titulo.textContent = dataEnlace.titulo;
        subtitulo.textContent = dataEnlace.subtitulo;
        parrafo.textContent = dataEnlace.parrafo;

    })
})

// funcion para obtener la data del enlace 
function obtenerDataEnlace(enlace) {
    let data = {
        "barcelona": barcelona,
        "roma": roma,
        "paris": paris,
        "londres": londres
    }
    return data[enlace.trim().toLowerCase()];
}



