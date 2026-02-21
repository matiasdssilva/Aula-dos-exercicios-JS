console.log("=== AUlA DE FILTER ===");

let numeros =[1,2,3,4,5,6];

console.log("Array original:", numeros);

let pares = numeros.filter(function(numero){
    return numero %2 ===0;
})
console.log("numeros pares:", pares);


let maioQueTres = numero.filter(numero => numero >3);
console.log("maiores que tres:", maioQueTres);

