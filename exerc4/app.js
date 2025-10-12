function calculoImc(peso, altura) {
    let imc = peso / (altura ** 2);
}



function fatorial(num) {
    let result = num;

    if (num === 0 || num === 1) {
        return 1
    }

    while (num > 1) {
        num--;
        result *= num;
    }

    return result;
}

/*function calcularFatorial(numero) {
  if (numero === 0 || numero === 1) {
    return 1;
  }

  let fatorial = 1;
  for (let i = 2; i <= numero; i++) {
    fatorial *= i;
  }

  return fatorial;
}*/
//resolução da monitoria


function conversorParaReal(valor) {
    let valorReal = valor * 4.8;
    return valorReal.toFixed(2); //to fixed é pra dizer casas decimais
}


function areaPerimetro(altura, largura) {
    let area = altura * largura;
    let perimetro = (altura + largura) * 2;

    console.log(`Área: ${area}.`);
    console.log(`Perímetro ${perimetro}.`);
}


function areaPerimetroCirculo(raio) {
    let area = Math.PI * (raio ** 2);
    let perimetro = Math.PI * raio * 2;

    console.log(`Área: ${area};`);
    console.log(`Perímetro: ${perimetro}.`)
}


function tabuada(num) {
    for (let i = 1; i <= 10; i++) {
        let resultado = num * i;
        console.log(`${num} x ${i} = ${resultado}`);
       
    }
}