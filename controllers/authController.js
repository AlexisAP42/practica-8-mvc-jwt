const Usuario = require('../models/Usuario')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Registrar un nuevo usuario
const registro = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Validar que no falten campos
        if (!nombre || !email || !password) {
            return res.status(400).json({ mensaje: 'Los campos nombre, email y password son obligatorios' })
        }

        // Verificar si el email ya está registrado
        const usuarioExistente = await Usuario.findOne({ email })
        if (usuarioExistente) {
            return res.status(409).json({ mensaje: 'El email ya está registrado' })
        }

        // Encriptar la contraseña
        const salt = await bcrypt.genSalt(10)
        const passwordEncriptada = await bcrypt.hash(password, salt)

        // Crear el usuario
        const nuevoUsuario = await Usuario.create({
            nombre,
            email,
            password: passwordEncriptada
        })

        // Responder sin la contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email
            }
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor al registrar usuario', error: error.message })
    }
}

// Iniciar sesión y generar token
const login = async (req, res) => {
    try {
        const { email, password } = req.body

        // Validar que no falten campos
        if (!email || !password) {
            return res.status(400).json({ mensaje: 'Los campos email y password son obligatorios' })
        }

        // Buscar el usuario por email
        const usuario = await Usuario.findOne({ email })
        if (!usuario) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // Comparar la contraseña enviada con la encriptada en la base de datos
        const passwordCorrecta = await bcrypt.compare(password, usuario.password)
        if (!passwordCorrecta) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // Generar el token JWT
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        // Responder con el token y los datos del usuario
        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor al iniciar sesión', error: error.message })
    }
}

module.exports = {
    registro,
    login
}