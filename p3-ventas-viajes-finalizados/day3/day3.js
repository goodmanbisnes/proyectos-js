// day 3 
import { barcelona, roma, paris, londres } from "../ciudades.js";

let enlaces = document.querySelectorAll("a");
let titulo = document.getElementById("titulo");
// if (!titulo) return console.error("status: error - error: 404 - No se identifico el ID del contenedor");

let subtitulo = document.getElementById("subtitulo");
// if (!subtitulo) return console.error("status: error - error: 404 - No se identifico el ID del contenedor");

let parrafo = document.getElementById("parrafo");
// if (!parrafo) return console.error("status: error - error: 404 - No se identifico el ID del contenedor");

// parsing html
// enlaces.forEach((enlace) => {
//     enlace.addEventListener('click', () => {
//         // quitamos el estado activo de todos los enlaces
//         enlaces.forEach((enlace) => {
//             enlace.classList.remove("active");
//         });

//         // indicamos el enlace activo
//         this.classList.add("active");

//         // Obtenemos la data 
//         let dataEnlace = obtenerEnlaceData(this.textContent);

//         // Colocamos data en los contenedores
//         titulo.textContent = dataEnlace.titulo;
//         subtitulo.textContent = dataEnlace.subtitulo;
//         parrafo.textContent = dataEnlace.parrafo;

//     })
// })

enlaces.forEach(function (enlace) {
    // Se hace el barrido para que todos los enlaces estén inactivos
    enlace.addEventListener('click', function () {
        enlaces.forEach(function (enlace) {
            enlace.classList.remove("active");
        });

        // Se activa el enlace selccionado
        this.classList.add("active");

        // Se obtiene la data del enlace seleccionado
        let dataEnlace = obtenerEnlaceData(this.textContent);

        // Se coloca la data en los contenedores
        titulo.textContent = dataEnlace.titulo;
        subtitulo.textContent = dataEnlace.subtitulo;
        parrafo.textContent = dataEnlace.parrafo;
    })
})


function obtenerEnlaceData(enlace) {
    let data = {
        "barcelona": barcelona,
        "londres": londres,
        "paris": paris,
        "roma": roma
    };

    return data[enlace.trim().toLowerCase()];
}




















