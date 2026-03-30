// PASSO 1 — Manipulação do DOM
// Alterando o título da página

let titulo = document.getElementById("titulo");
titulo.innerText = "Lista Dinâmica com JavaScript";



// PASSO 5 — Array (estado da aplicação)
// Aqui armazenamos as tarefas
let tarefas = [];
// PASSO 2 — Capturar valor do input
// PASSO 3 — Criar elemento na lista
// PASSO 4 — Limpar input
// PASSO 6 — Renderizar lista com array
// PASSO 9 — Validação de entrada
// PASSO 8 — Uso de querySelector
function adicionarTarefa(){

    // PASSO 8 — Forma moderna de pegar elemento
    let input = document.querySelector("#inputTarefa");

    // PASSO 9 — Validação (evita vazio)
    if(input.value === ""){
        alert("Digite uma tarefa válida");
        return;
    }

    // PASSO 5 — Adiciona no array
    tarefas.push(input.value);

    // PASSO 4 — Limpa o campo
    input.value = "";

    // PASSO 6 — Atualiza a lista na tela
    renderizarLista();
}


// PASSO 6 — Renderizar lista
// PASSO 7 — Remover itens ao clicar
// DESAFIO 2 — Contador de tarefas
function renderizarLista(){

    let lista = document.getElementById("listaTarefas");

    // Limpa a lista antes de renderizar novamente
    lista.innerHTML = "";

    // Percorre o array
    for(let i = 0; i < tarefas.length; i++){

        // PASSO 3 — Criando elemento <li>
        let item = document.createElement("li");
        item.innerText = tarefas[i];

        // PASSO 7 — Remover ao clicar
        item.onclick = function(){
            tarefas.splice(i, 1); // remove do array
            renderizarLista();    // atualiza tela
        };

        // Adiciona na lista HTML
        lista.appendChild(item);
    }

    // DESAFIO 2 — Atualiza contador
    document.getElementById("contador").innerText =
    "Tarefas: " + tarefas.length;
}


// DESAFIO 1 — Limpar lista
function limparLista(){
    tarefas = [];          // limpa array
    renderizarLista();     // atualiza tela
}
 