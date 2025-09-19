<?php

include "includes/db.php";
session_start();

if(isset($_POST['login'])){
    $email = $_POST['email'];
    $pass = $_POST['password'];

    $req = $con->query("SELECT * FROM users WHERE email='$email'");
    if($req->num_rows > 0){
        $user = $req->fetch_assoc();
        if(password_verify($pass, $user['password'])){
            $_SESSION['user'] = $user['id'];
            header("Location: dashboard.php");
            exit();
        } else {
            $error = "Mot de passe incorrect";
        }
    } else {
        $error = "Utilisateur non trouvé";
    }
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Connexion</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <script src="script.js" defer></script>
</head>
<body>
    <div class="form_container">
        <form method="POST" class="form_connection_inscription">
            <h2>Connexion</h2>
            <?php if(isset($error)) echo "<p class='error'>$error</p>"; ?>
            <input type="email" name="email" placeholder="Email" required>
            <input type="password" name="password" placeholder="Mot de passe" required>
            <button type="submit" name="login">Se connecter</button>
            <p>Pas encore de compte ? <a href="register.php">Inscrivez vous</a></p>
        </form>           
    </div>
</body>
</html>
