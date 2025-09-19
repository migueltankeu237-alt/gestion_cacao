<?php 
include "includes/header.php"; 
include "includes/db.php"; 
$user_id = $_SESSION['user'];

if(isset($_POST['ajout'])){
    $date = $_POST['date'];
    $quantite = $_POST['quantite'];
    $parcelle = $_POST['parcelle'];
    // Sécurité: Utilisez des requêtes préparées ici pour éviter les injections SQL !
    $stmt = $con->prepare("INSERT INTO recoltes(user_id,date_recolte,quantite,parcelle) VALUES(?,?,?,?)");
    $stmt->bind_param("isds", $user_id, $date, $quantite, $parcelle);
    $stmt->execute();
}
// Ajout de "ORDER BY date_recolte ASC" pour classer par date
$rows = $con->query("SELECT * FROM recoltes WHERE user_id=$user_id ORDER BY date_recolte ASC");
?>
<h2>Récoltes</h2>
<section>
    <form method="POST">
    <input type="date" name="date" required>
    <input type="number" step="0.1" name="quantite" placeholder="Quantité (Kg)" required>
    <input type="text" name="parcelle" placeholder="Parcelle" required>
    <button type="submit" name="ajout">Ajouter</button>
</form>
<table>
<tr><th>Date</th><th>Quantité</th><th>Parcelle</th></tr>
<?php while($r = $rows->fetch_assoc()){ ?>
<tr><td><?= $r['date_recolte'] ?></td><td><?= $r['quantite'] ?></td><td><?= $r['parcelle'] ?></td></tr>
<?php } ?>
</table>
</section>