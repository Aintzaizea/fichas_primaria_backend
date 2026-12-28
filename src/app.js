import 'dotenv/config';
import express from 'express';
import materiasRoutes from './routes/materiasRoutes.js';
import fichasRoutes from './routes/fichasRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Permite leer JSON en las peticiones
app.use(express.json());

// Rutas públicas de la API
app.use('/api/materias', materiasRoutes);
app.use('/api/fichas', fichasRoutes);

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
