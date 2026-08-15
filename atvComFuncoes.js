const prompt = require("prompt-sync")();

function obterQtdVeiculos(){
    return Number(prompt("Digite a quantidade de veículos que deseja cadastrar: "));
}

function cadastrarVeiculo(indice){
    let cadastrado = false;
    let veiculoValidado;

    while (cadastrado == false) {
        let modelo = prompt("Modelo do " + indice + "º veículo: ");
        let ano = Number(prompt("Ano do " + indice + "º veículo: "));
        let cor = prompt("Cor desejada: ");

        if (ano < 1990 || ano > 2026){
            console.log("Ano Inválido! Informe os dados do veículo novamente.");
        } else {
            veiculoValidado = {
                modelo: modelo,
                ano: ano,
                cor: cor
            };
            console.log("Cadastro realizado com sucesso.");
            cadastrado = true;
        }
    }

    return veiculoValidado;
}

function iniciarSistema(){
    let veiculos = [];
    let qtd_veiculos = obterQtdVeiculos();

    for (let i = 1; i <= qtd_veiculos; i++){
        let novoVeiculo = cadastrarVeiculo(i);
        veiculos.push(novoVeiculo);
    }

    console.log("\nLista final de veículos:");
    console.log(veiculos);
}

iniciarSistema();