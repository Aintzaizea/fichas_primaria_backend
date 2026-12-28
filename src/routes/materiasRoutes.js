import { Router } from 'express';
import { listarMaterias } from '../controllers/materiasControllers.js';

const router = Router();

/**
 * GET /api/materias
 * Devuelve todas las asignaturas.
 */
router.get('/', listarMaterias);

export default router;
