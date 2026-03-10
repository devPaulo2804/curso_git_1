/* 

//Tipo Number
const numeroUm = 10.5;
const numeroDois = .8;
const Math = (numeroUm * numeroDois);

console.log(Math) */

/*
//Tipo Boolean
const Name = "Paulo";
const Name2 = "paulo";

const citacao = "Meu telefone é ";
const numeroStr = "(34) 9 9723-3717"
console.log(citacao + numeroStr)  
*/

//var - Funiona em toda parte do código e pode ser substituída
//let - Precisa ser definida no começo do código

/*
let forma = 'retângulo';
let altura = 5;
let comprimento = 7;
let area;

if(forma === 'retângulo'){
    area = altura * comprimento;
} else {
    area = (altura * comprimento) / 2;
}

console.log(area)
*/

// conversão implícita




/*
// conversão explícita
// https://nodejs.org/api/console.html
let telefone = 997233717;

console.log("Meu telefone é "+String(997233717))
*/

//console.error('Numero acima de 20!');

//console.log é só o registro
//console.error(new Error("Deu Erro!"));

//typeof dizer qual tipo de dado é da variavel 
//numero = 5

//console.log(typeof numero);

//conversão de modo explicito 
/* ||: Operador “ou”, retorna true caso uma condição seja válida;
&&: Operador “e”, retorna true somente se todas as condições forem válidas;
!= e !==: Operadores “não igual” e “estritamente não igual”, utilizados para comparação,
da mesma forma que == e === retornam true ou false. */

const idadeMinima = 18;
const idadeCliente = 19;

console.log(idadeCliente >= idadeMinima ? "cerveja":"suco")