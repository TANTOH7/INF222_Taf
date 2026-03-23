# API REST - Gestion de Blog (TAF 1 - INF222)

Ce projet est une API de gestion d'articles de blog développée avec **Node.js** et **Express**. Il a été réalisé dans le cadre du module INF222 (Méthodologies de Travail et de Recherche).

## Fonctionnalités
- **Architecture MVC** : Séparation claire entre les routes et les contrôleurs.
- **Base de données SQLite** : Stockage léger et persistant des articles.
- **Gestion des articles** : 
    - Créer un article (POST)
    - Lister tous les articles (GET)
    - Rechercher un article par ID (GET)
    - Supprimer un article (DELETE)

## Technologies utilisées
- **OS** : Ubuntu (Linux)
- **Runtime** : Node.js
- **Framework** : Express.js
- **Base de données** : SQLite3
- **Outil d'orientation** : CleeRoute

## Structure du projet
- `controllers/` : Logique métier (articleController.js)
- `routes/` : Définition des points d'entrée (articleRoutes.js)
- `app.js` : Point d'entrée principal du serveur
- `database.js` : Configuration et initialisation SQLite
- `package.json` : Dépendances et scripts Node.js

## Installation et Lancement
1. **Cloner le dépôt :** `git clone [TON_LIEN_GITHUB]`
2. **Installer les dépendances :** `npm install`
3. **Lancer le serveur :** `node app.js`

##  Auteur
- **Nom** : [FOZOH LESILY TANTOH]
- **Matricule** : [24G2673]
- **Niveau** : Informatique Niveau 2