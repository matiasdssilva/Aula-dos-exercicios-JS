console.log("===EXEMPLO DE SWITCH CASE=== ")

const prompt = require("prompt-sync")

let dia = prompt (
    "Digite um numero de 1 a 7 para representar o dai da semana:\n" +
    "1 - Domingo \n" +
    "2 - Segunda-feira \n" +
    "3 - Terça-feira \n" +
    "4 - Quarta-feira \n" +
    "5 - Quinta-Feira \n" +
    "6 - Sexta-Feira \n" +
    "7 - Sábado \n" 
) ;

dia = Number(dia)

switch (dia) {
    case 1:
        console.log("Domingo")
        break;

    case 2:
        console.log("Segunda-feira")
        break;

    case 3:
        console.log("Terça-feira")
        break;

    case 4:
        console.log("Quarta-feira")
        break;

    case 5:
        console.log("Quinta-Feira")
        break;

    case 6:
        console.log("Sexta-Feira")
        break;

    case 7:
        console.log("Sábado")
        break;

    default:
        console.log("Dia invalido!");

        break;
}