CREATE DATABASE toolzone;

USE toolzone;

CREATE TABLE usuarios (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL,
    direccion VARCHAR(255),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorias (
    id_categoria INT PRIMARY KEY AUTO_INCREMENT,
    nombre_categoria VARCHAR(100) NOT NULL,
    descripcion TEXT
);

CREATE TABLE zonas (
    id_zona INT PRIMARY KEY AUTO_INCREMENT,
    nombre_zona VARCHAR(100) NOT NULL,
    ciudad VARCHAR(100) NOT NULL,
    estado VARCHAR(100) NOT NULL,
    rango_km INT NOT NULL
);

CREATE TABLE herramientas (
    id_herramienta INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT NOT NULL,
    tipo_publicacion ENUM('renta', 'venta', 'prestamo') NOT NULL,
    precio DECIMAL(10,2) DEFAULT 0,
    imagen VARCHAR(255),
    estado_herramienta ENUM('disponible', 'ocupada', 'vendida') DEFAULT 'disponible',
    id_usuario INT NOT NULL,
    id_categoria INT NOT NULL,
    fecha_publicacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_herramienta_usuario
    FOREIGN KEY (id_usuario)
    REFERENCES usuarios(id_usuario),

    CONSTRAINT fk_herramienta_categoria
    FOREIGN KEY (id_categoria)
    REFERENCES categorias(id_categoria)
);

CREATE TABLE solicitudes (
    id_solicitud INT PRIMARY KEY AUTO_INCREMENT,
    id_usuario_solicita INT NOT NULL,
    id_herramienta INT NOT NULL,
    tipo_solicitud ENUM('renta', 'compra', 'prestamo') NOT NULL,
    fecha_inicio DATE,
    fecha_fin DATE,
    estado_solicitud ENUM('pendiente', 'aceptada', 'rechazada') DEFAULT 'pendiente',
    mensaje TEXT,

    CONSTRAINT fk_solicitud_usuario
    FOREIGN KEY (id_usuario_solicita)
    REFERENCES usuarios(id_usuario),

    CONSTRAINT fk_solicitud_herramienta
    FOREIGN KEY (id_herramienta)
    REFERENCES herramientas(id_herramienta)
);

