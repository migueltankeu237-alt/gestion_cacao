<?php 
include "includes/header.php"; 
include "includes/db.php"; 
$user_id = $_SESSION['user'];

// Récupération de toutes les données de récolte, triées par date
$rec = $con->query("SELECT date_recolte, parcelle, quantite FROM recoltes WHERE user_id=$user_id ORDER BY date_recolte ASC");

$parcelles_data = []; // Tableau pour stocker les données par parcelle

while($r = $rec->fetch_assoc()){
    $date = $r['date_recolte'];
    $parcelle = $r['parcelle'];
    $quantite = $r['quantite'];

    // Si la parcelle n'est pas encore dans notre tableau, on l'initialise
    if(!isset($parcelles_data[$parcelle])){
        $parcelles_data[$parcelle] = ['dates' => [], 'quantites' => []];
    }

    // On ajoute la date et la quantité à la bonne parcelle
    $parcelles_data[$parcelle]['dates'][] = $date;
    $parcelles_data[$parcelle]['quantites'][] = $quantite;
}

// Pour créer une couleur aléatoire pour chaque parcelle
function randomColor(){
    return 'rgba(' . rand(0, 255) . ', ' . rand(0, 255) . ', ' . rand(0, 255) . ', 1)';
}

$datasets = [];
foreach ($parcelles_data as $parcelle => $data) {
    // Crée un dataset pour chaque parcelle
    $datasets[] = [
        'label' => 'Récoltes ' . $parcelle . ' (Kg)',
        'data' => $data['quantites'],
        'borderColor' => randomColor(),
        'backgroundColor' => 'transparent', // On peut rendre le fond transparent
        'tension' => 0.4
    ];
}

// On récupère toutes les dates uniques pour l'axe des x
$all_dates = $con->query("SELECT DISTINCT date_recolte FROM recoltes WHERE user_id=$user_id ORDER BY date_recolte ASC");
$dates = [];
while($d = $all_dates->fetch_assoc()){
    $dates[] = $d['date_recolte'];
}
?>
<section>
        
<h2>Statistiques par Parcelle</h2>
<canvas id="cacaoChart"></canvas>
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
const ctx = document.getElementById('cacaoChart');
new Chart(ctx, {
    type: 'line',
    data: {
        labels: <?= json_encode($dates) ?>,
        datasets: <?= json_encode($datasets) ?>
    },
    options: {
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Quantité (Kg)'
                }
            }
        }
    }
});
</script>
</section>