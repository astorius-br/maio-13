/*
Criem uma função que recebe uma lista e um número. A função deve
indicar se o valor está na lista e qual o índice dele.
- Usem funções
- Usem alguma estrutura de repetição
- Usem condicionais
Obs.: a função só precisa mostrar a primeira ocorrência
*/

function buscaRebuscada(lista, numero){
    for(let indice = 0; indice < lista.length; indice ++){
        if (numero == lista[indice]){
            console.log("Valor: " + numero);
            console.log("Índice: ", indice);
            break;
        }
    }
}

buscaRebuscada([4, 8, 7, 1, 6, 7], 7)
