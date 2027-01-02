import pool from "../config/pgConnect.js"

//buscamos usuario por email, porque este dato es único
export const obtenerUsuarioPorEmail = async (email) => {
 const resultado = await pool.query(
 `SELECT id, nombre, email, password, rol, activo
     FROM usuarios
     WHERE email = $1`,
    [email]
  );
  return resultado.rows[0];
};

//SELECT nos devuelve los datos del usuario 
//WHERE filtra por email usando el parametro email
//resultado rows [0] devuelve la 1ª fila y si no existe, undefined

export const crearUsuario = async (nombre, email, password) => {
  const resultado = await pool.query(
    `INSERT INTO usuarios (nombre, email, password, rol)
     VALUES ($1, $2, $3, 'padre')
     RETURNING id, nombre, email, rol`,
    [nombre, email, password]
  );
  return resultado.rows[0];
}
