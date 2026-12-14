<?php
require_once __DIR__ . '/lib.php';
require_login();

$themes = load_themes();
$formations = load_formations();

$isNew = isset($_GET['new']);
$slugGet = (string) ($_GET['slug'] ?? '');
$orig = null;
if (!$isNew) {
  foreach ($formations as $f) {
    if (($f['slug'] ?? '') === $slugGet) { $orig = $f; break; }
  }
  if ($orig === null) { header('Location: index.php'); exit; }
}

$errors = [];
$jsonError = '';
$jsonRaw = null;
$f = $orig ?? [
  'slug' => '', 'titre' => '', 'theme' => $themes[0] ?? '', 'duree' => '',
  'formats' => ['Présentiel'], 'public' => '', 'publicCourt' => '', 'tarif' => 'Sur devis',
  'niveau' => 'Découverte', 'resume' => '', 'objectifs' => [], 'modules' => [],
  'prerequis' => [], 'modalites' => [], 'ressources' => '', 'phare' => false, 'visible' => true,
  'experiences' => [],
];

// ------------------------------------------------------------
// Sauvegarde via l'éditeur JSON (en bas de page)
// ------------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'POST' && (string) ($_POST['action'] ?? '') === 'save_json') {
  csrf_check();
  $jOrigSlug = (string) ($_POST['orig_slug'] ?? '');
  $raw = (string) ($_POST['json'] ?? '');
  $jsonRaw = $raw;
  $dec = json_decode($raw, true);

  if (trim($raw) === '' || $dec === null) {
    $jsonError = 'JSON invalide : ' . json_last_error_msg() . '.';
  } elseif (!is_array($dec) || substr(ltrim($raw), 0, 1) === '[') {
    $jsonError = 'Le JSON doit être un objet « { … } » représentant la formation, pas un tableau.';
  } else {
    $jslug = trim((string) ($dec['slug'] ?? ''));
    $jtitre = trim((string) ($dec['titre'] ?? ''));
    if ($jtitre === '') {
      $jsonError = 'Le champ « titre » est obligatoire dans le JSON.';
    } elseif ($jslug === '' || !preg_match('/^[a-z0-9-]+$/', $jslug)) {
      $jsonError = 'Le champ « slug » est invalide (minuscules, chiffres, tirets uniquement).';
    } else {
      $dup = false;
      foreach ($formations as $o) {
        if (($o['slug'] ?? '') === $jslug && $jslug !== $jOrigSlug) { $dup = true; break; }
      }
      if ($dup) $jsonError = "Le slug « $jslug » est déjà utilisé par une autre formation.";
    }
    if ($jsonError === '') {
      $dec['slug'] = $jslug;
      $dec['titre'] = $jtitre;
      if ($orig !== null) backup_formation($jOrigSlug, $orig);
      $found = false;
      foreach ($formations as $i => $old) {
        if (($old['slug'] ?? '') === $jOrigSlug) { $formations[$i] = $dec; $found = true; break; }
      }
      if (!$found) $formations[] = $dec;
      if (!empty($dec['phare'])) {
        foreach ($formations as $i => $o) {
          if (($o['slug'] ?? '') !== $dec['slug'] && !empty($o['phare'])) unset($formations[$i]['phare']);
        }
      }
      save_all($themes, array_values($formations));
      header('Location: formation.php?slug=' . urlencode($jslug) . '&json_saved=1');
      exit;
    }
  }
  // En cas d'erreur : la page est réaffichée avec le JSON saisi et le message d'erreur.
}

