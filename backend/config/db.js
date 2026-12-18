
const mysql = require('mysql2');
require('dotenv').config();

const conexion = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {}
});

conexion.getConnection((error, connection) => {
    if (error) {
        console.log('Error de conexión:', error.message);
    } else {
        console.log('Conexión exitosa a Enzonic');
        connection.release();
    }
});

module.exports = conexion;
