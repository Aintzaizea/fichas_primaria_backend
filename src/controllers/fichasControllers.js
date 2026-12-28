import { obtenerFichas, obtenerFichaPorId } from '../models/fichasModels.js';

/**
 * Lista las fichas publicadas con filtros opcionales por materia y nivel.
 * @param {object} req - Petición de Express.
 * @param {object} res - Respuesta de Express.
 * @returns {Promise<void>}
 */
export const listarFichas = async (req, res) => {
  try {
    const materiaId = req.query.materia || null;
    const nivel = req.query.nivel || null;
    const fichas = await obtenerFichas(materiaId, nivel);
    res.json(fichas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las fichas' });
  }
};

/**
 * Devuelve una ficha publicada por su id.
 * @param {object} req - Petición de Express.
 * @param {object} res - Respuesta de Express.
 * @returns {Promise<void>}
 */
export const obtenerFicha = async (req, res) => {
  try {
    const ficha = await obtenerFichaPorId(req.params.id);
    if (!ficha) {
      return res.status(404).json({ error: 'Ficha no encontrada' });
    }
    res.json(ficha);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener la ficha' });
  }
};