// ------------------------------------------------------------
// Sauvegarde via le formulaire
// ------------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'POST' && (string) ($_POST['action'] ?? 'form') !== 'save_json') {
  csrf_check();

  $origSlug = (string) ($_POST['orig_slug'] ?? '');
  $titre = trim((string) ($_POST['titre'] ?? ''));
  $slug = trim((string) ($_POST['slug'] ?? ''));
  if ($slug === '') $slug = slugify($titre);

  if ($titre === '') $errors[] = 'Le titre est obligatoire.';
  if ($slug === '' || !preg_match('/^[a-z0-9-]+$/', $slug)) $errors[] = 'Le slug est invalide (minuscules, chiffres, tirets).';
  foreach ($formations as $o) {
    if (($o['slug'] ?? '') === $slug && $slug !== $origSlug) {
      $errors[] = "Le slug « $slug » est déjà utilisé par une autre formation.";
      break;
    }
  }

  $theme = (string) ($_POST['theme'] ?? '');
  if (!in_array($theme, $themes, true)) $theme = $themes[0] ?? '';

  $formats = array_values(array_intersect(FORMATS_DISPO, (array) ($_POST['formats'] ?? [])));
  if (!$formats) $formats = ['Présentiel'];

  $niveau = (string) ($_POST['niveau'] ?? '');
  if (!in_array($niveau, NIVEAUX_DISPO, true)) $niveau = 'Découverte';

  $modules = [];
  foreach ((array) ($_POST['modules'] ?? []) as $m) {
    if (!is_array($m)) continue;
    $mod = [
      'h' => trim((string) ($m['h'] ?? '')),
      't' => trim((string) ($m['t'] ?? '')),
      'o' => trim((string) ($m['o'] ?? '')),
      'p' => lines((string) ($m['p'] ?? '')),
      'jour' => trim((string) ($m['jour'] ?? '')),
    ];
    if ($mod['h'] === '' && $mod['t'] === '' && $mod['o'] === '' && $mod['jour'] === '' && !$mod['p']) continue;
    $modules[] = $mod;
  }

  $experiences = [];
  foreach ((array) ($_POST['experiences'] ?? []) as $e) {
    if (!is_array($e)) continue;
    $exp = [
      'titre' => trim((string) ($e['titre'] ?? '')),
      'sousTitre' => trim((string) ($e['sousTitre'] ?? '')),
      'html' => (string) ($e['html'] ?? ''),
    ];
    if ($exp['titre'] === '' && $exp['sousTitre'] === '' && trim($exp['html']) === '') continue;
    $experiences[] = $exp;
  }

  $contenu = [];
  if (!$modules) {
    $cj = trim((string) ($_POST['contenu_json'] ?? ''));
    if ($cj !== '' && $cj !== '[]') {
      $dec = json_decode($cj, true);
      if (!is_array($dec)) {
        $errors[] = 'Le contenu (JSON) est invalide : ' . json_last_error_msg() . '.';
      } else {
        $contenu = $dec;
      }
    }
  }

  if (!$errors) {
    $new = ['slug' => $slug];
    if (!empty($_POST['phare'])) $new['phare'] = true;
    $new['visible'] = !empty($_POST['visible']);
    $new['titre'] = $titre;
    $new['theme'] = $theme;
    $new['duree'] = trim((string) ($_POST['duree'] ?? ''));
    $new['formats'] = $formats;
    $new['public'] = trim((string) ($_POST['public'] ?? ''));
    $new['publicCourt'] = trim((string) ($_POST['publicCourt'] ?? ''));
    $new['tarif'] = trim((string) ($_POST['tarif'] ?? '')) ?: 'Sur devis';
    $new['niveau'] = $niveau;
    $r = trim((string) ($_POST['resume'] ?? ''));
    if ($r !== '') $new['resume'] = $r;
    $new['objectifs'] = lines((string) ($_POST['objectifs'] ?? ''));
    if ($modules) $new['modules'] = $modules;
    elseif ($contenu) $new['contenu'] = $contenu;
    if ($experiences) $new['experiences'] = $experiences;
    $pre = lines((string) ($_POST['prerequis'] ?? ''));
    if ($pre) $new['prerequis'] = $pre;
    $mod2 = lines((string) ($_POST['modalites'] ?? ''));
    if ($mod2) $new['modalites'] = $mod2;
    $res = trim((string) ($_POST['ressources'] ?? ''));
    if ($res !== '') $new['ressources'] = $res;

    $found = false;
    foreach ($formations as $i => $old) {
      if (($old['slug'] ?? '') === $origSlug) { $formations[$i] = $new; $found = true; break; }
    }
    if (!$found) $formations[] = $new;
    if (!empty($new['phare'])) {
      foreach ($formations as $i => $o) {
        if (($o['slug'] ?? '') !== $new['slug']) unset($formations[$i]['phare']);
      }
    }
    if ($orig !== null) backup_formation($origSlug, $orig);
    save_all($themes, $formations);
    header('Location: index.php?saved=' . urlencode($slug));
    exit;
  }

  // En cas d'erreur : on réaffiche ce qui a été saisi
  $f = [
    'slug' => $slug, 'titre' => $titre, 'theme' => $theme,
    'duree' => (string) ($_POST['duree'] ?? ''), 'formats' => $formats,
    'public' => (string) ($_POST['public'] ?? ''), 'publicCourt' => (string) ($_POST['publicCourt'] ?? ''),
    'tarif' => (string) ($_POST['tarif'] ?? ''), 'niveau' => $niveau,
    'resume' => (string) ($_POST['resume'] ?? ''),
    'objectifs' => lines((string) ($_POST['objectifs'] ?? '')),
    'modules' => $modules,
    'experiences' => $experiences,
    'prerequis' => lines((string) ($_POST['prerequis'] ?? '')),
    'modalites' => lines((string) ($_POST['modalites'] ?? '')),
    'ressources' => (string) ($_POST['ressources'] ?? ''),
    'phare' => !empty($_POST['phare']),
    'visible' => !empty($_POST['visible']),
    'contenu' => $contenu,
  ];
  $origSlug = $origSlug ?: ($orig['slug'] ?? '');
}

