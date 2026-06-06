const cards = document.querySelectorAll(".card");
const botoesDetalhes = document.querySelectorAll(".card button");
const categorias = document.querySelectorAll(".categoria");
const contadorLivros = document.querySelector("#contador-livros");
const formulario = document.querySelector("form");
const infoLivro = document.querySelector("#info-livro");

const detalhesLivros = [
    `📘 HTML5 Essencial

Autor: João Silva
Ano: 2024

Livro voltado para iniciantes que desejam aprender HTML semântico e criação de páginas modernas.`,

    `🎨 CSS Moderno

Autor: Ana Costa
Ano: 2023

Livro sobre estilos, cores, layouts, responsividade e organização visual de páginas web.`,

    `⚡ JavaScript Básico

Autor: Carlos Lima
Ano: 2024

Livro introdutório sobre lógica, funções, eventos e manipulação do DOM.`,

    `🖌️ Design para Web

Autor: Mariana Lopes
Ano: 2022

Livro que apresenta conceitos de cores, fontes, identidade visual e organização de interfaces.`,

    `🧠 Lógica de Programação

Autor: Pedro Martins
Ano: 2023

Livro voltado ao desenvolvimento do raciocínio lógico para criação de sistemas.`,

    `📱 Responsividade

Autor: Beatriz Rocha
Ano: 2024

Livro sobre adaptação de sites para celulares, tablets, notebooks e computadores.`
];

function atualizarContador() {
    const livrosVisiveis = document.querySelectorAll(".card:not(.oculto)");
    contadorLivros.textContent = "Total de livros exibidos: " + livrosVisiveis.length;
}

botoesDetalhes.forEach(function(botao, indice) {
    botao.addEventListener("click", function() {
        infoLivro.textContent = detalhesLivros[indice];
    });
});

categorias.forEach(function(categoria) {
    categoria.addEventListener("click", function() {
        const categoriaSelecionada = categoria.textContent;

        categorias.forEach(function(item) {
            item.classList.remove("ativa");
        });

        categoria.classList.add("ativa");

        cards.forEach(function(card) {
            const categoriaLivro = card.getAttribute("data-categoria");

            if (categoriaSelecionada === "Todos" || categoriaSelecionada === categoriaLivro) {
                card.classList.remove("oculto");
            } else {
                card.classList.add("oculto");
            }
        });

        infoLivro.textContent = "Selecione um livro para visualizar mais informações.";
        atualizarContador();
    });
});

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nome = formulario.querySelector("input[type='text']").value;
    const email = formulario.querySelector("input[type='email']").value;
    const mensagem = formulario.querySelector("textarea").value;

    if (nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos antes de enviar.");
    } else {
        alert("Mensagem enviada com sucesso, " + nome + "!");
        formulario.reset();
    }
});

atualizarContador();