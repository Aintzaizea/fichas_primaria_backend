import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { obtenerUsuarioPorEmail } from "../models/usuariosModels.js"


//iniiciamos sesión y devuelve un token de jwt
export const loginUsuario = async (req, res) => {
    try {

        //si falta algún dato, salta error
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ error: `Falta el email o la contraseña` })
        }
        //si falla el email salta error
        const usuario = await obtenerUsuarioPorEmail(email)
        if (!usuario) {
            return res.status(401).json({ error: `Email o contraseña incorrecta` })
        }
        //por si la cuenta está bloqueada
        if (!usuario.activo) {
            return res.status(403).json({ error: `Cuenta bloqueada. Ponte en contacto con el administrador` })
        }
        //si falla la contraseña, salta error
        const passwordCorrecta = await bcrypt.compare(password, usuario.password)
        if (!passwordCorrecta) {
            return res.status(401).json({ error: `Email o contraseña incorrecta` })
        }

        //aquí estamos creando el token para poder entrar
        const token = jwt.sign(
            {
                id: usuario.id, //los datos que aparecen en el token
                rol: usuario.rol
            },
            process.env.JWT_SECRET, { expiresIn: "1d" }
        )
        //respuesta al frontend para que lo guarde
        res.json({
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol,
            }
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({error: `Error al iniciar sesión`})
        
    }
}