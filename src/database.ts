import { SwapItem, Meal } from "./types";

export const CARB_SWAP_DATABASE: SwapItem[] = [
  {
    id: "pan-queso",
    craving: "Pan o Tostadas",
    icon: "🍞",
    tradCarbs: 45,
    tradSugar: 4.2,
    alternative: "Pan de Taza Keto",
    altCarbs: 3,
    altSugar: 0.1,
    time: "2 min",
    ingredients: [
      "1 huevo",
      "3 cdas harina de almendras",
      "1 cdita mantequilla",
      "1/2 cdita polvo hornear",
      "Sal rosa",
      "1 cda mozzarella"
    ],
    steps: [
      "Mezclar todo en una taza.",
      "Microondas 90 segundos.",
      "Rebanar y tostar al gusto."
    ],
    benefit: "Satisface el deseo de pan crujiente sin elevar la glucosa en sangre."
  },
  {
    id: "galletas-dulces",
    craving: "Galletas Dulces",
    icon: "🍪",
    tradCarbs: 58,
    tradSugar: 32.0,
    alternative: "Galletas de Coco y Choco",
    altCarbs: 4,
    altSugar: 0.2,
    time: "8 min",
    ingredients: [
      "4 cdas coco rallado",
      "1 clara de huevo",
      "Endulzante eritritol",
      "Gemas de chocolate 85%"
    ],
    steps: [
      "Mezclar el coco rallo, la clara de huevo y el eritritol en un tazón.",
      "Formar pequeños discos en una bandeja para hornear.",
      "Hornear durante 8 minutos a 180°C y añadir trozos de chocolate templado."
    ],
    benefit: "Las grasas saludables del coco detienen el antojo de dulce de manera duradera."
  },
  {
    id: "pasta-fideos",
    craving: "Pasta o Fideos",
    icon: "🍝",
    tradCarbs: 72,
    tradSugar: 3.8,
    alternative: "Zoodles al Pesto",
    altCarbs: 5,
    altSugar: 1.8,
    time: "6 min",
    ingredients: [
      "1 calabacín mediano",
      "Aceite de oliva virgen extra",
      "1 diente de ajo picado",
      "Albahaca fresca y piñones",
      "Queso Parmesano rallado"
    ],
    steps: [
      "Espiralizar el calabacín con un cortador especial.",
      "Saltear con el ajo y un chorro de aceite de oliva por 3 minutos.",
      "Retirar del fuego, mezclar con salsa pesto casera y espolvorear parmesano."
    ],
    benefit: "Plato cremoso y saciante de alta densidad en micro-nutrientes bajos en carbohidratos."
  }
];

