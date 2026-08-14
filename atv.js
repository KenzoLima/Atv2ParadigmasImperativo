//Atividade 02 Paradigmas.
const prompt = require("prompt-sync")();

let veiculos = [];

let qtd_veiculos = prompt("Digite a quantidade de veículos que deseja cadastrar: ");

for (let i = 1; i <= qtd_veiculos; i++) {

    let cadastrado = false;

    while (cadastrado == false) {

        let modelo = prompt("Modelo do " + i + "º veículo: ");
        let ano = Number(prompt("Ano do " + i + "º veículo: "));
        let cor = prompt("Cor desejada: ");

        if (ano < 1990 || ano > 2026) {
            console.log("Ano inválido! Digite os dados do veículo novamente.");
        } else {
            veiculos.push({
                modelo: modelo,
                ano: ano,
                cor: cor
            });

            console.log("Cadastro realizado com sucesso.");

            cadastrado = true;
        }
    }
}

console.log(veiculos);