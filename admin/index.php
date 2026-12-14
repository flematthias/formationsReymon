<?php
require_once __DIR__ . '/lib.php';
require_login();

$themes = load_themes();
$formations = load_formations();

admin_header('Formations');
?>
<h1>Formations</h1>
<p class="sub"><?= count($formations) ?> formation(s) — <?= count($themes) ?> thème(s). Les données sont stockées en JSON et publiées via <code>assets/data.js</code>.</p>

<?php if (isset($_GET['saved'])): ?>
  <p class="alert ok">Formation « <?= h($_GET['saved']) ?> » enregistrée et publiée.</p>
<?php endif; ?>
<?php if (isset($_GET['deleted'])): ?>
  <p class="alert ok">Formation « <?= h($_GET['deleted']) ?> » supprimée.</p>
<?php endif; ?>
<?php if (isset($_GET['restored'])): ?>
  <p class="alert ok">Formation « <?= h($_GET['restored']) ?> » : version précédente restaurée et publiée.</p>
<?php endif; ?>
<?php if (isset($_GET['vis'], $_GET['slug'])): ?>
  <p class="alert ok">Formation « <?= h($_GET['slug']) ?> » <?= $_GET['vis'] === 'hidden' ? 'masquée du site' : 'réaffichée sur le site' ?>.</p>
<?php endif; ?>
<?php if (isset($_GET['err'])): ?>
  <p class="alert err"><?= h($_GET['err']) ?></p>
<?php endif; ?>

<div class="toolbar">
  <a class="btn" href="formation.php?new=1">+ Nouvelle formation</a>
  <a class="btn ghost" href="themes.php">Gérer les thèmes</a>
  <a class="btn ghost" href="reglages.php">Réglages du site</a>
  <input type="search" id="q" class="input-add" placeholder="Rechercher (titre, slug, thème)…" aria-label="Rechercher une formation">
</div>

<div class="cards-grid" id="cards">
  <?php foreach ($formations as $f):
    $mods = $f['modules'] ?? [];
    $objs = $f['objectifs'] ?? [];
    $exps = $f['experiences'] ?? [];
    $slug = (string) ($f['slug'] ?? '');
    $visible = ($f['visible'] ?? true) !== false;
    $search = mb_strtolower(($f['titre'] ?? '') . ' ' . $slug . ' ' . ($f['theme'] ?? ''), 'UTF-8');
  ?>
    <div class="fcard" data-search="<?= h($search) ?>">
      <div class="fcard-head">
      <a class="fcard-title" href="../formation.html?slug=<?= h($slug) ?>" target="_blank" rel="noopener" title="Voir la fiche publique">
          <strong><?= h($f['titre'] ?? '') ?></strong>
        </a>     
        <?php if (!empty($f['phare'])): ?><span class="badge phare">Phare</span><?php endif; ?>
        <?php if (!$visible): ?><span class="badge" style="background:#fbe4e1;color:#8f2317">Masquée</span><?php endif; ?>
        <div class="fcard-slug"><?= h($slug) ?></div>
      </div>
      <div class="fcard-meta">
        <span><?= h($f['theme'] ?? '') ?></span>
        <?php if (count($mods)): ?><span class="badge mod"><?= count($mods) ?> module(s)</span><?php endif; ?>
        <span class="badge"><?= count($objs) ?> objectif(s)</span>
        <?php if (count($exps)): ?><span class="badge"><?= count($exps) ?> expérience(s)</span><?php endif; ?>
      </div>
      <div class="fcard-actions">
        <a class="ibtn" href="formation.php?slug=<?= h($slug) ?>" title="Éditer" aria-label="Éditer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
        </a>
        <form method="post" action="visible.php">
          <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>">
          <input type="hidden" name="slug" value="<?= h($slug) ?>">
          <?php if ($visible): ?>
            <button class="ibtn" type="submit" title="Cacher du site" aria-label="Cacher du site">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
            </button>
          <?php else: ?>
            <button class="ibtn" type="submit" title="Afficher sur le site" aria-label="Afficher sur le site">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          <?php endif; ?>
        </form>
        <?php if (has_backup($slug)): ?>
        <form method="post" action="restore.php" onsubmit="return confirm('Revenir à la version précédente de « <?= h($f['titre'] ?? '') ?> » ?');">
          <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>">
          <input type="hidden" name="slug" value="<?= h($slug) ?>">
          <button class="ibtn" type="submit" title="Revenir à la version précédente (dernière archive JSON)" aria-label="Revenir à la version précédente">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
          </button>
        </form>
        <?php endif; ?>
        <form method="post" action="delete.php" onsubmit="return confirm('Supprimer « <?= h($f['titre'] ?? '') ?> » ?');">
          <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>">
          <input type="hidden" name="slug" value="<?= h($slug) ?>">
          <button class="ibtn danger" type="submit" title="Supprimer" aria-label="Supprimer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </form>
      </div>
    </div>
  <?php endforeach; ?>
</div>
<p id="no-result" class="sub" style="display:none">Aucune formation ne correspond à la recherche.</p>

<script>
(function () {
  var q = document.getElementById('q');
  var cards = Array.prototype.slice.call(document.querySelectorAll('#cards .fcard'));
  var noRes = document.getElementById('no-result');
  q.addEventListener('input', function () {
    var needle = q.value.trim().toLowerCase();
    var n = 0;
    cards.forEach(function (c) {
      var ok = !needle || c.getAttribute('data-search').indexOf(needle) !== -1;
      c.style.display = ok ? '' : 'none';
      if (ok) n++;
    });
    noRes.style.display = n ? 'none' : 'block';
  });
})();
</script>
<?php
admin_footer();
