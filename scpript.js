let cardContainer =  document.querySelector(".card-container");
let dados = [];

// Seleciona os elementos da busca do HTML
let searchInput = document.querySelector("#search-input");
let searchButton = document.querySelector("#botao-busca");

async function iniciarBusca(){
    let resposta = await fetch("data.json");
    dados = await resposta.json();

    // Adiciona um evento de clique ao botão de busca
    searchButton.addEventListener("click", () => {
        realizarBusca();
    });

    // Opcional: Adiciona busca ao pressionar "Enter" no campo de input
    searchInput.addEventListener("keyup", (event) => {
        if (event.key === "Enter") {
            realizarBusca();
        }
    });
}

function realizarBusca() {
    const termoBusca = searchInput.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(dadosFiltrados);
}

function renderizarCards(dadosParaRenderizar){
   // Limpa o container antes de adicionar novos cards
   cardContainer.innerHTML = "";

   for(let dado of dadosParaRenderizar){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <div class="sub-menu">
             <img src="${dado.image}" alt="${dado.nome}">
             <h2>${dado.nome}</h2>
            <span class="ano">Ano: ${dado.data_criacao}</span>
             </div>
             <p>Descrição: </p>
             <p>${dado.descricao}</p>
             <p>${dado.tags ? dado.tags.map(tag => `<span>${tag}</span>`).join("  ") : ""}</p>
             <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
   }
}

// Inicia o processo ao carregar a página
iniciarBusca();
