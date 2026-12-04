const express = require('express')
const router = express.Router()
const {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productController')
const verificarToken = require('../middlewares/auth')

// Rutas públicas (cualquiera puede ver los productos)
router.get('/', obtenerProductos)
router.get('/:id', obtenerProducto)

// Rutas protegidas (requieren un token válido)
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router