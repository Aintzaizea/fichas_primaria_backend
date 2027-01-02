import { Router } from "express"
import { loginUsuario, registrarUsuario, crearUsuarioAdmin } from "../controllers/usuariosControllers.js"
import { verificarToken, verificarRol } from "../middlewares/authMiddleware.js"
const router = Router()

//iniciar sesión
router.post("/login", loginUsuario)

//ruta prueba para solo el admin
router.get('/admin', verificarToken, verificarRol('admin'), (req, res) => {
    res.json({ mensaje: "¡Hola admin!", usuario: req.usuario });
})

//registra un usuario padre/madre
router.post("/registro", registrarUsuario)

/**
 * POST /api/usuarios
 * Da de alta a un profesor o a un editor. Solo puede usarla el admin.
 */
router.post("/", verificarToken, verificarRol("admin"), crearUsuarioAdmin)

export default router;