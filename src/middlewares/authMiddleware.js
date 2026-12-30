import jwt from "jsonwebtoken"

//commprobamos que la petición viene con token válido
export const verificarToken = (req, res, next) => {
    try {
        //si no viene o no empieza por Bearer, error
        const cabecera = req.headers.authorization
        if (!cabecera || !cabecera.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No hay token' });
        }
        //nos parte el texto yse queda con la segunda parte
        const token = cabecera.split(" ")[1]
        //comprueba que está bien y devuelve lo guardado (id y rol)
        const datos = jwt.verify(token, process.env.JWT_SECRET)
        //guardamos la id y el rol para los siguientes middlewars
        req.usuario = datos
        next()

    } catch (error) {
        return res.status(401).json({error: `El token está caducado o no es válido`})
    }
}

//comprobamos que el usuario tiene el rol permitido
export const verificarRol = (...roles) =>  {
    return (req, res, next) => {
        if (!req.usuario || !roles.includes(req.usuario.rol)) {
            return res.status(403).json({error: `No tienes permiso para esta acción`})
        }
        next()
    }
}