//palindromo

const palindromo = function (palavra){
    let separandoPalavra = palavra.split('');
    let palavraInvertida = separandoPalavra.reverse('');
    palavraInvertida = palavraInvertida.join('');

    if (palavra == palavraInvertida) {
        console.log(`A palavra ${palavra} é um palíndromo.`);
    } else {
        console.log(`A palavra ${palavra} não é um palíndromo.`);
    }

}

palindromo('aritutira');

//ordenador de numeros - minha solução

let ordemNumeros = [];


function numeros(numero1, numero2, numero3) {
    let num1 = parseInt(numero1);
    let num2 = parseInt(numero2);
    let num3 = parseInt(numero3);

let numerosInseridos = [num1, num2, num3];

function preenchendoOrdemNumeros () {

    for (let i = numerosInseridos.length; i > 0; i--) {
        
    let menorNumero = Math.min(...numerosInseridos);
    ordemNumeros.push(menorNumero);
    numerosInseridos.splice(numerosInseridos.indexOf(menorNumero), 1);
    
    } //a solução do curso utiliza outra formula (não usa o math.min, nem o loop com o for)
}

preenchendoOrdemNumeros();
console.log(ordemNumeros);

}
numeros(4, 8, 2);

//form - está sem um documento HTML associado
function valores() { //uso da função foi na solução da alura
    let nome = document.getElementById('nomeNoHtml').value;
    let idade = document.getElementById('idadeNoHtml').value;
}

//nomeNoHtml, idadeNoHtml e idNoHtml são placeholders já que não fiz html pra esse código
document.getElementById('idNoHtml').textContent = `Nome: ${nomeNoHtml}, Idade: ${idadeNoHtml}`;
    console.log(`Nome: ${nomeNoHtml}, Idade: ${idadeNoHtml}`);

/*console.log(nome);
console.log(idade);

alert(nome);
alert(idade);*/


//modificar conteudo de um elemento HTML - tb sem documento associado - com textContent
function modificarConteudo() { //na solução eles usam essa função, mas não entendi pq
    paragrafo = document.querySelector('p');
    paragrafo.textContent = `Seja bem vindo ao torneio de número ${numeroTorneio}`
}

//somando duas var numericas
let numero1;
let numero2;
let soma = numero1 + numero2;

console.log(`${numero1} + ${numero2} = ${soma}`);

//frases menores
let fraseInicial = 'String inicial; Separando em duas sentenças';

let frasesSeparadas = fraseInicial.split(';');
console.log(frasesSeparadas);

//separando números
let numerosString = '1, 2, 3, 4, 5';

let numerosSeparados = numerosString.split(',');
console.log(numerosSeparados);