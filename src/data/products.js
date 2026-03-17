const products = [
  // ---- SIMPLES ----
  {
    id: 1,
    name: "Argenta Simple",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS · Lechuga repollada · Tomate · Queso tybo · Jamón cocido a la plancha · Huevo a la plancha + Papas McCain!",
    price: 8500,
    category: "simple",
    image: "/img/argenta-simple.png"
  },
  {
    id: 2,
    name: "Chesse Simple",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS · Cheddar x2 + Papas McCain",
    price: 7500,
    category: "simple",
    image: "/img/chesse-simple.png"
  },
  {
    id: 3,
    name: "Carteluda Simple",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS · Cheddar x2 · Panceta dorada · Huevo a la plancha + Papas McCain!",
    price: 8500,
    category: "simple",
    image: "/img/carteluda-simple.png"
  },
  {
    id: 4,
    name: "Shanky Simple",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS · Cheddar x2 · Ingredientes especiales + Papas McCain!",
    price: 8500,
    category: "simple",
    image: "/img/shanky-simple.png"
  },
  // ---- DOBLES ----
  {
    id: 5,
    name: "Argentina Doble",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x2 · Lechuga repollada · Tomate · Queso tybo x2 · Jamón cocido a la plancha · Huevo a la plancha + Papas McCain!",
    price: 12000,
    category: "doble",
    image: "/img/argentina-doble.png"
  },
  {
    id: 6,
    name: "Carteluda Doble",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x2 · Cheddar x4 · Panceta dorada · Huevo a la plancha + Papas McCain!",
    price: 12000,
    category: "doble",
    image: "/img/carteluda-doble.png"
  },
  {
    id: 7,
    name: "Chesse Doble",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x2 · Cheddar x4 + Papas McCain",
    price: 11000,
    category: "doble",
    image: "/img/chesse-doble.png"
  },
  {
    id: 8,
    name: "Cheta Doble",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x2 · Cheddar x4 · Ingredientes premium + Papas McCain!",
    price: 12000,
    category: "doble",
    image: "/img/cheta-doble.png"
  },
  {
    id: 9,
    name: "Dato Doble",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x2 · Cheddar x4 · Ingredientes especiales + Papas McCain!",
    price: 12000,
    category: "doble",
    image: "/img/dato-doble.png"
  },
  {
    id: 10,
    name: "La Fulana Doble",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x2 · Cheddar x4 · Ingredientes especiales + Papas McCain!",
    price: 12000,
    category: "doble",
    image: "/img/la-fulana-doble.png"
  },
  {
    id: 11,
    name: "La H es Sorda Doble",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x2 · Cheddar x4 · Ingredientes especiales + Papas McCain!",
    price: 12000,
    category: "doble",
    image: "/img/la-h-es-sorda-doble.png"
  },
  {
    id: 12,
    name: "La Mengana Doble",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x2 · Cheddar x4 · Ingredientes especiales + Papas McCain!",
    price: 12000,
    category: "doble",
    image: "/img/la-mengana-doble.png"
  },
  {
    id: 13,
    name: "La Sultana Doble",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x2 · Cheddar x4 · Ingredientes especiales + Papas McCain!",
    price: 12000,
    category: "doble",
    image: "/img/la-sultana-doble.png"
  },
  {
    id: 14,
    name: "Adictiva Doble",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x2 · Cheddar x4 · Ingredientes adictivos + Papas McCain!",
    price: 12000,
    category: "doble",
    image: "/img/adictiva-doble.png"
  },
  {
    id: 15,
    name: "Shanky Doble",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x2 · Cheddar x4 · Ingredientes especiales + Papas McCain!",
    price: 12000,
    category: "doble",
    image: "/img/shanky-doble.png"
  },
  // ---- TRIPLES ----
  {
    id: 16,
    name: "Porno Triple",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x3 · Cheddar x6 · Panceta dorada · Cebolla caramelizada + Papas McCain!",
    price: 14000,
    category: "triple",
    image: "/img/porno-triple.png"
  },
  {
    id: 17,
    name: "Mujer Ajena Triple",
    description: "Pan tyuks · Mayo casera · Medallón R.A 120GRS x3 · Cheddar x6 · Aros de cebolla crocantes · Salsa BBQ + Papas McCain!",
    price: 13000,
    category: "triple",
    image: "/img/mujer-ajena-triple.png"
  },
  // ---- PAPAS ----
  {
    id: 18,
    name: "Oh Papas",
    description: "Papas McCain con cheddar fundido, verdeo y salsa especial",
    price: 12000,
    category: "papas",
    image: "/img/oh-papas.png"
  },
  {
    id: 19,
    name: "Papas Krispy Kush",
    description: "Papas krispy con condimentos especiales y salsa de la casa",
    price: 12000,
    category: "papas",
    image: "/img/papas-krispy-kush.png"
  },
  {
    id: 20,
    name: "Papas Sexys",
    description: "Papas McCain con topping premium y salsas especiales",
    price: 12000,
    category: "papas",
    image: "/img/papas-sexys.png"
  },
  {
    id: 21,
    name: "Salchipapas",
    description: "Papas McCain con salchichas, cheddar fundido y salsas",
    price: 12000,
    category: "papas",
    image: "/img/salchipapas.png"
  }
];

export default products;
