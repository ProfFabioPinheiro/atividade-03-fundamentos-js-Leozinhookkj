const vProduto = 60.00;
const descontoPercentual = 15;

function vInicial(valor){
    return "Valor do produto sem desconto é: R$ " + valor.toFixed(2);
}

function vDesconto(valor, percentual){
    let valorComDesconto = valor - (valor * (percentual / 100));
    return "Valor com desconto é de: R$ " + valorComDesconto.toFixed(2);
}

function vFinal(valor, percentual){
    let valorFinal = valor - (valor * (percentual / 100));
    return "Valor final é de: R$ " + valorFinal.toFixed(2);
}

console.log(vInicial(vProduto));
console.log(vDesconto(vProduto, descontoPercentual));
console.log(vFinal(vProduto, descontoPercentual));