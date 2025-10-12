let diaDaSemana = prompt('Que dia é hoje?');

if(diaDaSemana == 'sabado' || diaDaSemana == 'domingo') {
    alert('Bom fim de semana!');
} else {
    alert('Boa semana!');
}


let numeroInserido = prompt('Digite um número');

if(numeroInserido > 0) {
    alert('O número é positivo');
} else {
    alert('O número é negativo');
}


let pontos = 100;

if(pontos >= 100) {
    console.log('Parabéns, você venceu!');
} else {
    console.log('Tente novamente para ganhar!');
}


let saldo = 50;
alert(`Seu saldo é ${saldo}`);


let nome = prompt('Qual é o seu nome?');
alert(`Olá, ${nome}, seja bem vindo(a)!`);