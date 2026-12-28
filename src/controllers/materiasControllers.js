import { obtenerMaterias } from '../models/materiasModels.js';

/**
 * Lista todas las asignaturas.
 * @param {object} req - Petición de Express.
 * @param {object} res - Respuesta de Express.
 * @returns {Promise<void>}
 */
export const listarMaterias = async (req, res) => {
  try {
    const materias = await obtenerMaterias();
    res.json(materias);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener las materias' });
  }
};
