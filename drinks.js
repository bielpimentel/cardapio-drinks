/**
 * Catálogo de Drinks Caseiros
 *
 * Para adicionar um novo drink, basta incluir um novo objeto no array abaixo.
 * Os filtros de base alcoólica na tela inicial são gerados automaticamente
 * a partir do campo `baseAlcoolica`.
 * O campo `imagem` aceita caminhos locais (ex.: "images/meu-drink.jpg") ou URLs.
 */
const drinks = [
  {
    id: "sakerita",
    nome: "Sakerita",
    baseAlcoolica: "Sakê",
    imagem: "images/sakerita.jpg",
    perfilSabor: ["Doce", "Frutado", "Refrescante"],
    descricao:
      "Versão suave e refrescante da clássica caipirinha, preparada com sakê e morangos frescos macerados.",
    ingredientes: [
      "Morangos (ou outra fruta de preferência)",
      "Sakê",
      "Açúcar",
    ],
    rendimento: "Aproximadamente 500ml",
    corDestaque: "#FB7185",
  },
  {
    id: "mojito",
    nome: "Mojito",
    baseAlcoolica: "Rum",
    imagem: "images/mojito.jpg",
    perfilSabor: ["Cítrico", "Refrescante", "Herbal"],
    descricao:
      "Clássico cubano leve e aromático que combina o frescor das folhas de hortelã com limão taiti e rum.",
    ingredientes: [
      "Suco de limão taiti",
      "Rum",
      "Folhas de hortelã",
      "Refrigerante de limão",
    ],
    rendimento: "Aproximadamente 250ml",
    corDestaque: "#34D399",
  },
  {
    id: "sex-on-the-beach",
    nome: "Sex on the Beach",
    baseAlcoolica: "Vodka",
    imagem: "images/sex-on-the-beach.jpg",
    perfilSabor: ["Doce", "Frutado", "Cítrico"],
    descricao:
      "Coquetel tropical vibrante que equilibra a doçura do pêssego com a acidez da laranja e um toque de grenadine.",
    ingredientes: [
      "Vodka",
      "Suco de laranja",
      "Suco de pêssego",
      "Xarope de cranberry, groselha ou grenadine",
    ],
    rendimento: "Aproximadamente 250ml",
    corDestaque: "#FB923C",
  },
  {
    id: "cuba-libre",
    nome: "Cuba Libre",
    baseAlcoolica: "Rum",
    imagem: "images/cuba-libre.jpg",
    perfilSabor: ["Doce", "Cítrico", "Refrescante"],
    descricao:
      "Clássico descomplicado e refrescante que une o rum à Coca-Cola com um toque ácido de limão.",
    ingredientes: [
      "Rum",
      "Coca-Cola",
      "Suco de limão",
    ],
    rendimento: "Aproximadamente 250ml",
    corDestaque: "#B45309",
  },
  {
    id: "moscow-mule",
    nome: "Moscow Mule",
    baseAlcoolica: "Vodka",
    imagem: "images/moscow-mule.jpg",
    perfilSabor: ["Cítrico", "Refrescante", "Picante"],
    descricao:
      "Drink marcante e refrescante com acidez de limão, toque picante de gengibre e finalização cremosa.",
    ingredientes: [
      "Vodka",
      "Suco de limão",
      "Xarope de gengibre",
      "Refrigerante de limão",
      "Espuma de gengibre",
    ],
    rendimento: "Aproximadamente 200ml",
    corDestaque: "#D97706",
  },
  {
    id: "pina-colada",
    nome: "Piña Colada",
    baseAlcoolica: "Rum",
    imagem: "images/pina-colada.jpg",
    perfilSabor: ["Doce", "Cremoso", "Tropical"],
    descricao:
      "Clássico caribenho cremoso e tropical que combina a doçura do abacaxi fresco com leite de coco e rum.",
    ingredientes: [
      "Abacaxi",
      "Leite de coco",
      "Açúcar",
      "Rum",
    ],
    rendimento: "Aproximadamente 300ml",
    corDestaque: "#FACC15",
  },
  {
    id: "pornstar-martini",
    nome: "Pornstar Martini",
    baseAlcoolica: "Vodka",
    imagem: "images/pornstar-martini.jpg",
    perfilSabor: ["Frutado", "Doce", "Cítrico"],
    descricao:
      "Coquetel moderno e aromático que equilibra a acidez do maracujá com notas adocicadas de baunilha e vodka.",
    ingredientes: [
      "Polpa de maracujá",
      "Açúcar",
      "Suco de limão",
      "Vodka",
      "Essência de baunilha",
    ],
    rendimento: "Aproximadamente 160ml",
    corDestaque: "#F59E0B",
  },
  {
    id: "fitzgerald",
    nome: "Fitzgerald",
    baseAlcoolica: "Gin",
    imagem: "images/fitzgerald.jpg",
    perfilSabor: ["Cítrico", "Equilibrado", "Aromático"],
    descricao:
      "Clássico elegante e direto ao ponto, combinando gin, limão siciliano e o toque especiado da Angostura.",
    ingredientes: [
      "Gin",
      "Suco de limão siciliano",
      "Açúcar",
      "Angostura",
    ],
    rendimento: "Aproximadamente 100ml",
    corDestaque: "#EAB308",
  },
  {
    id: "enzoni",
    nome: "Enzoni",
    baseAlcoolica: "Gin",
    imagem: "images/enzoni.jpg",
    perfilSabor: ["Amargo", "Frutado", "Cítrico"],
    descricao:
      "Equilíbrio sofisticado entre o amargor do Campari, o frescor das uvas maceradas e a acidez do limão.",
    ingredientes: [
      "Uvas",
      "Gin",
      "Campari",
      "Suco de limão",
      "Açúcar",
    ],
    rendimento: "Aproximadamente 120ml",
    corDestaque: "#EF4444",
  },
  {
    id: "caribbean-mocha",
    nome: "Caribbean Mocha (Autoral)",
    baseAlcoolica: "Rum",
    imagem: "images/caribbean-mocha.jpg",
    perfilSabor: ["Doce", "Cremoso", "Intenso"],
    descricao:
      "Criação autoral aveludada que mistura rum, café e chocolate com notas suaves de baunilha e noz-moscada.",
    ingredientes: [
      "Rum",
      "Cobertura de chocolate",
      "Café",
      "Creme de leite",
      "Essência de baunilha",
      "Açúcar",
    ],
    rendimento: "Aproximadamente 130ml",
    corDestaque: "#78350F",
  },
  {
    id: "macunaima",
    nome: "Macunaíma",
    baseAlcoolica: "Cachaça",
    imagem: "images/macunaima.jpg",
    perfilSabor: ["Cítrico", "Herbal", "Equilibrado"],
    descricao:
      "Clássico moderno brasileiro que eleva a cachaça com a acidez do limão e um toque herbal de Fernet Branca.",
    ingredientes: [
      "Cachaça",
      "Fernet Branca",
      "Suco de limão",
      "Açúcar",
    ],
    rendimento: "Aproximadamente 120ml",
    corDestaque: "#84CC16",
  },
  {
    id: "whisky-cherry-sour",
    nome: "Whisky Cherry Sour",
    baseAlcoolica: "Whisky",
    imagem: "images/whisky-cherry-sour.jpg",
    perfilSabor: ["Cítrico", "Frutado", "Intenso"],
    descricao:
      "Releitura frutada do clássico Whisky Sour, unindo o corpo do whisky à acidez do limão siciliano e cerejas.",
    ingredientes: [
      "Whisky",
      "Cerejas",
      "Suco de limão siciliano",
      "Açúcar",
    ],
    rendimento: "Aproximadamente 120ml",
    corDestaque: "#BE123C",
  },
  {
    id: "carajillo",
    nome: "Carajillo",
    baseAlcoolica: "Licor",
    imagem: "images/carajillo.jpg",
    perfilSabor: ["Doce", "Intenso", "Aromático"],
    descricao:
      "Combinação clássica e energética de café expresso recém-tirado com as notas adocicadas de baunilha e especiarias do Licor 43.",
    ingredientes: [
      "Licor 43",
      "Café expresso",
    ],
    rendimento: "Aproximadamente 90ml",
    corDestaque: "#92400E",
  },
];