<?php
declare(strict_types=1);

require_once __DIR__ . '/conexion.php';

try {
    $categorias = $pdo->query("SELECT id_categoria AS id, nombre FROM categoria ORDER BY nombre")->fetchAll();
    $departamentos = $pdo->query("SELECT id_departamento AS id, nombre FROM departamento ORDER BY nombre")->fetchAll();

    $solicitantes = $pdo->query("
        SELECT
            s.id_solicitante AS id,
            s.num_empleado AS numEmpleado,
            s.nombre,
            COALESCE(s.correo, '—') AS correo,
            s.id_departamento AS idDepto,
            COALESCE(s.activo, 1) AS activo
        FROM solicitante s
        ORDER BY s.nombre
    ")->fetchAll();

    $usuarios = $pdo->query("
        SELECT
            id_usuario AS id,
            usuario AS username,
            nombre,
            rol,
            COALESCE(activo, 1) AS activo
        FROM usuario_sistema
        ORDER BY id_usuario
    ")->fetchAll();

    $equipos = $pdo->query("
        SELECT
            e.id_equipo AS id,
            e.num_inventario AS inventario,
            e.descripcion,
            e.marca_modelo AS marcaModelo,
            e.id_categoria AS idCategoria,
            e.estado,
            e.condicion,
            COALESCE(e.activo, 1) AS activo
        FROM equipo e
        ORDER BY e.num_inventario
    ")->fetchAll();

    $prestamos = $pdo->query("
        SELECT
            p.id_prestamo AS id,
            p.id_equipo AS idEquipo,
            p.id_solicitante AS idSolicitante,
            p.usuario_entrega AS usuarioEntrega,
            DATE_FORMAT(p.fecha_prestamo, '%Y-%m-%d %H:%i') AS fechaPrestamo,
            DATE_FORMAT(p.fecha_prevista_devolucion, '%Y-%m-%d %H:%i') AS fechaPrevista,
            COALESCE(p.observaciones_entrega, '') AS observaciones
        FROM prestamo p
        WHERE p.fecha_devolucion_real IS NULL
        ORDER BY p.fecha_prestamo DESC
    ")->fetchAll();

    echo json_encode([
        'ok' => true,
        'data' => [
            'categorias'    => $categorias,
            'departamentos' => $departamentos,
            'solicitantes'  => $solicitantes,
            'usuarios'      => $usuarios,
            'equipos'       => $equipos,
            'prestamos'     => $prestamos,
        ]
    ]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Error al consultar datos: ' . $e->getMessage()
    ]);
}