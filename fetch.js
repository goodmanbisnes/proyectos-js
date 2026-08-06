// Las APIs se llaman con fetch() y retorna una Promesa, por lo tanto le debemos de dar formato con .json() 
// JSON - Java Script Object Notation 


// // GET 
fetch("https://jsonplaceholder.typicode.com/users?id=5")
    .then(res => res.json())
    .then(json => console.log(json))

let bodyRequestPost = {
    body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
    id: 1,
    title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    userId: 1
}

// POST
fetch("https://jsonplaceholder.typicode.com/users", {
    method: 'POST',
    headers: {
        'contentType': 'application/json;charset=UFT-8'
    },
    body: JSON.stringify(bodyRequestPost)
})
    .then(res => res.json())
    .then(json => console.log(json))


// Segundo dia
let urlBase = `https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=10&language=en&format=json`

// GET  
fetch(urlBase)
    .then(res => res.json())
    .then(json => console(json))
    .catch(error => console.warn(error))

// POST
fetch(urlBase, {
    method: 'POST',
    headers: {
        'contentType': 'applicaction/json;setchar=UTF-8'
    },
    body: JSON.stringify(requestBodyPost)
})
    .then(res => res.json())
    .then(json => console.log(json))
    .catch(error => console.warn(error))

// PUT 
fetch(urlBase, {
    method: 'PUT',
    headers: {
        'contentType': 'application/json;charset=UFT-8'
    },
    body: JSON.stringify(bodyRequestPut)
})
    .then(res => res.jsonn())
    .then(json => console.log(json))
    .catch(error => console.warn(error))

// PATCH
fetch(urlBase, {
    method: 'PATCH',
    headers: {
        'contentType': 'application/json;charset=UFT-8'
    },
    body: JSON.stringify(bodyRequestPatch)
})
    .then(res => res.json())
    .then(json => console.log(json))
    .catch(error => console.warn(error))

// DELETE
fetch(urlBase, {
    method: 'DELETE',
    headers: {
        'contentType': 'application/json;charset=UFT-8'
    },
    body: JSON.stringify(bodyRequestDelete)
})
    .then(res => res.json())
    .then(json => console.log(json))
    .catch(error => console.warn(error))