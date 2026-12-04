require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')

const app = express()

// Middleware para parsear JSON en las peticiones
app.use(express.json())

// Conexión a la base de datos MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(error => console.error('Error al conectar a MongoDB:', error))

// Montar las rutas de la API
app.use('/auth', require('./routes/authRoutes'))
app.use('/productos', require('./routes/productRoutes'))

// Iniciar el servidor
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})