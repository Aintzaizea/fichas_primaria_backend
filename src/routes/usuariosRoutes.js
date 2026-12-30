import { Router } from "express"
import { loginUsuario } from "../controllers/usuariosControllers.js"
import { verificarToken, verificarRol } from "../middlewares/authMiddleware.js"
const router = Router()

//iniciar sesión
router.post("/login", loginUsuario)

//ruta prueba para solo el admin
router.get('/admin', verificarToken, verificarRol('admin'), (req, res) => {
    res.json({ mensaje: "¡Hola admin!", usuario: req.usuario });
});
export default router;