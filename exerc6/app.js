console.log('Bem vindo!');

let nome = prompt('Qual o seu nome?');
console.log('Olá, ' + nome + '!');

let nome2 = prompt('Qual o seu nome?');
alert('Olá, ' + nome2 + '!');

let resposta
resposta = prompt('Qual a linguagem de programação que você mais gosta?')
console.log(resposta);

let valor1 = 3;
let valor2 = 8;
let resultado = valor1 + valor2;
console.log(`O resultado da soma entre ${valor1} e ${valor2} é ${resultado}.`);

let resultado2 = valor1 - valor2;
console.log(`O resultado da subtração entre ${valor1} e ${valor2} é ${resultado2}.`);


let idade = prompt('Qual é a sua idade?');

if (idade >= 18) {
    console.log('Você é maior de idade!');
} else {
    console.log('Você é menor de idade!');
}

let number = prompt('Digite um número:');

if (number > 0) {
    console.log('O número é positivo!');
} else if (number < 0) {
    console.log('O número é negativo!');
} else {
    console.log('O número é zero!');
}

let contagem = 0

while (contagem <= 10) {
    console.log(contagem);
    contagem++;
}

let nota = prompt('Digite a nota do aluno:');
let aprovacao = nota >= 7 ? 'Aprovado' : 'Reprovado';
console.log(`O aluno está ${aprovacao}.`);

let numeroAleatorio = Math.random()
console.log(numeroAleatorio);

let numeroAte10 = parseInt(Math.random() * 10) + 1
console.log(numeroAte10);

let numeroAte1000 = parseInt(Math.random() * 1000) + 1
console.log(numeroAte1000);
