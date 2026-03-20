function salvarTarefa() {
    let inputs = document.getElementsByClassName("tarefa");
    
    for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].value.trim() !== "") {
            // Salva como tarefa1, tarefa2, etc.
            localStorage.setItem("tarefa" + (i + 1), inputs[i].value);
            inputs[i].value = ""; 
        }
    }
    mostrarTarefa(); 
}

function mostrarTarefa() {
    // IMPORTANTE: Usei 'resultado' (singular) para bater com seu HTML
    let camposScren = document.getElementsByClassName("resultado");

    for (let i = 0; i < camposScren.length; i++) {
        let chave = "tarefa" + (i + 1);
        let valor = localStorage.getItem(chave);
        
        camposScren[i].innerHTML = ""; // Limpa a linha antes de renderizar

        if (valor) {
            let spanTexto = document.createElement("span");
            spanTexto.textContent = valor;

            let botaoDeletar = document.createElement("button");
            botaoDeletar.textContent = "❌";
            botaoDeletar.style.marginLeft = "10px";
            botaoDeletar.style.cursor = "pointer";
            botaoDeletar.style.border = "none";
            botaoDeletar.style.background = "transparent";

            // Função para apagar SÓ esta tarefa
            botaoDeletar.onclick = function() {
                localStorage.removeItem(chave);
                mostrarTarefa(); // Atualiza a tela na hora
            };

            camposScren[i].appendChild(spanTexto);
            camposScren[i].appendChild(botaoDeletar);
        } else {
            camposScren[i].textContent = "Nenhuma tarefa";
        }
    }
}

function limparTudo() {
    if (confirm("Deseja apagar TODAS as tarefas?")) {
        localStorage.clear();
        mostrarTarefa();
    }
}

// Executa ao abrir a página para carregar o que já está salvo
window.onload = mostrarTarefa;