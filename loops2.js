const prompt = require("prompt-sync")();

let opcao; lista = []; valor = 0; posicao = 0;

function adicionar(){
    console.log('------ Verificar Número em Lista ------\nInsira um número de cada vez para compor a lista.\nPara continuar, pressione Enter. Encerrar, digite x')
    while (opcao !== 'x'){
        let opcao = prompt('Número: ')
        if (opcao == 'x'){
            break;
        }
        lista.push(opcao);
    }
    busca();
}

//Pesquisa do número
function busca(){
    let valor = prompt('\nNúmero a verificar: ');

    console.log('Vejamos em quais posições ',valor,'está na lista...\n')
    for (let x = 0; x<= lista.length; x++){
        if (valor === lista[x]){ console.log('Está na posição',lista[x])}
    }
    if (k == lista.length){
        console.log('O número', valor, 'não está na lista.', lista)
    }
}

adicionar()

/* FORMA ALTERNATIVA

function buscaCarta(lista, valor){
    for (let num of lista){
        if (num == valor){
        }
    }
}

*/