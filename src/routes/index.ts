import { Router } from 'express';
import categoriaRoutes from './categoriaRoutes';
import productoRoutes from './productoRoutes';
import * as categoriaService from '../services/categoriaService';
import * as productoService from '../services/productoService';
import * as categoriaController from '../controllers/categoriaController';

const toCategoria = (db: any) => ({
  id: String(db.id),
  nombre: db.nombre,
  orden: db.orden,
});
const toProducto = (db: any) => ({
  id: String(db.id),
  nombre: db.nombre,
  descripcion: db.descripcion || undefined,
  precio: db.precio,
  precioUSD: db.precioUSD,
  categoriaId: String(db.categoriaId),
  subcategoria: db.subcategoria || undefined,
});

const router = Router();

router.post('/categorias/reordenar', categoriaController.reordenarCategorias);
// Rutas de categorías y productos
router.use('/categorias', categoriaRoutes);
router.use('/productos', productoRoutes);

// Endpoint para obtener todo
router.get('/todo', (req, res) => {
  const categorias = categoriaService.getAllCategorias().map(toCategoria);
  const productos = productoService.getAllProductos().map(toProducto);
  res.json({ categorias, productos });
});

export default router;
