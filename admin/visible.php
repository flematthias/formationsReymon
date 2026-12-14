<?php
require_once __DIR__ . '/lib.php';
require_login();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  csrf_check();
  $slug = (string) ($_POST['slug'] ?? '');
  $formations = load_formations();
  $titre = $slug;
  $state = '';
  foreach ($formations as $i => $f) {
    if (($f['slug'] ?? '') === $slug) {
      $titre = $f['titre'] ?? $slug;
      if (($f['visible'] ?? true) === false) {
        unset($formations[$i]['visible']);   // redevient visible
        $state = 'shown';
      } else {
        $formations[$i]['visible'] = false;  // masquée du site
        $state = 'hidden';
      }
      break;
    }
  }
  save_all(load_themes(), $formations);
  header('Location: index.php?vis=' . urlencode($state) . '&slug=' . urlencode($titre));
  exit;
}
header('Location: index.php');
exit;
