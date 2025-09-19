const body = document.getElementById('body');
const nav = document.getElementById('main-nav');
const menuToggle = document.querySelector('.fa-bars');
const themeToggleBtn = document.getElementById('theme-toggle');

// Fonction pour sauvegarder le thème dans le localStorage
function saveThemePreference(isDarkMode) {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
}

// Fonction pour charger le thème au chargement de la page
function loadThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        // Optionnel : Changer l'icône pour le soleil
        themeToggleBtn.querySelector('i').classList.remove('fa-moon');
        themeToggleBtn.querySelector('i').classList.add('fa-sun');
    }
}

// Charger le thème au démarrage
document.addEventListener('DOMContentLoaded', loadThemePreference);

// Gestion du menu hamburger
menuToggle.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
});

// Gestion du mode sombre
themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDarkMode = body.classList.contains('dark-mode');

    // Changer l'icône
    themeToggleBtn.querySelector('i').classList.remove(isDarkMode ? 'fa-moon' : 'fa-sun');
    themeToggleBtn.querySelector('i').classList.add(isDarkMode ? 'fa-sun' : 'fa-moon');

    // Sauvegarder la préférence
    saveThemePreference(isDarkMode);
});

// Pour fermer le menu si on clique en dehors
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
        nav.classList.remove('nav-active');
    }
});