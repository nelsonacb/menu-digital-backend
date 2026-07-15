import { Router } from 'express';
import * as categoriaController from '../controllers/categoriaController';

const router = Router();

router.get('/', categoriaController.getAllCategorias);
router.post('/', categoriaController.createCategoria);

router.get('/:id', categoriaController.getCategoria);
router.put('/:id', categoriaController.updateCategoria);
router.delete('/:id', categoriaController.deleteCategoria);

export default router;
