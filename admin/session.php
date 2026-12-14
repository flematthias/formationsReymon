<?php
// Endpoint JSON consommé par assets/app.js : indique si le visiteur est connecté
// au back office (session PHP). Utilisé pour ignorer le mode « site en construction ».
require_once __DIR__ . '/lib.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
echo json_encode(['logged' => is_logged()]);
