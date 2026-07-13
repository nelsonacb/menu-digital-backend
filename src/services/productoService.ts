import db from '../config/database';
import { ProductoDB } from '../models/Producto';

// Obtener todos los productos (opcionalmente filtrados por categoría)
export const getAllProductos = (categoriaId?: number): ProductoDB[] => {
  let query = 'SELECT * FROM productos';
  const params: any[] = [];
  if (categoriaId !== undefined) {
    query += ' WHERE categoriaId = ?';
    params.push(categoriaId);
  }
  query += ' ORDER BY id ASC';
  const stmt = db.prepare(query);
  return stmt.all(...params) as ProductoDB[];
};

// Obtener un producto por id
export const getProductoById = (id: number): ProductoDB | undefined => {
  const stmt = db.prepare('SELECT * FROM productos WHERE id = ?');
  return stmt.get(id) as ProductoDB | undefined;
};

// Crear producto
export const createProducto = (
  nombre: string,
  precio: number,
  precioUSD: number,
  categoriaId: number,
  descripcion?: string,
  subcategoria?: string,
): ProductoDB => {
  const stmt = db.prepare(`
    INSERT INTO productos (nombre, descripcion, precio, precioUSD, categoriaId, subcategoria)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const info = stmt.run(
    nombre,
    descripcion || null,
    precio,
    precioUSD,
    categoriaId,
    subcategoria || null,
  );
  const id = info.lastInsertRowid as number;
  return getProductoById(id)!;
};

// Actualizar producto
export const updateProducto = (
  id: number,
  nombre: string,
  precio: number,
  precioUSD: number,
  categoriaId: number,
  descripcion?: string,
  subcategoria?: string,
): ProductoDB | undefined => {
  const stmt = db.prepare(`
    UPDATE productos
    SET nombre = ?, descripcion = ?, precio = ?, precioUSD = ?, categoriaId = ?, subcategoria = ?
    WHERE id = ?
  `);
  stmt.run(
    nombre,
    descripcion || null,
    precio,
    precioUSD,
    categoriaId,
    subcategoria || null,
    id,
  );
  return getProductoById(id);
};

// Eliminar producto
export const deleteProducto = (id: number): boolean => {
  const stmt = db.prepare('DELETE FROM productos WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0;
};
