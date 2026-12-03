document.addEventListener("DOMContentLoaded", function () {
  var usuario = LarCerto.auth.usuario();

  if (usuario) {
    document.getElementById("nome").textContent = usuario.nome || "Minha conta";
    var avatar = document.getElementById("avatar");
    if (usuario.avatar) {
      avatar.src = LarCerto.url(usuario.avatar);
    } else {
      // Sem foto: mostra a inicial do nome no lugar da imagem
      var inicial = document.createElement("div");
      inicial.className = "usuario__avatar usuario__avatar--inicial";
      inicial.textContent = (usuario.nome || "?").charAt(0).toUpperCase();
      avatar.replaceWith(inicial);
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
