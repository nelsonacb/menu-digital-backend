import { Request, Response } from 'express';
import * as productoService from '../services/productoService';
import { Producto } from '../models/Producto';

const toProducto = (db: any): Producto => ({
  id: String(db.id),
  nombre: db.nombre,
  descripcion: db.descripcion || undefined,
  precio: db.precio,
  precioUSD: db.precioUSD,
  categoriaId: String(db.categoriaId),
  subcategoria: db.subcategoria || undefined,
});

export const getAllProductos = (req: Request, res: Response) => {
  const categoriaId = req.query.categoriaId
    ? parseInt(req.query.categoriaId as string)
    : undefined;
  const prods = productoService.getAllProductos(categoriaId);
  res.json(prods.map(toProducto));
};

export const getProducto = (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const prod = productoService.getProductoById(id);
  if (!prod) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(toProducto(prod));
};

export const createProducto = (req: Request, res: Response) => {
  const { nombre, descripcion, precio, precioUSD, categoriaId, subcategoria } =
    req.body;
  if (
    !nombre ||
    precio === undefined ||
    precioUSD === undefined ||
    !categoriaId
  ) {
    return res.status(400).json({ error: 'Faltan campos requeridos' });
  }
  const catIdNum = parseInt(categoriaId);
  const newProd = productoService.createProducto(
    nombre,
    precio,
    precioUSD,
    catIdNum,
    descripcion,
    subcategoria,
  );
  res.status(201).json(toProducto(newProd));
};

export const updateProducto = (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const { nombre, descripcion, precio, precioUSD, categoriaId, subcategoria } =
    req.body;
  if (
    !nombre ||
    precio === undefined ||
    precioUSD === undefined ||
    !categoriaId
  ) {
    return res.status(400).json({ error: 'Faltan campos requeridos' });
  }
  const catIdNum = parseInt(categoriaId);
  const updated = productoService.updateProducto(
    id,
    nombre,
    precio,
    precioUSD,
    catIdNum,
    descripcion,
    subcategoria,
  );
  if (!updated)
    return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(toProducto(updated));
};

export const deleteProducto = (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const deleted = productoService.deleteProducto(id);
  if (!deleted)
    return res.status(404).json({ error: 'Producto no encontrado' });
  res.status(204).send();
};
