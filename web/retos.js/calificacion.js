const notas = [10,20,10,100]

console.log(notas.length)

let suma=0
for(let nota of notas ){
suma+=nota;
}

const promedio = suma/notas.length;
console.log("promedio:"+promedio
)