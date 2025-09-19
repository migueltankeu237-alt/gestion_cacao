<?php
$host = "localhost";
$user = "root"; // adapte si besoin
$pass = "";
$dbname = "cacao_db";

$con = new mysqli($host, $user, $pass, $dbname);

if ($con->connect_error) {
    die("Erreur de connexion : " . $con->connect_error);
}
?>
