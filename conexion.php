<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

$host = '192.168.247.136';
$puerto = '3306';
$bd = 'control_prestamos';
$usuario = 'root'; 
$pass = 'debian1234';   

$dsn = "mysql:host={$host};port={$puerto};dbname={$bd};charset=utf8mb4";

$opciones = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $usuario, $pass, $opciones);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'No se pudo conectar a MariaDB: ' . $e->getMessage()
    ]);
    exit;
}