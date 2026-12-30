// Contas e botões dos adicionais. Usado pelo sistema da equipe e pela página do cliente.
// Um item do pedido: { id, nome, preco, quantidade, obs, adicionais: [{ id, nome, preco, quantidade }], escolhas: [{ id, titulo, nome }] }
// Os adicionais e as escolhas valem para CADA unidade do item.
const maximoDeCadaAdicional = 5;

const aceitaAdicionais = (id) => categoriasComAdicionais.includes(produtos.find((p) => p.id === id)?.categoria);
const precoAdicionais = (i) => (i.adicionais || []).reduce((s, a) => s + a.preco * a.quantidade, 0);
const totalDoItem = (i) => (i.preco + precoAdicionais(i)) * i.quantidade;

// Escolhas obrigatórias (ex.: queijo)
const escolhasDoProduto = (id) => escolhas.filter((g) => g.produtos.includes(id));
const escolhaFeita = (i, grupo) => i.escolhas?.find((e) => e.titulo === grupo.titulo);
const escolhasQueFaltam = (i) => escolhasDoProduto(i.id).filter((g) => !escolhaFeita(i, g)).map((g) => g.titulo);
const itemSimples = (i) => !i.adicionais?.length && !i.escolhas?.length && !i.obs?.trim();
const textoEscolhas = (i) => (i.escolhas || []).map((e) => `${e.titulo}: ${e.nome}`).join(", ");

// Ex.: "+ 2x Bacon, + Ovo (em cada um)"
function textoAdicionais(i) {
  if (!i.adicionais?.length) return "";
  return i.adicionais.map((a) => `+ ${a.quantidade > 1 ? a.quantidade + "x " : ""}${a.nome}`).join(", ") + (i.quantidade > 1 ? " (em cada um)" : "");
}
// Ex.: "2x Gran Bacon [Queijo: Cheddar; + Ovo (em cada um)] (sem cebola)"
function textoDoItem(i) {
  const extras = [textoEscolhas(i), textoAdicionais(i)].filter(Boolean).join("; ");
  return `${i.quantidade}x ${i.nome}${extras ? ` [${extras}]` : ""}${i.obs ? ` (${i.obs})` : ""}`;
}

// A página do cliente envia só os números, escolhas e adicionais juntos: "204x1,103x2".
// A equipe usa os nomes e preços do cardápio.
const codificarExtras = (i) => [...(i.escolhas || []).map((e) => `${e.id}x1`), ...(i.adicionais || []).map((a) => `${a.id}x${a.quantidade}`)].join(",");
// Devolve { escolhas, adicionais }, ou null se houver algo que não existe ou que o produto não aceita
function decodificarExtras(idProduto, texto) {
  const r = { escolhas: [], adicionais: [] };
  if (!texto) return r;
  const vistos = new Set();
  for (const parte of texto.split(",")) {
    const [, numero, quantidade] = /^(\d+)x([1-9])$/.exec(parte) || [];
    const id = Number(numero);
    if (!numero || vistos.has(id)) return null;
    vistos.add(id);
    const grupo = escolhasDoProduto(idProduto).find((g) => g.opcoes.some((o) => o.id === id));
    const a = adicionais.find((x) => x.id === id);
    if (grupo && quantidade === "1" && !escolhaFeita(r, grupo)) r.escolhas.push({ id, titulo: grupo.titulo, nome: grupo.opcoes.find((o) => o.id === id).nome });
    else if (a && aceitaAdicionais(idProduto) && Number(quantidade) <= maximoDeCadaAdicional) r.adicionais.push({ ...a, quantidade: Number(quantidade) });
    else return null;
  }
  return r;
}

// Botões da escolha obrigatória. Ficam sempre à vista, com destaque enquanto falta marcar.
function criarEscolhas(item, posicao, aoMudar) {
  return escolhasDoProduto(item.id).map((grupo) => {
    const feita = escolhaFeita(item, grupo);
    const caixa = document.createElement("div");
    caixa.className = "escolha" + (feita ? "" : " falta");
    caixa.setAttribute("role", "group");
    caixa.setAttribute("aria-label", `${grupo.titulo} de ${item.nome}`);
    const titulo = document.createElement("b");
    titulo.textContent = (feita ? grupo.titulo : `${grupo.titulo}: escolha 1`) + (item.quantidade > 1 ? " (igual em todas as unidades desta linha)" : "");
    caixa.append(titulo);
    for (const o of grupo.opcoes) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = o.nome;
      b.setAttribute("aria-pressed", feita?.id === o.id);
      b.dataset.foco = `${posicao}-${o.id}`;
      b.onclick = () => {
        item.escolhas = [...(item.escolhas || []).filter((e) => e.titulo !== grupo.titulo), { id: o.id, titulo: grupo.titulo, nome: o.nome }];
        aoMudar();
        document.querySelector(`[data-foco="${b.dataset.foco}"]`)?.focus();
      };
      caixa.append(b);
    }
    return caixa;
  });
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
