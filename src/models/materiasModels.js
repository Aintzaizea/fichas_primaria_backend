// Consultas SQL de la tabla materias
import pool from '../config/pgConnect.js';

// Devuelve todas las asignaturas
export const obtenerMaterias = async () => {
  const resultado = await pool.query('SELECT id, nombre, color FROM materias ORDER BY id');
  return resultado.rows;
};
