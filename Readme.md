# Menu Digital Chilao

Sistema completo de gestión de menú digital para bar/restaurante, compuesto por tres módulos:

- Backend (API REST con Node.js, Express, SQLite)

- Admin Frontend (panel de administración para CRUD de categorías y productos)

- Client Frontend (visualización pública del menú)

## 📦 Backend

API REST que provee los datos del menú y permite operaciones CRUD para categorías y productos.

## 🛠 Tecnologías

- Node.js + Express

- TypeScript

- SQLite (better-sqlite3)

## Instalar con:

`npm install`

## Crear archivo .env con el siguiente contenido:

`PORT=5000`
`DB_PATH=./menu.db`

## Ejecutar el seeder para poblar la base de datos con datos iniciales:

`npm run seed`

## 📌 Endpoints principales

Método Ruta Descripción
`GET /api/todo Obtener todas las categorías y productos`
`GET /api/categorias Listar categorías`
`POST /api/categorias Crear categoría`
`PATCH /api/categorias/reordenar Reordenar categorías`
`PUT /api/categorias/:id Actualizar categoría`
`DELETE /api/categorias/:id Eliminar categoría`
`GET /api/productos Listar productos (filtro por categoría)`
`POST /api/productos Crear producto`
`PUT /api/productos/:id Actualizar producto`
`DELETE /api/productos/:id Eliminar producto`
