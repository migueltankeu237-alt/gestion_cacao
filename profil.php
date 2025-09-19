<section>
    <?php include "includes/header.php"; include "includes/db.php"; 
$user_id = $_SESSION['user'];
$user = $con->query("SELECT * FROM users WHERE id=$user_id")->fetch_assoc();
?>
<h2>Profil</h2>
<p>Nom : <?= $user['nom'] ?></p>
<p>Email : <?= $user['email'] ?></p>

</section>