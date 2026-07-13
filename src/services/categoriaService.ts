import db from '../config/database';
import { CategoriaDB } from '../models/Categoria';

// Obtener todas las categorías ordenadas por 'orden'
export const getAllCategorias = (): CategoriaDB[] => {
  const stmt = db.prepare('SELECT * FROM categorias ORDER BY orden ASC');
  return stmt.all() as CategoriaDB[];
};

// Obtener una categoría por id
export const getCategoriaById = (id: number): CategoriaDB | undefined => {
  const stmt = db.prepare('SELECT * FROM categorias WHERE id = ?');
  return stmt.get(id) as CategoriaDB | undefined;
};

// Crear nueva categoría (se añade al final)
export const createCategoria = (nombre: string): CategoriaDB => {
  // Obtener el máximo orden actual
  const maxOrdenStmt = db.prepare('SELECT MAX(orden) as max FROM categorias');
  const { max } = maxOrdenStmt.get() as { max: number | null };
  const nuevoOrden = (max ?? -1) + 1;

  const insertStmt = db.prepare(
    'INSERT INTO categorias (nombre, orden) VALUES (?, ?)',
  );
  const info = insertStmt.run(nombre, nuevoOrden);
  const id = info.lastInsertRowid as number;
  return getCategoriaById(id)!;
};

// Actualizar nombre de categoría (no se modifica orden aquí)
export const updateCategoria = (
  id: number,
  nombre: string,
): CategoriaDB | undefined => {
  const stmt = db.prepare('UPDATE categorias SET nombre = ? WHERE id = ?');
  stmt.run(nombre, id);
  return getCategoriaById(id);
};

// Eliminar categoría (se borran en cascada los productos)
export const deleteCategoria = (id: number): boolean => {
  const stmt = db.prepare('DELETE FROM categorias WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0;
};

// Reordenar categorías: recibe un array de ids en el nuevo orden
export const reordenarCategorias = (ids: number[]): CategoriaDB[] => {
  // Usamos una transacción para actualizar todos los órdenes
  const updateStmt = db.prepare('UPDATE categorias SET orden = ? WHERE id = ?');
  const transaction = db.transaction((ids: number[]) => {
    ids.forEach((id, index) => {
      updateStmt.run(index, id);
    });
  });
  transaction(ids);
  return getAllCategorias();
};
