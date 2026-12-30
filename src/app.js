import 'dotenv/config';
import express from 'express';
import materiasRoutes from './routes/materiasRoutes.js';
import fichasRoutes from './routes/fichasRoutes.js'
import usuariosRoutes from './routes/usuariosRoutes.js';
import corsConfig from './config/corsConfig.js';
import cors from "cors"

const app = express();
const PORT = process.env.PORT || 3000;

//importamos las CORS
app.use(cors(corsConfig));

// Permite leer JSON en las peticiones
app.use(express.json());

// Rutas  de la API
app.use('/api/materias', materiasRoutes)
app.use('/api/fichas', fichasRoutes)
app.use("/api/usuarios", usuariosRoutes)


app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
