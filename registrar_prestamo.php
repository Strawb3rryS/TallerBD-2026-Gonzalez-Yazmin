<?php
declare(strict_types=1);

require_once __DIR__ . '/conexion.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    $input = $_POST;
}

$idEquipo = isset($input['id_equipo']) ? (int) $input['id_equipo'] : 0;
$idSolicitante = isset($input['id_solicitante']) ? (int) $input['id_solicitante'] : 0;
$usuarioEntrega = trim((string) ($input['usuario_entrega'] ?? ''));
$fechaPrestamoRaw = trim((string) ($input['fecha_prestamo'] ?? ''));
$fechaPrevistaRaw = trim((string) ($input['fecha_prevista_devolucion'] ?? ''));
$observaciones = trim((string) ($input['observaciones_entrega'] ?? ''));

if ($idEquipo <= 0 || $idSolicitante <= 0 || $usuarioEntrega === '' || $fechaPrestamoRaw === '' || $fechaPrevistaRaw === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Faltan campos obligatorios para el préstamo.']);
    exit;
}

$fechaPrestamo = str_replace('T', ' ', $fechaPrestamoRaw);
if (strlen($fechaPrestamo) === 16) {
    $fechaPrestamo .= ':00';
}

$fechaPrevista = str_replace('T', ' ', $fechaPrevistaRaw);
if (strlen($fechaPrevista) === 16) {
    $fechaPrevista .= ':00';
}

if (strtotime($fechaPrevista) < strtotime($fechaPrestamo)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'La fecha prevista no puede ser anterior a la fecha del préstamo.']);
    exit;
}

try {
    $pdo->beginTransaction();

    $stmtCheck = $pdo->prepare("SELECT estado FROM equipo WHERE id_equipo = :id_equipo FOR UPDATE");
    $stmtCheck->execute([':id_equipo' => $idEquipo]);
    $equipo = $stmtCheck->fetch();

    if (!$equipo) {
        $pdo->rollBack();
        http_response_code(404);
        echo json_encode(['ok' => false, 'error' => 'El equipo no existe.']);
        exit;
    }

    if ($equipo['estado'] !== 'Disponible') {
        $pdo->rollBack();
        http_response_code(409);
        echo json_encode(['ok' => false, 'error' => 'El equipo no está disponible (estado actual: ' . $equipo['estado'] . ').']);
        exit;
    }

    $stmtInsert = $pdo->prepare("
        INSERT INTO prestamo (
            id_equipo,
            id_solicitante,
            usuario_entrega,
            fecha_prestamo,
            fecha_prevista_devolucion,
            observaciones_entrega
        ) VALUES (
            :id_equipo,
            :id_solicitante,
            :usuario_entrega,
            :fecha_prestamo,
            :fecha_prevista,
            :observaciones
        )
    ");

    $stmtInsert->execute([
        ':id_equipo'        => $idEquipo,
        ':id_solicitante'   => $idSolicitante,
        ':usuario_entrega'  => $usuarioEntrega,
        ':fecha_prestamo'   => $fechaPrestamo,
        ':fecha_prevista'   => $fechaPrevista,
        ':observaciones'    => $observaciones,
    ]);

    $stmtUpdate = $pdo->prepare("UPDATE equipo SET estado = 'Prestado' WHERE id_equipo = :id_equipo");
    $stmtUpdate->execute([':id_equipo' => $idEquipo]);

    $pdo->commit();

    echo json_encode([
        'ok' => true,
        'id_prestamo' => (int) $pdo->lastInsertId(),
        'mensaje' => 'Préstamo guardado correctamente en MariaDB.'
    ]);
} catch (PDOException $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'error' => $e->getMessage()
    ]);
}