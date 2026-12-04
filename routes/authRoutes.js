const express = require('express')
const router = express.Router()
const { registro, login } = require('../controllers/authController')

// Ruta pública para registrar un usuario
router.post('/registro', registro)

// Ruta pública para iniciar sesión
router.post('/login', login)

module.exports = router