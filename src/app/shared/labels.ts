/** Traducciones de las claves "label.*" que devuelve la API */
export const LABELS: Record<string, string> = {
  'label.burgers': 'Hamburguesas',
  'label.drinks': 'Bebidas',
  'label.sides': 'Acompañamientos',
  'label.desserts': 'Postres',
  'label.doritos.burguer': 'Doritos Burguer',
  'label.queen.burguer': 'Queen Burguer',
  'label.bacon.burguer': 'Bacon Burguer',
  'label.chicken.burguer': 'Chicken Burguer',
  'label.veggie.burguer': 'Veggie Burguer',
  'label.big.menu': 'Hazlo menú grande',
  'label.big.potato.classic': 'Papas clásicas grandes',
  'label.queen.onion.rings': 'Aros de cebolla Queen',
  'label.salad.individual': 'Ensalada individual',
  'label.big.coca.cola.drink': 'Coca-Cola grande',
  'label.big.fanta.drink': 'Fanta naranja grande',
  'label.big.fanta.limon.drink': 'Fanta limón grande',
  'label.water': 'Agua mineral',
  'label.ice.cream': 'Helado de vainilla',
  'label.brownie': 'Brownie de chocolate',
  'label.egg.burguer': 'Egg Burguer',
  'label.phopper.burguer': 'Phopper Burguer',
  'label.meat.phopper': 'Carne Phopper',
  'label.coffee': 'Café',
  'label.kitkat': 'Postre KitKat',
  'label.oreo': 'Postre Oreo',
  'label.mixed.dessert': 'Postres variados',
};

/** Si la clave no está en el diccionario, la vuelve legible: label.my.item -> My Item */
export function translate(key: string): string {
  if (!key) return '';
  if (LABELS[key]) return LABELS[key];
  if (!key.startsWith('label.')) return key;
  return key
    .replace(/^label\./, '')
    .split('.')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

const EMOJI: Array<[RegExp, string]> = [
  [/burguer|burger/, '🍔'],
  [/coca|cola/, '🥤'],
  [/fanta|drink/, '🧃'],
  [/water|agua/, '💧'],
  [/potato|papa/, '🍟'],
  [/onion/, '🧅'],
  [/salad/, '🥗'],
  [/ice|helado/, '🍨'],
  [/brownie|dessert/, '🍫'],
  [/menu/, '🍽️'],
];

/** Imagen de respaldo (SVG embebido) cuando no existe el archivo en assets */
export function placeholderImg(name: string): string {
  const emoji = EMOJI.find(([re]) => re.test(name.toLowerCase()))?.[1] ?? '🍔';
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'>` +
    `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>` +
    `<stop offset='0' stop-color='#ffd166'/><stop offset='1' stop-color='#ef476f'/></linearGradient></defs>` +
    `<rect width='400' height='300' fill='url(#g)'/>` +
    `<text x='200' y='185' font-size='120' text-anchor='middle'>${emoji}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

/** Ruta de imagen: usa assets/img/products/<img> si existe; si falla, placeholder */
export function productImgPath(img: string): string {
  if (!img) return '';
  if (/^(https?:|data:|assets\/)/.test(img)) return img;
  return 'assets/img/products/' + img;
}
