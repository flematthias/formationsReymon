<?php
require_once __DIR__ . '/lib.php';
require_login();

$msg = '';
$err = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  csrf_check();
  $action = (string) ($_POST['action'] ?? '');
  $themes = load_themes();
  $formations = load_formations();

  if ($action === 'add') {
    $t = trim((string) ($_POST['theme'] ?? ''));
    if ($t === '') {
      $err = 'Le nom du thème ne peut pas être vide.';
    } elseif (in_array($t, $themes, true)) {
      $err = 'Ce thème existe déjà.';
    } else {
      $themes[] = $t;
      save_all($themes, $formations);
      $msg = "Thème « $t » ajouté.";
    }
  } elseif ($action === 'rename') {
    $old = (string) ($_POST['old'] ?? '');
    $new = trim((string) ($_POST['new'] ?? ''));
    $i = array_search($old, $themes, true);
    if ($i === false) {
      $err = 'Thème introuvable.';
    } elseif ($new === '') {
      $err = 'Le nouveau nom ne peut pas être vide.';
    } elseif ($new !== $old && in_array($new, $themes, true)) {
      $err = 'Ce nom est déjà pris.';
    } else {
      $themes[$i] = $new;
      foreach ($formations as &$f) {
        if (($f['theme'] ?? '') === $old) $f['theme'] = $new;
      }
      unset($f);
      save_all($themes, $formations);
      $msg = "Thème renommé en « $new » (formations mises à jour).";
    }
  } elseif ($action === 'del') {
    $old = (string) ($_POST['old'] ?? '');
    $i = array_search($old, $themes, true);
    if ($i === false) {
      $err = 'Thème introuvable.';
    } else {
      array_splice($themes, $i, 1);
      $fallback = $themes[0] ?? '';
      foreach ($formations as &$f) {
        if (($f['theme'] ?? '') === $old) $f['theme'] = $fallback;
      }
      unset($f);
      save_all($themes, $formations);
      $msg = "Thème « $old » supprimé" . ($fallback !== '' ? " — les formations concernées sont passées sur « $fallback »." : ' (aucun thème restant).');
    }
  }
  header('Location: themes.php?msg=' . urlencode($msg) . '&err=' . urlencode($err));
  exit;
}

$themes = load_themes();
$formations = load_formations();
$msg = $msg ?: (string) ($_GET['msg'] ?? '');
$err = $err ?: (string) ($_GET['err'] ?? '');

admin_header('Thèmes');
?>
<h1>Thèmes</h1>
<p class="sub">Les thèmes structurent le catalogue. Renommer un thème met à jour toutes les formations associées.</p>

<?php if ($msg): ?><p class="alert ok"><?= h($msg) ?></p><?php endif; ?>
<?php if ($err): ?><p class="alert err"><?= h($err) ?></p><?php endif; ?>

<div class="card">
  <form method="post" action="themes.php" class="toolbar" style="margin-bottom:0">
    <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>">
    <input type="hidden" name="action" value="add">
    <input type="text" name="theme" placeholder="Nouveau thème…" required class="input-add">
    <button class="btn" type="submit">Ajouter</button>
  </form>
</div>

<div class="card">
  <table class="list cards">
    <thead><tr><th>Thème</th><th>Formations</th><th style="text-align:right">Actions</th></tr></thead>
    <tbody>
    <?php foreach ($themes as $t):
      $n = count(array_filter($formations, fn($f) => ($f['theme'] ?? '') === $t));
    ?>
      <tr>
        <td data-label="Thème"><strong><?= h($t) ?></strong></td>
        <td data-label="Formations"><span class="badge"><?= $n ?></span></td>
        <td data-label="Actions" class="actions">
          <form method="post" action="themes.php" class="inline-form">
            <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>">
            <input type="hidden" name="action" value="rename">
            <input type="hidden" name="old" value="<?= h($t) ?>">
            <input type="text" name="new" value="<?= h($t) ?>" class="rename-input">
            <button class="btn small ghost" type="submit">Renommer</button>
          </form>
          <form method="post" action="themes.php" style="display:inline" onsubmit="return confirm('Supprimer le thème « <?= h($t) ?> » ? <?= $n ?> formation(s) seront rattachées au premier thème restant.');">
            <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>">
            <input type="hidden" name="action" value="del">
            <input type="hidden" name="old" value="<?= h($t) ?>">
            <button class="btn small danger" type="submit">Supprimer</button>
          </form>
        </td>
      </tr>
    <?php endforeach; ?>
    </tbody>
  </table>
</div>
<?php
admin_footer();
