// Contas e botões dos adicionais. Usado pelo sistema da equipe e pela página do cliente.
// Um item do pedido: { id, nome, preco, quantidade, obs, adicionais: [{ id, nome, preco, quantidade }] }
// Os adicionais valem para CADA unidade do item.
const maximoDeCadaAdicional = 5;

const aceitaAdicionais = (id) => categoriasComAdicionais.includes(produtos.find((p) => p.id === id)?.categoria);
const precoAdicionais = (i) => (i.adicionais || []).reduce((s, a) => s + a.preco * a.quantidade, 0);
const totalDoItem = (i) => (i.preco + precoAdicionais(i)) * i.quantidade;

// Ex.: "+ 2x Bacon, + Ovo (em cada um)"
function textoAdicionais(i) {
  if (!i.adicionais?.length) return "";
  return i.adicionais.map((a) => `+ ${a.quantidade > 1 ? a.quantidade + "x " : ""}${a.nome}`).join(", ") + (i.quantidade > 1 ? " (em cada um)" : "");
}
// Ex.: "2x Gran Bacon [+ Ovo (em cada um)] (sem cebola)"
function textoDoItem(i) {
  const extras = textoAdicionais(i);
  return `${i.quantidade}x ${i.nome}${extras ? ` [${extras}]` : ""}${i.obs ? ` (${i.obs})` : ""}`;
}

// A página do cliente envia só os números: "103x2,105x1". A equipe usa os preços do cardápio.
const codificarAdicionais = (i) => (i.adicionais || []).map((a) => `${a.id}x${a.quantidade}`).join(",");
// Devolve null se houver adicional que não existe ou que o produto não aceita
function decodificarAdicionais(idProduto, texto) {
  if (!texto) return [];
  if (!aceitaAdicionais(idProduto)) return null;
  const lista = texto.split(",").map((parte) => {
    const [, id, quantidade] = /^(\d+)x([1-9])$/.exec(parte) || [];
    const a = adicionais.find((x) => x.id === Number(id));
    return a && Number(quantidade) <= maximoDeCadaAdicional ? { ...a, quantidade: Number(quantidade) } : null;
  });
  return lista.includes(null) || new Set(lista.map((a) => a.id)).size < lista.length ? null : lista;
}

function mudarAdicional(item, a, n) {
  const lista = item.adicionais || [];
  const atual = lista.find((x) => x.id === a.id)?.quantidade || 0;
  const nova = Math.max(0, Math.min(maximoDeCadaAdicional, atual + n));
  // Mantém a ordem do cardápio
  item.adicionais = adicionais.map((x) => ({ ...x, quantidade: x.id === a.id ? nova : lista.find((y) => y.id === x.id)?.quantidade || 0 }))
    .filter((x) => x.quantidade > 0);
}

// Quadro que abre e fecha, com − e + para cada adicional
function criarSeletor(item, posicao, aoMudar, formatar) {
  const caixa = document.createElement("details");
  caixa.className = "adicionais";
  caixa.open = item.aberto === true;
  caixa.ontoggle = () => { item.aberto = caixa.open; };
  const titulo = document.createElement("summary");
  titulo.textContent = item.adicionais?.length ? `Adicionais: ${textoAdicionais(item)}` : "Colocar adicionais";
  caixa.append(titulo);
  if (item.quantidade > 1) {
    const nota = document.createElement("small");
    nota.textContent = "O que você escolher vai em cada unidade desta linha.";
    caixa.append(nota);
  }
  for (const a of adicionais) {
    const quantidade = item.adicionais?.find((x) => x.id === a.id)?.quantidade || 0;
    const linha = document.createElement("div");
    const nome = document.createElement("span");
    nome.textContent = `${a.nome} | ${formatar(a.preco)}`;
    const numero = document.createElement("b");
    numero.textContent = quantidade;
    const botao = (sinal, n, parado) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = sinal;
      b.disabled = parado;
      b.dataset.foco = `${posicao}-${a.id}-${n}`;
      b.setAttribute("aria-label", `${n > 0 ? "Pôr" : "Tirar"} ${a.nome} em ${item.nome}`);
      b.onclick = () => {
        mudarAdicional(item, a, n);
        aoMudar();
        document.querySelector(`[data-foco="${b.dataset.foco}"]`)?.focus();
      };
      return b;
    };
    linha.append(nome, botao("−", -1, quantidade === 0), numero, botao("+", 1, quantidade === maximoDeCadaAdicional));
    caixa.append(linha);
  }
  return caixa;
}
