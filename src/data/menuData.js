/**
 * Catálogo completo del menú de La Recova's.
 * Dos áreas gastronómicas independientes bajo un mismo techo:
 * 1. Cucina Italiana
 * 2. Cocina Mexicana
 *
 * Imágenes organizadas por ruta local en public/images/:
 * Categorías: /images/cat-entradas.jpg, /images/cat-pizzas.jpg,
 * /images/cat-ensaladas.jpg, /images/cat-pastas.jpg, /images/cat-tacos.jpg.
 * ProductImage ofrece un fallback editorial elegante si falta alguna foto.
 */

export const KITCHENS = {
  italiana: {
    id: 'italiana',
    name: 'Cucina Italiana',
    shortName: 'Italiana',
    flag: '🇮🇹',
    subtitle: 'Pizzas artesanales, pastas de autor y antipasti',
    accent: '#7E2F26',
    placeholderImage: '/images/italiana-placeholder.jpg',
  },
  mexicana: {
    id: 'mexicana',
    name: 'Cocina Mexicana',
    shortName: 'Mexicana',
    flag: '🇲🇽',
    subtitle: 'Antojitos de autor, tacos, quesabirrias y caldos',
    accent: '#2B4C3B',
    placeholderImage: '/images/mexicana-placeholder.jpg',
  },
  bebidas: {
    id: 'bebidas',
    name: 'Bebidas',
    shortName: 'Bebidas',
    flag: '',
    subtitle: 'Refrescos bien fríos en distintas presentaciones',
    accent: '#8C5A3C',
    placeholderImage: '/images/cat-bebidas.jpg',
  },
};

/**
 * Sabores disponibles para la sección de Bebidas (fácil de editar).
 * Sin bebidas alcohólicas.
 */
export const SODA_FLAVORS = [
  'Pepsi',
  '7Up',
  'Kolita',
  'Naranja',
  'Uva',
  'Manzana',
  'Chinotto',
];

const SODA_FLAVOR_OPTION = {
  id: 'flavor',
  label: 'Sabor',
  required: true,
  displayStyle: 'pills',
  options: SODA_FLAVORS,
};

const PASTA_TYPES_OPTION = {
  id: 'pasta-type',
  label: 'Tipo de pasta',
  required: true,
  options: ['Spaghetti', 'Fettuccine', 'Rigatoni', 'Penne'],
};

