import { Meal } from "./types";

export interface RecipeDetail {
  ingredients: string[];
  steps: string[];
  time: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  category: "proteínas" | "verduras" | "lácteos" | "frutos secos" | "básicos" | "extras";
}

// Full recipe lookup for all 28 meals in database.ts
export const RECIPE_DETAILS: Record<string, RecipeDetail> = {
  // DESAYUNOS
  "Huevos en Aguacate": {
    time: "15 min",
    ingredients: ["1 aguacate grande", "2 huevos", "Pimienta negra", "Sal marina", "Cebollino picado"],
    steps: [
      "Precalentar el horno a 200°C.",
      "Partir el aguacate por la mitad, retirar el hueso y ampliar un poco el hueco con una cuchara.",
      "Cascar un huevo dentro de cada mitad de aguacate.",
      "Hornear durante 12-15 minutos hasta que la clara esté firme.",
      "Espolvorear sal marina, pimienta y cebollino recién cortado."
    ]
  },
  "Tortilla de Espinacas y Feta": {
    time: "5 min",
    ingredients: ["2 huevos camperos", "50g espinacas frescas", "35g queso feta desmenuzado", "1 cdita aceite de oliva", "Sal y pimienta"],
    steps: [
      "Batir los huevos en un cuenco pequeño y sazonar ligeramente.",
      "Calentar el aceite en una sartén antiadherente y saltear las espinacas 1 minuto.",
      "Verter los huevos batidos sobre las espinacas a fuego medio.",
      "Añadir el queso feta desmenuzado sobre una mitad de la tortilla.",
      "Doblar la tortilla por la mitad, cocinar 1 minuto más y servir."
    ]
  },
  "Yogur Griego con Frutos Rojos": {
    time: "2 min",
    ingredients: ["150g yogur griego natural (sin azúcar)", "35g arándanos o frambuesas frescas", "1 cda semillas de chía", "4-5 nueces enteras"],
    steps: [
      "Servir el yogur griego bien frío en un cuenco de cristal o cerámica.",
      "Añadir los frutos rojos previamente lavados y secados por encima.",
      "Espolvorear las semillas de chía uniformemente.",
      "Triturar ligeramente las nueces con los dedos y decorar por encima. ¡Listo para disfrutar!"
    ]
  },
  "Revuelto de Champiñones y Jamón": {
    time: "8 min",
    ingredients: ["2 huevos medianos", "50g champiñones fileteados", "30g jamón serrano en daditos", "1 diente de ajo", "1 cdita aceite de oliva"],
    steps: [
      "Picar finamente el diente de ajo.",
      "Calentar el aceite y dorar el ajo y los champiñones por 3-4 minutos.",
      "Incorporar los daditos de jamón serrano y saltear por sólo 30 segundos.",
      "Bajar el fuego, añadir los huevos batidos y remover despacio con espátula de madera hasta obtener un revuelto jugoso."
    ]
  },
  "Pancakes de Harina de Coco": {
    time: "7 min",
    ingredients: ["1 huevo", "1.5 cdas harina de coco", "2 cdas leche de almendras", "1/2 cdita eritritol", "1/4 cdita polvo de hornear", "mantequilla"],
    steps: [
      "Mezclar el huevo, la harina de coco, la leche de almendras, el eritritol y el polvo de hornear en un tazón hasta que no queden grumos.",
      "Engrasar una sartén caliente con un trocito de mantequilla.",
      "Verter pequeñas cucharadas de masa para formar los pancakes.",
      "Girar con cuidado tras 2-3 minutos una vez salgan burbujas, dorar el otro lado y servir calentito."
    ]
  },
  "Smoothie Verde de Aguacate": {
    time: "3 min",
    ingredients: ["1/2 aguacate maduro", "1 taza colmada de espinacas tiernas", "200ml leche de almendras sin azúcar", "1 cda semillas de cáñamo o chía"],
    steps: [
      "Pelar el medio aguacate y retirar la piel.",
      "Introducir las espinacas frescas, el aguacate, la leche de almendras y las semillas en el vaso batidor.",
      "Procesar durante 1-2 minutos a máxima potencia hasta lograr una textura líquida, densa y sin grumos.",
      "Transferir a un vaso y tomar fresco."
    ]
  },
  "Pan Keto con Mantequilla de Almendras": {
    time: "4 min",
    ingredients: ["1 huevo", "3 cdas harina de almendras", "1 cdita mantequilla derretida", "1/2 cdita polvo hornear", "1.5 cdas de crema de almendras pura"],
    steps: [
      "Preparar un pan de taza: mezclar huevo, harina de almendras, mantequilla derretida y polvo de hornear en una taza apta para microondas.",
      "Cocinar por 90 segundos en el microondas. Desmoldar y dejar enfriar 1 minuto.",
      "Rebanar por la mitad transversalmente y pasar por la tostadora.",
      "Untar la crema de almendras pura sobre las rebanadas calientes."
    ]
  },

  // ALMUERZOS
  "Pollo al Ajillo con Zoodles": {
    time: "10 min",
    ingredients: ["150g pechuga de pollo", "1 calabacín mediano", "3 dientes de ajo", "2 cdas aceite de oliva", "Perejil fresco", "Sal marina"],
    steps: [
      "Trocear la pechuga de pollo en dados pequeños e hilos de ajo finos.",
      "Cortar el calabacín con un espiralizador para obtener los hilos o zoodles.",
      "Dorar el ajo en una sartén con aceite, añadir el pollo con sal y cocinar por 5-6 minutos.",
      "Incorporar los zoodles crudos, verter sal y saltear todo junto por no más de 3 minutos para mantenerlos crujientes.",
      "Decorar con perejil fresco picado y servir caliente."
    ]
  },
  "Ensalada César Premium Keto": {
    time: "8 min",
    ingredients: ["150g lechuga romana crujiente", "120g pechuga de pollo asada", "25g lascas de parmesano", "2 cdas mayonesa", "1/2 cdita mostaza Dijon", "1 chorrito limón"],
    steps: [
      "Lavar, secar y trocear las hojas de lechuga romana.",
      "Cortar el pollo a la parrilla en tiras finas.",
      "Preparar el aderezo mezclando la mayonesa con la mostaza Dijon y el jugo de limón.",
      "En un bol grande, mezclar la lechuga, las tiras de pollo y las lascas de queso parmesano.",
      "Verter el aderezo césar keto homogéneamente por encima."
    ]
  },
  "Lomo de Ternera con Puré de Coliflor": {
    time: "15 min",
    ingredients: ["150g lomo de ternera fileteado", "200g ramilletes de coliflor", "1.5 cdas mantequilla premium", "Sal marina, pimienta y nuez moscada"],
    steps: [
      "Hervir o cocinar al vapor los ramilletes de coliflor por 10 minutos hasta que estén tiernos.",
      "Escurrir perfectamente la coliflor, añadir la mantequilla, una pizca de nuez moscada, sal y pimienta, y triturar enérgicamente hasta formar un puré suave.",
      "Pincelar una plancha con un poco de aceite de oliva a fuego alto.",
      "Sellar los filetes de ternera por 1 o 2 minutos por lado al punto preferido.",
      "Servir la carne bien sazonada junto a una generosa cantidad de puré de coliflor."
    ]
  },
  "Pechuga de Pavo Rellena": {
    time: "20 min",
    ingredients: ["1 filete ancho de pechuga de pavo de 150g", "40g espinaca cocida y escurrida", "30g queso mascarpone", "Sal y pimienta marina"],
    steps: [
      "Precalentar el horno a 180°C o preparar una sartén con tapa al fuego.",
      "Mezclar en un pocillo la espinaca bien picada con el queso mascarpone y una pizca de sal.",
      "Extender el filete de pavo, sazonar con sal y pimienta por ambos lados.",
      "Colocar el relleno cremoso en el centro del filete y enrollar firmemente tapando los extremos con un palillo.",
      "Dorar levemente el rollito en una sartén con aceite y luego continuar horneando (o a sartén tapada a fuego bajo) por 12-15 minutos hasta cocinar su núcleo."
    ]
  },
  "Hamburguesa Keto al Plato": {
    time: "10 min",
    ingredients: ["150g carne picada de res seleccionada", "1 loncha gruesa de queso cheddar", "1 loncha de tocino ahumado", "Mix de hojas de lechugas tiernas", "Rodaja de tomate", "Aceite de oliva"],
    steps: [
      "Dar forma redonda y firme a la carne picada con sal y pimienta.",
      "Freír el tocino en una sartén hasta que esté muy crujiente y reservar.",
      "Cocinar la hamburguesa en la grasa del tocino, girando una vez. Colocar la loncha de cheddar arriba antes de retirar para fundirlo.",
      "Montar la hamburguesa sobre una cama de mix de lechugas y tomate, coronando con el tocino crujiente."
    ]
  },
  "Atún Sellado con Sésamo": {
    time: "8 min",
    ingredients: ["150g lomo de atún fresco", "2 cdas semillas de sésamo/ajonjolí", "Canónigos frescos", "1 cda aceite de sésamo o de oliva", "Sal y limón"],
    steps: [
      "Secar el lomo de atún con toalla de papel.",
      "Rebozar las caras del atún en las semillas de sésamo ejerciendo una presión suave para fijarlas.",
      "Calentar una sartén antiadherente a fuego muy alto.",
      "Marcar el atún brevemente (entre 45 a 60 segundos por cada lado) para lograr una costra crujiente de sésamo dejando el centro jugoso y rosado.",
      "Rebanar con cuchillo afilado y presentar al lado de canónigos sazonados."
    ]
  },
  "Fajitas sobre Cogollos de Lechuga": {
    time: "12 min",
    ingredients: ["120g carne de res o pollo en tiritas", "1/4 pimiento rojo y verde en juliana", "4 cogollos u hojas grandes de lechuga romana", "Aceite de oliva, pimentón y comino"],
    steps: [
      "Saltear fuertemente las tiras de cebolla y pimientos con las tiritas de carne en aceite caliente.",
      "Condimentar con sal, comino molido y pimentón dulce.",
      "Lavar las hojas de lechuga que harán la función de canastas o soportes.",
      "Repartir la carne salteada directamente dentro de las hojas de lechuga crujiente y disfrutar con las manos."
    ]
  },

  // MERIENDAS
  "Chocolate 85% y Nueces": {
    time: "1 min",
    ingredients: ["2 onzas chocolate negro 85%", "30g nueces de california peladas (un puñado)"],
    steps: [
      "Cortar dos onzas de chocolate amargo prémium.",
      "Presentar en un plato al lado del puñado de nueces.",
      "Consumir despacio masticando bien para liberar el aroma y saciar el antojo por completo."
    ]
  },
  "Rollitos de Jamón y Crema": {
    time: "2 min",
    ingredients: ["3 lonchas de jamón york de alta calidad", "45g queso crema de untar", "Especias al gusto (eneldo o cebollino)"],
    steps: [
      "Instalar las lonchas de jamón abiertas de par en par sobre una tabla limpia.",
      "Untar una fina capa regular de queso crema sobre toda la superficie del jamón.",
      "Espolvorear finas hierbas como eneldo o cebollino.",
      "Enrollar firmemente cada loncha en forma de tubo. Cortar por la mitad para una presentación idónea."
    ]
  },
  "Bastones de Apio con Guacamole": {
    time: "5 min",
    ingredients: ["2 ramas de apio fresco", "1/2 aguacate maduro", "1/4 tomate picado", "1 chorrito de lima", "Sal y cilantrillo fresco"],
    steps: [
      "Lavar las ramas de apio, pelar las hebras fibrosas exteriores y cortarlas en bastones de unos 8 cm.",
      "Machacar el medio aguacate con tenedor, incorporando el tomate muy picado, sal, lima fresca y cilantro picadito.",
      "Disponer el guacamole casero en un cuenco pequeño y servir los bastones de apio alrededor para dipear."
    ]
  },
  "Almendras Tostadas": {
    time: "2 min",
    ingredients: ["40g almendras naturales con piel", "Pizca de sal marina gruesa"],
    steps: [
      "Si ya las tienes tostadas, simplemente sírvelas.",
      "Si deseas hacerlas calientes, tuéstalas en una sartén seca a fuego medio por 3-4 minutos moviendo constantemente hasta que huelan a tostado.",
      "Espolvorear pizca de sal marina gruesa y dejar entibiar."
    ]
  },
  "Gelatina de Frutos Rojos": {
    time: "120 min (prep: 5 min)",
    ingredients: ["1 sobre gelatina sin azúcar neutra o sabor fresa", "Agua", "Stevia al gusto", "3 frambuesas"],
    steps: [
      "Disolver el polvo de gelatina en agua caliente según las indicaciones de la caja.",
      "Incorporar stevia al gusto si es neutra.",
      "Colocar una o dos frambuesas al fondo de los ramequines.",
      "Verter el líquido de gelatina caliente en los moldes y refrigerar por un mínimo de 2 horas en la nevera hasta solidificar."
    ]
  },
  "Keto Trufas de Cacao": {
    time: "15 min (enfriar: 30 min)",
    ingredients: ["40g mantequilla de coco o almendras", "1.5 cdas cacao en polvo 100%", "1 cda eritritol", "1 chorrito esencia de vainilla"],
    steps: [
      "Ablandar la mantequilla de coco en un tazón.",
      "Integrar el cacao, el eritritol en polvo fino y la vainilla mezclando constantemente hasta formar una pasta consistente.",
      "Dejar en la nevera 20 minutos para que tome cuerpo rígido.",
      "Tomar pequeñas porciones con las manos limpias, bolear en formas de trufas redondas y pasar por lluvia de cacao en un plato."
    ]
  },
  "Rodajas de Pepino con Limón": {
    time: "3 min",
    ingredients: ["1/2 pepino verde", "1/2 limón o lima fresca", "Pellizco de sal marina"],
    steps: [
      "Lavar bien el pepino. Puedes pelarle tiras alternadas de piel para mejorar su digestibilidad.",
      "Cortarlo en rodajas delgadas regulares.",
      "Acomodarlas en un platillo crujiente y bañar con el jugo de limón o lima recién exprimido.",
      "Acabar con sal marina gruesa por encima para potenciar el contraste crujiente."
    ]
  },

  // CENAS
  "Salmón con Brócoli al Vapor": {
    time: "12 min",
    ingredients: ["150g lomo de salmón fresco", "150g ramilletes de brócoli", "1 cda aceite de oliva", "Limón expressed", "Sal del himalaya"],
    steps: [
      "Colocar los trozos de brócoli en una vaporera y cocer por 6-8 minutos hasta lograr un verde radiante crujiente.",
      "Sazonar el salmón con sal, pimienta y limón.",
      "Calentar una plancha y cocinar el salmón empezando por la piel (4 min de ese lado, 3 min del otro) para dejarlo bien crujiente.",
      "Servir sobre un plato y rociar los vegetales de brócoli con el aceite de oliva virgen extra."
    ]
  },
  "Lubina al Horno con Espárragos": {
    time: "15 min",
    ingredients: ["1 lubina abierta a la espalda (150g)", "8 espárragos trigueros", "1.5 cdas aceite de oliva", "Pizca de romero y tomillo seco", "Limón"],
    steps: [
      "Precalentar el horno a 200°C.",
      "Limpiar la base de los espárragos trigueros cortando el extremo leñoso.",
      "Disponer la lubina abierta sobre una bandeja apta para horno con la piel hacia abajo.",
      "Colocar los espárragos al lado. Bañar el pescado y verdura con el aceite de oliva, romero, tomillo, sal y rodajas de limón.",
      "Hornear por 12-14 minutos y servir de inmediato."
    ]
  },
  "Pimientos Rellenos Gratinados": {
    time: "20 min",
    ingredients: ["1 pimiento rojo grande", "100g carne de ternera boloñesa cocida", "40g queso gouda rallado", "Pellizco de orégano"],
    steps: [
      "Precalentar el horno a 200°C.",
      "Cortar el pimiento rojo por la mitad a lo largo y retirar semillas e hilos blancos internos.",
      "Rellenar los huecos del pimiento con la carne boloñesa previamente ya cocinada.",
      "Cubrir con abundante queso gouda rallado y espolvorear orégano.",
      "Hornear durante 15 minutos hasta que el pimiento esté más tierno en bordes y el queso luzca bien dorado y gratinado."
    ]
  },
  "Revuelto de Gambas con Ajetes": {
    time: "8 min",
    ingredients: ["2 huevos camperos", "80g gambas peladas", "4 ajetes tiernos o ajetes verdes", "1 cdita aceite de oliva", "Perejil picado"],
    steps: [
      "Limpiar y trocear los ajetes tiernos.",
      "Rehogarlos en la sartén con el aceite de oliva templado por 3 minutos.",
      "Agregar las gambas perfectamente secadas. Saltear un minuto hasta que cambien de color.",
      "Verter los huevos batidos con páprika o sal, remover a fuego bajo constantemente para dejar el revuelto muy sedoso y cremoso. Coronar con perejil."
    ]
  },
  "Lasaña de Berenjena y Carne": {
    time: "20 min",
    ingredients: ["1/2 berenjena grande", "120g carne picada salteada", "40g queso mozzarella rallado", "Aceite de oliva y orégano", "1 cda salsa de tomate natural"],
    steps: [
      "Cortar la berenjena en finas láminas a lo largo.",
      "Cocinarlas a la plancha por 2 minutos por lado con un hilo de aceite y sal para ablandarlas.",
      "En un molde pequeño de horno, armar capas alternando berenjena, carne salteada y un toque mínimo de salsa de tomate casera.",
      "Cubrir la última capa de berenjena con la mozzarella rallada y hornear a 180°C por 12 minutos hasta fundir."
    ]
  },
  "Costillas de Cerdo al Horno": {
    time: "45 min (prep: 5 min)",
    ingredients: ["180g costillas de cerdo en tiras", "Ajo en polvo, tomillo y romero", "1 chorrito de limón", "1 cdita manteca de cerdo o aceite"],
    steps: [
      "Precalentar el horno a 190°C.",
      "Pintar las costillas de cerdo con una pizca de grasa y masajear con los condimentos secos y sal marina.",
      "Disponer en una fuente de horno cubiertas con papel aluminio por 30 minutos.",
      "Retirar el aluminio, rociar el jugo de limón y gratinar por 12-15 minutos más hasta ver los bordes crujientes deliciosos."
    ]
  },
  "Crema de Calabacín y Mascarpone": {
    time: "15 min",
    ingredients: ["1 calabacín grande picado", "1/4 cebolla pequeña", "2 cdas colmadas queso mascarpone o crema", "Caldo de verduras o agua", "1 cda aceite de oliva"],
    steps: [
      "Rehogar la cebolla y el calabacín troceados en una olla pequeña con el aceite durante 5 minutos.",
      "Cubrir apenas con el caldo de verduras o agua caliente y hervir por 10 minutos.",
      "Retirar del fuego, verter azúcar o sal de mar justa, sumar el queso mascarpone cremoso.",
      "Triturar con batidora eléctrica hasta obtener una crema espesa, satinada y delicada."
    ]
  }
};