export const MEAL_DB = {
  desayunos: [
    { name: "Huevos en Aguacate", desc: "Huevos horneados en aguacate con pimienta y sal de mar.", tags: ["rápido", "grasas-buenas"] },
    { name: "Tortilla de Espinacas y Feta", desc: "Revuelto de espinacas tiernas con trocitos de queso feta cremoso.", tags: ["alta-proteína", "rápido"] },
    { name: "Yogur Griego con Frutos Rojos", desc: "Yogur griego natural sin azúcar con semillas de chía, frambuesas y nueces.", tags: ["ligero", "duradero"] },
    { name: "Revuelto de Champiñones y Jamón", desc: "Dos huevos revueltos con champiñones al ajillo y jamón serrano.", tags: ["rápido", "clásico"] },
    { name: "Pancakes de Harina de Coco", desc: "Esponjosos hotcakes keto con eritritol y mantequilla derretida.", tags: ["dulce-permitido"] },
    { name: "Smoothie Verde de Aguacate", desc: "Batido con hojas de espinaca, aguacate, leche de almendras y semillas de cáñamo.", tags: ["detox", "rápido"] },
    { name: "Pan Keto con Mantequilla de Almendras", desc: "Pan rápido de microondas untado con crema pura de almendras.", tags: ["rápido", "fibra"] }
  ] as Meal[],
  almuerzos: [
    { name: "Pollo al Ajillo con Zoodles", desc: "Tiras de pechuga salteadas al ajillo sobre fideos de calabacín.", tags: ["rápido", "alto-sabor"] },
    { name: "Ensalada César Premium Keto", desc: "Lechugas crujientes con pollo a la parrilla, lascas de parmesano y aderezo cremoso original.", tags: ["refrescante"] },
    { name: "Lomo de Ternera con Puré de Coliflor", desc: "Carne a la plancha acompañada de puré cremoso de coliflor con un toque de mantequilla.", tags: ["saciante"] },
    { name: "Pechuga de Pavo Rellena", desc: "Rollito de pavo relleno de espinaca cocida y queso mascarpone.", tags: ["gourmet"] },
    { name: "Hamburguesa Keto al Plato", desc: "Carne de res seleccionada con cheddar fundido, tocino crujiente y mix de lechugas.", tags: ["popular"] },
    { name: "Atún Sellado con Sésamo", desc: "Lomo de atún con costra de ajonjolí servido junto a ensalada de canónigos.", tags: ["omega-3"] },
    { name: "Fajitas sobre Cogollos de Lechuga", desc: "Tiras de carne y pimientos salteados envueltos en hojas de lechuga orejona.", tags: ["divertido", "rápido"] }
  ] as Meal[],
  meriendas: [
    { name: "Chocolate 85% y Nueces", desc: "Dos onzas de cacao puro acompañadas de un puñado selecto de nueces.", tags: ["antojo", "rápido"] },
    { name: "Rollitos de Jamón y Crema", desc: "Rollitos de jamón york de alta calidad rellenos de queso crema.", tags: ["rápido", "bajo-carb"] },
    { name: "Bastones de Apio con Guacamole", desc: "Apio fresco crujiente ideal para dipear en guacamole casero.", tags: ["fibra", "grasas-buenas"] },
    { name: "Almendras Tostadas", desc: "Puñado de almendras sin sal tostadas al horno con sal rosa.", tags: ["rápido", "práctico"] },
    { name: "Gelatina de Frutos Rojos", desc: "Gelatina refrescante endulzada con stevia.", tags: ["ligero", "hidratante"] },
    { name: "Keto Trufas de Cacao", desc: "Trufitas de cacao puro y mantequilla de coco.", tags: ["dulce-permitido"] },
    { name: "Rodajas de Pepino con Limón", desc: "Pepino fresco con piel, jugo de limón exprimido y sal de mar.", tags: ["hidratante", "bajo-calorías"] }
  ] as Meal[],
  cenas: [
    { name: "Salmón con Brócoli al Vapor", desc: "Lomo de salmón a la plancha sazonado con limón y guarnición de brócoli al dente.", tags: ["rico-en-filtros", "saciante"] },
    { name: "Lubina al Horno con Espárragos", desc: "Pescado blanco aromático horneado con espárragos trigueros al romero.", tags: ["cena-ligera"] },
    { name: "Pimientos Rellenos Gratinados", desc: "Pimiento rojo relleno de boloñesa de ternera, gratinado con queso gouda.", tags: ["saciante"] },
    { name: "Revuelto de Gambas con Ajetes", desc: "Sencillo salteado de gambas frescas con ajetes tiernos y perejil.", tags: ["rápido", "ligero"] },
    { name: "Lasaña de Berenjena y Carne", desc: "Láminas de berenjena intercaladas con carne picada de res picante y mozzarella.", tags: ["reconfortante"] },
    { name: "Costillas de Cerdo al Horno", desc: "Costillas horneadas lentamente con finas hierbas y limón.", tags: ["rico-en-grasas"] },
    { name: "Crema de Calabacín y Mascarpone", desc: "Sopa suave triturada enriquecida con queso mascarpone.", tags: ["reconfortante", "ligero"] }
  ] as Meal[]
};
