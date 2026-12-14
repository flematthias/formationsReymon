<?php
// ============================================================
//  Back office — bibliothèque : session, auth, CSRF, données
// ============================================================
require_once __DIR__ . '/config.php';

// ------------------------------------------------------------
// Session & authentification
// ------------------------------------------------------------
function start_session(): void {
  if (session_status() === PHP_SESSION_NONE) {
    ini_set('session.cookie_httponly', '1');
    ini_set('session.use_strict_mode', '1');
    session_start();
  }
}

function is_logged(): bool {
  start_session();
  return !empty($_SESSION['admin']);
}

function require_login(): void {
  if (!is_logged()) {
    header('Location: login.php');
    exit;
  }
}

function login(string $user, string $pass): bool {
  start_session();
  if (hash_equals(ADMIN_USER, $user) && password_verify($pass, ADMIN_PASS_HASH)) {
    session_regenerate_id(true);
    $_SESSION['admin'] = true;
    return true;
  }
  return false;
}

function logout(): void {
  start_session();
  $_SESSION = [];
  session_destroy();
}

// ------------------------------------------------------------
// CSRF
// ------------------------------------------------------------
function csrf_token(): string {
  start_session();
  if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
  }
  return $_SESSION['csrf'];
}

function csrf_check(): void {
  start_session();
  $ok = isset($_POST['csrf']) && isset($_SESSION['csrf'])
     && hash_equals($_SESSION['csrf'], $_POST['csrf']);
  if (!$ok) {
    http_response_code(403);
    exit('Jeton CSRF invalide — rechargez la page et réessayez.');
  }
}

// ------------------------------------------------------------
// Helpers
// ------------------------------------------------------------
function h($s): string {
  return htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');
}

/** Transforme un texte en slug (équivalent PHP du slugify JS de data.js). */
function slugify(string $s): string {
  $s = mb_strtolower($s, 'UTF-8');
  $s = strtr($s, [
    'à'=>'a','á'=>'a','â'=>'a','ã'=>'a','ä'=>'a','å'=>'a','æ'=>'ae',
    'ç'=>'c',
    'é'=>'e','è'=>'e','ê'=>'e','ë'=>'e',
    'î'=>'i','ï'=>'i',
    'ô'=>'o','ö'=>'o','ò'=>'o','ó'=>'o','õ'=>'o','œ'=>'oe',
    'ù'=>'u','û'=>'u','ü'=>'u','ú'=>'u',
    'ÿ'=>'y','’'=>"'",
  ]);
  $s = preg_replace('/[^a-z0-9]+/', '-', $s);
  return trim((string) $s, '-');
}

/** Un item par ligne, sans les lignes vides. */
function lines(string $s): array {
  $s = str_replace(["\r\n", "\r"], "\n", $s);
  $out = [];
  foreach (explode("\n", $s) as $l) {
    $l = trim($l);
    if ($l !== '') $out[] = $l;
  }
  return $out;
}

// ------------------------------------------------------------
// Stockage JSON
// ------------------------------------------------------------
function load_json(string $file): array {
  if (!is_file($file)) return [];
  $d = json_decode((string) file_get_contents($file), true);
  return is_array($d) ? $d : [];
}

function save_json(string $file, $data): bool {
  $json = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
  return file_put_contents($file, $json, LOCK_EX) !== false;
}

function load_themes(): array {
  return array_values(load_json(THEMES_FILE));
}

function load_formations(): array {
  return array_values(load_json(FORMATIONS_FILE));
}

// ------------------------------------------------------------
// Réglages du site (maintenance, section d'accueil de index.html)
// ------------------------------------------------------------
function load_reglages(): array {
  $d = load_json(REGALAGES_FILE);
  return [
    'maintenance' => [
      'actif' => !empty($d['maintenance']['actif']),
      'message' => (string) ($d['maintenance']['message'] ?? ''),
    ],
    'hero_html' => (string) ($d['hero_html'] ?? ''),
  ];
}

/** Enregistre les réglages et régénère assets/data.js. */
function save_reglages(array $reglages): void {
  save_json(REGALAGES_FILE, $reglages);
  file_put_contents(DATAJS_FILE, generate_data_js(load_themes(), load_formations(), $reglages), LOCK_EX);
}

// ------------------------------------------------------------
// Backups JSON des formations (bouton « Revenir à la version précédente »)
// ------------------------------------------------------------
function backup_dir_for(string $slug): string {
  return BACKUP_DIR . '/' . preg_replace('/[^a-z0-9-]/', '', $slug);
}

