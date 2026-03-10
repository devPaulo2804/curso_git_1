function validarPrimeiroDigito(cpf){
let sum = 0;
    for(let i=0; i < 9; i++){
        sum += cpf[i] * (10 - i);
    }
const rest = (sum * 10) % 11 ;

if(rest < 10){
    return cpf[9] == rest;
}
    return cpf[9] == 0;
}

const cpf = '52998224725'.split('').map((e) => parseInt(e));

const primeiroDigito = validarPrimeiroDigito(cpf);

console.log(primeiroDigito);