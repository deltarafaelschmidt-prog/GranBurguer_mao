// CARDÁPIO da GranBurguer. Vale para o sistema da equipe e para a página do cliente.
// Preços em centavos: 2990 = R$ 29,90. As fotos ficam na pasta Imagens.
// Não reaproveite o id de um produto antigo: use sempre um número novo.
const produtos = [
  // Entradas
  { id: 1, categoria: "Entradas", nome: "Batata Frita P", preco: 1190, foto: "1797905683033_batata pequena.jpg" },
  { id: 2, categoria: "Entradas", nome: "Batata Gran", preco: 2990, foto: "1797905683028_batata gran.jpg" },
  // Hambúrgueres
  { id: 3, categoria: "Hambúrgueres", nome: "Gran Burguer", preco: 2490, foto: "1797905683036_gran burguer.jpg" },
  { id: 4, categoria: "Hambúrgueres", nome: "Gran Chicken", preco: 2490, foto: "1797905683037_gran chicken.jpg" },
  { id: 5, categoria: "Hambúrgueres", nome: "Gran Bacon", preco: 2990, foto: "1797905683035_gran bacon.jpg" },
  { id: 6, categoria: "Hambúrgueres", nome: "Gran Salada", preco: 2990, foto: "1797905683038_gran salada.jpg" },
  { id: 7, categoria: "Hambúrgueres", nome: "Super Gran", preco: 3490, foto: "1797905683042_super gran.jpg" },
  { id: 8, categoria: "Hambúrgueres", nome: "Gran Tropical", preco: 3490, foto: "1797905683039_gran tropical.jpg" },
  { id: 9, categoria: "Hambúrgueres", nome: "Gran Cheddar Australiano", preco: 4190, foto: "1797905683034_gran australiano.jpg" },
  // Combos
  { id: 10, categoria: "Combos", nome: "Gran Burguer + Batata Frita 100g", preco: 3190 },
  { id: 11, categoria: "Combos", nome: "Gran Chicken + Batata Frita 100g", preco: 3190 },
  { id: 12, categoria: "Combos", nome: "Gran Bacon + Batata Frita 100g", preco: 3690 },
  { id: 13, categoria: "Combos", nome: "Gran Salada + Batata Frita 100g", preco: 3690 },
  { id: 14, categoria: "Combos", nome: "Super Gran + Batata Frita 100g", preco: 4190 },
  { id: 15, categoria: "Combos", nome: "Gran Cheddar Australiano + Batata 100g", preco: 4590 },
  // Trios
  { id: 16, categoria: "Trios", nome: "Gran Burguer + Batata + Refri", preco: 3500 },
  { id: 17, categoria: "Trios", nome: "Gran Bacon + Batata + Refri", preco: 3900 },
  // Sodas da casa
  { id: 18, categoria: "Sodas da casa", nome: "Soda Italiana de Maracujá Artesanal 400ml", preco: 1190, foto: "1797905683040_Soda Italiana artesal de Maracuja.jpg" },
  { id: 19, categoria: "Sodas da casa", nome: "Soda Italiana de Morango Artesanal 400ml", preco: 1190, foto: "1797905683041_soda italiana de morango.jpg" },
  // Bebidas
  { id: 20, categoria: "Bebidas", nome: "Água mineral sem gás", preco: 500 },
  { id: 21, categoria: "Bebidas", nome: "Água mineral com gás", preco: 500 },
  { id: 22, categoria: "Bebidas", nome: "Coca-Cola KS", preco: 690 },
  { id: 23, categoria: "Bebidas", nome: "Coca-Cola Zero KS", preco: 690 },
  { id: 24, categoria: "Bebidas", nome: "Coca-Cola lata 350ml", preco: 690 },
  { id: 25, categoria: "Bebidas", nome: "Coca-Cola Zero lata 350ml", preco: 690 },
  { id: 26, categoria: "Bebidas", nome: "Coca-Cola 1 litro", preco: 990 },
  { id: 27, categoria: "Bebidas", nome: "Coca-Cola Zero 1 litro", preco: 990 },
  { id: 28, categoria: "Bebidas", nome: "Suco natural 400ml", preco: 1290 },
  { id: 29, categoria: "Bebidas", nome: "Soda Italiana Maçã Verde 400ml", preco: 1190 },
  { id: 30, categoria: "Bebidas", nome: "Soda Italiana Cranberry 400ml", preco: 1190 },
  { id: 31, categoria: "Bebidas", nome: "Cerveja Corona Long Neck", preco: 1190, maiorDe18: true },
];

// ADICIONAIS: preço por unidade, em centavos. Valem para as categorias listadas abaixo.
const categoriasComAdicionais = ["Hambúrgueres", "Combos", "Trios"];
const adicionais = [
  { id: 101, nome: "Carne 120g", preco: 1200 },
  { id: 102, nome: "Queijo", preco: 300 },
  { id: 103, nome: "Bacon", preco: 600 },
  { id: 104, nome: "Cebola caramelizada", preco: 500 },
  { id: 105, nome: "Ovo", preco: 300 },
  { id: 106, nome: "Alface", preco: 200 },
  { id: 107, nome: "Tomate", preco: 200 },
];

// ESCOLHAS OBRIGATÓRIAS, sem custo: o cliente marca uma opção em cada grupo.
// "produtos" são os ids que têm a escolha. Os números das opções não podem repetir os dos adicionais.
const escolhas = [
  {
    titulo: "Queijo",
    produtos: [3, 4, 5, 6, 7, 10, 11, 12, 13, 14, 16, 17],   // sem Gran Tropical e Cheddar Australiano
    opcoes: [
      { id: 201, nome: "Mussarela" },
      { id: 202, nome: "American cheese" },
      { id: 203, nome: "American cheese picante" },
      { id: 204, nome: "Cheddar" },
    ],
  },
];
