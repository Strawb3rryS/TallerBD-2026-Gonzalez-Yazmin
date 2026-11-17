-- ============================================
-- Parte 1 — Creación de la base de datos y tablas
-- ============================================

DROP DATABASE IF EXISTS control_prestamos;

CREATE DATABASE control_prestamos
CHARACTER SET utf8mb4
COLLATE utf8mb4_spanish_ci;

USE control_prestamos;


-- ============================================================
-- TABLA: categoria
-- ============================================================

CREATE TABLE categoria (
    id_categoria INT AUTO_INCREMENT,
    nombre VARCHAR(60) NOT NULL,

    CONSTRAINT pk_categoria
        PRIMARY KEY (id_categoria),

    CONSTRAINT uq_categoria_nombre
        UNIQUE (nombre)
) ENGINE=InnoDB;


-- ============================================================
-- TABLA: departamento
-- ============================================================

CREATE TABLE departamento (
    id_departamento INT AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,

    CONSTRAINT pk_departamento
        PRIMARY KEY (id_departamento),

    CONSTRAINT uq_departamento_nombre
        UNIQUE (nombre)
) ENGINE=InnoDB;


-- ============================================================
-- TABLA: solicitante
-- ============================================================

CREATE TABLE solicitante (
    id_solicitante INT AUTO_INCREMENT,
    numero_empleado VARCHAR(30) NOT NULL,
    nombre VARCHAR(120) NOT NULL,
    correo VARCHAR(150),
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    id_departamento INT NOT NULL,

    CONSTRAINT pk_solicitante
        PRIMARY KEY (id_solicitante),

    CONSTRAINT uq_solicitante_num_empleado
        UNIQUE (numero_empleado),

    CONSTRAINT uq_solicitante_correo
        UNIQUE (correo),

    CONSTRAINT fk_solicitante_departamento
        FOREIGN KEY (id_departamento)
        REFERENCES departamento(id_departamento)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;


-- ============================================================
-- TABLA: usuario_sistema
-- ============================================================

CREATE TABLE usuario_sistema (
    id_usuario INT AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    nombre VARCHAR(120) NOT NULL,
    rol VARCHAR(20) NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT TRUE,

    CONSTRAINT pk_usuario_sistema
        PRIMARY KEY (id_usuario),

    CONSTRAINT uq_usuario_username
        UNIQUE (username),

    CONSTRAINT chk_usuario_rol
        CHECK (
            rol IN
            ('Administrador', 'Consulta')
        )
) ENGINE=InnoDB;


-- ============================================================
-- TABLA: equipo
-- ============================================================

CREATE TABLE equipo (
    id_equipo INT AUTO_INCREMENT,
    numero_inventario VARCHAR(40) NOT NULL,
    descripcion VARCHAR(200) NOT NULL,
    marca_modelo VARCHAR(100) NOT NULL,
    condicion VARCHAR(25) NOT NULL DEFAULT 'Disponible',
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    id_categoria INT NOT NULL,

    CONSTRAINT pk_equipo
        PRIMARY KEY (id_equipo),

    CONSTRAINT uq_equipo_inventario
        UNIQUE (numero_inventario),

    CONSTRAINT chk_equipo_condicion
        CHECK (
            condicion IN
            ('Disponible', 'Prestado', 'Mantenimiento', 'Baja')
        ),

    CONSTRAINT fk_equipo_categoria
        FOREIGN KEY (id_categoria)
        REFERENCES categoria(id_categoria)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;


-- ============================================================
-- TABLA: prestamo
-- ============================================================

CREATE TABLE prestamo (
    id_prestamo INT AUTO_INCREMENT,
    fecha_prestamo DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_prevista_devolucion DATETIME NOT NULL,
    fecha_devolucion_real DATETIME NULL,
    observaciones_entrega VARCHAR(255),
    observaciones_devolucion VARCHAR(255),
    devuelto_en_buen_estado BOOLEAN NULL,
    id_equipo INT NOT NULL,
    id_solicitante INT NOT NULL,
    id_usuario_entrega INT NOT NULL,
    id_usuario_recibe INT NULL,

    CONSTRAINT pk_prestamo
        PRIMARY KEY (id_prestamo),

    CONSTRAINT chk_prestamo_fechas
        CHECK (fecha_prevista_devolucion >= fecha_prestamo),

    CONSTRAINT fk_prestamo_equipo
        FOREIGN KEY (id_equipo)
        REFERENCES equipo(id_equipo)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_prestamo_solicitante
        FOREIGN KEY (id_solicitante)
        REFERENCES solicitante(id_solicitante)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_prestamo_usuario_entrega
        FOREIGN KEY (id_usuario_entrega)
        REFERENCES usuario_sistema(id_usuario)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_prestamo_usuario_recibe
        FOREIGN KEY (id_usuario_recibe)
        REFERENCES usuario_sistema(id_usuario)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;