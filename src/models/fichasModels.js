// Consultas SQL de la tabla fichas
import pool from '../config/pgConnect.js';

// Fichas publicadas; si materiaId o nivel son null, no se filtra por ese campo
export const obtenerFichas = async (materiaId, nivel) => {
  const resultado = await pool.query(
    `SELECT id, titulo, descripcion, materia_id, nivel
     FROM fichas
     WHERE estado = 'publicada'
       AND ($1::int IS NULL OR materia_id = $1)
       AND ($2::int IS NULL OR nivel = $2)
     ORDER BY id`,
    [materiaId, nivel]
  );
  return resultado.rows;
};

// Una ficha publicada por su id
export const obtenerFichaPorId = async (id) => {
  const resultado = await pool.query(
    `SELECT id, titulo, descripcion, materia_id, nivel, contenido
     FROM fichas
     WHERE id = $1 AND estado = 'publicada'`,
    [id]
  );
  return resultado.rows[0];
};
