import { Router } from 'express';
import { listarFichas, obtenerFicha } from '../controllers/fichasControllers.js';

const router = Router();

/**
 * GET /api/fichas
 * Devuelve las fichas publicadas. Filtros opcionales: ?materia=1&nivel=1
 */
router.get('/', listarFichas);

/**
 * GET /api/fichas/:id
 * Devuelve una ficha publicada por su id.
 */
router.get('/:id', obtenerFicha);

export default router;
