<?php
// ============================================================
//  Back office — configuration
//  À MODIFIER avant la mise en ligne : identifiant + mot de passe.
// ============================================================

// Identifiants de connexion (admin / admin123 par défaut — changer impérativement).
define('ADMIN_USER', 'Reymon');
define('ADMIN_PASS_HASH', '$2y$12$g02PRArh8oFPemqAWs1uD.hG3B9uVRMQQIkTVLvxP/WxJyVdPu3yu');

// Chemins
define('ROOT', dirname(__DIR__));                 // racine du site (…/html)
define('DATA_DIR', __DIR__ . '/data');            // stockage JSON (lecture/écriture)
define('THEMES_FILE', DATA_DIR . '/themes.json');
define('FORMATIONS_FILE', DATA_DIR . '/formations.json');
define('REGALAGES_FILE', DATA_DIR . '/reglages.json');   // maintenance + section d'accueil + composant kin
define('BACKUP_DIR', DATA_DIR . '/backups');              // versions précédentes des formations (JSON)
define('DEFAULT_HERO_FILE', __DIR__ . '/defaults/hero.html');  // modèle d'usine de la première section
define('DATAJS_FILE', ROOT . '/assets/data.js');  // fichier consommé par le site, régénéré à chaque sauvegarde

// Valeurs proposées dans les formulaires
define('FORMATS_DISPO', ['Présentiel', 'Distanciel']);
define('NIVEAUX_DISPO', ['Découverte', 'Intermédiaire', 'Avancé', 'Intensif']);
