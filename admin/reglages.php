<?php
require_once __DIR__ . '/lib.php';
require_login();

$reglages = load_reglages();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  csrf_check();
  $action = (string) ($_POST['action'] ?? '');

  if ($action === 'maintenance') {
    $message = trim((string) ($_POST['maint_message'] ?? ''));
    if ($message === '') $message = 'Site en construction — nous revenons très vite. Merci de votre compréhension.';
    $reglages['maintenance'] = [
      'actif' => !empty($_POST['maint_actif']),
      'message' => $message,
    ];
    save_reglages($reglages);
    header('Location: reglages.php?msg=' . urlencode('Mode maintenance enregistré — le site est maintenant ' . ($reglages['maintenance']['actif'] ? 'HORS LIGNE (message affiché)' : 'EN LIGNE') . '.'));
    exit;
  }

  if ($action === 'hero') {
    $html = (string) ($_POST['hero_html'] ?? '');
    if (trim($html) === '') {
      header('Location: reglages.php?err=' . urlencode('Le code de la section d’accueil ne peut pas être vide.'));
      exit;
    }
    $reglages['hero_html'] = $html;
    save_reglages($reglages);
    header('Location: reglages.php?msg=' . urlencode('Section d’accueil enregistrée et publiée sur index.html.'));
    exit;
  }

  if ($action === 'reset_hero') {
    $reglages['hero_html'] = (string) file_get_contents(DEFAULT_HERO_FILE);
    save_reglages($reglages);
    header('Location: reglages.php?msg=' . urlencode('Modèle par défaut de la première section restauré.'));
    exit;
  }

  header('Location: reglages.php');
  exit;
}

$msg = (string) ($_GET['msg'] ?? '');
$err = (string) ($_GET['err'] ?? '');

admin_header('Réglages');
?>
<h1>Réglages</h1>
<p class="sub">Disponibilité du site et contenu de la première section de la page d’accueil (<code>index.html</code>). Les modifications sont publiées immédiatement via <code>assets/data.js</code>.</p>

<?php if ($msg): ?><p class="alert ok"><?= h($msg) ?></p><?php endif; ?>
<?php if ($err): ?><p class="alert err"><?= h($err) ?></p><?php endif; ?>

<div class="card">
  <h2>Site en construction</h2>
  <p class="sub">Quand le mode est actif, le contenu de toutes les pages du site est remplacé par le message ci-dessous (un bandeau est affiché en haut de page). Désactivez-le pour remettre le site en ligne.</p>
  <p style="margin-bottom:14px">
    État actuel :
    <?php if ($reglages['maintenance']['actif']): ?>
      <span class="badge" style="background:#fbe4e1;color:#8f2317;font-weight:700">HORS LIGNE — message affiché</span>
    <?php else: ?>
      <span class="badge" style="background:#e2f4e3;color:#1d6b2a;font-weight:700">EN LIGNE</span>
    <?php endif; ?>
  </p>
  <form method="post" action="reglages.php">
    <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>">
    <input type="hidden" name="action" value="maintenance">
    <label class="f checks" style="margin-bottom:14px">
      <input type="checkbox" name="maint_actif" value="1" <?= $reglages['maintenance']['actif'] ? 'checked' : '' ?>>
      Activer le mode « site en construction »
    </label>
    <label class="f">Message affiché sur le site
      <textarea name="maint_message" placeholder="Site en construction — nous revenons très vite."><?= h($reglages['maintenance']['message']) ?></textarea>
    </label>
    <button class="btn" type="submit">Enregistrer</button>
  </form>
</div>

<div class="card">
  <h2>Première section de index.html</h2>
  <p class="sub">Code HTML complet de la section d’accueil (titre, texte, boutons). Le code est injecté tel quel dans <code>index.html</code> : les attributs Alpine (<code>x-data</code>, <code>x-text</code>, <code>:href</code>…) restent actifs. L’expérience interactive de l’accueil n’est plus ici : elle vit dans les <strong>expériences de la formation phare</strong> (voir <a href="index.php">Formations</a>) et s’affiche dans le bloc <code>&lt;div data-hero-exp&gt;&lt;/div&gt;</code> de cette section.</p>
  <form method="post" action="reglages.php">
    <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>">
    <input type="hidden" name="action" value="hero">
    <textarea name="hero_html" id="hero-editor" spellcheck="false"><?= h($reglages['hero_html']) ?></textarea>
    <div class="toolbar" style="margin-top:14px;margin-bottom:0">
      <button class="btn" type="submit">Enregistrer et publier</button>
      <a class="btn ghost" href="../index.html" target="_blank" rel="noopener">Voir le résultat ↗</a>
    </div>
  </form>
  <form method="post" action="reglages.php" style="margin-top:10px" onsubmit="return confirm('Restaurer le modèle par défaut de la première section ? Votre code actuel sera remplacé.');">
    <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>">
    <input type="hidden" name="action" value="reset_hero">
    <button class="btn small ghost" type="submit">Restaurer le modèle par défaut de la section</button>
  </form>
</div>

<?php
admin_footer();
