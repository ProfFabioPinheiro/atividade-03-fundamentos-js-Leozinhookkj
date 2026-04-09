const cat1 = 3;
const cat2 = 4;

function calcHipotenusa(cat1, cat2){
    const hip1 = (cat1 * cat1) + (cat2 * cat2);
    const hip2 = Math.sqrt(hip1);
    return "Valor da Hipotenusa é: " + hip2;
}
console.log(calcHipotenusa(cat1, cat2));