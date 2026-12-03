# Burguer Queen API

API en Node/Express compatible con la colección de Postman.

## Ejecutar
```bash
npm install
npm start          # http://localhost:3000/api/v1
```
Con Docker: `docker-compose -p="burguer-queen" up -d`

Usuario de prueba: `test@gmail.com` / `123456`

## Endpoints (`/api/v1`)
| Método | Ruta | Auth |
|---|---|---|
| GET | /categories | - |
| GET | /products/category/:id | - |
| GET | /products/:id | - |
| POST | /users | - |
| GET | /users?email= | Bearer |
| POST | /auth/login | - |
| POST | /orders | Bearer |
| GET | /orders | Bearer |

Los usuarios y pedidos se guardan en `db/*.json`.
