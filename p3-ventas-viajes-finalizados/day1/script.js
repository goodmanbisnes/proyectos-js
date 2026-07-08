
// Importamos los elementos de ciudades.js
import { barcelona, roma, paris, londres } from "../ciudades.js";

// Seleccionamos los enlaces de la lista
let enlaces = document.querySelectorAll("a");
let tituloElemento = document.getElementById("titulo");
let subtituloElemento = document.getElementById("subtitulo");
let parrafo = document.getElementById("parrafo");

enlaces.forEach(function (enlace) {
    enlace.addEventListener('click', function () {
        // Remover activo
        enlaces.forEach(function (enlace) {
            enlace.classList.remove('active');
        });

        // Traer la información del objeto seleccionado
        this.classList.add('active');

        // Mostrar información
        let contenido = traerInfo(this.textContent);

        tituloElemento.textContent = contenido.titulo;
        tituloElemento.textContent = contenido.subtitulo;
        tituloElemento.textContent = contenido.parrafo;
    })
});

function traerInfo(enlace) {
    let contenido = {
        'barcelona': barcelona,
        'roma': roma,
        'paris': paris,
        'londres': londres
    };

    return contenido[enlace.trim().toLowerCase()];
}

