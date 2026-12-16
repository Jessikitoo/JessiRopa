
const express = require('express');
const router = express.Router();
const conexion = require('../config/db');

// MOSTRAR PRODUCTOS
router.get('/', (req, res) => {
    conexion.query(
        'SELECT * FROM productos ORDER BY id_producto DESC',
        (error, resultados) => {
            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al consultar productos',
                    error: error.message
                });
            }

            res.json(resultados);
        }
    );
});

// BUSCAR PRODUCTO POR ID
router.get('/:id', (req, res) => {
    const { id } = req.params;

    conexion.query(
        'SELECT * FROM productos WHERE id_producto = ?',
        [id],
        (error, resultados) => {
            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al buscar producto',
                    error: error.message
                });
            }

            if (resultados.length === 0) {
                return res.status(404).json({
                    mensaje: 'Producto no encontrado'
                });
            }

            res.json(resultados[0]);
        }
    );
});

// REGISTRAR PRODUCTO
router.post('/', (req, res) => {
    const {
        nombre,
        categoria,
        precio,
        fecha_registro
    } = req.body;

    if (!nombre || !categoria || precio === undefined || !fecha_registro) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    const sql = `
        INSERT INTO productos
        (nombre, categoria, precio, fecha_registro)
        VALUES (?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre, categoria, precio, fecha_registro],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al registrar producto',
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: 'Producto registrado correctamente',
                id_producto: resultado.insertId
            });
        }
    );
});

// ACTUALIZAR PRODUCTO
router.put('/:id', (req, res) => {
    const { id } = req.params;

    const {
        nombre,
        categoria,
        precio,
        fecha_registro
    } = req.body;

    if (!nombre || !categoria || precio === undefined || !fecha_registro) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    const sql = `
        UPDATE productos
        SET nombre = ?,
            categoria = ?,
            precio = ?,
            fecha_registro = ?
        WHERE id_producto = ?
    `;

    conexion.query(
        sql,
        [nombre, categoria, precio, fecha_registro, id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al actualizar producto',
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: 'Producto no encontrado'
                });
            }

            res.json({
                mensaje: 'Producto actualizado correctamente'
            });
        }
    );
});

// ELIMINAR PRODUCTO
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    conexion.query(
        'DELETE FROM productos WHERE id_producto = ?',
        [id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al eliminar producto',
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: 'Producto no encontrado'
                });
            }

            res.json({
                mensaje: 'Producto eliminado correctamente'
            });
        }
    );
});

module.exports = router;