export const MENU_CATEGORIES = [
  // =========================================================
  // ÁREA 1: CUCINA ITALIANA
  // =========================================================
  {
    id: 'it-entradas',
    kitchen: 'italiana',
    name: 'Entradas',
    shortName: 'Entradas',
    image: '/images/cat-entradas.jpg',
    items: [
      {
        id: 'it-bruschetta',
        kitchen: 'italiana',
        categoryId: 'it-entradas',
        name: 'Bruschetta',
        description: 'Pan tostado con queso mozzarella, tomates secos y pesto.',
        price: 6.9,
        image: '/images/cat-entradas.jpg',
      },
      {
        id: 'it-sopa-cebolla',
        kitchen: 'italiana',
        categoryId: 'it-entradas',
        name: 'Sopa de cebolla',
        description: 'Clásica sopa tradicional de cebolla caramelizada.',
        price: 8.6,
        image: '/images/cat-entradas.jpg',
      },
      {
        id: 'it-bisque-camarones',
        kitchen: 'italiana',
        categoryId: 'it-entradas',
        name: 'Bisque de camarones',
        description: 'Crema suave y aromática de camarones.',
        price: 12.1,
        image: '/images/cat-entradas.jpg',
      },
      {
        id: 'it-arancini',
        kitchen: 'italiana',
        categoryId: 'it-entradas',
        name: 'Arancini',
        description:
          '6 esferas de arroz empanizadas y fritas, rellenas de ragú, queso y jamón sobre una cama de salsa pomodoro.',
        price: 9.6,
        image: '/images/cat-entradas.jpg',
      },
      {
        id: 'it-tartar-lomito',
        kitchen: 'italiana',
        categoryId: 'it-entradas',
        name: 'Tartar de lomito',
        description: 'Finos cortes de lomito fresco sazonado al estilo de la casa.',
        price: 11.0,
        image: '/images/cat-entradas.jpg',
      },
      {
        id: 'it-crostini-camarones',
        kitchen: 'italiana',
        categoryId: 'it-entradas',
        name: 'Crostini de camarones',
        description: 'Pan artesanal crujiente coronado con camarones salteados.',
        price: 9.8,
        image: '/images/cat-entradas.jpg',
      },
    ],
  },
  {
    id: 'it-pizzas-tradicionales',
    kitchen: 'italiana',
    name: 'Pizzas Tradicionales',
    shortName: 'Pizzas Tradicionales',
    image: '/images/cat-pizzas.jpg',
    items: [
      {
        id: 'it-pizza-margarita',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-tradicionales',
        name: 'Margarita',
        description: 'Salsa pomodoro de la casa, queso mozzarella y albahaca fresca.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 7.5 },
          { id: 'mediana', label: 'Mediana', price: 10.2 },
        ],
        image: '/images/cat-pizzas.jpg',
      },
      {
        id: 'it-pizza-jamon',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-tradicionales',
        name: 'Jamón',
        description: 'Salsa pomodoro artesanal, queso mozzarella y jamón seleccionado.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 7.9 },
          { id: 'mediana', label: 'Mediana', price: 11.2 },
        ],
        image: '/images/cat-pizzas.jpg',
      },
      {
        id: 'it-pizza-chistorra',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-tradicionales',
        name: 'Chistorra',
        description: 'Salsa pomodoro, queso mozzarella fundido y chistorra dorada.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 8.6 },
          { id: 'mediana', label: 'Mediana', price: 12.1 },
        ],
        image: '/images/cat-pizzas.jpg',
      },
      {
        id: 'it-pizza-vegetariana',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-tradicionales',
        name: 'Vegetariana',
        description: 'Salsa pomodoro, mozzarella y selección fresca de vegetales de estación.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 7.9 },
          { id: 'mediana', label: 'Mediana', price: 11.2 },
        ],
        image: '/images/cat-pizzas.jpg',
      },
      {
        id: 'it-pizza-tocineta',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-tradicionales',
        name: 'Tocineta',
        description: 'Salsa pomodoro, mozzarella y crujiente tocineta ahumada.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 7.9 },
          { id: 'mediana', label: 'Mediana', price: 11.2 },
        ],
        image: '/images/cat-pizzas.jpg',
      },
      {
        id: 'it-pizza-pepperoni',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-tradicionales',
        name: 'Pepperoni',
        description: 'Salsa pomodoro, mozzarella y láminas de pepperoni clásico.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 8.6 },
          { id: 'mediana', label: 'Mediana', price: 12.3 },
        ],
        image: '/images/cat-pizzas.jpg',
      },
      {
        id: 'it-pizza-salchichon',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-tradicionales',
        name: 'Salchichón',
        description: 'Salsa pomodoro, queso mozzarella y salchichón curado.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 8.6 },
          { id: 'mediana', label: 'Mediana', price: 12.3 },
        ],
        image: '/images/cat-pizzas.jpg',
      },
      {
        id: 'it-pizza-chorizo-ahumado',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-tradicionales',
        name: 'Chorizo Ahumado',
        description: 'Salsa pomodoro, mozzarella y chorizo ahumado al horno.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 8.5 },
          { id: 'mediana', label: 'Mediana', price: 12.0 },
        ],
        image: '/images/cat-pizzas.jpg',
      },
    ],
  },
  {
    id: 'it-pizzas-autor',
    kitchen: 'italiana',
    name: "Pizzas de Autor La Recova's",
    shortName: 'Pizzas de Autor',
    image: '/images/italiana-placeholder.jpg',
    items: [
      {
        id: 'it-pizza-capricciosa',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-autor',
        name: 'Capricciosa',
        description: 'Salsa, mozzarella, jamón serrano, aceitunas negras, albahaca.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 9.5 },
          { id: 'mediana', label: 'Mediana', price: 12.9 },
        ],
        image: '/images/italiana-placeholder.jpg',
      },
      {
        id: 'it-pizza-di-trevi',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-autor',
        name: 'Di Trevi',
        description: 'Salsa blanca, mozzarella, pecorino, tomates secos, pesto, chistorra.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 9.9 },
          { id: 'mediana', label: 'Mediana', price: 13.5 },
        ],
        image: '/images/italiana-placeholder.jpg',
      },
      {
        id: 'it-pizza-pepperoni-calabrese',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-autor',
        name: 'Pepperoni Calabrese',
        description:
          'Salsa, mozzarella, pepperoni, albahaca fresca, borde relleno de queso mozzarella.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 8.5 },
          { id: 'mediana', label: 'Mediana', price: 11.9 },
        ],
        image: '/images/italiana-placeholder.jpg',
      },
      {
        id: 'it-pizza-roma-antica',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-autor',
        name: 'Roma Antica',
        description:
          'Salsa, mozzarella, prosciutto, bocconcini, tomates cherry deshidratados, albahaca.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 10.4 },
          { id: 'mediana', label: 'Mediana', price: 13.1 },
        ],
        image: '/images/italiana-placeholder.jpg',
      },
      {
        id: 'it-pizza-recovas',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-autor',
        name: "Recova's",
        featured: true,
        description:
          'Salsa, queso stracciatella, mortadella di Bologna, rúcula salteada, pecorino, topping de pistacho.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 9.5 },
          { id: 'mediana', label: 'Mediana', price: 12.9 },
        ],
        image: '/images/italiana-placeholder.jpg',
      },
      {
        id: 'it-pizza-monte-bianco',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-autor',
        name: 'Monte Bianco',
        description: 'Crema de parmesano, mozzarella, pimentón asado y tocineta.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 8.1 },
          { id: 'mediana', label: 'Mediana', price: 11.2 },
        ],
        image: '/images/italiana-placeholder.jpg',
      },
      {
        id: 'it-pizza-campagnola',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-autor',
        name: 'Campagnola',
        description: 'Salsa, mozzarella, tocineta, maíz, champiñones.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 7.9 },
          { id: 'mediana', label: 'Mediana', price: 9.8 },
        ],
        image: '/images/italiana-placeholder.jpg',
      },
      {
        id: 'it-pizza-del-contadino',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-autor',
        name: 'Del Contadino',
        description:
          'Salsa, mozzarella, pollo deshebrado, tomates horneados, cebolla morada en juliana.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 8.3 },
          { id: 'mediana', label: 'Mediana', price: 10.6 },
        ],
        image: '/images/italiana-placeholder.jpg',
      },
      {
        id: 'it-pizza-marinera',
        kitchen: 'italiana',
        categoryId: 'it-pizzas-autor',
        name: 'Marinera',
        description:
          'Salsa marinera, mozzarella, vieiras, camarones, calamar, scaglie di parmigiano.',
        isPizza: true,
        sizes: [
          { id: 'individual', label: 'Individual', price: 10.1 },
          { id: 'mediana', label: 'Mediana', price: 13.4 },
        ],
        image: '/images/italiana-placeholder.jpg',
      },
    ],
  },
  {
    id: 'it-ensaladas',
    kitchen: 'italiana',
    name: 'Ensaladas',
    shortName: 'Ensaladas',
    image: '/images/cat-ensaladas.jpg',
    items: [
      {
        id: 'it-ensalada-cesar',
        kitchen: 'italiana',
        categoryId: 'it-ensaladas',
        name: 'César clásica',
        description: 'Lechuga, pollo, crotones, aderezo César, parmesano.',
        price: 12.2,
        image: '/images/cat-ensaladas.jpg',
      },
      {
        id: 'it-ensalada-caprese',
        kitchen: 'italiana',
        categoryId: 'it-ensaladas',
        name: 'Caprese',
        description: 'Mozzarella fresca, tomates maduros, albahaca fresca.',
        price: 11.5,
        image: '/images/cat-ensaladas.jpg',
      },
      {
        id: 'it-ensalada-mediterranea',
        kitchen: 'italiana',
        categoryId: 'it-ensaladas',
        name: 'Mediterránea',
        description:
          'Mezclum de lechugas, tomates cherry, bocconcini, aceitunas negras, queso.',
        price: 11.5,
        image: '/images/cat-ensaladas.jpg',
      },
    ],
  },
  {
    id: 'it-pastas-recovas',
    kitchen: 'italiana',
    name: "Pastas La Recova's",
    shortName: "Pastas La Recova's",
    image: '/images/cat-pastas.jpg',
    items: [
      {
        id: 'it-pasta-rose',
        kitchen: 'italiana',
        categoryId: 'it-pastas-recovas',
        name: 'Pasta Rosé',
        description:
          'Pasta en salsa cremosa rosé con pechuga de pollo, trozos de tocineta y queso parmesano.',
        price: 14.6,
        image: '/images/cat-pastas.jpg',
      },
      {
        id: 'it-pasta-mia-nonna',
        kitchen: 'italiana',
        categoryId: 'it-pastas-recovas',
        name: 'La Mia Nonna',
        description:
          'Spaghetti en salsa napolitana, milanesa de res gratinada con mozzarella y queso parmesano.',
        price: 14.9,
        image: '/images/cat-pastas.jpg',
      },
      {
        id: 'it-pasta-lombardia',
        kitchen: 'italiana',
        categoryId: 'it-pastas-recovas',
        name: 'Alla Lombardia',
        description:
          'Rigatoni al ragù de osobuco en cocción lenta con toque de ralladura de limón y parmesano.',
        price: 13.9,
        image: '/images/cat-pastas.jpg',
      },
      {
        id: 'it-pasta-solomo-steak',
        kitchen: 'italiana',
        categoryId: 'it-pastas-recovas',
        name: 'Fettuccine Solomo Steak',
        description:
          '400 g de solomo de res bañado en salsa de vino tinto y champiñones, con fettuccine al dente en crema blanca.',
        price: 14.9,
        image: '/images/cat-pastas.jpg',
      },
      {
        id: 'it-pasta-la-recovas',
        kitchen: 'italiana',
        categoryId: 'it-pastas-recovas',
        name: "La Recova's",
        featured: true,
        description:
          'Lomo de salmón en croûte de almendras o al ajillo, tomates cherry y pasta al pesto genovese de tu elección.',
        price: 16.8,
        customizations: [
          {
            id: 'salmon-prep',
            label: 'Preparación del salmón',
            required: true,
            options: ['En croûte de almendras', 'Al ajillo'],
          },
          PASTA_TYPES_OPTION,
        ],
        image: '/images/cat-pastas.jpg',
      },
      {
        id: 'it-pasta-gamberi-cremosi',
        kitchen: 'italiana',
        categoryId: 'it-pastas-recovas',
        name: 'Gamberi Cremosi',
        description:
          'Pasta cremosa en suave salsa sugo rosa o Alfredo, con camarones salteados en vino blanco y un toque de perejil fresco.',
        price: 15.3,
        customizations: [
          {
            id: 'sauce',
            label: 'Elige tu salsa',
            required: true,
            options: ['Sugo Rosa', 'Alfredo'],
          },
        ],
        image: '/images/cat-pastas.jpg',
      },
      {
        id: 'it-pasta-frutti-di-mare',
        kitchen: 'italiana',
        categoryId: 'it-pastas-recovas',
        name: 'Frutti di Mare',
        description:
          'Variedad de mariscos flameados al vino blanco, ajo, tomate San Marzano y un toque de perejil fresco, sobre tu pasta preferida.',
        price: 14.8,
        customizations: [PASTA_TYPES_OPTION],
        image: '/images/cat-pastas.jpg',
      },
    ],
  },
  {
    id: 'it-pastas-tradicionales',
    kitchen: 'italiana',
    name: 'Pastas Tradicionales',
    shortName: 'Pastas Tradicionales',
    image: '/images/cat-pastas.jpg',
    items: [
      {
        id: 'it-pasta-bolognese',
        kitchen: 'italiana',
        categoryId: 'it-pastas-tradicionales',
        name: 'Vermicelli Ragù alla Bolognese',
        description: 'Clásico vermicelli con ragú tradicional a la boloñesa.',
        price: 11.4,
        image: '/images/cat-pastas.jpg',
      },
      {
        id: 'it-pasta-quattro-formaggi',
        kitchen: 'italiana',
        categoryId: 'it-pastas-tradicionales',
        name: 'Pasta ai Quattro Formaggi',
        description: 'Pasta bañada en cremosa salsa de cuatro quesos italianos.',
        price: 10.9,
        image: '/images/cat-pastas.jpg',
      },
      {
        id: 'it-pasta-amatriciana',
        kitchen: 'italiana',
        categoryId: 'it-pastas-tradicionales',
        name: 'Amatriciana',
        description: 'Salsa pomodoro, queso pecorino, vino blanco y tocineta.',
        price: 11.8,
        image: '/images/cat-pastas.jpg',
      },
      {
        id: 'it-pasta-carbonara',
        kitchen: 'italiana',
        categoryId: 'it-pastas-tradicionales',
        name: 'Carbonara con crema y tocineta',
        description: 'Pasta cremosa con tocineta dorada y toque de pimienta.',
        price: 12.6,
        image: '/images/cat-pastas.jpg',
      },
      {
        id: 'it-pasta-cacio-pepe',
        kitchen: 'italiana',
        categoryId: 'it-pastas-tradicionales',
        name: 'Cacio e Pepe',
        description: 'Pasta al dente con pecorino romano y pimienta tostada.',
        price: 10.4,
        image: '/images/cat-pastas.jpg',
      },
    ],
  },
  {
    id: 'it-otras-pastas',
    kitchen: 'italiana',
    name: 'Otras Pastas',
    shortName: 'Otras Pastas',
    image: '/images/cat-entradas.jpg',
    items: [
      {
        id: 'it-pasticho-x2',
        kitchen: 'italiana',
        categoryId: 'it-otras-pastas',
        name: 'Pasticho x2',
        description: 'Porción doble de pasticho tradicional al horno.',
        price: 14.3,
        image: '/images/cat-pastas.jpg',
      },
      {
        id: 'it-tortellini-rellenos',
        kitchen: 'italiana',
        categoryId: 'it-otras-pastas',
        name: 'Tortellini rellenos',
        description:
          'Camarones con queso crema y tocineta, bañados en salsa blanca o sugo rosa.',
        price: 14.8,
        customizations: [
          {
            id: 'sauce',
            label: 'Elige tu salsa',
            required: true,
            options: ['Salsa Blanca', 'Sugo Rosa'],
          },
        ],
        image: '/images/cat-pastas.jpg',
      },
      {
        id: 'it-melanzane',
        kitchen: 'italiana',
        categoryId: 'it-otras-pastas',
        name: 'Melanzane alla Parmigiana',
        description:
          'Berenjenas gratinadas con queso parmesano, mozzarella, salsa de tomate y hojas de albahaca fresca.',
        price: 12.2,
        image: '/images/cat-entradas.jpg',
      },
      {
        id: 'it-tu-mangiare-x2',
        kitchen: 'italiana',
        categoryId: 'it-otras-pastas',
        name: 'Tu mangiare x2',
        description:
          'Macarrones con ragù bolognese gratinados con queso mozzarella y un toque de parmesano.',
        price: 16.8,
        image: '/images/cat-pastas.jpg',
      },
    ],
  },

  // =========================================================
  // ÁREA 2: COCINA MEXICANA
  // =========================================================
  {
    id: 'mx-entradas',
    kitchen: 'mexicana',
    name: 'Entradas',
    shortName: 'Entradas',
    image: '/images/mexicana-placeholder.jpg',
    items: [
      {
        id: 'mx-chorimix',
        kitchen: 'mexicana',
        categoryId: 'mx-entradas',
        name: 'Chorimix (Chilaquiles)',
        description:
          'Triángulos crujientes de tortilla de maíz en salsa roja con chorizo y queso mozzarella rallado, topping de crema de leche, cebolla morada y cilantro fresco.',
        price: 9.2,
        image: '/images/mexicana-placeholder.jpg',
      },
      {
        id: 'mx-caldo-siete-mares',
        kitchen: 'mexicana',
        categoryId: 'mx-entradas',
        name: 'Caldo Siete Mares',
        description:
          'Sopa potente marina: clásico caldo costero mexicano, aromático, con toque picante, combinación de pescados, cangrejo, camarones, anillos de calamar, mejillones y almejas.',
        price: 14.2,
        image: '/images/mexicana-placeholder.jpg',
      },
      {
        id: 'mx-nachos-recovas',
        kitchen: 'mexicana',
        categoryId: 'mx-entradas',
        name: "Nachos La Recova's",
        featured: true,
        description:
          'Festival Piedras Negras: totopos servidos con birria, carne molida, cochinita pibil, chorimix, frijol negro, queso cheddar y queso blanco, más guacamole, crema agria, pico de gallo, cebolla encurtida y picante.',
        price: 14.4,
        image: '/images/mexicana-placeholder.jpg',
      },
    ],
  },
  {
    id: 'mx-platos-fuertes',
    kitchen: 'mexicana',
    name: 'Platos Fuertes',
    shortName: 'Platos Fuertes',
    image: '/images/cat-tacos.jpg',
    items: [
      {
        id: 'mx-tulum',
        kitchen: 'mexicana',
        categoryId: 'mx-platos-fuertes',
        name: 'Tulum (Tacos al Pastor)',
        description:
          '4 tortillas de harina de trigo rellenas de cerdo marinado en pasta de achiote, chiles y especias de la casa, coronadas con cebolla fresca, limón y piña opcional.',
        price: 12.5,
        customizations: [
          {
            id: 'pineapple',
            label: '¿Incluir piña?',
            required: true,
            options: ['Sí, con piña', 'Sin piña'],
          },
        ],
        image: '/images/cat-tacos.jpg',
      },
      {
        id: 'mx-merida-yucatan',
        kitchen: 'mexicana',
        categoryId: 'mx-platos-fuertes',
        name: 'Mérida de Yucatán (Tacos de Cochinita Pibil)',
        description:
          '4 tortillas de maíz con carne de cerdo marinada en achiote y jugos cítricos, con su clásico encurtido de cebolla.',
        price: 11.8,
        image: '/images/cat-tacos.jpg',
      },
      {
        id: 'mx-la-llorona',
        kitchen: 'mexicana',
        categoryId: 'mx-platos-fuertes',
        name: 'La Llorona (Flautas de Pollo)',
        description:
          '4 tortillas de harina de trigo, enrolladas y doradas, rellenas de pollo deshebrado sazonado y bañadas en salsa de la casa, queso rallado, cebolla y cilantro.',
        price: 11.6,
        image: '/images/cat-tacos.jpg',
      },
      {
        id: 'mx-quesabirrias',
        kitchen: 'mexicana',
        categoryId: 'mx-platos-fuertes',
        name: 'Quesabirrias',
        featured: true,
        description:
          '4 tortillas de maíz con queso fundido y carne de res, acompañadas de cilantro, limón y cebolla.',
        price: 14.6,
        image: '/images/cat-tacos.jpg',
      },
      {
        id: 'mx-la-chingona',
        kitchen: 'mexicana',
        categoryId: 'mx-platos-fuertes',
        name: 'La Chingona',
        description:
          '4 tacos dorados con frijoles negros y carne molida, bañados en queso amarillo derretido con lechuga, tomate y guacamole.',
        price: 14.8,
        image: '/images/cat-tacos.jpg',
      },
      {
        id: 'mx-el-san-pancho',
        kitchen: 'mexicana',
        categoryId: 'mx-platos-fuertes',
        name: 'El San Pancho (Burrito XL)',
        description:
          'Tortilla de harina XL rellena con birria de res y pollo, arroz, frijoles negros, queso gouda, guacamole, crema agria y un toque fresco de tomate, cebolla y cilantro.',
        price: 16.4,
        image: '/images/cat-tacos.jpg',
      },
    ],
  },
  // =========================================================
  // CATEGORÍA COMPARTIDA: BEBIDAS (VISIBLE EN AMBAS COCINAS)
  // =========================================================
  {
    id: 'bebidas',
    kitchen: 'bebidas',
    shared: true,
    name: 'Bebidas',
    shortName: 'Bebidas',
    image: '/images/cat-bebidas.jpg',
    items: [
      {
        id: 'beb-refresco-lata',
        kitchen: 'bebidas',
        categoryId: 'bebidas',
        isDrink: true,
        shortLabel: 'Lata',
        name: 'Refresco en Lata (355 ml)',
        description: 'Bien frío, elige tu sabor favorito.',
        price: 1.5, // Precio configurable
        customizations: [SODA_FLAVOR_OPTION],
        image: '/images/cat-bebidas.jpg',
      },
      {
        id: 'beb-refresco-1l',
        kitchen: 'bebidas',
        categoryId: 'bebidas',
        isDrink: true,
        shortLabel: '1 L',
        name: 'Refresco 1 Litro',
        description: 'Ideal para compartir entre dos personas.',
        price: 2.5, // Precio configurable
        customizations: [SODA_FLAVOR_OPTION],
        image: '/images/cat-bebidas.jpg',
      },
      {
        id: 'beb-refresco-1-5l',
        kitchen: 'bebidas',
        categoryId: 'bebidas',
        isDrink: true,
        shortLabel: '1.5 L',
        name: 'Refresco 1.5 Litros',
        description: 'Presentación familiar bien fría.',
        price: 3.2, // Precio configurable
        customizations: [SODA_FLAVOR_OPTION],
        image: '/images/cat-bebidas.jpg',
      },
      {
        id: 'beb-refresco-2l',
        kitchen: 'bebidas',
        categoryId: 'bebidas',
        isDrink: true,
        shortLabel: '2 L',
        name: 'Refresco 2 Litros',
        description: 'Ideal para compartir en grupo.',
        price: 4.0, // Precio configurable
        customizations: [SODA_FLAVOR_OPTION],
        image: '/images/cat-bebidas.jpg',
      },
    ],
  },
];

export const getDrinkItems = () =>
  MENU_CATEGORIES.find((cat) => cat.id === 'bebidas')?.items || [];

export const getCategoriesByKitchen = (kitchenId) =>
  MENU_CATEGORIES.filter((cat) => cat.kitchen === kitchenId || cat.shared);

export const getExclusiveCategoriesByKitchen = (kitchenId) =>
  MENU_CATEGORIES.filter((cat) => cat.kitchen === kitchenId && !cat.shared);

export const getMinPrice = (item) => {
  if (item.sizes && item.sizes.length > 0) {
    return Math.min(...item.sizes.map((s) => s.price));
  }
  return item.price;
};
