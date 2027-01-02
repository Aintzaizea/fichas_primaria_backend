import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { obtenerUsuarioPorEmail, crearUsuario } from "../models/usuariosModels.js"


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
        res.status(500).json({ error: `Error al iniciar sesión` })

    }
}

export const registrarUsuario = async (req, res) => {
    try {
        //cogemos los datos del body
        const { nombre, email, password } = req.body

        //si falta uno, error
        if (!nombre || !email || !password) {
            return res.status(400).json({ error: "Falta alguno de los datos" })
        }

        //comprobamos si el mail está registrado
        if (await obtenerUsuarioPorEmail(email)) {
            return res.status(409).json({ error: "Este email ya está registrado" })
        }

        //ciframos la contraseña
        const passwordCifrada = await bcrypt.hash(password, 10)

        //creamos el usuario(el rol va ya prefijado en el modelo)
        const usuario = await crearUsuario(nombre, email, passwordCifrada)
        res.status(201).json({ usuario })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Error al registrar este usuario" })
    }
}

// da de alta a un profesor o a un editor (soloadmin)
export const crearUsuarioAdmin = async (req, res) => {
    try {
        const { nombre, email, password, rol } = req.body
        if (!nombre || !email || !password || !rol) {
            return res.status(400).json({ error: "Falta alguno de los datos" })
        }

        // solo se pueden crear profesores o editores
        if (!["profesor", "editor"].includes(rol)) {
            return res.status(400).json({ error: "El rol solo puede ser profesor o editor" })
        }

        // comprobamos si el email ya está registrado
        if (await obtenerUsuarioPorEmail(email)) {
            return res.status(409).json({ error: "Este email ya está registrado" })
        }

        // ciframos la contraseña
        const passwordCifrada = await bcrypt.hash(password, 10)

        // creamos el usuario con el rol indicado (el últmo dato es el rol)
        const usuario = await crearUsuario(nombre, email, passwordCifrada, rol)
        res.status(201).json({ usuario })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Error al crear el usuario" })
    }
}
