
const express = require('express');
const cors = require('cors');
require('dotenv').config();

// CONEXION A MYSQL
const conexion = require('./config/db');

// IMPORTAR RUTAS
const productosRoutes = require('./routes/productos');
const ventasRoutes = require('./routes/ventas');

const app = express();

// CONFIGURAR CORS PARA NETLIFY
app.use(cors({
    origin: 'https://cherry-jesikito.netlify.app'
}));

app.use(express.json());

// PAGINA PRINCIPAL
app.get('/', (req, res) => {
    res.send('Backend de JESSIROPA funcionando correctamente');
});

// COMPROBAR BACKEND
app.get('/api/salud', (req, res) => {
    res.json({
        mensaje: 'Backend funcionando correctamente'
    });
});

// COMPROBAR MYSQL
app.get('/api/mysql', (req, res) => {
    conexion.query('SELECT 1', (error) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al conectar con MySQL',
                error: error.message
            });
        }

        res.json({
            mensaje: 'Conexion exitosa con cherry_bloom'
        });
    });
});

// RUTAS DE PRODUCTOS
app.use('/api/productos', productosRoutes);

// RUTAS DE VENTAS
app.use('/api/ventas', ventasRoutes);

// INICIAR SERVIDOR
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor activo en puerto ${PORT}`);
});
