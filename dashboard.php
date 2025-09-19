<?php include "includes/header.php"; include "includes/db.php"; 
$user_id = $_SESSION['user'];

$rec = $con->query("SELECT SUM(quantite) as total FROM recoltes WHERE user_id=$user_id")->fetch_assoc();
$ven = $con->query("SELECT SUM(quantite) as total FROM ventes WHERE user_id=$user_id")->fetch_assoc();
$rev_u = $con->query("SELECT SUM(prix_unit) as total FROM ventes WHERE user_id=$user_id")->fetch_assoc();
$rev_t = $con->query("SELECT SUM(prix_total) as total FROM ventes WHERE user_id=$user_id")->fetch_assoc();
?>
?>
<section>
    <div class="container">
    <h2>Tableau de bord</h2>
    <div class="card">Total Récoltes : <?= $rec['total'] ?? 0 ?> Kg</div>
    <div class="card">Total Ventes : <?= $ven['total'] ?? 0 ?> Kg</div>
    <div class="card">Revenu : <?= $rev_t['total'] ?? 0 ?> FCFA</div>
</div>
</section>
