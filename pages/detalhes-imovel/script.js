document.addEventListener("DOMContentLoaded", function () {

  /* ===== Galeria: clicar numa miniatura troca a foto principal ===== */
  var fotos = [
    { src: "../../assets/images/imoveis/alugar-5.jpg", alt: "Sala de jantar integrada com churrasqueira" },
    { src: "../../assets/images/imoveis/imagem 13.webp", alt: "Sala" },
    { src: "../../assets/images/imoveis/piscina 1.jpg", alt: "Piscina" },
    { src: "../../assets/images/imoveis/imagem 12.avif", alt: "Cozinha" },
    { src: "../../assets/images/imoveis/imagem 11.jpg", alt: "quarto" },
    { src: "../../assets/images/imoveis/imagem 2.jpg", alt: "área de festa" },
  ];

  var principal = document.getElementById("foto-principal");
  var thumb1 = document.getElementById("thumb-1");
  var thumb2 = document.getElementById("thumb-2");
  var restantes = document.getElementById("fotos-restantes");
  var atual = 0;

  function mostrarFoto(indice) {
    var total = fotos.length;
    atual = (indice + total) % total;
    var i1 = (atual + 1) % total;
    var i2 = (atual + 2) % total;

    principal.src = fotos[atual].src;
    principal.alt = fotos[atual].alt;
    thumb1.querySelector("img").src = fotos[i1].src;
    thumb1.querySelector("img").alt = fotos[i1].alt;
    thumb2.querySelector("img").src = fotos[i2].src;
    thumb2.querySelector("img").alt = fotos[i2].alt;
    thumb1.dataset.indice = i1;
    thumb2.dataset.indice = i2;
    restantes.textContent = "+" + (total - 3);
  }

  thumb1.addEventListener("click", function () { mostrarFoto(atual + 1); });
  thumb2.addEventListener("click", function () { mostrarFoto(atual + 2); });
  mostrarFoto(0);

  /* ===== Favoritar o imóvel ===== */
  var btnFavorito = document.getElementById("btn-favorito");
  btnFavorito.addEventListener("click", function () {
    var ativo = btnFavorito.classList.toggle("ativo");
    btnFavorito.setAttribute("aria-pressed", ativo);
  });

  /* ===== Compartilhar ===== */
  document.getElementById("btn-compartilhar").addEventListener("click", function () {
    var dados = {
      title: "Apartamento - Residencial Maiorca",
      text: "Confira este imóvel na LarCerto",
      url: window.location.href
    };
    if (navigator.share) {
      navigator.share(dados).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(dados.url).then(function () {
        LarCerto.abrirModal({ titulo: "Link copiado", conteudo: "O link do imóvel foi copiado para a área de transferência." });
      });
    }
  });

  /* ===== WhatsApp ===== */
  document.getElementById("btn-whatsapp").addEventListener("click", function () {
    var numero = "5547999999999"; // troque pelo número real
    var msg = encodeURIComponent("Olá! Tenho interesse no Apartamento - Residencial Maiorca (Anita Garibaldi, Joinville).");
    window.open("https://wa.me/" + numero + "?text=" + msg, "_blank");
  });

  /* ===== Agendar visita ===== */
 document.getElementById("btn-agendar").addEventListener("click", function () {
  var numero = "5547999999999"; // troque pelo número real
  var msg = encodeURIComponent("Olá! Gostaria de agendar uma visita ao Apartamento - Residencial Maiorca (Anita Garibaldi, Joinville).");
  window.open("https://wa.me/" + numero + "?text=" + msg, "_blank");
  });

  /* ===== Quero saber mais (aluguel) ===== */
  document.getElementById("btn-saber-mais").addEventListener("click", function () {
    LarCerto.abrirModal({
      titulo: "Documentos para alugar",
      conteudo: "Envie os documentos de forma digital. Cada modalidade de fiança exige uma lista de documentos específica."
    });
  });

  /* ===== Imóveis similares (componente global) ===== */
  LarCerto.renderCards(
    [
      {
        id: 1,
        titulo: "Casa em condomínio",
        bairro: "Centro",
        cidade: "Curitiba",
        uf: "PR",
        preco: 750000,
        area: 126,
        quartos: 2,
        banheiros: 2,
        vagas: 1,
        imagem: "../../assets/images/casa-1.jpg",
        destaque: false,
        finalidade: "comprar"
      },
      {
        id: 2,
        titulo: "Casa em condomínio",
        bairro: "Centro",
        cidade: "Joinville",
        uf: "SC",
        preco: 950000,
        area: 126,
        quartos: 4,
        banheiros: 3,
        vagas: 2,
        imagem: "../../assets/images/casa-2.jpg",
        destaque: true,
        finalidade: "comprar"
      },
      {
        id: 3,
        titulo: "Casa em condomínio",
        bairro: "Centro",
        cidade: "Florianópolis",
        uf: "SC",
        preco: 850000,
        area: 126,
        quartos: 3,
        banheiros: 2,
        vagas: 2,
        imagem: "../../assets/images/casa-3.jpg",
        destaque: false,
        finalidade: "comprar"
      }
    ],
    document.getElementById("lista-imoveis")
  );
});
