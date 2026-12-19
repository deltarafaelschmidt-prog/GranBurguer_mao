// Pesquisa no cardápio: esconde os itens que não combinam com o texto digitado
const campoBusca = document.getElementById("busca");
const produtos = document.querySelectorAll(".produto");
const categorias = document.querySelectorAll(".categoria");
const aviso = document.getElementById("sem-resultado");

campoBusca.addEventListener("input", function () {
  const termo = campoBusca.value.trim().toLowerCase();
  let encontrados = 0;

  produtos.forEach(function (produto) {
    const combina = produto.textContent.toLowerCase().includes(termo);
    produto.style.display = combina ? "" : "none";
    if (combina) {
      encontrados++;
    }
  });

  // Esconde a categoria inteira se nenhum item dela aparece
  categorias.forEach(function (categoria) {
    const visiveis = categoria.querySelectorAll('.produto:not([style*="none"])');
    categoria.style.display = visiveis.length > 0 ? "" : "none";
  });

  aviso.hidden = encontrados > 0;
});
