/*
Criem uma função que recebe uma lista e um número. A função deve
indicar se o valor está na lista e qual o índice dele.
- Usem funções
- Usem alguma estrutura de repetição
- Usem condicionais
Obs.: a função só precisa mostrar a primeira ocorrência
*/

function buscaSimples(lista, numero){
    for(let item of lista){
        if (item == numero){
            console.log("Valor: ", item);
            console.log("Índice: ", lista.indexOf(item));
            break;
        }
    }
}

buscaSimples([4, 8, 7, 1, 6, 7], 7)
