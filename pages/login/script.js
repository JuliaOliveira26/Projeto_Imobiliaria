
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
const formularioLogin = document.getElementById("formulario");

formularioLogin.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const email = document.getElementById("email").value.trim();

    LarCerto.auth.entrar({
        nome: email.split("@")[0],
        email: email
    });

    const voltar = new URLSearchParams(window.location.search).get("voltar");
    const mesmoSite = voltar && new URL(voltar, window.location.href).origin === window.location.origin;

    window.location.href = mesmoSite ? voltar : "../landing-lar-certo/index.html";

});
