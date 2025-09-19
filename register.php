<?php
include "includes/db.php";

if(isset($_POST['register'])){
    $nom = $_POST['nom'];
    $email = $_POST['email'];
    $pass = password_hash($_POST['password'], PASSWORD_DEFAULT);

    $con->query("INSERT INTO users(nom,email,password) VALUES('$nom','$email','$pass')");
    header("Location: index.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inscription</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <script src="script.js" defer></script>
</head>
<body>
    <div class="form_container">
        <form method="POST" class="form_connection_inscription">
            <h2>Inscription</h2>
            <input type="text" name="nom" placeholder="Nom" required>
            <input type="email" name="email" placeholder="Email" required>
            <input type="password" name="password" placeholder="Mot de passe" required>
            <button type="submit" name="register">S'inscrire</button>
            <p>Deja un compte ? <a href="index.php">Connectez vous</a></p>
        </form>
    </div>
</body>
</html>
