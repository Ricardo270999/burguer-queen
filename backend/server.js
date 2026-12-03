const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { categories, products } = require('./data');

const PORT = process.env.PORT || 3000;
const SECRET = process.env.JWT_SECRET || 'burguer-queen-secret';
const DB_DIR = process.env.DATA_DIR || path.join(__dirname, 'db');
const USERS_FILE = path.join(DB_DIR, 'users.json');
const ORDERS_FILE = path.join(DB_DIR, 'orders.json');

fs.mkdirSync(DB_DIR, { recursive: true });

const hash = (pw) => crypto.createHash('sha256').update(String(pw)).digest('hex');
const newId = () => crypto.randomBytes(12).toString('hex');
const load = (file, fallback) => {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
};
const save = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

// Usuario de prueba (el mismo de la colección de Postman)
let users = load(USERS_FILE, null);
if (!users) {
  users = [{ _id: newId(), email: 'test@gmail.com', password: hash('123456'), address: 'Calle falsa 123' }];
  save(USERS_FILE, users);
}
let orders = load(ORDERS_FILE, []);

const publicUser = (u) => ({ _id: u._id, email: u.email, address: u.address });

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use((req, _res, next) => {
  console.log(`${new Date().toLocaleTimeString()}  ${req.method} ${req.originalUrl}`);
  next();
});

const auth = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Token requerido' });
  try {
    req.auth = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Token inválido o expirado' });
  }
};

const api = express.Router();

api.get('/categories', (_req, res) => res.json(categories));

api.get('/products/category/:id', (req, res) =>
  res.json(products.filter((x) => x.category === req.params.id)),
);

api.get('/products/:id', (req, res) => {
  const found = products.find((x) => x._id === req.params.id);
  return found ? res.json(found) : res.status(404).json({ message: 'Producto no encontrado' });
});

api.post('/users', (req, res) => {
  const { email, password, address } = req.body || {};
  if (!email || !password || !address) {
    return res.status(400).json({ message: 'email, password y address son obligatorios' });
  }
  if (users.some((u) => u.email.toLowerCase() === String(email).toLowerCase())) {
    return res.status(409).json({ message: 'El usuario ya existe' });
  }
  const user = { _id: newId(), email, password: hash(password), address };
  users.push(user);
  save(USERS_FILE, users);
  res.status(201).json(publicUser(user));
});

api.get('/users', auth, (req, res) => {
  const email = String(req.query.email || req.auth.email).toLowerCase();
  const user = users.find((u) => u.email.toLowerCase() === email);
  return user ? res.json(publicUser(user)) : res.status(404).json({ message: 'Usuario no encontrado' });
});

api.post('/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  const user = users.find((u) => u.email.toLowerCase() === String(email || '').toLowerCase());
  if (!user || user.password !== hash(password)) {
    return res.status(401).json({ message: 'Credenciales incorrectas' });
  }
  const token = jwt.sign({ email: user.email }, SECRET, { expiresIn: '7d' });
  res.json({ token });
});

api.post('/orders', auth, (req, res) => {
  const { products: items, user, address } = req.body || {};
  if (!Array.isArray(items) || !items.length) {
    return res.status(400).json({ message: 'El pedido no tiene productos' });
  }
  // El total se recalcula en el servidor: precio base + extras activados
  const total = items.reduce((sum, it) => {
    const prod = it.product || {};
    let unit = Number(prod.price) || 0;
    for (const g of prod.extras || [])
      for (const e of g.products || [])
        for (const o of e.options || []) if (o.activate) unit += Number(o.price) || 0;
    return sum + unit * (Number(it.quantity) || 1);
  }, 0);

  const order = {
    _id: newId(),
    email: req.auth.email,
    user,
    address,
    products: items,
    total: Math.round(total * 100) / 100,
    status: 'RECEIVED',
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  save(ORDERS_FILE, orders);
  res.status(201).json(order);
});

api.get('/orders', auth, (req, res) =>
  res.json(orders.filter((o) => o.email === req.auth.email)),
);

// Stripe (simulado): devuelve un client secret falso para pruebas
api.post('/stripe/intent', (req, res) => {
  const { amount, currency } = req.body || {};
  res.json({ clientSecret: 'pi_simulated_secret_' + newId(), amount, currency });
});

app.use('/api/v1', api);
app.get('/', (_req, res) => res.json({ name: 'Burguer Queen API', status: 'ok', base: '/api/v1' }));

app.listen(PORT, () => {
  console.log(`\n🍔 Burguer Queen API lista en http://localhost:${PORT}/api/v1`);
  console.log('   Usuario de prueba: test@gmail.com / 123456\n');
});
