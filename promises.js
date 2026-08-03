/*
Las promesas son un tipo de objetos especiales que nos permiten gestionar tareas asincronas 

CASOS DE USO
* Taras secuenciales -> Llamada de APIs - Application Programming Interface 
*/

let promesa1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        let respuesta = {
            status: "200",
            descripcion: "Se cumple la promesa 1"
        }

        // Se logra
        resolve(respuesta)

        // Se aprende
        reject("No se cumple la promesa 1")
    }, 3000);
})

let promesa2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        let respuesta = {
            status: "200",
            descripcion: "Se cumple la promesa 2"
        }

        resolve(respuesta)

        reject("No se cumple promesa 2")
    }, 5000);
})

let promesa3 = new Promise((resolve, reject) => {
    setTimeout(() => {
        let respuesta = {
            status: "200",
            descripcion: "Se cumple la promesa 3"
        }

        resolve(respuesta)

        reject("No se cumple la promesa 3")
    }, 2500);
})

async function ejecutarPromesas() {
    let esperaPromesa1 = await promesa1
    console.log(esperaPromesa1.descripcion)

    let esperaPromesa2 = await promesa2
    console.log(esperaPromesa2.descripcion)

    let esperaPromesa3 = await promesa3
    console.log(esperaPromesa3)
}

ejecutarPromesas()

let promesa4 = new Promise((resolve, reject) => {
    let respuesta = {
        status: "200",
        descripcion: "Se cumple la promesa 4"
    }

    // resolve(respuesta)

    reject("No se cumple la promesa 4")
})

//  No se usa, pero...
promesa4.then(res => {
    console.log(res.descripcion)
}).catch(error => {
    console.error(error)
})

