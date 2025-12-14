**Nom du projet**: ecosystem-tcpdump

**Description**:
- Ce dépôt contient une configuration et des fichiers pour démarrer une application Node.js (fichier principal : `ecosystem.config.js`).
- Le README suivant donne des instructions d'installation, d'exécution et de contribution. Adaptez-le selon les particularités de votre projet.

**Prérequis**:
- Node.js 14+ installé
- Un gestionnaire de paquets : `pnpm`
- `pm2` pour la gestion du processus `ecosystem.config.js` 

**Installation**:
1. Cloner le dépôt
   ```bash
   git clone <url-du-repo>
   cd <nom-du-dossier>
   ```
2. Installer les dépendances (`pnpm` recommandé)
   ```bash
   pnpm i
   ```

**Lancer l'application**:
- Démarrage avec PM2 (utilise `ecosystem.config.js`) :
  ```bash
  # démarrer avec la configuration
  pm2 start ecosystem.config.js

  # commandes utiles
  pm2 restart ecosystem.config.js
  pm2 stop ecosystem.config.js
  pm2 status
  ```

**Scripts utiles (exemples)**:
- `start` : démarre l'application en production
- `dev` : démarre en mode développement avec rechargement
- `test` : lance la suite de tests

**Configuration**:
- Variables d'environnement recommandées : `.env`
