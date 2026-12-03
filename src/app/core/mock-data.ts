import { Category, ExtraGroup, Product } from './models';

/**
 * Datos de respaldo: se usan cuando la API (localhost:3000) no está disponible,
 * así la app (y la PWA publicada) funciona siempre.
 */

export const MOCK_CATEGORIES: Category[] = [
  { _id: 'cat-burgers', name: 'label.burgers' },
  { _id: 'cat-drinks', name: 'label.drinks' },
  { _id: 'cat-sides', name: 'label.sides' },
  { _id: 'cat-desserts', name: 'label.desserts' },
];

const burgerExtras = (): ExtraGroup[] => [
  {
    products: [
      {
        name: 'label.big.menu',
        img: 'big-menu.png',
        options: [{ price: 0.5, activate: false }],
      },
    ],
  },
  {
    products: [
      {
        name: 'label.big.potato.classic',
        img: 'potato-classic.png',
        options: [{ price: 0.5, activate: false }],
      },
      {
        name: 'label.queen.onion.rings',
        img: 'onion-ring.png',
        options: [{ price: 0.8, activate: false }],
      },
      {
        name: 'label.salad.individual',
        img: 'salad.jpg',
        options: [{ price: 0.5, activate: false }],
      },
    ],
  },
  {
    products: [
      {
        name: 'label.big.coca.cola.drink',
        img: 'coca-cola.png',
        options: [{ price: 1, activate: false }],
      },
      {
        name: 'label.big.fanta.drink',
        img: 'fanta.jpg',
        options: [{ price: 1, activate: false }],
      },
      {
        name: 'label.big.fanta.limon.drink',
        img: 'fanta-limon.jpg',
        options: [{ price: 1, activate: false }],
      },
    ],
  },
];

export const MOCK_PRODUCTS: Product[] = [
  { _id: 'p1', name: 'label.doritos.burguer', price: 8.2, img: 'burguer-steak.jpg', category: 'cat-burgers', extras: burgerExtras(),
    description: 'Carne de res, queso cheddar y topping crujiente.' },
  { _id: 'p2', name: 'label.bacon.burguer', price: 8.9, img: 'bacon-burger.jpg', category: 'cat-burgers', extras: burgerExtras(),
    description: 'Tocino crujiente, cebolla caramelizada y salsa BBQ.' },
  { _id: 'p3', name: 'label.egg.burguer', price: 8.5, img: 'hamburguer-egg.png', category: 'cat-burgers', extras: burgerExtras(),
    description: 'Hamburguesa con huevo frito, queso y lechuga.' },
  { _id: 'p4', name: 'label.phopper.burguer', price: 9.5, img: 'phopper.jpg', category: 'cat-burgers', extras: burgerExtras(),
    description: 'La Phopper de la casa: carne a la parrilla y salsa especial.' },
  { _id: 'p5', name: 'label.meat.phopper', price: 10, img: 'carne_phopher.png', category: 'cat-burgers', extras: burgerExtras(),
    description: 'Doble carne, queso y cebolla crujiente.' },

  { _id: 'p6', name: 'label.big.coca.cola.drink', price: 2.5, img: 'coca-cola.png', category: 'cat-drinks',
    description: 'Refresco de cola grande, bien frío.' },
  { _id: 'p7', name: 'label.big.fanta.drink', price: 2.5, img: 'fanta.jpg', category: 'cat-drinks',
    description: 'Refresco de naranja grande.' },
  { _id: 'p8', name: 'label.big.fanta.limon.drink', price: 2.5, img: 'fanta-limon.jpg', category: 'cat-drinks',
    description: 'Refresco de limón grande.' },
  { _id: 'p9', name: 'label.coffee', price: 1.8, img: 'cafe.png', category: 'cat-drinks',
    description: 'Café recién hecho.' },

  { _id: 'p10', name: 'label.big.potato.classic', price: 3, img: 'potato-classic.png', category: 'cat-sides',
    description: 'Papas fritas clásicas, porción grande.' },
  { _id: 'p11', name: 'label.queen.onion.rings', price: 3.5, img: 'onion-ring.png', category: 'cat-sides',
    description: 'Aros de cebolla empanizados.' },
  { _id: 'p12', name: 'label.salad.individual', price: 3.2, img: 'salad.jpg', category: 'cat-sides',
    description: 'Ensalada individual fresca.' },

  { _id: 'p13', name: 'label.kitkat', price: 3.9, img: 'kitkat.jpg', category: 'cat-desserts',
    description: 'Postre cremoso con trozos de KitKat.' },
  { _id: 'p14', name: 'label.oreo', price: 4.2, img: 'oreo.jpg', category: 'cat-desserts',
    description: 'Postre de galleta Oreo.' },
  { _id: 'p15', name: 'label.mixed.dessert', price: 4.5, img: 'postres.png', category: 'cat-desserts',
    description: 'Selección de postres de la casa.' },
];