console.log("===EXEMPLO DE ARRAY===");

let frutas = ["Maçã", "Banana", "Uva", "Laranja"];
console.log(`Lista de frutas", ${frutas [0]}`);
console.log(`Lista de frutas", ${frutas [1]}`);
console.log(`Lista de frutas", ${frutas [2]}`);
console.log(`Lista de frutas", ${frutas [3]}`);



frutas[1] = "Morango";

frutas.push ("Abacaxi");
console.log ("Frutas da lojinha")
console.log (frutas)

frutas.pop()

for (let i = 0; i< frutas.lenght; i++) {
console.log("Frutas,",frutas[1]);

    
}

frutas.forEach(function (fruta) {
    console.log("Frutas:", fruta);
    
})