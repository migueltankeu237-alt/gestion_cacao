-- Création de la base de données
CREATE DATABASE IF NOT EXISTS cacao_db;
USE cacao_db;

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Table des récoltes
CREATE TABLE IF NOT EXISTS recoltes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    date_recolte DATE NOT NULL,
    quantite FLOAT NOT NULL,
    parcelle VARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Table des ventes
CREATE TABLE IF NOT EXISTS ventes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    date_vente DATE NOT NULL,
    quantite FLOAT NOT NULL,
    prix FLOAT NOT NULL,
    acheteur VARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Exemple d’utilisateur (mot de passe : 123456)
INSERT INTO users (nom, email, password) VALUES
('Admin', 'admin@cacao.com', '123456');
-- Le mot de passe est "123456" en texte clair.
--remise en place du mot de passe hashé
UPDATE users
SET password = '$2y$10$O1pGZLh0wC7sG2S9WnqD3O2zy6xwLQ0wZsY5LxS4b7HnIxVYV4TjC'
WHERE email = 'admin@cacao.com';--on peut changer d'utilisateur