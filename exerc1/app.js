let titulo = document.querySelector('h1');
titulo.innerHTML = 'Hora do desafio.';

function bConsole() {
    console.log('O botão foi clicado');
}

function bAlert() {
    alert('Eu amo JS');
}

function bPrompt() {
    let cidade = prompt('Digite o nome de uma cidade brasileira');
    alert(`Estive em ${cidade} e lembrei de você.`);
}

function bSoma() {
    let num1 = prompt('Digite um número.'); //na solução ela diz pra botar parseInt mas discordo da necessidade
    let num2 = prompt('Digite mais um número.');
    let soma = num1 + num2
    alert(`O resultado da soma entre ${num1} e ${num2} é ${soma}!`);
}