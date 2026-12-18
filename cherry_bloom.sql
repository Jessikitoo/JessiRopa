CREATE DATABASE IF NOT EXISTS cherry_bloom;

USE cherry_bloom;

CREATE TABLE IF NOT EXISTS productos (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    fecha_registro DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS ventas (
    id_venta INT AUTO_INCREMENT PRIMARY KEY,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    cliente VARCHAR(150) NOT NULL,
    fecha_venta DATE NOT NULL,
    FOREIGN KEY (id_producto)
        REFERENCES productos(id_producto)
);