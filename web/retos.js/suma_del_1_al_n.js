function palindromo(palabra) {

    let palabraLimpia = palabra.toLowerCase();

    let palabraInvertida = palabraLimpia
        .split("")
        .reverse()
        .join("");

    if (palabraLimpia === palabraInvertida) {
        console.log("Es un palíndromo");
    } else {
        console.log("No es un palíndromo");
    }
}

palindromo("radar");