function olaMundo() {
    console.log('Olá, mundo!');
}

olaMundo();

function olaNome(nome) {
    console.log(`Olá, ${nome}!`);
}

olaNome('Ana');

function dobroNumero(num) {
    return num * 2;
}

function mediaNumeros(num1, num2, num3) {
    let soma = num1 + num2 + num3;
    let media = soma / 3;
    return media;
}

function maiorNumero(numero1, numero2) {
    return numero1 > numero2 ? numero1 : numero2;
}

function numeroMultiplicado(numero) {
    return numero * numero;
}

//criar uma let depois das funções, ex:
//let resultado = numeroMultiplicado(3);
//console.log(resultado);