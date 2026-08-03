// try - catch - finally

try {
    console.log("Estamos dentro del try")
    // Error con throw
    throw ("El usuario no es apto")
} catch (error) {
    console.log(`Estamos dentro del catch - error: ${error}`)
} finally {
    console.log("Estamos dentro del finally")
}



