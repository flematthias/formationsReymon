<?php
require_once __DIR__ . '/lib.php';

if (is_logged()) {
  header('Location: index.php');
  exit;
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $user = (string) ($_POST['user'] ?? '');
  $pass = (string) ($_POST['pass'] ?? '');
  if (login($user, $pass)) {
    header('Location: index.php');
    exit;
  }
  $error = 'Identifiants incorrects.';
  usleep(400000); // ralentit les essais par force brute
}
?><!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Connexion · Back office</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="login-wrap">
    <div class="card">
      <h1>Connexion</h1>
      <p class="sub">Back office du catalogue de formations.</p>
      <?php if ($error): ?><p class="alert err"><?= h($error) ?></p><?php endif; ?>
      <form method="post" action="login.php">
        <label class="f">Identifiant
          <input type="text" name="user" autocomplete="username" required autofocus>
        </label>
        <label class="f">Mot de passe
          <input type="password" name="pass" autocomplete="current-password" required>
        </label>
        <button class="btn" type="submit">Se connecter</button>
      </form>
    </div>
  </div>
</body>
</html>
