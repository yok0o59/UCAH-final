# Installation et Configuration PostgreSQL pour HZB Commerce

## 1. Installation de PostgreSQL

### Windows
1. Téléchargez PostgreSQL depuis https://www.postgresql.org/download/windows/
2. Installez avec les paramètres par défaut
3. Notez le mot de passe pour l'utilisateur `postgres`

### macOS
```bash
brew install postgresql
brew services start postgresql
```

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

## 2. Configuration de la base de données

1. **Créer la base de données** :
```bash
# Se connecter en tant qu'utilisateur postgres
sudo -u postgres psql

# Créer la base de données
CREATE DATABASE hzb_commerce;

# Créer un utilisateur (optionnel)
CREATE USER hzb_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE hzb_commerce TO hzb_user;

# Quitter psql
\q
```

2. **Initialiser le schéma** :
```bash
# Depuis le dossier racine du projet
psql -U postgres -d hzb_commerce -f scripts/init-postgresql.sql
```

## 3. Configuration de l'environnement

1. **Copier le fichier d'environnement** :
```bash
cp env.example .env.local
```

2. **Modifier les variables dans .env.local** :
```env
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/hzb_commerce
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=hzb_commerce
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password

JWT_SECRET=votre-clé-secrète-très-longue-et-sécurisée
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=votre-autre-clé-secrète-pour-nextauth
```

## 4. Installation des dépendances

```bash
npm install
# ou
pnpm install
# ou
yarn install
```

## 5. Test de la connexion

Vous pouvez tester la connexion à la base de données en démarrant le serveur de développement :

```bash
npm run dev
```

Puis visitez http://localhost:3000 pour vérifier que tout fonctionne.

## 6. Utilisateur admin par défaut

Un utilisateur admin est créé automatiquement :
- Email: admin@hazebrouck.com
- Mot de passe: admin123

**⚠️ IMPORTANT**: Changez ce mot de passe en production !

## 7. Vérification de l'installation

Pour vérifier que tout est correctement configuré :

1. Connectez-vous à http://localhost:3000/connexion
2. Utilisez les identifiants admin par défaut
3. Accédez à l'administration : http://localhost:3000/admin

## Dépannage

### Erreur de connexion PostgreSQL
- Vérifiez que PostgreSQL est démarré
- Vérifiez les paramètres de connexion dans .env.local
- Vérifiez les permissions de l'utilisateur PostgreSQL

### Erreur "relation does not exist"
- Assurez-vous d'avoir exécuté le script d'initialisation
- Vérifiez que vous êtes connecté à la bonne base de données

### Erreur d'authentification
- Vérifiez que JWT_SECRET est défini dans .env.local
- Videz le localStorage de votre navigateur
- Redémarrez le serveur de développement

