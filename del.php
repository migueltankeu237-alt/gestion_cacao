<?php
include "includes/db.php";

if (isset($_GET['id'])) {
    $id = intval($_GET['id']);
    $sql = "DELETE FROM users WHERE id = $id";
    if ($con->query($sql)) {
        header("Location: users.php?success=1"); // redirection
        exit;
    } else {
        echo "Erreur : " . $con->error;
    }
}
?>
