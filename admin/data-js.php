<?php
// Sert assets/data.js au site public SANS mise en cache navigateur : le fichier est
// régénéré à chaque sauvegarde dans le back office, il doit donc être revalidé à
// chaque chargement de page (une nouvelle expérience apparaît sans vider le cache).
// Revalidation propre : ETag basé sur filemtime+taille, réponse 304 si inchangé.
require_once __DIR__ . '/config.php';

$file = DATAJS_FILE;
$mtime = @filemtime($file) ?: time();
$size = @filesize($file) ?: 0;
$etag = '"' . $mtime . '-' . $size . '"';

header('Content-Type: application/javascript; charset=utf-8');
header('Cache-Control: no-cache, must-revalidate');
header('ETag: ' . $etag);
header('Last-Modified: ' . gmdate('D, d M Y H:i:s', $mtime) . ' GMT');

if (isset($_SERVER['HTTP_IF_NONE_MATCH']) && trim($_SERVER['HTTP_IF_NONE_MATCH']) === $etag) {
    http_response_code(304);
    exit;
}

readfile($file);
