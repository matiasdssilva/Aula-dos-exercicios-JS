console.log("=== EXEMplo de FIND ===");

let numeros = [10,20,30,40,50];

let encontrado = numeros.find(numero =>{
    return numero >25
})
console.log("Numero encontrado:", encontrado);

// EXEMPLO COM OBJETOS


let alunos = [
    {id: 1, nome: "Ana", nota: 8},
    {id: 2,nome: "Buno", nota: 6},
    {id: 3,nome: "Carlos", nota: 10},
];

let alunoEncontrado = alunos.find(aluno=>{
    return aluno.id ===2;
})
console.log("aluno encontrado :", alunoEncontrado);


