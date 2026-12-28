import "dotenv/config"
import express from "express"
import pool from "./config/pgConnect.js"

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

// esta es la rita de prueba
app.get('/api/prueba', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT NOW() AS ahora');
    res.json({
      mensaje: 'Servidor y base de datos correcto',
      ahora: resultado.rows[0].ahora,
    });
  } catch (error) {
    res.status(500).json({ error: 'No se conecta la base de datos' });
  }
});

app.listen(PORT, () => {
    console.log(`Servidor a la escucha en ${PORT} `);
})
