
// Seleciona o campo de senha
const campoSenha = document.querySelector(
    'input[type="password"]'
);

// Cria o botão para mostrar ou esconder a senha
const botaoSenha = document.createElement("button");

botaoSenha.type = "button";
botaoSenha.classList.add("mostrar-senha");
botaoSenha.textContent = "◉";

// Adiciona o botão dentro do campo de senha
campoSenha.parentElement.appendChild(botaoSenha);

// Alterna a visualização da senha
botaoSenha.addEventListener("click", function() {

    if (campoSenha.type === "password") {

        campoSenha.type = "text";
        botaoSenha.textContent = "◎";

    } else {

        campoSenha.type = "password";
        botaoSenha.textContent = "◉";

    }

});
