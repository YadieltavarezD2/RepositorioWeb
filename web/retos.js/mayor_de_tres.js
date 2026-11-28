function mayorDeTres(a, b, c) {
    if (a > b && a > c) {
        console.log("El mayor es: " + a);
    } else if (b > a && b > c) {
        console.log("El mayor es: " + b);
    } else if (c > a && c > b) {
        console.log("El mayor es: " + c);
    } else {
        console.log("Hay números iguales o un empate en el mayor");
    }
}

mayorDeTres(15, 30, 20);