$origSlug = $origSlug ?? ($orig['slug'] ?? '');
$modules = $f['modules'] ?? [];
$experiences = $f['experiences'] ?? [];
$contenuJson = json_encode($f['contenu'] ?? [], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
$fullJson = $jsonRaw !== null ? $jsonRaw : json_encode($f, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

admin_header($isNew ? 'Nouvelle formation' : 'Éditer : ' . ($f['titre'] ?? ''));
?>
<h1><?= $isNew ? 'Nouvelle formation' : 'Éditer la formation' ?></h1>
<p class="sub"><?= $isNew ? 'Créer une formation, éventuellement détaillée en modules comme la formation phare.' : 'Slug : <code>' . h($f['slug'] ?? '') . '</code> — <a href="../formation.html?slug=' . h($f['slug'] ?? '') . '" target="_blank" rel="noopener">voir la fiche publique ↗</a>' ?></p>

<?php foreach ($errors as $e): ?><p class="alert err"><?= h($e) ?></p><?php endforeach; ?>
<?php if ($jsonError): ?><p class="alert err"><?= h($jsonError) ?></p><?php endif; ?>
<?php if (isset($_GET['json_saved'])): ?><p class="alert ok">JSON validé, enregistré et publié.</p><?php endif; ?>

<form method="post" action="formation.php<?= $isNew ? '?new=1' : '?slug=' . h($f['slug'] ?? '') ?>" id="form-edit">
  <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>">
  <input type="hidden" name="action" value="form">
  <input type="hidden" name="orig_slug" value="<?= h($origSlug) ?>">

  <div class="card">
    <h2>Identité</h2>
    <label class="f">Titre *
      <input type="text" id="f-titre" name="titre" value="<?= h($f['titre'] ?? '') ?>" required>
    </label>
    <div class="grid2">
      <label class="f">Slug (adresse de la fiche)
        <input type="text" id="f-slug" name="slug" value="<?= h($f['slug'] ?? '') ?>" placeholder="généré depuis le titre">
        <span class="hint">Laisser vide pour le générer automatiquement. Minuscules, chiffres et tirets uniquement.</span>
      </label>
      <label class="f">Thème
        <select name="theme">
          <?php foreach ($themes as $t): ?>
            <option value="<?= h($t) ?>" <?= ($f['theme'] ?? '') === $t ? 'selected' : '' ?>><?= h($t) ?></option>
          <?php endforeach; ?>
        </select>
      </label>
    </div>
    <div class="grid2">
      <label class="f">Niveau
        <select name="niveau">
          <?php foreach (NIVEAUX_DISPO as $n): ?>
            <option value="<?= h($n) ?>" <?= ($f['niveau'] ?? '') === $n ? 'selected' : '' ?>><?= h($n) ?></option>
          <?php endforeach; ?>
        </select>
      </label>
      <label class="f checks" style="margin-top:26px">
        <input type="checkbox" name="phare" value="1" <?= !empty($f['phare']) ? 'checked' : '' ?>>
        Formation « phare » (mise en avant sur l’accueil, une seule à la fois)
      </label>
    </div>
    <label class="f checks" style="margin-bottom:0">
      <input type="checkbox" name="visible" value="1" <?= ($f['visible'] ?? true) !== false ? 'checked' : '' ?>>
      Visible sur le site (sinon masquée du catalogue, de l’accueil et des fiches publiques)
    </label>
  </div>

  <div class="card">
    <h2>Informations pratiques</h2>
    <div class="grid3">
      <label class="f">Durée <input type="text" name="duree" value="<?= h($f['duree'] ?? '') ?>" placeholder="2 jours (15 h)"></label>
      <label class="f">Tarif <input type="text" name="tarif" value="<?= h($f['tarif'] ?? '') ?>" placeholder="Sur devis"></label>
      <label class="f">Formats
        <span class="checks">
          <?php foreach (FORMATS_DISPO as $fo): ?>
            <label><input type="checkbox" name="formats[]" value="<?= h($fo) ?>" <?= in_array($fo, $f['formats'] ?? []) ? 'checked' : '' ?>> <?= h($fo) ?></label>
          <?php endforeach; ?>
        </span>
      </label>
    </div>
    <label class="f">Public court (filtres du catalogue) <input type="text" name="publicCourt" value="<?= h($f['publicCourt'] ?? '') ?>" placeholder="Tous publics"></label>
    <label class="f">Public (fiche détaillée) <textarea name="public"><?= h($f['public'] ?? '') ?></textarea></label>
  </div>

  <div class="card">
    <h2>Résumé</h2>
    <label class="f">Résumé affiché sous le titre <textarea name="resume"><?= h($f['resume'] ?? '') ?></textarea></label>
    <label class="f">Objectifs (un par ligne)
      <textarea name="objectifs" placeholder="Expliquer les mécanismes de la fission…"><?= h(implode("\n", $f['objectifs'] ?? [])) ?></textarea>
    </label>
  </div>

  <div class="card">
    <h2>Programme détaillé — modules</h2>
    <p class="sub">Chaque module détaille une partie de la formation (comme la formation phare) : durée, jour, titre, objectif et contenus. Laissez vide pour une formation sans programme détaillé.</p>
    <div id="modules">
      <?php foreach ($modules as $i => $m): ?>
        <div class="module">
          <div class="module-head">
            <span class="num"><?= $i + 1 ?></span>
            <span class="spacer"></span>
            <button type="button" class="up"> Monter</button>
            <button type="button" class="down"> Descendre</button>
            <button type="button" class="rm"> Supprimer</button>
          </div>
          <div class="grid2">
            <label class="f">Durée <input type="text" name="modules[<?= $i ?>][h]" value="<?= h($m['h'] ?? '') ?>" placeholder="4 h 30"></label>
            <label class="f">Jour / étape <input type="text" name="modules[<?= $i ?>][jour]" value="<?= h($m['jour'] ?? '') ?>" placeholder="Jour 1"></label>
            <label class="f" style="grid-column:1/-1">Titre du module <input type="text" name="modules[<?= $i ?>][t]" value="<?= h($m['t'] ?? '') ?>" placeholder="Module 2 · Dynamique du cœur…"></label>
            <label class="f" style="grid-column:1/-1">Objectif du module <input type="text" name="modules[<?= $i ?>][o]" value="<?= h($m['o'] ?? '') ?>" placeholder="Calculer les transitoires de puissance…"></label>
            <label class="f" style="grid-column:1/-1">Contenus (une puce par ligne) <textarea name="modules[<?= $i ?>][p]"><?= h(implode("\n", $m['p'] ?? [])) ?></textarea></label>
          </div>
        </div>
      <?php endforeach; ?>
    </div>
    <template id="tpl-module">
      <div class="module">
        <div class="module-head">
          <span class="num"></span>
          <span class="spacer"></span>
          <button type="button" class="up"> Monter</button>
          <button type="button" class="down"> Descendre</button>
          <button type="button" class="rm"> Supprimer</button>
        </div>
        <div class="grid2">
          <label class="f">Durée <input type="text" name="modules[__I__][h]" placeholder="4 h 30"></label>
          <label class="f">Jour / étape <input type="text" name="modules[__I__][jour]" placeholder="Jour 1"></label>
          <label class="f" style="grid-column:1/-1">Titre du module <input type="text" name="modules[__I__][t]" placeholder="Module 2 · Dynamique du cœur…"></label>
          <label class="f" style="grid-column:1/-1">Objectif du module <input type="text" name="modules[__I__][o]" placeholder="Calculer les transitoires de puissance…"></label>
          <label class="f" style="grid-column:1/-1">Contenus (une puce par ligne) <textarea name="modules[__I__][p]"></textarea></label>
        </div>
      </div>
    </template>
    <p style="margin-top:14px"><button type="button" id="add-module" class="btn ghost">+ Ajouter un module</button></p>
  </div>

  <div class="card">
    <h2>Expériences interactives</h2>
    <p class="sub">Chaque expérience est un bloc HTML autonome publié sur la page <a href="../activites.html" target="_blank" rel="noopener">Activités ↗</a> (et la première de la formation phare s’affiche aussi dans l’accueil). Le code contient le balisage <em>et</em> le composant Alpine en ligne : <code>&lt;div x-data="{ …objet JS… }"&gt;…&lt;/div&gt;</code>. Les balises <code>&lt;script&gt;</code> ne s’y exécutent pas.</p>
    <div id="experiences">
      <?php foreach ($experiences as $i => $e): ?>
        <div class="module exp">
          <div class="module-head">
            <span class="num"><?= $i + 1 ?></span>
            <span class="spacer"></span>
            <button type="button" class="up"> Monter</button>
            <button type="button" class="down"> Descendre</button>
            <button type="button" class="rm"> Supprimer</button>
          </div>
          <label class="f">Titre de l’expérience <input type="text" name="experiences[<?= $i ?>][titre]" value="<?= h($e['titre'] ?? '') ?>" placeholder="Faites varier la réactivité du cœur"></label>
          <label class="f">Sous-titre <input type="text" name="experiences[<?= $i ?>][sousTitre]" value="<?= h($e['sousTitre'] ?? '') ?>" placeholder="Évolution de la puissance, échelle logarithmique…"></label>
          <label class="f">Code HTML de l’expérience <textarea name="experiences[<?= $i ?>][html]" class="code-editor" spellcheck="false" placeholder="&lt;div x-data=&quot;{ … }&quot;&gt;…&lt;/div&gt;"><?= h($e['html'] ?? '') ?></textarea></label>
        </div>
      <?php endforeach; ?>
    </div>
    <template id="tpl-exp">
      <div class="module exp">
        <div class="module-head">
          <span class="num"></span>
          <span class="spacer"></span>
          <button type="button" class="up"> Monter</button>
          <button type="button" class="down"> Descendre</button>
          <button type="button" class="rm"> Supprimer</button>
        </div>
        <label class="f">Titre de l’expérience <input type="text" name="experiences[__I__][titre]" placeholder="Faites varier la réactivité du cœur"></label>
        <label class="f">Sous-titre <input type="text" name="experiences[__I__][sousTitre]" placeholder="Évolution de la puissance, échelle logarithmique…"></label>
        <label class="f">Code HTML de l’expérience <textarea name="experiences[__I__][html]" class="code-editor" spellcheck="false" placeholder="&lt;div x-data=&quot;{ … }&quot;&gt;…&lt;/div&gt;"></textarea></label>
      </div>
    </template>
    <p style="margin-top:14px"><button type="button" id="add-exp" class="btn ghost">+ Ajouter une expérience</button></p>
  </div>

  <div class="card">
    <h2>Prérequis, modalités, ressources</h2>
    <label class="f">Prérequis (un par ligne) <textarea name="prerequis"><?= h(implode("\n", $f['prerequis'] ?? [])) ?></textarea></label>
    <label class="f">Modalités (une par ligne) <textarea name="modalites"><?= h(implode("\n", $f['modalites'] ?? [])) ?></textarea></label>
    <label class="f">Ressources <textarea name="ressources"><?= h($f['ressources'] ?? '') ?></textarea></label>
  </div>

  <div class="card">
    <details>
      <summary style="cursor:pointer;font-weight:700">Contenu (ancien format JSON, avancé)</summary>
      <p class="sub" style="margin-top:10px">Format historique <code>[[objectif, [puces]], …]</code> des formations non détaillées en modules. Ignoré si des modules sont définis.</p>
      <textarea name="contenu_json" style="font-family:monospace;min-height:140px"><?= h($contenuJson) ?></textarea>
    </details>
  </div>

  <div class="toolbar">
    <button class="btn" type="submit">Enregistrer et publier</button>
    <a class="btn ghost" href="index.php">Annuler</a>
  </div>
</form>

<div class="card" id="card-json">
  <h2>JSON complet de la formation</h2>
  <p class="sub">Alternative au formulaire : éditez directement le JSON de la formation, puis enregistrez. <strong>Le JSON est validé avant tout enregistrement</strong> (syntaxe, objet attendu, titre et slug obligatoires) : un JSON cassé ne sera jamais publié. La version précédente est archivée automatiquement — bouton « Revenir à la version précédente » sur la page <a href="index.php">Formations</a>.</p>
  <form method="post" action="formation.php<?= $isNew ? '?new=1' : '?slug=' . h($f['slug'] ?? '') ?>" id="form-json">
    <input type="hidden" name="csrf" value="<?= h(csrf_token()) ?>">
    <input type="hidden" name="action" value="save_json">
    <input type="hidden" name="orig_slug" value="<?= h($origSlug) ?>">
    <textarea name="json" id="json-editor" spellcheck="false"><?= h($fullJson) ?></textarea>
    <p class="alert err" id="json-live-error" style="display:none;margin:10px 0 0"></p>
    <div class="toolbar" style="margin:14px 0 0">
      <button class="btn" type="submit">Enregistrer le JSON</button>
    </div>
  </form>
</div>

<div class="fab">
  <button type="submit" form="form-edit" class="fab-btn" title="Enregistrer et publier" aria-label="Enregistrer et publier">
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
  </button>
  <button type="button" class="fab-btn" id="fab-top" title="Remonter en haut de la page" aria-label="Remonter en haut de la page">
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
  </button>
</div>

<script>
(function () {
  function wireRepeater(boxId, tplId, btnId) {
    var box = document.getElementById(boxId);
    var tpl = document.getElementById(tplId);
    if (!box || !tpl) return;
    var mi = box.querySelectorAll('.module').length;
    function renum() {
      box.querySelectorAll('.module').forEach(function (m, i) { m.querySelector('.num').textContent = i + 1; });
    }
    document.getElementById(btnId).addEventListener('click', function () {
      var node = tpl.content.firstElementChild.cloneNode(true);
      node.querySelectorAll('[name]').forEach(function (el) { el.name = el.name.split('__I__').join(mi); });
      mi++;
      box.appendChild(node);
      renum();
    });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var m = b.closest('.module'); if (!m) return;
      if (b.classList.contains('rm')) m.remove();
      else if (b.classList.contains('up') && m.previousElementSibling) m.parentNode.insertBefore(m, m.previousElementSibling);
      else if (b.classList.contains('down') && m.nextElementSibling) m.parentNode.insertBefore(m.nextElementSibling, m.nextElementSibling);
      renum();
    });
    renum();
  }
  wireRepeater('modules', 'tpl-module', 'add-module');
  wireRepeater('experiences', 'tpl-exp', 'add-exp');

  // Slug auto depuis le titre tant qu'il n'a pas été modifié à la main
  var titre = document.getElementById('f-titre');
  var slug = document.getElementById('f-slug');
  function slugifyJs(s) {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  titre.addEventListener('input', function () { if (!slug.dataset.touched) slug.value = slugifyJs(titre.value); });
  slug.addEventListener('input', function () { slug.dataset.touched = '1'; });

  // Bouton flottant « remonter en haut »
  document.getElementById('fab-top').addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Validation JSON côté client avant envoi (le serveur revalide derrière)
  var formJson = document.getElementById('form-json');
  var jsonErr = document.getElementById('json-live-error');
  formJson.addEventListener('submit', function (e) {
    var ta = document.getElementById('json-editor');
    try {
      var v = JSON.parse(ta.value);
      if (Array.isArray(v)) throw new Error('un objet { … } est attendu, pas un tableau');
      if (!v.titre || !String(v.titre).trim()) throw new Error('le champ « titre » est obligatoire');
      if (!v.slug || !/^[a-z0-9-]+$/.test(String(v.slug))) throw new Error('le champ « slug » est invalide (minuscules, chiffres, tirets)');
      jsonErr.style.display = 'none';
    } catch (err) {
      e.preventDefault();
      jsonErr.textContent = 'JSON non enregistré — ' + err.message + '.';
      jsonErr.style.display = 'block';
      ta.focus();
    }
  });
})();
</script>
<?php
admin_footer();
