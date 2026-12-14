<?php
require_once __DIR__ . '/lib.php';
require_login();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  csrf_check();
  $slug = (string) ($_POST['slug'] ?? '');
  $formations = load_formations();
  $kept = [];
  $titre = $slug;
  foreach ($formations as $f) {
    if (($f['slug'] ?? '') === $slug) { $titre = $f['titre'] ?? $slug; continue; }
    $kept[] = $f;
  }
  save_all(load_themes(), $kept);
  header('Location: index.php?deleted=' . urlencode($titre));
  exit;
}
header('Location: index.php');
exit;
