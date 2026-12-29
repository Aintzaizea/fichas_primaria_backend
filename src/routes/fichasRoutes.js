import { Router } from 'express';
import { listarFichas, obtenerFicha } from '../controllers/fichasControllers.js';

const router = Router();

// Devuelve las fichas publicadas GET /api/fichas
router.get('/', listarFichas);

// Devuelve una ficha publicada por su id GET /api/fichas/:id
router.get('/:id', obtenerFicha);





export default router;
