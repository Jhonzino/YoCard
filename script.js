/* SELECIONANDO OS ELEMENTOS */

const btnAdd = document.getElementById("btn-add");

const btnCancel = document.getElementById("btn-cancel");

const btnFinish = document.getElementById("btn-finish");

const btnTheme = document.getElementById("btn-theme");

const userPost = document.getElementById("user-post");

const text = document.getElementById("text");

const userCards = document.getElementById("user-cards");


/* ABRIR FORMULÁRIO */

btnAdd.addEventListener("click", function() {

    userPost.hidden = false;

    text.focus();

});


/* CANCELAR PUBLICAÇÃO */

btnCancel.addEventListener("click", function() {

    text.value = "";

    userPost.hidden = true;

});


/* FINALIZAR PUBLICAÇÃO */

btnFinish.addEventListener("click", function() {

    const conteudo = text.value.trim();

    // Verificar se o campo está vazio

    if (conteudo === "") {
        alert("Escreva alguma coisa antes de publicar!");
        return;
    }

    // Criar o card

    const card = document.createElement("article");

    card.classList.add("card");

    // Criar o nome

    const nome = document.createElement("h3");

    nome.textContent = "Você";

    // Criar o texto

    const mensagem = document.createElement("p");

    mensagem.textContent = conteudo;

    // Adicionar elementos ao card

    card.appendChild(nome);
    card.appendChild(mensagem);

    // Inserir o card depois do botão +

    userCards.appendChild(card);

    // Limpar formulário

    text.value = "";

    userPost.hidden = true;

});


/* MODO ESCURO */

btnTheme.addEventListener("click", function() {

    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {

        btnTheme.textContent = "☀️";

    } else {

        btnTheme.textContent = "🌙";

    }

});