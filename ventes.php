<?php 
include "includes/header.php"; 
include "includes/db.php"; 
$user_id = $_SESSION['user'];

if(isset($_POST['ajout'])){
    $date = $_POST['date'];
    $quantite = $_POST['quantite'];
    $prix_unit = $_POST['prix-unit'];
    $prix_total = $_POST['prix-total'];
    $acheteur = $_POST['acheteur'];

    // Utilisation d'une requête préparée pour plus de sécurité
    $stmt = $con->prepare("INSERT INTO ventes(user_id, date_vente, quantite, prix_unit, prix_total, acheteur) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("isddds", $user_id, $date, $quantite, $prix_unit, $prix_total, $acheteur);
    
    if ($stmt->execute()) {
        // Redirection après l'ajout pour éviter la resoumission du formulaire
        header("Location: ventes.php");
        exit();
    } else {
        echo "Erreur lors de l'ajout de la vente : " . $stmt->error;
    }
}

// L'affichage du tableau des ventes
$rows = $con->query("SELECT * FROM ventes WHERE user_id=$user_id");
?>
<section>
        
<h2>Ventes</h2>
<form method="POST">
    <input type="date" name="date" required>
    <input type="number" step="0.1" name="quantite" placeholder="Quantité (Kg)" required>
    <input type="number" step="0.01" name="prix-unit" placeholder="Prix Unitaire (FCFA)" required>
    <input type="number" step="0.01" name="prix-total" placeholder="Prix Total (FCFA)" readonly>
    <input type="text" name="acheteur" placeholder="Acheteur" required>
    <button type="submit" name="ajout">Ajouter</button>
</form>
<table>
<tr><th>Date</th><th>Quantité</th><th>Prix-unit</th><th>Prix-total</th><th>Acheteur</th></tr>
<?php while($r = $rows->fetch_assoc()){ ?>
<tr><td><?= $r['date_vente'] ?></td><td><?= $r['quantite'] ?></td><td><?= $r['prix_unit'] ?></td><td><?= $r['prix_total'] ?></td><td><?= $r['acheteur'] ?></td></tr>
<?php } ?>
</table>
<script>
    // Sélection par l'attribut "name"
    const qte = document.querySelector('[name="quantite"]');
    const PU = document.querySelector('[name="prix-unit"]');
    const PT = document.querySelector('[name="prix-total"]');
    
    // Ajoutez un écouteur d'événement sur les deux champs de saisie pour que le calcul se fasse aussi bien quand on modifie la quantité que le prix unitaire
    qte.addEventListener('input', updateTotalPrice);
    PU.addEventListener('input', updateTotalPrice);

    function updateTotalPrice() {
      // Assurez-vous que les valeurs ne sont pas vides pour éviter les erreurs de calcul
      const quantite = parseFloat(qte.value) || 0;
      const prixUnitaire = parseFloat(PU.value) || 0;
      PT.value = (quantite * prixUnitaire).toFixed(2);
    }
</script>
</section>