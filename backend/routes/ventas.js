
const express = require('express');
const router = express.Router();
const conexion = require('../config/db');

// MOSTRAR TODAS LAS VENTAS
router.get('/', (req, res) => {
    const sql = `
        SELECT ventas.*, productos.nombre AS nombre_producto,
        productos.precio
        FROM ventas
        INNER JOIN productos
        ON ventas.id_producto = productos.id_producto
        ORDER BY ventas.id_venta DESC
    `;

    conexion.query(sql, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar ventas',
                error: error.message
            });
        }

        res.json(resultados);
    });
});

// BUSCAR VENTA POR ID
router.get('/:id', (req, res) => {
    const { id } = req.params;

    const sql = `
        SELECT ventas.*, productos.nombre AS nombre_producto,
        productos.precio
        FROM ventas
        INNER JOIN productos
        ON ventas.id_producto = productos.id_producto
        WHERE ventas.id_venta = ?
    `;

    conexion.query(sql, [id], (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al buscar venta',
                error: error.message
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: 'Venta no encontrada'
            });
        }

        res.json(resultados[0]);
    });
});

// REGISTRAR VENTA
router.post('/', (req, res) => {
    const {
        id_producto,
        cantidad,
        cliente,
        fecha_venta
    } = req.body;

    if (
        id_producto === undefined ||
        !Number.isInteger(Number(id_producto)) ||
        Number(id_producto) <= 0 ||
        cantidad === undefined ||
        !Number.isInteger(Number(cantidad)) ||
        Number(cantidad) <= 0 ||
        !cliente ||
        !fecha_venta
    ) {
        return res.status(400).json({
            mensaje: 'Verifica los datos de la venta'
        });
    }

    const sql = `
        INSERT INTO ventas
        (id_producto, cantidad, cliente, fecha_venta)
        VALUES (?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [id_producto, cantidad, cliente, fecha_venta],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al registrar venta',
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: 'Venta registrada correctamente',
                id_venta: resultado.insertId
            });
        }
    );
});

// ACTUALIZAR VENTA
router.put('/:id', (req, res) => {
    const { id } = req.params;

    const {
        id_producto,
        cantidad,
        cliente,
        fecha_venta
    } = req.body;

    if (
        id_producto === undefined ||
        !Number.isInteger(Number(id_producto)) ||
        Number(id_producto) <= 0 ||
        cantidad === undefined ||
        !Number.isInteger(Number(cantidad)) ||
        Number(cantidad) <= 0 ||
        !cliente ||
        !fecha_venta
    ) {
        return res.status(400).json({
            mensaje: 'Verifica los datos de la venta'
        });
    }

    const sql = `
        UPDATE ventas
        SET id_producto = ?,
            cantidad = ?,
            cliente = ?,
            fecha_venta = ?
        WHERE id_venta = ?
    `;

    conexion.query(
        sql,
        [id_producto, cantidad, cliente, fecha_venta, id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al actualizar venta',
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: 'Venta no encontrada'
                });
            }

            res.json({
                mensaje: 'Venta actualizada correctamente'
            });
        }
    );
});

// ELIMINAR VENTA
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    conexion.query(
        'DELETE FROM ventas WHERE id_venta = ?',
        [id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al eliminar venta',
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: 'Venta no encontrada'
                });
            }

            res.json({
                mensaje: 'Venta eliminada correctamente'
            });
        }
    );
});

module.exports = router;
