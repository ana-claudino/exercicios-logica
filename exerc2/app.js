alert('Boas vindas ao nosso site!');
let nome = 'Lua';
let idade = 25;
let numeroDeVendas = 50;
let saldoDisponivel = 1000;
let mensagemDeErro = 'Erro! Preencha todos os campos';

alert('Erro! Preencha todos os campos');

alert(mensagemDeErro);

let nomeUsuario = prompt('Qual é o seu nome?');
let idadeUsuario = prompt('Qual é a sua idade?');

if(idadeUsuario >= 18) {
    alert('Pode tirar a habilitação, ' + nomeUsuario + '!');
} else {
    alert('Você não tirar a habilitação, ' + nomeUsuario + '!');
}