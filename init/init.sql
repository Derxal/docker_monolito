-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS person2;
USE person2;

-- Crear la tabla users
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    last_name VARCHAR(255),
    password VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(255)
);

-- Datos de ejemplo (opcional)
INSERT INTO users (name, last_name, password, email, phone) VALUES
    ('Juan', 'Perez', 'password123', 'juan.perez@email.com', '123456789'),
    ('Maria', 'Garcia', 'password456', 'maria.garcia@email.com', '987654321'),
    ('Carlos', 'Lopez', 'password789', 'carlos.lopez@email.com', '555555555');
