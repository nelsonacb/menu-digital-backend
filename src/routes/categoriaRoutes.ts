import { Router } from 'express';
import * as categoriaController from '../controllers/categoriaController';

const router = Router();

router.get('/', categoriaController.getAllCategorias);
router.get('/:id', categoriaController.getCategoria);
router.post('/', categoriaController.createCategoria);
router.put('/:id', categoriaController.updateCategoria);
router.delete('/:id', categoriaController.deleteCategoria);
router.put('/reordenar', categoriaController.reordenarCategorias);

export default router;