// Organized Shopping List items based on the 7-day meal plan meals
export const MASTER_SHOPPING_LIST: ShoppingItem[] = [
  // PROTEÍNAS
  { id: "p1", name: "Huevos de corral (1 docena)", category: "proteínas" },
  { id: "p2", name: "Pechuga de pollo fresca (400g)", category: "proteínas" },
  { id: "p3", name: "Lomo de ternera fileteado (300g)", category: "proteínas" },
  { id: "p4", name: "Filete de pechuga de pavo (200g)", category: "proteínas" },
  { id: "p5", name: "Carne picada de res seleccionada (400g)", category: "proteínas" },
  { id: "p6", name: "Lomo de atún fresco (150g)", category: "proteínas" },
  { id: "p7", name: "Lomo de salmón fresco con piel (200g)", category: "proteínas" },
  { id: "p8", name: "Pescado lubina limpia abierta (200g)", category: "proteínas" },
  { id: "p9", name: "Gambas o langostinos pelados (150g)", category: "proteínas" },
  { id: "p10", name: "Costillas de cerdo en tiras (250g)", category: "proteínas" },
  { id: "p11", name: "Jamón serrano en daditos y lonchas (100g)", category: "proteínas" },

  // VERDURAS
  { id: "v1", name: "Aguacates grandes maduros (3 unidades)", category: "verduras" },
  { id: "v2", name: "Col fresca o espinacas tiernas (2 bolsas)", category: "verduras" },
  { id: "v3", name: "Champiñones frescos enteros (1 bandeja)", category: "verduras" },
  { id: "v4", name: "Calabacines verdes medianos (3 unidades)", category: "verduras" },
  { id: "v5", name: "Ramilletes de coliflor fresca (1 cabeza)", category: "verduras" },
  { id: "v6", name: "Lechugas romanas o cogollos limpios (2 cabezas)", category: "verduras" },
  { id: "v7", name: "Pimientos rojos y verdes grandes (2 unidades)", category: "verduras" },
  { id: "v8", name: "Canónigos frescos (1 paquete)", category: "verduras" },
  { id: "v9", name: "Ajetes verdes / Ajos tiernos frescos (1 ramo)", category: "verduras" },
  { id: "v10", name: "Brócoli entero fresco (1 florón)", category: "verduras" },
  { id: "v11", name: "Espárragos trigueros verdes (1 manojo)", category: "verduras" },
  { id: "v12", name: "Tomates de ensalada maduros (2 unidades)", category: "verduras" },
  { id: "v13", name: "Pepinos verdes (1 unidad)", category: "verduras" },
  { id: "v14", name: "Ajos secos cabeza entera", category: "verduras" },
  { id: "v15", name: "Albahaca fresca entera", category: "verduras" },

  // LÁCTEOS
  { id: "l1", name: "Queso Feta cremoso (1 bloque)", category: "lácteos" },
  { id: "l2", name: "Yogur Griego original sin azúcar (2 botes de 500g)", category: "lácteos" },
  { id: "l3", name: "Queso crema de untar estándar (1 tarrina)", category: "lácteos" },
  { id: "l4", name: "Queso Parmesano rallado o cuña (100g)", category: "lácteos" },
  { id: "l5", name: "Queso Mascarpone estándar (1 tarrina)", category: "lácteos" },
  { id: "l6", name: "Queso Cheddar loncheado (1 paquete)", category: "lácteos" },
  { id: "l7", name: "Queso Gouda rallado especial gratinar (150g)", category: "lácteos" },
  { id: "l8", name: "Queso Mozzarella de rallar (150g)", category: "lácteos" },
  { id: "l9", name: "Mantequilla fresca sin sal (1 bloque)", category: "lácteos" },

  // FRUTOS SECOS
  { id: "f1", name: "Nueces de california peladas (1 bolsa)", category: "frutos secos" },
  { id: "f2", name: "Semillas de Chía enteras (1 paquete)", category: "frutos secos" },
  { id: "f3", name: "Almendras crudas con piel (1 bolsa)", category: "frutos secos" },
  { id: "f4", name: "Mantequilla / crema de almendras pura (1 tarro)", category: "frutos secos" },
  { id: "f5", name: "Harina de almendras fina (1 bolsa)", category: "frutos secos" },
  { id: "f6", name: "Harina o coco rallado puro natural (1 paquete)", category: "frutos secos" },

  // BÁSICOS
  { id: "b1", name: "Aceite de oliva virgen extra (AOVE) de calidad", category: "básicos" },
  { id: "b2", name: "Sal marina gruesa o sal rosa del himalaya", category: "básicos" },
  { id: "b3", name: "Pimienta negra molida entera para molinillo", category: "básicos" },
  { id: "b4", name: "Eritritol granulado natural como endulzante", category: "básicos" },
  { id: "b5", name: "Polvo para hornear levadura química (1 caja)", category: "básicos" },
  { id: "b6", name: "Leche de almendras sin azúcar añadida (1 litro)", category: "básicos" },

  // EXTRAS
  { id: "e1", name: "Chocolate sin azúcar superior al 85% de cacao (2 tabletas)", category: "extras" },
  { id: "e2", name: "Café arábico descafeinado o té matcha", category: "extras" },
  { id: "e3", name: "Salsa de tomate frito natural puro sin azúcar", category: "extras" },
  { id: "e4", name: "Frambuesas o arándanos frescos (1 tarrina)", category: "extras" },
  { id: "e5", name: "Gelatina neutra o de sabor sin azúcar (1 caja)", category: "extras" },
  { id: "e6", name: "Romero, tomillo y orégano secos", category: "extras" }
];
