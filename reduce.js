console.log("=== AULA REDUCE ===");

let numeros = [10,20,30,40];
console.log("Array Original:", numeros);

// Estrutua do Reduce:

Array.reduce(function(acumulador, elementoAtuaç){
    return novoValor
})

let soma = numeros.reduce(function(acumulador,numero){
    return acumulador+numero;
},0);
console.log("soma total:", soma);

let alunos = [
    {nome: "Ana", nota: 8},
    {nome: "Buno", nota: 6},
    {nome: "Carlos", nota: 10},
];

let totalNotas = alunos.reduce((acumulador,alunos)=>{
    return acumulador + alunos.nota;
},0);

// Media = soma das notas / quantidade de alunos
let media =totalNotas / alunos.length;
console.log("Media da turma:", media)
