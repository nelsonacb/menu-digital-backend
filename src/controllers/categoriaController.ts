import { Request, Response } from 'express';
import * as categoriaService from '../services/categoriaService';
import { Categoria } from '../models/Categoria';

// Helper para convertir DB a interfaz con id string
const toCategoria = (db: any): Categoria => ({
  id: String(db.id),
  nombre: db.nombre,
  orden: db.orden,
});

export const getAllCategorias = (req: Request, res: Response) => {
  const cats = categoriaService.getAllCategorias();
  res.json(cats.map(toCategoria));
};

export const getCategoria = (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const cat = categoriaService.getCategoriaById(id);
  if (!cat) return res.status(404).json({ error: 'Categoría no encontrada' });
  res.json(toCategoria(cat));
};

export const createCategoria = (req: Request, res: Response) => {
  const { nombre } = req.body;
  if (!nombre) return res.status(400).json({ error: 'Nombre es requerido' });
  const newCat = categoriaService.createCategoria(nombre);
  res.status(201).json(toCategoria(newCat));
};

export const updateCategoria = (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const { nombre } = req.body;
  if (!nombre) return res.status(400).json({ error: 'Nombre es requerido' });
  const updated = categoriaService.updateCategoria(id, nombre);
  if (!updated)
    return res.status(404).json({ error: 'Categoría no encontrada' });
  res.json(toCategoria(updated));
};

export const deleteCategoria = (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const deleted = categoriaService.deleteCategoria(id);
  if (!deleted)
    return res.status(404).json({ error: 'Categoría no encontrada' });
  res.status(204).send();
};

export const reordenarCategorias = (req: Request, res: Response) => {
  console.log('🔵 Petición recibida en reordenarCategorias');
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.some((id) => typeof id !== 'string')) {
      return res
        .status(400)
        .json({ error: 'Se requiere un array de IDs (strings)' });
    }
    const idsNumber = ids.map((id) => parseInt(id, 10));
    const reordenadas = categoriaService.reordenarCategorias(idsNumber);
    res.json(reordenadas.map(toCategoria));
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
