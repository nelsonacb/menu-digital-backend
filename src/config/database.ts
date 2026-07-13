import Database from 'better-sqlite3';
import { env } from './env';

const db = new Database(env.DB_PATH);

// Crear tablas
db.exec(`
  CREATE TABLE IF NOT EXISTS categorias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE,
    orden INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    descripcion TEXT,
    precio REAL NOT NULL,
    precioUSD REAL NOT NULL,
    categoriaId INTEGER NOT NULL,
    subcategoria TEXT,
    FOREIGN KEY (categoriaId) REFERENCES categorias(id) ON DELETE CASCADE
  );
`);

export default db;
