document.addEventListener("DOMContentLoaded", function () {
  var usuario = LarCerto.auth.usuario();

  if (usuario) {
    document.getElementById("nome").textContent = usuario.nome || "Minha conta";
    if (usuario.avatar) {
      document.getElementById("avatar").src = LarCerto.url(usuario.avatar);
    }
  }

  document.querySelectorAll("[data-em-breve]").forEach(function (botao) {
    botao.addEventListener("click", function () {
      LarCerto.abrirModal({
        titulo: botao.dataset.emBreve,
        conteudo: "Esta área estará disponível em breve.",
      });
    });
  });

  document.getElementById("btn-sair").addEventListener("click", LarCerto.auth.sair);
});
