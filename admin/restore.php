<?php
require_once __DIR__ . '/lib.php';
require_login();

// Restaure la dernière version archivée (JSON) d'une formation,
// puis retire ce backup : chaque clic remonte d'une version.
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  csrf_check();
  $slug = (string) ($_POST['slug'] ?? '');
  $bak = latest_backup($slug);
  if ($bak !== null) {
    $old = load_json($bak);
    $titre = (string) ($old['titre'] ?? $slug);
    $formations = load_formations();
    $found = false;
    foreach ($formations as $i => $f) {
      if (($f['slug'] ?? '') === $slug) { $formations[$i] = $old; $found = true; break; }
    }
    if (!$found) $formations[] = $old;
    // Une seule formation phare à la fois
    if (!empty($old['phare'])) {
      foreach ($formations as $i => $o) {
        if (($o['slug'] ?? '') !== ($old['slug'] ?? '') && !empty($o['phare'])) unset($formations[$i]['phare']);
      }
    }
    save_all(load_themes(), array_values($formations));
    @unlink($bak);
    header('Location: index.php?restored=' . urlencode($titre));
    exit;
  }
  header('Location: index.php?err=' . urlencode('Aucune version précédente archivée pour « ' . $slug . ' ».'));
  exit;
}
header('Location: index.php');
exit;
