
const mysql = require('mysql2');
require('dotenv').config();

const conexion = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

conexion.getConnection((error, connection) => {
    if (error) {
        console.log('Error de conexión:', error.message);
    } else {
        console.log('Conexión exitosa a cherry_bloom');
        connection.release();
    }
});

module.exports = conexion;
