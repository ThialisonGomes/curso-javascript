/* Bloco de importações
- 1ª linha - Importa o módulo readline na versão que permite usar await.
- 2ª linha - Desestruturação de um objeto global do node.js.
*/ 

const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

//Função auxiliar para receber as notas (entradas) e validá-las.
async function lerNota(rl, texto) {
    while (true) {
        const entrada = (await rl.question(texto)).trim();
        const nota = Number(entrada);

        if (entrada !== "" && !isNaN(nota) && nota >= 0 && nota <= 10) {
            return nota;
        }
        console.log("Valor inválido! Digite uma nota entre 0 e 10.")
    }
}

// Função principal - chama a função auxiliar "lerNotas()" e aguarda retorno válido com as notas.
async function calcularMedia() {
    let n1, n2, n3, recalcular;

    const rl = readline.createInterface({ input, output });

    try {
        do {
            n1 = await lerNota(rl, "Digite sua n1: ");
            n2 = await lerNota(rl, "Ditige sua N2: ");
            n3 = await lerNota(rl, "Digite sua N3: ");

            const media = (n1 + n2 + n3) / 3;
            console.log(`A sua média foi: ${media.toFixed(1)}!`);

            if (media >= 7) {
                console.log("Parabéns, você foi aprovado!");
            } else if (media >= 5) {
                console.log("Que pena! Você está de recuperação.");
            } else {
                console.log("Reprovado! Estude mais da próxima vez!");
            }

            do {
                recalcular = Number(await rl.question("Digite 1 para recular ou 2 para sair"));

                if (recalcular !== 1 && recalcular !== 2) {
                    console.log("Valor inválido, digite 1 ou 2!")
                }
            } while (recalcular !== 1 && recalcular !== 2);


        } while (recalcular === 1);
        console.log("Saindo...")

    } finally {
        rl.close();
    }
}

calcularMedia();

