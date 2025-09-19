<?php 
session_start(); 
// Votre code PHP qui gère la langue
$lang = $_GET['lang'] ?? 'fr';
$_SESSION['lang'] = $lang;
?>
<!DOCTYPE html>
<html lang="<?= htmlspecialchars($lang); ?>">
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestion Cacao</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
</head>
<body id="body">
    <i class="fa-solid fa-bars"></i>
<nav id="main-nav">
    <div class="entete">
        <a href="dashboard.php"><i class="fas fa-home"></i>Tableau de bord</a>
        <a href="stats.php"><i class="fas fa-chart-pie"></i> Statistiques</a>
        <a href="recoltes.php"><i class="fas fa-leaf"></i> Récoltes</a>
        <a href="ventes.php"><i class="fas fa-chart-line"></i> Ventes</a>
        <a href="profil.php"><i class="fas fa-user"></i> Profil</a>
        <button id="theme-toggle" class="nav-btn"><i class="fas fa-moon"></i></button>
    </div>    

    <div class="lang-selector">
        <form id="lang-form" action="" method="get">
            <select name="lang" onchange="this.form.submit()">
                <option value="fr" <?= ($_GET['lang'] ?? 'fr') == 'fr' ? 'selected' : '' ?>>Français</option>
                <option value="en" <?= ($_GET['lang'] ?? '') == 'en' ? 'selected' : '' ?>>English</option>
                <option value="es" <?= ($_GET['lang'] ?? '') == 'es' ? 'selected' : '' ?>>Español</option>
            </select>
        </form>
    </div>
    
    <a href="logout.php" class="logout"><i class="fas fa-sign-out-alt"></i> Déconnexion</a>
</nav>
<script src="assets/js/header.js"></script>