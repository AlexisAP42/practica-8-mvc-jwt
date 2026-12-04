const jwt = require('jsonwebtoken')

const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    // Verificar si el encabezado existe y tiene el formato correcto
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Acceso denegado. Token no proporcionado o formato invalido.' })
    }

    // Extraer el token quitando la palabra 'Bearer '
    const token = encabezado.split(' ')[1]

    try {
        // Verificar que el token sea válido y no haya expirado
        const datosDecodificados = jwt.verify(token, process.env.JWT_SECRET)
        req.usuario = datosDecodificados
        next() // Continuar con la siguiente función
    } catch (error) {
        return res.status(401).json({ mensaje: 'Token invalido o expirado' })
    }
}

module.exports = verificarToken