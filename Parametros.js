

/*console.log(soma(2,2))
console.log(soma(4,8))
console.log(soma(-500,10))
console.log(soma(1,2))
*/

//parametros x argumentos


//function nomeIdade(nome, idade){
//    return `meu nome é ${nome} e minha idade é ${idade}`;
//}
   

//console.log(nomeIdade("Juliana", 40)) 

function soma(n1,n2){
    return n1+n2;
}

function multiplica(n1 = 1, n2 = 1){
    return n1*n2;
}

console.log(multiplica(soma(4,5)))

