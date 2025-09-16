let totalCarrinho = 0;

// Adiciona ao carrinho
function adicionarAocarrinho(botao) {
  const produto = botao.closest(".produto"); 
  const contador = produto.querySelector(".contador"); 
  const quantidade = parseInt(contador.textContent);

  totalCarrinho += quantidade;
  document.getElementById("quantidade").textContent = totalCarrinho;
}

// Limpa o carrinho
function limparCarrinho() {
  totalCarrinho = 0;
  document.getElementById("quantidade").textContent = totalCarrinho;
}

// Mostra detalhes
function verDetalhes(botao) {
  const produto = botao.closest(".produto");
  const descricao = produto.querySelector(".info-extra");
  alert(descricao.textContent);
}

// Altera a quantidade de UM produto
function alterarQuantidade(botao, valor) {
  const produto = botao.closest(".produto");
  const contador = produto.querySelector(".contador");
  let quantidade = parseInt(contador.textContent);

  quantidade += valor;
  if (quantidade < 1) quantidade = 1;

  contador.textContent = quantidade;
}

// Efeito hover para mostrar descrição
document.querySelectorAll(".produto").forEach(produto => {
  const infoextra = produto.querySelector(".info-extra");
  if (infoextra) {
    produto.addEventListener("mouseenter", () => {
      infoextra.style.display = "block";
    });
    produto.addEventListener("mouseleave", () => {
      infoextra.style.display = "none";
    });
  }
});

let produtoSelecionado = null;

// Marcar produto selecionado ao clicar
document.querySelectorAll(".produto").forEach(produto => {
    produto.addEventListener("mouseenter", () => {
        // Remove seleção dos outros produtos
        document.querySelectorAll(".produto").forEach(p => p.classList.remove("selecionado"));
        // Marca este como selecionado
        produto.classList.add("selecionado");
        produtoSelecionado = produto;
    });
});

document.addEventListener("keydown", function(e) {
    if (e.ctrlKey && e.key === "Enter") {
        if (produtoSelecionado) {
            const botaoAdicionar = produtoSelecionado.querySelector(".botoes button:nth-child(2)");
            adicionarAocarrinho(botaoAdicionar);
        } else {
            alert("Selecione um produto antes de usar o atalho!");
        }
    }
});
