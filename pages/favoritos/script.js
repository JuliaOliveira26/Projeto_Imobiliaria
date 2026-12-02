
const listaImoveis = document.getElementById("listaImoveis");
const botoesFiltro = document.querySelectorAll(".filtro");
const seletorOrdenacao = document.getElementById("ordenar");


// FILTRAR OS IMÓVEIS
botoesFiltro.forEach(function(botao) {

    botao.addEventListener("click", function() {

        botoesFiltro.forEach(function(filtro) {
            filtro.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        const tipoSelecionado = botao.dataset.filtro;
        const cards = document.querySelectorAll(".card-imovel");

        cards.forEach(function(card) {

            if (tipoSelecionado === "todos" ||
                card.dataset.tipo === tipoSelecionado) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});


// ORDENAR OS IMÓVEIS
seletorOrdenacao.addEventListener("change", function() {

    const cards = Array.from(
        document.querySelectorAll(".card-imovel")
    );

    const ordem = seletorOrdenacao.value;

    cards.sort(function(a, b) {

        const precoA = Number(a.dataset.preco);
        const precoB = Number(b.dataset.preco);

        const dataA = Number(a.dataset.data);
        const dataB = Number(b.dataset.data);

        if (ordem === "menor-preco") {
            return precoA - precoB;
        }

        if (ordem === "maior-preco") {
            return precoB - precoA;
        }

        return dataB - dataA;

    });

    cards.forEach(function(card) {
        listaImoveis.appendChild(card);
    });

});


// REMOVER DOS FAVORITOS
function configurarBotoesFavorito() {

    const botoesFavorito = document.querySelectorAll(".botao-favorito");

    botoesFavorito.forEach(function(botao) {

        botao.addEventListener("click", function() {

            const card = botao.closest(".card-imovel");

            card.remove();

            atualizarContadores();

        });

    });

}


// ATUALIZAR OS NÚMEROS DOS FILTROS
function atualizarContadores() {

    const cards = document.querySelectorAll(".card-imovel");

    const casas = document.querySelectorAll(
        '.card-imovel[data-tipo="casa"]'
    );

    const apartamentos = document.querySelectorAll(
        '.card-imovel[data-tipo="apartamento"]'
    );

    document.querySelector('[data-filtro="todos"]').textContent =
        "Todos (" + cards.length + ")";

    document.querySelector('[data-filtro="casa"]').textContent =
        "Casas (" + casas.length + ")";

    document.querySelector('[data-filtro="apartamento"]').textContent =
        "Apartamentos (" + apartamentos.length + ")";

}


// INICIAR OS BOTÕES
configurarBotoesFavorito();
atualizarContadores();
