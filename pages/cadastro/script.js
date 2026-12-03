
// Seleciona os elementos
const formulario = document.getElementById("formulario");
const senha = document.getElementById("senha");
const mostrarSenha = document.getElementById("mostrarSenha");
const telefone = document.getElementById("telefone");

// Mostrar ou esconder senha
mostrarSenha.addEventListener("click", function() {

    if (senha.type === "password") {
        senha.type = "text";
        mostrarSenha.setAttribute("aria-label", "Esconder senha");
    } else {
        senha.type = "password";
        mostrarSenha.setAttribute("aria-label", "Mostrar senha");
    }

});

// Máscara do telefone
telefone.addEventListener("input", function() {

    let numero = telefone.value.replace(/\D/g, "");

    numero = numero.substring(0, 11);

    if (numero.length > 10) {

        numero = numero.replace(
            /^(\d{2})(\d{5})(\d{4})$/,
            "($1) $2-$3"
        );

    } else if (numero.length > 6) {

        numero = numero.replace(
            /^(\d{2})(\d{4})(\d{0,4})$/,
            "($1) $2-$3"
        );

    } else if (numero.length > 2) {

        numero = numero.replace(
            /^(\d{2})(\d{0,5})$/,
            "($1) $2"
        );

    }

    telefone.value = numero;

});

// Validar formulário
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    alert("Cadastro preenchido corretamente!");

});
