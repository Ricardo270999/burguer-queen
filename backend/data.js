// Catálogo de la API. Los nombres de imagen corresponden a src/assets/img/products del frontend.

const categories = [
  { _id: 'cat-burgers', name: 'label.burgers' },
  { _id: 'cat-drinks', name: 'label.drinks' },
  { _id: 'cat-sides', name: 'label.sides' },
  { _id: 'cat-desserts', name: 'label.desserts' },
];

const burgerExtras = () => [
  { products: [{ name: 'label.big.menu', img: 'big-menu.png', options: [{ price: 0.5, activate: false }] }] },
  {
    products: [
      { name: 'label.big.potato.classic', img: 'potato-classic.png', options: [{ price: 0.5, activate: false }] },
      { name: 'label.queen.onion.rings', img: 'onion-ring.png', options: [{ price: 0.8, activate: false }] },
      { name: 'label.salad.individual', img: 'salad.jpg', options: [{ price: 0.5, activate: false }] },
    ],
  },
  {
    products: [
      { name: 'label.big.coca.cola.drink', img: 'coca-cola.png', options: [{ price: 1, activate: false }] },
      { name: 'label.big.fanta.drink', img: 'fanta.jpg', options: [{ price: 1, activate: false }] },
      { name: 'label.big.fanta.limon.drink', img: 'fanta-limon.jpg', options: [{ price: 1, activate: false }] },
    ],
  },
];

const p = (n, name, price, img, category, description, extras) => ({
  _id: 'p' + n, name, price, img, category, description, ...(extras ? { extras: burgerExtras() } : {}),
});

const products = [
  p(1, 'label.doritos.burguer', 8.2, 'burguer-steak.jpg', 'cat-burgers', 'Carne de res, queso cheddar y topping crujiente.', true),
  p(2, 'label.bacon.burguer', 8.9, 'bacon-burger.jpg', 'cat-burgers', 'Tocino crujiente, cebolla caramelizada y salsa BBQ.', true),
  p(3, 'label.egg.burguer', 8.5, 'hamburguer-egg.png', 'cat-burgers', 'Hamburguesa con huevo frito, queso y lechuga.', true),
  p(4, 'label.phopper.burguer', 9.5, 'phopper.jpg', 'cat-burgers', 'La Phopper de la casa: carne a la parrilla y salsa especial.', true),
  p(5, 'label.meat.phopper', 10, 'carne_phopher.png', 'cat-burgers', 'Doble carne, queso y cebolla crujiente.', true),

  p(6, 'label.big.coca.cola.drink', 2.5, 'coca-cola.png', 'cat-drinks', 'Refresco de cola grande, bien frío.'),
  p(7, 'label.big.fanta.drink', 2.5, 'fanta.jpg', 'cat-drinks', 'Refresco de naranja grande.'),
  p(8, 'label.big.fanta.limon.drink', 2.5, 'fanta-limon.jpg', 'cat-drinks', 'Refresco de limón grande.'),
  p(9, 'label.coffee', 1.8, 'cafe.png', 'cat-drinks', 'Café recién hecho.'),

  p(10, 'label.big.potato.classic', 3, 'potato-classic.png', 'cat-sides', 'Papas fritas clásicas, porción grande.'),
  p(11, 'label.queen.onion.rings', 3.5, 'onion-ring.png', 'cat-sides', 'Aros de cebolla empanizados.'),
  p(12, 'label.salad.individual', 3.2, 'salad.jpg', 'cat-sides', 'Ensalada individual fresca.'),

  p(13, 'label.kitkat', 3.9, 'kitkat.jpg', 'cat-desserts', 'Postre cremoso con trozos de KitKat.'),
  p(14, 'label.oreo', 4.2, 'oreo.jpg', 'cat-desserts', 'Postre de galleta Oreo.'),
  p(15, 'label.mixed.dessert', 4.5, 'postres.png', 'cat-desserts', 'Selección de postres de la casa.'),
];

module.exports = { categories, products };
