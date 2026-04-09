function mensagem(nome, hora) {
    let saudacao;

    if (hora >= 0 && hora < 12) {
        saudacao = "Bom dia"
    }
    else if (hora >= 12 && hora < 18){
        saudacao = "Boa tarde"
    }
    else if (hora >= 18 && hora < 23){
        saudacao = "Boa noite"
    }
    else {
        return "Hora inválida!"
    }

    return saudacao + ", " + nome + "!";

}

const nomeUsuario = "Leonardo";
const horaAtual = 14;

console.log(mensagem(nomeUsuario, horaAtual));