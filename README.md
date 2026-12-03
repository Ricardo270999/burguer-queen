# 🍔 Burguer Queen App

Aplicación móvil tipo restaurante hecha con **Ionic 7 + Angular 17**, publicable como **Progressive Web App (PWA)**.
Permite iniciar sesión, explorar un catálogo de hamburguesas, bebidas, acompañamientos y postres, personalizar productos con extras, armar un carrito con total en tiempo real y confirmar un pedido (real o simulado).

> Proyecto final – App 2.

## Descripción del proyecto

Flujo completo de usuario:

1. **Login / registro / invitado (demo)**
2. **Catálogo** por categorías, con buscador y filtro de precio máximo
3. **Detalle del producto** con extras (menú grande, papas, bebidas…) y cantidad
4. **Carrito** con modificación de cantidades, eliminación y dirección de entrega
5. **Confirmación** del pedido con recibo

El total y el contador del carrito se actualizan en tiempo real (RxJS `BehaviorSubject`) y el carrito se guarda en `localStorage`.

### Modo API real vs. modo demo

La app consume el backend de Burguer Queen (`http://localhost:3000/api/v1`). Si la API no responde, **cambia automáticamente a datos de respaldo** (`src/app/core/mock-data.ts`) y el pedido se simula, por lo que la PWA publicada funciona sin servidor.

| Endpoint | Uso |
|---|---|
| `GET /categories` | Categorías |
| `GET /products/category/:id` | Productos por categoría |
| `GET /products/:id` | Detalle de producto |
| `POST /auth/login` | Inicio de sesión (devuelve JWT) |
| `POST /users` / `GET /users?email=` | Registro / datos de usuario |
| `POST /orders` | Crear pedido (Bearer token) |

La colección de Postman viene en el material de la práctica.

## Tecnologías empleadas

- Ionic 7 (`@ionic/angular`) + Ionicons 7
- Angular 17 (módulos, lazy loading, guards, servicios, pipes y directivas propias)
- RxJS
- SCSS con variables de tema de Ionic
- Angular Service Worker + Web App Manifest (PWA)
- Docker (solo para levantar el backend opcional)

## Estructura

```
src/app
├── core/            # modelos, ApiService, AuthService, CartService, guard, mock-data
├── shared/          # SharedModule, pipe "label", directiva appSafeImg
└── pages/
    ├── login/
    ├── home/        # catálogo + filtros
    ├── product-detail/
    ├── cart/
    └── confirmation/
```

## Instalación y ejecución

Requisitos: **Node.js 18+** (recomendado 20) y npm.

```bash
# 1. Instalar dependencias
npm install --legacy-peer-deps

# 2. (Opcional) Levantar el backend con Docker
docker-compose -p="burguer-queen" up -d

# 3. Ejecutar en desarrollo
npm start            # http://localhost:4200
```

### Imágenes
Coloca las imágenes de los productos en `src/assets/img/products/` (por ejemplo `burguer-steak.jpg`, `coca-cola.png`…).
Si un archivo no existe, la app muestra un placeholder automáticamente.

### Usuario de prueba (con backend)
`test@gmail.com` / `123456`. También puedes usar **"Entrar como invitado (demo)"**.

## Compilar y probar la PWA

```bash
npm run build                # genera dist/burguer-queen/browser (con service worker)
npx http-server -p 8080 -c-1 dist/burguer-queen/browser
```

Abre `http://localhost:8080`, y en Chrome → DevTools → Application verifica **Manifest** y **Service Workers**. En el móvil aparece la opción *"Instalar app / Agregar a pantalla de inicio"*.

### Publicación (elige una)

- **Netlify / Vercel**: sube la carpeta `dist/burguer-queen/browser` (para rutas SPA agrega una regla de redirección `/* → /index.html`).
- **Firebase Hosting**: `firebase init hosting` (public = `dist/burguer-queen/browser`, SPA = sí) y `firebase deploy`.
- **GitHub Pages**: `npx ng build --base-href /NOMBRE-REPO/` y publica el contenido de `dist/burguer-queen/browser`
  (copia `index.html` como `404.html`).

> La PWA requiere **HTTPS** (todos los servicios anteriores lo incluyen).

## Capturas de pantalla
_Agrega aquí tus capturas (login, catálogo, detalle, carrito, confirmación)._

## Créditos
- Material y API de práctica: curso de Desarrollo Móvil.
- Íconos: [Ionicons](https://ionic.io/ionicons).
- Desarrollado por: Ricardo Arturo Marrufo Polanco