/** Archive l'état actuel d'une formation avant modification. */
function backup_formation(string $slug, array $formation): void {
  $dir = backup_dir_for($slug);
  if (!is_dir($dir)) @mkdir($dir, 0775, true);
  $file = $dir . '/' . date('Ymd-His') . '-' . bin2hex(random_bytes(3)) . '.json';
  save_json($file, $formation);
  // On conserve au plus 20 versions par formation
  $files = glob($dir . '/*.json') ?: [];
  sort($files);
  while (count($files) > 20) {
    @unlink((string) array_shift($files));
  }
}

/** Chemin du backup le plus récent d'une formation, ou null. */
function latest_backup(string $slug): ?string {
  $files = glob(backup_dir_for($slug) . '/*.json') ?: [];
  sort($files);
  return $files ? (string) end($files) : null;
}

function has_backup(string $slug): bool {
  return latest_backup($slug) !== null;
}

// ------------------------------------------------------------
// Génération de assets/data.js (source consommée par le site)
// ------------------------------------------------------------
function js_value($v): string {
  $j = json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
  // U+2028 / U+2029 casseraient le parsing JS : on les échappe
  return str_replace(["\u{2028}", "\u{2029}"], ['\\u2028', '\\u2029'], (string) $j);
}

function generate_data_js(array $themes, array $formations, ?array $reglages = null): string {
  if ($reglages === null) $reglages = load_reglages();

  // La formation phare publiée est la première formation « phare » visible ;
  // à défaut, la première formation visible.
  $phare = null;
  foreach ($formations as $f) {
    if (!empty($f['phare']) && ($f['visible'] ?? true) !== false) { $phare = $f; break; }
  }
  if ($phare === null) {
    foreach ($formations as $f) {
      if (($f['visible'] ?? true) !== false) { $phare = $f; break; }
    }
  }

  $s  = "const slugify = (s) => s.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');\n\n";
  $s .= 'const themes = ' . js_value(array_values($themes)) . ";\n\n";
  $s .= 'const formations = ' . js_value(array_values($formations)) . ";\n\n";
  $s .= 'const phare = ' . js_value($phare) . ";\n\n";
  $s .= 'const reglages = ' . js_value($reglages) . ";\n\n";
  $s .= "Object.assign(window,{themes,formations,phare,reglages,slugify});\n";
  return $s;
}

/** Écrit les JSON + régénère assets/data.js. */
function save_all(array $themes, array $formations, ?array $reglages = null): void {
  if ($reglages === null) $reglages = load_reglages();
  save_json(THEMES_FILE, array_values($themes));
  save_json(FORMATIONS_FILE, array_values($formations));
  file_put_contents(DATAJS_FILE, generate_data_js($themes, $formations, $reglages), LOCK_EX);
}

// ------------------------------------------------------------
// Mise en page admin
// ------------------------------------------------------------
function admin_header(string $title): void {
  $here = basename($_SERVER['PHP_SELF'] ?? '');
  echo '<!doctype html><html lang="fr"><head><meta charset="utf-8">'
     . '<meta name="viewport" content="width=device-width, initial-scale=1">'
     . '<title>' . h($title) . ' · Back office</title>'
     . '<link rel="stylesheet" href="style.css">'
     . '</head><body><header class="topbar"><div class="wrap topbar-in">'
     . '<a class="brand" href="index.php">Back office</a>'
     . '<nav>'
     . '<a href="index.php"' . ($here === 'index.php' || $here === 'formation.php' ? ' class="on"' : '') . '>Formations</a>'
     . '<a href="themes.php"' . ($here === 'themes.php' ? ' class="on"' : '') . '>Thèmes</a>'
     . '<a href="reglages.php"' . ($here === 'reglages.php' ? ' class="on"' : '') . '>Réglages</a>'
     . '<a href="../index.html" target="_blank" rel="noopener">Voir le site ↗</a>'
     . '<a href="logout.php">Se déconnecter</a>'
     . '</nav>'
     . '<button class="nav-toggle" aria-label="Ouvrir le menu" aria-expanded="false">'
     . '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>'
     . '</button>'
     . '</div></header><main class="wrap">';
}

function admin_footer(): void {
  echo '</main><footer class="wrap foot">Données stockées dans <code>admin/data/*.json</code> — <code>assets/data.js</code> est régénéré à chaque sauvegarde.</footer>'
     . '<script>(function(){var b=document.querySelector(".nav-toggle"),n=document.querySelector(".topbar nav");if(!b||!n)return;'
     . 'b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false");b.setAttribute("aria-label",o?"Fermer le menu":"Ouvrir le menu");});'
     . 'n.addEventListener("click",function(e){if(e.target.closest("a")){n.classList.remove("open");b.setAttribute("aria-expanded","false");}});'
     . '})();</script></body></html>';
}
