# Fiches de personnage D&D — application (Android + Windows)

Cette version est une **web app installable** : elle fonctionne hors ligne et s'installe comme une vraie application.
Les personnages sont enregistrés **sur chaque appareil**. Pour passer de l'un à l'autre : **Carnet → Réglages → Exporter**, puis **Importer** le fichier sur l'autre appareil.

## 1. Mettre l'application en ligne avec GitHub Pages (une seule fois, ~5 min)

1. Sur github.com, clique **New repository**. Nom : `fiches-dnd`, coche **Public**, puis **Create repository**.
2. Clique **uploading an existing file**, glisse **tous les fichiers de ce dossier** (pas le dossier lui-même), puis **Commit changes**.
3. Va dans **Settings → Pages**. Sous *Build and deployment* : Source = **Deploy from a branch**, Branch = **main** / **(root)** → **Save**.
4. Attends 1 à 2 minutes. Ton adresse : `https://TON-PSEUDO.github.io/fiches-dnd/`

## 2. Installer

- **Android** : ouvre l'adresse dans **Chrome** → menu **⋮** → **Installer l'application** (ou *Ajouter à l'écran d'accueil*).
- **Windows** : ouvre l'adresse dans **Edge** ou **Chrome** → icône d'installation à droite de la barre d'adresse (ou menu → *Applications* → *Installer ce site en tant qu'application*).
- Un bouton **Installer** apparaît aussi dans l'app quand le navigateur le permet.

## 3. Récupérer Antwan depuis la version Claude

1. Dans la fiche sur Claude : **Carnet → Réglages → Sauvegarde de tous les personnages → Exporter**. Tu obtiens `personnages-AAAA-MM-JJ.json`.
2. Dans l'application installée : **Carnet → Réglages → Importer un fichier** et choisis ce fichier.
3. Fais pareil pour chaque appareil (envoie-toi le fichier par mail, Drive, etc.).

## Mettre à jour l'application

Remplace `index.html` dans le dépôt GitHub (Add file → Upload files). Pour forcer la mise à jour hors ligne, change aussi `fiches-dnd-v1` en `fiches-dnd-v2` dans `sw.js`. Tes personnages ne sont pas touchés.

## Bon à savoir

- Si tu vides les données du navigateur ou désinstalles l'app, les personnages de cet appareil sont effacés : **exporte régulièrement**.
- Les modifications faites sur un appareil n'apparaissent pas automatiquement sur l'autre : exporte / importe après chaque séance.
